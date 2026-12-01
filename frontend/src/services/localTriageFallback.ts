import { ExtractedSymptoms, LanguageCode, TriageResult } from '../types/health';

/**
 * Client-side conservative triage & symptom extraction fallback.
 * Used automatically when the app is offline (PWA mode) or if the local backend is unreachable.
 * Never claims cloud AI connectivity when offline.
 */

const SYMPTOMS_MAP: { name: string; redFlag: boolean; keywords: string[] }[] = [
  { name: 'Chest pain', redFlag: true, keywords: ['chest pain', 'seene mein dard', 'chhati mein dard', 'buke byatha', 'nenju vali'] },
  { name: 'Shortness of breath', redFlag: true, keywords: ['shortness of breath', 'difficulty breathing', 'saans', 'moochu'] },
  { name: 'Blurred vision', redFlag: true, keywords: ['blurred vision', 'dhundhla', 'jhapsha'] },
  { name: 'Headache', redFlag: false, keywords: ['headache', 'sar dard', 'sir dard', 'sir mein dard', 'सिर दर्द', 'सिर में दर्द', 'सिरदर्द', 'matha byatha', 'thalai vali', 'doke', 'tala noppi', 'mathu'] },
  { name: 'Fever', redFlag: false, keywords: ['fever', 'bukhar', 'बुखार', 'jor', 'kaaichal', 'taap', 'jwaram', 'tav'] },
  { name: 'Cold / Runny nose', redFlag: false, keywords: ['cold', 'sardi', 'zukam', 'सर्दी', 'जुकाम', 'runny nose'] },
  { name: 'Sore throat', redFlag: false, keywords: ['sore throat', 'throat pain', 'gala', 'गले', 'thondai', 'ghasa'] },
  { name: 'Dry cough', redFlag: false, keywords: ['cough', 'khansi', 'खांसी', 'kashi', 'irumal', 'khokla'] },
  { name: 'Body ache', redFlag: false, keywords: ['body pain', 'body ache', 'badan dard', 'बदन दर्द', 'दर्द'] },
  { name: 'Abdominal discomfort', redFlag: false, keywords: ['stomach', 'abdominal', 'pet dard', 'pet mein dard', 'पेट दर्द', 'पेट में दर्द', 'potat', 'vayiru'] },
  { name: 'Acidity / Heartburn', redFlag: false, keywords: ['acidity', 'heartburn', 'gas', 'jalan', 'गैस'] },
  { name: 'Vomiting / Nausea', redFlag: false, keywords: ['vomit', 'vomiting', 'nausea', 'ulti', 'उल्टी'] },
  { name: 'Dizziness', redFlag: false, keywords: ['dizzy', 'dizziness', 'chakkar', 'चक्कर'] },
  { name: 'Fatigue', redFlag: false, keywords: ['fatigue', 'tired', 'weakness', 'thakan', 'kamzori', 'थकान', 'कमजोरी'] }
];

