import { mapSymptomsToIcd10 } from './icd10Reference.js';

/**
 * Transparent, Conservative Rule-Based Demo Triage Engine.
 * Includes clinician-reviewed general OTC reference options (non-prescriptive)
 * and suggested lab tests for doctor consideration.
 */

function buildOtcAndLabSuggestions(symptoms = []) {
  const otcOptions = [];
  const suggestedLabTests = [];
  const seenOtc = new Set();
  const seenLabs = new Set();

  const addOtc = (name, usedFor, caution) => {
    if (seenOtc.has(name)) return;
    seenOtc.add(name);
    otcOptions.push({ name, usedFor, caution });
  };

  const addLab = (testName, reason) => {
    if (seenLabs.has(testName)) return;
    seenLabs.add(testName);
    suggestedLabTests.push({ testName, reason });
  };

  if (symptoms.some((s) => ['Fever', 'Headache', 'Body ache', 'Back / Joint pain', 'Sore throat'].includes(s))) {
    addOtc(
      'Paracetamol (Acetaminophen)',
      'Commonly used OTC reference for mild-to-moderate fever, headache, or body ache.',
      'Confirm standard label dose with a pharmacist/doctor. Avoid exceeding daily limits or combining with other paracetamol cold tablets; avoid if liver disease.'
    );
  }

  if (symptoms.some((s) => ['Acidity / Heartburn', 'Abdominal discomfort'].includes(s))) {
    addOtc(
      'Antacid Gel / Chewable (e.g., Magnesium/Aluminium Hydroxide)',
      'General OTC reference for temporary acidity or heartburn relief.',
      'Avoid if you have kidney disease; consult a doctor if stomach pain is severe or persistent.'
    );
  }

  if (symptoms.some((s) => ['Loose motions / Diarrhea', 'Vomiting / Nausea', 'Dizziness', 'Fatigue'].includes(s))) {
    addOtc(
      'WHO-formula ORS (Oral Rehydration Salts)',
      'First-line hydration reference to replace lost water and electrolytes.',
      'Sip slowly in small amounts; seek urgent care if unable to keep fluids down.'
    );
  }

  if (symptoms.some((s) => ['Cold / Runny nose', 'Dry cough', 'Sore throat'].includes(s))) {
    addOtc(
      'Saline Nasal Spray / Warm Salt-Water Gargle',
      'Safe, non-drowsy comfort reference for nasal congestion and throat irritation.',
      'Check with a pharmacist before using decongestant syrups if you have high BP.'
    );
  }

  // Suggested Lab Tests (For clinician consideration — never auto-ordered)
  if (symptoms.includes('Fever')) {
    addLab('CBC (Complete Blood Count) + ESR', 'Helps a doctor check for infection or inflammation.');
    addLab('Fever Panel (Malaria / Dengue / Typhoid)', 'Often considered if fever persists beyond 48 hours.');
  }
  if (symptoms.some((s) => ['Fatigue', 'Dizziness', 'Body ache'].includes(s))) {
    addLab('CBC, Vitamin B12 & Vitamin D', 'Evaluates common nutritional causes of tiredness and body ache.');
    addLab('Thyroid Profile (TSH) & Fasting Blood Glucose', 'Rules out metabolic causes of persistent fatigue.');
  }
  if (symptoms.some((s) => ['Abdominal discomfort', 'Loose motions / Diarrhea', 'Vomiting / Nausea'].includes(s))) {
    addLab('Stool Routine / LFT (Liver Function Test)', 'Considered by clinicians if digestive symptoms persist.');
  }
  if (symptoms.includes('Headache')) {
    addLab('Blood Pressure Check & Hemoglobin', 'Basic screening to rule out BP or anemia-related headaches.');
  }

  return { otcOptions, suggestedLabTests };
}

