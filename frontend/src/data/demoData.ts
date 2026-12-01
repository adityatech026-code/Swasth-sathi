import { DoctorListing, HealthRecord, LabListing, LanguageCode, MealPlanDay, ProgressData } from '../types/health';

export const DEMO_PATIENT_PROFILE = {
  id: 'demo-user-01',
  name: 'Aarav Sharma (Demo Profile)',
  age: 29,
  city: 'Bengaluru, Karnataka',
  preferredLanguage: 'hi' as LanguageCode,
  isDemo: true
};

export const SAMPLE_HEALTH_RECORDS: HealthRecord[] = [
  {
    id: 'sample-rec-101',
    isSample: true,
    timestamp: '2026-11-28T09:30:00+05:30',
    language: 'hi',
    transcript: 'Mujhe subah se halka headache ho raha hai aur thodi thakan lag rahi hai.',
    symptoms: ['Headache', 'Fatigue'],
    severity: 'Mild',
    duration: 'Since morning (approx. 4 hours)',
    associatedSymptoms: ['Mild dehydration'],
    existingMedications: [],
    medicalHistory: [],
    icd10References: [{ code: 'R51.9', label: 'Headache, unspecified (ICD-10 Reference)' }],
    triageCategory: 'GREEN',
    recommendation:
      'Rest in a quiet, dimly lit room, drink 2–3 glasses of water or ORS, and avoid prolonged screen exposure. Seek a doctor if headache worsens or lasts beyond 48 hours.'
  },
  {
    id: 'sample-rec-102',
    isSample: true,
    timestamp: '2026-11-26T18:15:00+05:30',
    language: 'en',
    transcript: 'I have had a mild sore throat and dry cough for two days with low fever.',
    symptoms: ['Sore throat', 'Dry cough', 'Fever'],
    severity: 'Moderate',
    duration: '2 days',
    associatedSymptoms: ['Low-grade fever'],
    existingMedications: [],
    medicalHistory: [],
    icd10References: [
      { code: 'J02.9', label: 'Acute pharyngitis, unspecified (ICD-10 Reference)' },
      { code: 'R05.9', label: 'Cough, unspecified (ICD-10 Reference)' }
    ],
    triageCategory: 'AMBER',
    recommendation:
      'Because fever and cough have persisted for 2 days, a consultation with a General Physician is recommended.'
  },
  {
    id: 'sample-rec-103',
    isSample: true,
    timestamp: '2026-11-24T21:00:00+05:30',
    language: 'mr',
    transcript: 'Kal ratri pasun potat dukhat aahe ani thoda acidity sarkha vatat aahe.',
    symptoms: ['Abdominal discomfort', 'Acidity / Heartburn'],
    severity: 'Mild',
    duration: '1 day',
    associatedSymptoms: ['Bloating'],
    existingMedications: [],
    medicalHistory: [],
    icd10References: [
      { code: 'K21.9', label: 'Gastro-esophageal reflux disease without esophagitis (ICD-10 Reference)' }
    ],
    triageCategory: 'GREEN',
    recommendation:
      'Eat light, non-spicy meals (such as khichdi or curd rice), avoid lying down immediately after eating, and stay hydrated.'
  }
];

export const SAMPLE_PROGRESS_DATA: ProgressData = {
  totalConsultations: 3,
  userEnteredCount: 0,
  sampleCount: 3,
  commonSymptoms: [
    { name: 'Headache', count: 3 },
    { name: 'Fatigue', count: 2 },
    { name: 'Sore throat', count: 1 },
    { name: 'Acidity / Heartburn', count: 1 }
  ],
  weeklyActivity: [
    { day: 'Mon', consultations: 1, hydrationLitres: 2.1, sleepHours: 7.0, isSample: true },
    { day: 'Tue', consultations: 0, hydrationLitres: 2.4, sleepHours: 7.5, isSample: true },
    { day: 'Wed', consultations: 1, hydrationLitres: 1.9, sleepHours: 6.5, isSample: true },
    { day: 'Thu', consultations: 0, hydrationLitres: 2.6, sleepHours: 7.8, isSample: true },
    { day: 'Fri', consultations: 1, hydrationLitres: 2.2, sleepHours: 6.8, isSample: true },
    { day: 'Sat', consultations: 0, hydrationLitres: 2.5, sleepHours: 8.0, isSample: true },
    { day: 'Sun', consultations: 0, hydrationLitres: 2.3, sleepHours: 7.2, isSample: true }
  ],
  severityTrend: [
    { date: 'Nov 22', severityScore: 1, label: 'Mild', isSample: true },
    { date: 'Nov 24', severityScore: 1, label: 'Mild', isSample: true },
    { date: 'Nov 26', severityScore: 2, label: 'Moderate', isSample: true },
    { date: 'Nov 28', severityScore: 1, label: 'Mild', isSample: true }
  ]
};