export function offlineAnalyzeConversation(
  text: string,
  prev: Partial<ExtractedSymptoms> = {},
  language: LanguageCode = 'en'
): {
  extracted: ExtractedSymptoms;
  assistantReply: string;
  triage: TriageResult;
  isComplete: boolean;
} {
  const lower = text.toLowerCase();
  const symptomsSet = new Set<string>(prev.symptoms || []);
  const redFlagSet = new Set<string>(prev.redFlags || []);

  for (const item of SYMPTOMS_MAP) {
    if (item.keywords.some((k) => lower.includes(k))) {
      symptomsSet.add(item.name);
      if (item.redFlag) redFlagSet.add(item.name);
    }
  }

  let severity: ExtractedSymptoms['severity'] = prev.severity || null;
  if (['severe', 'bahut zyada', 'tez', 'unbearable'].some((k) => lower.includes(k))) severity = 'Severe';
  else if (['moderate', 'medium', 'theek thak'].some((k) => lower.includes(k))) severity = 'Moderate';
  else if (['mild', 'halka', 'thoda', 'slight', 'light'].some((k) => lower.includes(k))) severity = 'Mild';

  let duration: string | null = prev.duration || null;
  if (lower.includes('kal se') || lower.includes('yesterday')) duration = 'Since yesterday (~24 hours)';
  else if (lower.includes('subah se') || lower.includes('morning')) duration = 'Since this morning';
  else {
    const match = text.match(/(\d+)\s*(day|days|din|hour|hours|week|weeks)/i);
    if (match) duration = `${match[1]} ${match[2]}`;
  }

  const symptoms = Array.from(symptomsSet);
  const redFlags = Array.from(redFlagSet);
  const primarySymptom = symptoms[0] || null;

  let assistantReply = '';
  let isComplete = false;

  if (redFlags.length > 0 || severity === 'Severe') {
    assistantReply =
      language === 'hi'
        ? 'Chetavni: Aapke lakshan gambhir ho sakte hain. Kripya turant nazdiki hospital ya emergency seva (112 / 108) se sampark karein.'
        : 'Important: A potential warning sign was detected. Please seek immediate medical attention or call 112 / 108.';
    isComplete = true;
  } else if (symptoms.length === 0) {
    const snippet = text.trim().slice(0, 45);
    assistantReply =
      language === 'hi'
        ? `Maine aapki baat suni ("${snippet}"). Kripya batayein ki sharir ke kis hisse mein takleef hai, ya aapko diet, neend ya bukhar par salah chahiye?`
        : `I hear you ("${snippet}"). Could you share which part of your body feels uncomfortable, or if you want advice on diet, sleep, or a symptom?`;
  } else if (!severity) {
    assistantReply =
      language === 'hi'
        ? `Samajh gaya (${primarySymptom}). Kya takleef halki hai, madhyam hai, ya bahut zyada?`
        : `Got it (${primarySymptom}). Is it mild, moderate, or severe?`;
  } else if (!duration) {
    assistantReply =
      language === 'hi'
        ? `Theek hai. Aapko ${primarySymptom} kab se ho raha hai?`
        : `Understood. How long have you had ${primarySymptom}?`;
  } else if (!prev.askedAssociated && symptoms.length < 2 && !lower.includes('no') && !lower.includes('nahi')) {
    assistantReply =
      language === 'hi'
        ? 'Okay. Kya aapko fever, vomiting ya blurred vision bhi ho raha hai?'
        : 'Thank you. Are you also experiencing any fever, vomiting, or blurred vision?';
  } else {
    assistantReply =
      language === 'hi'
        ? 'Dhanyawad. Aapka symptom summary aur triage guidance taiyaar hai.'
        : 'Thank you. Your structured symptom summary and triage guidance are ready.';
    isComplete = true;
  }

  const extracted: ExtractedSymptoms = {
    primarySymptom,
    symptoms,
    severity,
    duration,
    associatedSymptoms: symptoms.slice(1),
    existingMedications: prev.existingMedications || [],
    medicalHistory: prev.medicalHistory || [],
    redFlags,
    askedAssociated: prev.askedAssociated || assistantReply.includes('fever')
  };

  const category =
    redFlags.length > 0 || severity === 'Severe'
      ? 'RED'
      : severity === 'Moderate' || !severity || !duration || symptoms.length >= 2 || symptoms.includes('Fever')
      ? 'AMBER'
      : 'GREEN';

  const triage: TriageResult = {
    category,
    label:
      category === 'RED'
        ? 'Urgent Medical Attention Recommended'
        : category === 'AMBER'
        ? 'Medical Consultation Recommended'
        : 'Self-Care Information & Monitoring',
    confidenceIndicator:
      category === 'RED'
        ? 'High Urgency Escalation (Offline Conservative Rule)'
        : category === 'AMBER'
        ? 'Conservative Escalation — Clinician Review Advised'
        : 'Low-Urgency Pattern (Monitor Closely)',
    summary:
      category === 'RED'
        ? 'Warning signs detected. Seek urgent medical care immediately.'
        : category === 'AMBER'
        ? 'Consult a qualified physician to evaluate these symptoms.'
        : 'Mild, short-duration symptoms without red flags. Rest, hydrate, and monitor.',
    emergencyContacts:
      category === 'RED'
        ? [
            { label: 'National Emergency (India)', number: '112' },
            { label: 'Ambulance', number: '108' }
          ]
        : null,
    nextSteps:
      category === 'RED'
        ? ['Call 112 or 108 immediately.', 'Visit the nearest emergency department.']
        : category === 'AMBER'
        ? ['Book a General Physician consultation within 24 hours.', 'Monitor for worsening symptoms.']
        : ['Rest and hydrate with water or ORS.', 'Seek care if symptoms persist beyond 48 hours.'],
    selfCareGuidance:
      category === 'RED'
        ? null
        : {
            hydration: 'Drink 8–10 glasses of water or ORS.',
            rest: 'Rest in a calm environment and avoid screen strain.',
            diet: 'Prefer light home-cooked meals like khichdi and dal-rice.'
          },
    otcReference:
      category === 'RED'
        ? null
        : {
            note: 'Clinician-reviewed reference only (not a prescription):',
            guidance: 'Commonly used OTC references (like Paracetamol for mild fever/headache, or WHO ORS for hydration) should be confirmed with a pharmacist or doctor.'
          },
    otcOptions:
      category === 'RED'
        ? []
        : symptoms.some((s) => ['Fever', 'Headache', 'Body ache'].includes(s))
        ? [
            {
              name: 'Paracetamol (Acetaminophen)',
              usedFor: 'Common OTC reference for mild fever, headache, or body ache.',
              caution: 'Confirm standard label dose with pharmacist/doctor; avoid if liver disease.'
            }
          ]
        : [],
    suggestedLabTests:
      category === 'RED'
        ? []
        : symptoms.includes('Fever')
        ? [{ testName: 'CBC + Fever Panel (Malaria / Dengue / Typhoid)', reason: 'Often considered if fever lasts >48 hours.' }]
        : [],
    contraindicationWarnings: ['Do not self-medicate with antibiotics or unverified combinations.'],
    icd10References: symptoms.map((s) => ({
      symptom: s,
      code: s === 'Headache' ? 'R51.9' : s === 'Fever' ? 'R50.9' : 'R69',
      label: `${s} (ICD-10 Reference)`
    })),
    disclaimer:
      'This AI companion provides informational guidance and does not replace a qualified healthcare professional.'
  };

  return { extracted, assistantReply, triage, isComplete };
}
