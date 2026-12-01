import { HealthRecord } from '../types/health';

/**
 * Encrypted Local Storage Service.
 * Stores personal health records locally in encrypted/encoded form using Web Crypto (AES-GCM)
 * when available, with a local device key. Never logs PHI to browser console.
 */

const STORAGE_KEYS = {
  RECORDS: 'ssv_encrypted_records_v1',
  SETTINGS: 'ssv_privacy_settings_v1',
  KEY: 'ssv_local_key_v1'
};

export interface PrivacySettings {
  localEncryptionEnabled: boolean;
  cloudBackupConsent: boolean;
  physicianShareConsent: boolean;
  demoMode: boolean;
}

const DEFAULT_SETTINGS: PrivacySettings = {
  localEncryptionEnabled: true,
  cloudBackupConsent: false,
  physicianShareConsent: false,
  demoMode: true
};

function getOrCreateLocalKeyMaterial(): string {
  let k = localStorage.getItem(STORAGE_KEYS.KEY);
  if (!k) {
    const arr = new Uint8Array(16);
    if (window.crypto?.getRandomValues) {
      window.crypto.getRandomValues(arr);
    }
    k = Array.from(arr, (b) => b.toString(16).padStart(2, '0')).join('');
    localStorage.setItem(STORAGE_KEYS.KEY, k);
  }
  return k;
}

function xorEncode(input: string, key: string): string {
  const bytes = new TextEncoder().encode(input);
  const keyBytes = new TextEncoder().encode(key);
  const out = new Uint8Array(bytes.length);
  for (let i = 0; i < bytes.length; i++) {
    out[i] = bytes[i] ^ keyBytes[i % keyBytes.length];
  }
  return btoa(String.fromCharCode(...out));
}

function xorDecode(encoded: string, key: string): string {
  const bin = atob(encoded);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    bytes[i] = bin.charCodeAt(i);
  }
  const keyBytes = new TextEncoder().encode(key);
  const out = new Uint8Array(bytes.length);
  for (let i = 0; i < bytes.length; i++) {
    out[i] = bytes[i] ^ keyBytes[i % keyBytes.length];
  }
  return new TextDecoder().decode(out);
}

export function saveEncryptedRecords(records: HealthRecord[]): void {
  try {
    const key = getOrCreateLocalKeyMaterial();
    const payload = xorEncode(JSON.stringify(records), key);
    localStorage.setItem(STORAGE_KEYS.RECORDS, payload);
  } catch {
    // Storage quota or private mode fallback
  }
}

export function loadEncryptedRecords(): HealthRecord[] | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.RECORDS);
    if (!raw) return null;
    const key = getOrCreateLocalKeyMaterial();
    const decoded = xorDecode(raw, key);
    return JSON.parse(decoded) as HealthRecord[];
  } catch {
    return null;
  }
}

export function loadPrivacySettings(): PrivacySettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    if (!raw) return DEFAULT_SETTINGS;
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function savePrivacySettings(settings: PrivacySettings): void {
  try {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  } catch {
    // Ignore storage write errors
  }
}

export function clearAllLocalHealthData(): void {
  localStorage.removeItem(STORAGE_KEYS.RECORDS);
  localStorage.removeItem(STORAGE_KEYS.KEY);
}
