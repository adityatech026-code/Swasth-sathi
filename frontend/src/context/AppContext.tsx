import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  ConversationMessage,
  ExtractedSymptoms,
  HealthRecord,
  LanguageCode,
  TriageResult
} from '../types/health';
import { DEMO_PATIENT_PROFILE, SAMPLE_HEALTH_RECORDS } from '../data/demoData';
import {
  clearAllLocalHealthData,
  loadEncryptedRecords,
  loadPrivacySettings,
  PrivacySettings,
  saveEncryptedRecords,
  savePrivacySettings
} from '../services/localStorageCrypto';
import { apiClient } from '../services/apiClient';
import { getLanguageOption } from '../data/languages';

interface UserProfile {
  id: string;
  name: string;
  email?: string;
  age: number;
  city: string;
  preferredLanguage: LanguageCode;
  isDemo: boolean;
}

interface AppContextValue {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  isOnline: boolean;
  isAuthenticated: boolean;
  userProfile: UserProfile;
  loginAsDemo: () => void;
  loginWithUser: (user: Partial<UserProfile>) => void;
  logout: () => void;
  privacySettings: PrivacySettings;
  updatePrivacySettings: (updates: Partial<PrivacySettings>) => void;
  records: HealthRecord[];
  addRecord: (record: Omit<HealthRecord, 'id' | 'isSample'>) => Promise<HealthRecord>;
  updateRecord: (id: string, updates: Partial<HealthRecord>) => Promise<void>;
  deleteRecord: (id: string) => Promise<void>;
  clearLocalRecords: () => void;
  // Active Voice Assistant Session
  messages: ConversationMessage[];
  setMessages: React.Dispatch<React.SetStateAction<ConversationMessage[]>>;
  extractedSymptoms: ExtractedSymptoms;
  setExtractedSymptoms: React.Dispatch<React.SetStateAction<ExtractedSymptoms>>;
  currentTriage: TriageResult | null;
  setCurrentTriage: React.Dispatch<React.SetStateAction<TriageResult | null>>;
  resetVoiceSession: (langOverride?: LanguageCode) => void;
}

