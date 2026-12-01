import React, { useState } from 'react';
import { ShieldCheck, Lock, Cloud, Trash2, Sparkles, Wifi, WifiOff } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const ProfilePrivacyPage: React.FC = () => {
  const {
    userProfile,
    privacySettings,
    updatePrivacySettings,
    clearLocalRecords,
    isOnline,
    loginAsDemo
  } = useApp();
  const [cleared, setCleared] = useState(false);

  const handleClearData = () => {
    clearLocalRecords();
    setCleared(true);
    setTimeout(() => setCleared(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="font-display text-2xl font-bold text-emerald-950">
          Profile &amp; Privacy Settings
        </h1>
        <p className="text-xs text-slate-500">
          Local-first encryption, consent controls, and offline PWA status.
        </p>
      </div>

      {/* Patient Profile Card */}
      <div className="glass-card rounded-2xl p-6 shadow-soft flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="font-display font-bold text-lg text-emerald-950">{userProfile.name}</div>
          <div className="text-xs text-slate-500">{userProfile.city}</div>
        </div>
        <button
          onClick={loginAsDemo}
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-2 text-xs font-semibold text-emerald-900"
        >
          <Sparkles className="w-3.5 h-3.5" />
          {privacySettings.demoMode ? 'Demo Mode Active' : 'Switch to Demo Mode'}
        </button>
      </div>

      {/* Privacy Toggles */}
      <div className="glass-card rounded-2xl p-6 shadow-soft space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <Lock className="w-5 h-5 text-emerald-700 mt-0.5" />
            <div>
              <div className="text-sm font-semibold text-slate-900">
                Encrypted Local Health Storage
              </div>
              <p className="text-xs text-slate-500">
                Health records are encrypted locally in your browser and never logged to console.
              </p>
            </div>
          </div>
          <input
            type="checkbox"
            checked={privacySettings.localEncryptionEnabled}
            onChange={(e) =>
              updatePrivacySettings({ localEncryptionEnabled: e.target.checked })
            }
            className="w-4 h-4 accent-emerald-700 mt-1"
          />
        </div>

        <div className="flex items-start justify-between gap-4 pt-4 border-t border-slate-100">
          <div className="flex items-start gap-3">
            <Cloud className="w-5 h-5 text-cyan-700 mt-0.5" />
            <div>
              <div className="text-sm font-semibold text-slate-900">
                Optional Encrypted Cloud Backup
              </div>
              <p className="text-xs text-slate-500">
                Disabled by default. Enable only when you connect a personal cloud vault.
              </p>
            </div>
          </div>
          <input
            type="checkbox"
            checked={privacySettings.cloudBackupConsent}
            onChange={(e) => updatePrivacySettings({ cloudBackupConsent: e.target.checked })}
            className="w-4 h-4 accent-emerald-700 mt-1"
          />
        </div>

        <div className="flex items-start justify-between gap-4 pt-4 border-t border-slate-100">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-emerald-700 mt-0.5" />
            <div>
              <div className="text-sm font-semibold text-slate-900">
                Consent-Based Physician Sharing
              </div>
              <p className="text-xs text-slate-500">
                PDF exports for doctors are only created after your explicit confirmation.
              </p>
            </div>
          </div>
          <input
            type="checkbox"
            checked={privacySettings.physicianShareConsent}
            onChange={(e) => updatePrivacySettings({ physicianShareConsent: e.target.checked })}
            className="w-4 h-4 accent-emerald-700 mt-1"
          />
        </div>
      </div>

      {/* Offline PWA Status */}
      <div className="glass-card rounded-2xl p-5 shadow-soft flex items-center justify-between">
        <div className="flex items-center gap-3">
          {isOnline ? (
            <Wifi className="w-5 h-5 text-emerald-700" />
          ) : (
            <WifiOff className="w-5 h-5 text-amber-700" />
          )}
          <div>
            <div className="text-sm font-semibold text-slate-900">
              PWA Offline Capability: {isOnline ? 'Online' : 'Offline Mode Active'}
            </div>
            <p className="text-xs text-slate-500">
              App UI, basic symptom collection, conservative local triage, and saved records work
              offline. Cloud AI &amp; live doctor search require internet.
            </p>
          </div>
        </div>
      </div>

      {/* Clear Data Controls */}
      <div className="rounded-2xl border border-rose-200 bg-rose-50/50 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-sm font-semibold text-rose-950">Delete Local Health Data</div>
          <p className="text-xs text-rose-800">
            Permanently erase all locally stored encrypted health records and keys from this browser.
          </p>
        </div>
        <button
          onClick={handleClearData}
          className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-rose-700 transition shrink-0"
        >
          <Trash2 className="w-3.5 h-3.5" />
          {cleared ? 'Local Data Cleared' : 'Clear Local Data'}
        </button>
      </div>
    </div>
  );
};