export const SAMPLE_DOCTORS: DoctorListing[] = [
  {
    id: 'doc-sample-1',
    isSample: true,
    name: 'Dr. Ananya Deshmukh (Sample Listing)',
    specialty: 'General Physician & Internal Medicine',
    clinic: 'Swasthya Care Clinic, Indiranagar',
    city: 'Bengaluru',
    distanceKm: 1.8,
    rating: 4.8,
    reviewCount: 142,
    availability: 'Available Today • 4:00 PM – 8:00 PM',
    consultationFeeInr: 500,
    languages: ['English', 'Hindi', 'Marathi'],
    phone: '+91 80 4100 0101 (Demo)',
    insuranceVerified: true,
    insuranceNote: 'Verified sample partner: Star Health, HDFC Ergo',
    sourceAdapter: 'Practo Adapter (Demo)'
  },
  {
    id: 'doc-sample-2',
    isSample: true,
    name: 'Dr. Rajeshwar Iyer (Sample Listing)',
    specialty: 'ENT Specialist',
    clinic: 'Metro ENT & Allergy Centre, Koramangala',
    city: 'Bengaluru',
    distanceKm: 3.2,
    rating: 4.7,
    reviewCount: 98,
    availability: 'Tomorrow • 10:30 AM – 1:30 PM',
    consultationFeeInr: 700,
    languages: ['English', 'Tamil', 'Hindi'],
    phone: '+91 80 4100 0202 (Demo)',
    insuranceVerified: false,
    insuranceNote: 'Insurance compatibility not verified in demo mode',
    sourceAdapter: 'Practo Adapter (Demo)'
  }
];

export const SAMPLE_LABS: LabListing[] = [
  {
    id: 'lab-sample-1',
    isSample: true,
    name: 'Niramaya Diagnostics (Sample Centre)',
    type: 'Demo Diagnostic Lab',
    city: 'Bengaluru',
    distanceKm: 1.2,
    rating: 4.7,
    homeCollection: true,
    timings: '6:30 AM – 8:30 PM',
    popularPackages: ['CBC + ESR', 'Thyroid Profile', 'HbA1c & Fasting Glucose'],
    phone: '+91 80 4900 1100 (Demo)',
    insuranceVerified: false,
    sourceAdapter: 'Tata 1mg / Lab Adapter (Demo)'
  }
];

export const SAMPLE_MEAL_PLAN: MealPlanDay[] = [
  {
    day: 'Mon',
    breakfast: 'Vegetable Poha with peanuts & lemon',
    lunch: '2 Phulkas, Moong Dal, Bhindi Sabzi, Cucumber Raita',
    dinner: 'Palak Khichdi with 1 tsp ghee'
  },
  {
    day: 'Tue',
    breakfast: '2 Idlis with sambar & coconut chutney',
    lunch: 'Hand-pounded Rice, Rajma, Kachumber Salad',
    dinner: 'Lauki soup + Besan Chilla'
  },
  {
    day: 'Wed',
    breakfast: 'Daliya upma with peas & carrots',
    lunch: '2 Jowar Rotis, Chana Masala, Jeera Chaas',
    dinner: 'Grilled paneer stir-fry with sautéed veggies'
  }
];