export function evaluateTriage({
  symptoms = [],
  severity = null,
  duration = null,
  redFlags = [],
  existingMedications = [],
  medicalHistory = []
}) {
  const icd10References = mapSymptomsToIcd10(symptoms);
  const { otcOptions, suggestedLabTests } = buildOtcAndLabSuggestions(symptoms);
  const disclaimer =
    'This AI companion provides informational guidance and does not replace a qualified healthcare professional. OTC references are not prescriptions.';

  // 1. RED — Immediate emergency escalation
  if (
    redFlags.length > 0 ||
    symptoms.includes('Chest pain') ||
    symptoms.includes('Shortness of breath') ||
    symptoms.includes('Fainting / Loss of consciousness') ||
    symptoms.includes('Blurred vision') ||
    severity === 'Severe'
  ) {
    return {
      category: 'RED',
      label: 'Urgent Medical Attention Recommended',
      confidenceIndicator: 'High Urgency Escalation (Conservative Safety Rule)',
      summary:
        'Potential warning signs or severe symptoms were detected. Do not wait—seek urgent in-person medical evaluation immediately.',
      emergencyContacts: [
        { label: 'National Emergency Helpline (India)', number: '112' },
        { label: 'Ambulance / Medical Emergency', number: '108' },
        { label: 'National Health Helpline', number: '104' }
      ],
      nextSteps: [
        'Visit the nearest hospital emergency department immediately or call 112 / 108.',
        'Do not drive yourself if you feel dizzy, faint, or short of breath.',
        'Keep a list of your current medications and medical conditions ready for the emergency team.'
      ],
      selfCareGuidance: null,
      otcReference: null,
      otcOptions: [],
      suggestedLabTests: [],
      contraindicationWarnings: [
        'Do not take unprescribed painkillers or sedatives before emergency evaluation.'
      ],
      icd10References,
      disclaimer
    };
  }

  const durationStr = (duration || '').toLowerCase();
  const isPersistent =
    durationStr.includes('week') ||
    /([3-9]|\d{2,})\s*day/.test(durationStr) ||
    durationStr.includes('2 day');

  // 2. AMBER — Medical consultation recommended
  if (
    severity === 'Moderate' ||
    !severity ||
    !duration ||
    isPersistent ||
    symptoms.length >= 2 ||
    symptoms.includes('Fever') ||
    symptoms.includes('Vomiting / Nausea') ||
    symptoms.includes('Dizziness') ||
    medicalHistory.length > 0
  ) {
    const reasons = [];
    if (!severity || !duration) reasons.push('Symptom severity or duration is still incomplete (escalating conservatively).');
    if (isPersistent) reasons.push('Symptoms have persisted beyond 48 hours.');
    if (symptoms.length >= 2) reasons.push('Multiple concurrent symptoms reported.');
    if (medicalHistory.length > 0) reasons.push(`Existing medical history noted (${medicalHistory.join(', ')}).`);

    return {
      category: 'AMBER',
      label: 'Medical Consultation Recommended',
      confidenceIndicator: 'Moderate Uncertainty — Clinician Review Advised',
      summary:
        reasons.length > 0
          ? reasons.join(' ')
          : 'Your symptoms warrant evaluation by a qualified General Physician to confirm the underlying cause.',
      emergencyContacts: null,
      nextSteps: [
        'Schedule an in-person or tele-consultation with a General Physician within 24 hours.',
        'A clinician may consider the diagnostic lab tests listed below based on physical examination.',
        'Monitor your temperature and hydration; escalate to RED / emergency care if breathing difficulty or severe pain develops.'
      ],
      selfCareGuidance: {
        hydration: 'Sip clean water, ORS, or clear coconut water regularly.',
        rest: 'Prioritize rest and avoid strenuous physical exertion.',
        diet: 'Prefer warm, light, freshly cooked home food (khichdi, dal-rice, soup).'
      },
      otcReference: {
        note: 'Clinician-reviewed general OTC reference only (confirm dose with pharmacist/doctor):',
        guidance:
          otcOptions.length > 0
            ? otcOptions.map((o) => `${o.name}: ${o.usedFor}`).join(' ')
            : 'Consult a pharmacist or physician before taking any over-the-counter medication.'
      },
      otcOptions,
      suggestedLabTests,
      contraindicationWarnings: [
        'Avoid NSAIDs (like ibuprofen) if you have a history of acidity/ulcers, kidney disease, dehydration, or suspected dengue.',
        existingMedications.length > 0
          ? `Check for drug interactions with your reported medication(s): ${existingMedications.join(', ')}.`
          : 'Always verify active ingredients to avoid accidental double-dosing across combination cold/fever tablets.'
      ],
      icd10References,
      disclaimer
    };
  }

  // 3. GREEN — Self-care information
  return {
    category: 'GREEN',
    label: 'Self-Care Information & Monitoring',
    confidenceIndicator: 'Low-Urgency Pattern (Monitor Closely)',
    summary:
      'Based on the mild, short-duration symptoms you described without red flags, supportive home care and monitoring are appropriate.',
    emergencyContacts: null,
    nextSteps: [
      'Continue supportive self-care for 24–48 hours and log any changes in your Health Notebook.',
      'Seek medical attention if symptoms worsen, fail to improve after 48 hours, or if fever/vomiting develops.'
    ],
    selfCareGuidance: {
      hydration: 'Drink 8–10 glasses of water, nimbu pani (low sugar), or ORS through the day.',
      rest: 'Take adequate rest, reduce bright screen exposure, and aim for 7–8 hours of sleep.',
      diet: 'Eat light, balanced Indian meals (moong dal khichdi, steamed vegetables, curd); avoid very oily or spicy foods.'
    },
    otcReference: {
      note: 'Clinician-reviewed general OTC reference (confirm with pharmacist/doctor):',
      guidance:
        otcOptions.length > 0
          ? otcOptions.map((o) => `${o.name}: ${o.usedFor}`).join(' ')
          : 'Non-pharmacological measures (rest, hydration, warm salt-water gargles) are preferred first.'
    },
    otcOptions,
    suggestedLabTests,
    contraindicationWarnings: [
      'Do not self-medicate with antibiotics.',
      'Seek immediate care if any new warning signs appear (severe pain, high fever, dizziness, or breathlessness).'
    ],
    icd10References,
    disclaimer
  };
}