const EMPTY_EXTRACTED: ExtractedSymptoms = {
  primarySymptom: null,
  symptoms: [],
  severity: null,
  duration: null,
  associatedSymptoms: [],
  existingMedications: [],
  medicalHistory: [],
  redFlags: [],
  askedAssociated: false
};

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<LanguageCode>('hi');
  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true); // Demo-ready out of the box
  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem('ssv_user_profile_v1');
      return saved ? JSON.parse(saved) : DEMO_PATIENT_PROFILE;
    } catch {
      return DEMO_PATIENT_PROFILE;
    }
  });
  const [privacySettings, setPrivacySettings] = useState<PrivacySettings>(() => loadPrivacySettings());

  const [records, setRecords] = useState<HealthRecord[]>(() => {
    const cached = loadEncryptedRecords();
    return cached && cached.length > 0 ? cached : SAMPLE_HEALTH_RECORDS;
  });

  const [extractedSymptoms, setExtractedSymptoms] = useState<ExtractedSymptoms>(EMPTY_EXTRACTED);
  const [currentTriage, setCurrentTriage] = useState<TriageResult | null>(null);
  const [messages, setMessages] = useState<ConversationMessage[]>([
    {
      id: 'init-1',
      role: 'assistant',
      text: getLanguageOption('hi').greeting,
      timestamp: new Date().toISOString(),
      language: 'hi'
    }
  ]);

  // Monitor online / offline status
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Sync initial records from backend when online
  useEffect(() => {
    if (!isOnline) return;
    apiClient
      .getHealthRecords()
      .then((remote) => {
        if (Array.isArray(remote) && remote.length > 0) {
          setRecords(remote);
          if (privacySettings.localEncryptionEnabled) {
            saveEncryptedRecords(remote);
          }
        }
      })
      .catch(() => {
        // Offline or backend not started yet — encrypted local cache remains active
      });
  }, [isOnline]);

  // Persist locally in encrypted form whenever records change
  useEffect(() => {
    if (privacySettings.localEncryptionEnabled) {
      saveEncryptedRecords(records);
    }
  }, [records, privacySettings.localEncryptionEnabled]);

  const updatePrivacySettings = (updates: Partial<PrivacySettings>) => {
    setPrivacySettings((prev) => {
      const next = { ...prev, ...updates };
      savePrivacySettings(next);
      return next;
    });
  };

  const loginAsDemo = () => {
    setUserProfile(DEMO_PATIENT_PROFILE);
    localStorage.removeItem('ssv_user_profile_v1');
    updatePrivacySettings({ demoMode: true });
    setIsAuthenticated(true);
  };

  const loginWithUser = (user: Partial<UserProfile>) => {
    const profile: UserProfile = {
      id: user.id || `user-${Date.now()}`,
      name: user.name || 'Swasth Saathi User',
      email: user.email,
      age: user.age || 30,
      city: user.city || 'India',
      preferredLanguage: user.preferredLanguage || language,
      isDemo: false
    };
    setUserProfile(profile);
    localStorage.setItem('ssv_user_profile_v1', JSON.stringify(profile));
    if (profile.preferredLanguage) {
      setLanguage(profile.preferredLanguage);
    }
    updatePrivacySettings({ demoMode: false });
    setIsAuthenticated(true);
  };

  const logout = () => {
    localStorage.removeItem('ssv_user_profile_v1');
    setIsAuthenticated(false);
  };

  const addRecord = async (recordData: Omit<HealthRecord, 'id' | 'isSample'>): Promise<HealthRecord> => {
    const localRecord: HealthRecord = {
      ...recordData,
      id: `rec-${Date.now().toString(36)}`,
      isSample: false
    };

    if (isOnline) {
      try {
        const saved = await apiClient.createHealthRecord(localRecord);
        setRecords((prev) => [saved, ...prev]);
        return saved;
      } catch {
        // Fallback to local encrypted storage
      }
    }
    setRecords((prev) => [localRecord, ...prev]);
    return localRecord;
  };

  const updateRecord = async (id: string, updates: Partial<HealthRecord>) => {
    setRecords((prev) => prev.map((r) => (r.id === id ? { ...r, ...updates } : r)));
    if (isOnline) {
      try {
        await apiClient.updateHealthRecord(id, updates);
      } catch {
        // Local update already applied
      }
    }
  };

  const deleteRecord = async (id: string) => {
    setRecords((prev) => prev.filter((r) => r.id !== id));
    if (isOnline) {
      try {
        await apiClient.deleteHealthRecord(id);
      } catch {
        // Local delete already applied
      }
    }
  };

  const clearLocalRecords = () => {
    clearAllLocalHealthData();
    setRecords(privacySettings.demoMode ? SAMPLE_HEALTH_RECORDS : []);
  };

  const resetVoiceSession = (langOverride?: LanguageCode) => {
    const activeLang = langOverride || language;
    setExtractedSymptoms(EMPTY_EXTRACTED);
    setCurrentTriage(null);
    setMessages([
      {
        id: `init-${Date.now()}`,
        role: 'assistant',
        text: getLanguageOption(activeLang).greeting,
        timestamp: new Date().toISOString(),
        language: activeLang
      }
    ]);
  };

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        isOnline,
        isAuthenticated,
        userProfile,
        loginAsDemo,
        loginWithUser,
        logout,
        privacySettings,
        updatePrivacySettings,
        records,
        addRecord,
        updateRecord,
        deleteRecord,
        clearLocalRecords,
        messages,
        setMessages,
        extractedSymptoms,
        setExtractedSymptoms,
        currentTriage,
        setCurrentTriage,
        resetVoiceSession
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
