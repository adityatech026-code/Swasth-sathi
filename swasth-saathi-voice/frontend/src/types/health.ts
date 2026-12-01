export type LanguageCode = 'en' | 'hi' | 'bn' | 'ta' | 'mr' | 'te' | 'gu';

export type TriageCategory = 'GREEN' | 'AMBER' | 'RED';

export type VoiceState = 'idle' | 'listening' | 'recording' | 'processing' | 'speaking';

export interface LanguageOption {
  code: LanguageCode;
  name: string;
  nativeName: string;
  bcp47: string;
  samplePrompt: string;
  greeting: string;
}

export interface Icd10Reference {
  symptom?: string;
  code: string;
  label: string;
  possibleExplanations?: string[];
  uncertaintyNote?: string;
}

export interface ExtractedSymptoms {
  primarySymptom: string | null;
  symptoms: string[];
  severity: 'Mild' | 'Moderate' | 'Severe' | null;
  duration: string | null;
  associatedSymptoms: string[];
  existingMedications: string[];
  medicalHistory: string[];
  redFlags: string[];
  askedAssociated?: boolean;
}

export interface TriageResult {
  category: TriageCategory;
  label: string;
  confidenceIndicator: string;
  summary: string;
  emergencyContacts: { label: string; number: string }[] | null;
  nextSteps: string[];
  selfCareGuidance: {
    hydration: string;
    rest: string;
    diet: string;
  } | null;
  otcReference: {
    note: string;
    guidance: string;
  } | null;
  otcOptions?: {
    name: string;
    usedFor: string;
    caution: string;
  }[];
  suggestedLabTests?: {
    testName: string;
    reason: string;
  }[];
  contraindicationWarnings: string[];
  icd10References: Icd10Reference[];
  disclaimer: string;
}

export interface ConversationMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
  language: LanguageCode;
}

export interface HealthRecord {
  id: string;
  isSample: boolean;
  timestamp: string;
  language: LanguageCode;
  transcript: string;
  symptoms: string[];
  severity: string;
  duration: string;
  associatedSymptoms: string[];
  existingMedications: string[];
  medicalHistory: string[];
  icd10References: Icd10Reference[];
  triageCategory: TriageCategory;
  recommendation: string;
}

export interface DoctorListing {
  id: string;
  isSample: boolean;
  name: string;
  specialty: string;
  clinic: string;
  city: string;
  distanceKm: number;
  rating: number;
  reviewCount: number;
  availability: string;
  consultationFeeInr: number;
  languages: string[];
  phone: string;
  insuranceVerified: boolean;
  insuranceNote: string;
  sourceAdapter: string;
}

export interface LabListing {
  id: string;
  isSample: boolean;
  name: string;
  type: string;
  city: string;
  distanceKm: number;
  rating: number;
  homeCollection: boolean;
  timings: string;
  popularPackages: string[];
  phone: string;
  insuranceVerified: boolean;
  sourceAdapter: string;
}

export interface HabitDetection {
  key: string;
  label: string;
  tip: string;
  goal: string;
}

export interface HabitReminder {
  id: string;
  isSample?: boolean;
  title: string;
  time: string;
  category: string;
  enabled: boolean;
}

export interface MealPlanDay {
  day: string;
  breakfast: string;
  lunch: string;
  dinner: string;
}

export interface ProgressData {
  totalConsultations: number;
  userEnteredCount: number;
  sampleCount: number;
  commonSymptoms: { name: string; count: number }[];
  weeklyActivity: {
    day: string;
    consultations: number;
    hydrationLitres: number;
    sleepHours: number;
    isSample: boolean;
  }[];
  severityTrend: {
    date: string;
    severityScore: number;
    label: string;
    isSample: boolean;
  }[];
}
