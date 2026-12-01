import {
  DoctorListing,
  ExtractedSymptoms,
  HabitDetection,
  HabitReminder,
  HealthRecord,
  LabListing,
  LanguageCode,
  MealPlanDay,
  ProgressData,
  TriageResult
} from '../types/health';
import { offlineAnalyzeConversation } from './localTriageFallback';
import { SAMPLE_DOCTORS, SAMPLE_LABS, SAMPLE_MEAL_PLAN } from '../data/demoData';

const API_BASE = (import.meta as any).env?.VITE_API_BASE_URL || '/api';

async function requestJson<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${url}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options
  });
  const json = await res.json();
  if (!res.ok || !json.success) {
    throw new Error(json.error || 'Request failed');
  }
  return json.data as T;
}

export const apiClient = {
  async signUp(payload: {
    name: string;
    email: string;
    password: string;
    city: string;
    preferredLanguage: LanguageCode;
  }): Promise<{
    user: {
      id: string;
      name: string;
      email: string;
      city: string;
      preferredLanguage: LanguageCode;
      isDemo: boolean;
    };
    token: string;
  }> {
    return requestJson('/auth/signup', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  },

  async signIn(payload: {
    email: string;
    password: string;
  }): Promise<{
    user: {
      id: string;
      name: string;
      email: string;
      city: string;
      preferredLanguage: LanguageCode;
      isDemo: boolean;
    };
    token: string;
  }> {
    return requestJson('/auth/signin', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  },

  async getAiStatus(): Promise<{ provider: string; isFullLlm: boolean }> {
    return requestJson('/symptoms/ai-status');
  },

  async configureLlm(apiKey: string): Promise<{ mode: string; provider: string }> {
    return requestJson('/symptoms/configure-llm', {
      method: 'POST',
      body: JSON.stringify({ apiKey })
    });
  },

  async analyzeSymptoms(payload: {
    text: string;
    previousContext?: Partial<ExtractedSymptoms>;
    language: LanguageCode;
    history?: { role: string; text: string }[];
  }): Promise<{
    extracted: ExtractedSymptoms;
    assistantReply: string;
    triage: TriageResult;
    isComplete: boolean;
    offlineMode?: boolean;
  }> {
    if (!navigator.onLine) {
      return { ...offlineAnalyzeConversation(payload.text, payload.previousContext, payload.language), offlineMode: true };
    }
    try {
      return await requestJson('/symptoms/analyze', {
        method: 'POST',
        body: JSON.stringify(payload)
      });
    } catch {
      return { ...offlineAnalyzeConversation(payload.text, payload.previousContext, payload.language), offlineMode: true };
    }
  },

  async evaluateTriage(extracted: Partial<ExtractedSymptoms>): Promise<TriageResult> {
    if (!navigator.onLine) {
      return offlineAnalyzeConversation('', extracted, 'en').triage;
    }
    try {
      return await requestJson('/triage/evaluate', {
        method: 'POST',
        body: JSON.stringify(extracted)
      });
    } catch {
      return offlineAnalyzeConversation('', extracted, 'en').triage;
    }
  },

  async getHealthRecords(): Promise<HealthRecord[]> {
    return requestJson('/health-records');
  },

  async createHealthRecord(record: Partial<HealthRecord>): Promise<HealthRecord> {
    return requestJson('/health-records', {
      method: 'POST',
      body: JSON.stringify(record)
    });
  },

  async updateHealthRecord(id: string, updates: Partial<HealthRecord>): Promise<HealthRecord> {
    return requestJson(`/health-records/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates)
    });
  },

  async deleteHealthRecord(id: string): Promise<{ deletedId: string }> {
    return requestJson(`/health-records/${id}`, {
      method: 'DELETE'
    });
  },

  async getProgress(): Promise<ProgressData> {
    return requestJson('/progress');
  },

  async getDoctors(params: { city?: string; specialty?: string; q?: string } = {}): Promise<DoctorListing[]> {
    if (!navigator.onLine) return SAMPLE_DOCTORS;
    const qs = new URLSearchParams(params as Record<string, string>).toString();
    try {
      return await requestJson(`/doctors${qs ? `?${qs}` : ''}`);
    } catch {
      return SAMPLE_DOCTORS;
    }
  },

  async getLabs(params: { city?: string; q?: string } = {}): Promise<LabListing[]> {
    if (!navigator.onLine) return SAMPLE_LABS;
    const qs = new URLSearchParams(params as Record<string, string>).toString();
    try {
      return await requestJson(`/labs${qs ? `?${qs}` : ''}`);
    } catch {
      return SAMPLE_LABS;
    }
  },

  async getHabitPlan(): Promise<{ mealPlan: MealPlanDay[]; reminders: HabitReminder[] }> {
    try {
      return await requestJson('/habits/plan');
    } catch {
      return { mealPlan: SAMPLE_MEAL_PLAN, reminders: [] };
    }
  },

  async analyzeHabits(text: string): Promise<{
    detectedHabits: HabitDetection[];
    motivationalMessage: string;
    hydrationGoalLitres: number;
    sleepGoalHours: number;
    activityGoalMinutes: number;
    mealPlan: MealPlanDay[];
  }> {
    return requestJson('/habits/analyze', {
      method: 'POST',
      body: JSON.stringify({ text })
    });
  },

  async createReminder(payload: {
    title: string;
    time: string;
    category: string;
    channel?: string;
  }): Promise<{ reminder: HabitReminder; delivery: { delivered: boolean; mode: string; message: string } }> {
    return requestJson('/reminders', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  }
};
