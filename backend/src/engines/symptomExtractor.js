/**
 * Structured Multilingual Symptom Extractor & Conversational NLU (Demo Engine).
 * Supports English, Hinglish/Hindi, Bengali, Tamil, Marathi, Telugu, and Gujarati.
 * Extracts symptoms, severity, duration, associated symptoms, medications,
 * medical history, and red flags without assuming missing information.
 */

const GREETING_WORDS = [
  'hi', 'hello', 'hey', 'namaste', 'namaskar', 'vanakkam', 'nomoshkar',
  'namaskaram', 'kem cho', 'good morning', 'good evening', 'kaise ho', 'kya haal'
];

const SYMPTOM_PATTERNS = [
  {
    canonical: 'Chest pain',
    redFlag: true,
    patterns: [
      'chest pain', 'chest tightness', 'seene mein dard', 'chhati mein dard',
      'सीने में दर्द', 'बुके व्यथा', 'buke byatha', 'nenju vali', 'chhatit dukhne', 'heart pain'
    ]
  },
  {
    canonical: 'Shortness of breath',
    redFlag: true,
    patterns: [
      'shortness of breath', 'difficulty breathing', 'cant breathe', "can't breathe",
      'saans lene mein', 'saans phool', 'सांस फूलना', 'सांस लेने में तकलीफ',
      'shwas', 'moochu thinaral', 'shwas ghenyala', 'breathing problem', 'breathless'
    ]
  },
  {
    canonical: 'Blurred vision',
    redFlag: true,
    patterns: [
      'blurred vision', 'dhundhla', 'nazar kamzor', 'धुंधला दिखना', 'vision loss', 'blurry'
    ]
  },
  {
    canonical: 'Fainting / Loss of consciousness',
    redFlag: true,
    patterns: [
      'fainted', 'unconscious', 'behosh', 'बेहोश', 'blackout', 'passing out'
    ]
  },
  {
    canonical: 'Headache',
    redFlag: false,
    patterns: [
      'headache', 'head ache', 'head pain', 'sar dard', 'sir dard', 'sir mein dard', 'sar mein dard', 'migraine',
      'सिरदर्द', 'सिर दर्द', 'सिर में दर्द', 'सर दर्द', 'सर में दर्द', 'माथा दर्द', 'matha byatha', 'মাথা ব্যথা',
      'thalai vali', 'தலை வலி', 'doke dukhi', 'डोकेदुखी', 'doke dukhat',
      'tala noppi', 'తలనొప్పి', 'mathu dukhe', 'માથું દુખે'
    ]
  },
  {
    canonical: 'Fever',
    redFlag: false,
    patterns: [
      'fever', 'high temperature', 'temperature', 'bukhar', 'bukhaar', 'बुखार',
      'jor', 'জ্বর', 'kaaichal', 'காய்ச்சல்', 'taap', 'ताप',
      'jwaram', 'జ్వరం', 'tav', 'તાવ', 'garam lag'
    ]
  },
  {
    canonical: 'Cold / Runny nose',
    redFlag: false,
    patterns: [
      'cold', 'runny nose', 'blocked nose', 'sardi', 'zukam', 'jukam', 'जुकाम', 'सर्दी',
      'nak band', 'sneezing', 'chheenk', 'thanda', 'jaladosham'
    ]
  },
  {
    canonical: 'Sore throat',
    redFlag: false,
    patterns: [
      'sore throat', 'throat pain', 'gala kharab', 'gale mein dard', 'गले में दर्द',
      'गला खराब', 'gola byatha', 'thondai vali', 'ghasa dukhne', 'throat'
    ]
  },
  {
    canonical: 'Dry cough',
    redFlag: false,
    patterns: [
      'cough', 'khansi', 'khaansi', 'खांसी', 'kashi', 'কাশী',
      'irumal', 'khokla', 'daggu', 'udharas'
    ]
  },
  {
    canonical: 'Body ache',
    redFlag: false,
    patterns: [
      'body ache', 'body pain', 'badan dard', 'ang dukhne', 'बदन दर्द', 'शरीर में दर्द',
      'haath pair dard', 'muscle pain', 'pain all over', 'gaa byatha'
    ]
  },
  {
    canonical: 'Back / Joint pain',
    redFlag: false,
    patterns: [
      'back pain', 'kamar dard', 'कमर दर्द', 'joint pain', 'knee pain', 'ghutne', 'leg pain', 'neck pain'
    ]
  },
  {
    canonical: 'Abdominal discomfort',
    redFlag: false,
    patterns: [
      'stomach pain', 'stomach ache', 'abdominal pain', 'pet dard', 'pet mein dard', 'pet kharab', 'pet dukh',
      'पेट दर्द', 'पेट में दर्द', 'पेट खराब', 'पेट दुख', 'pot dukhi', 'potat dukhat', 'pet byatha', 'vayiru vali', 'kadupu noppi'
    ]
  },
  {
    canonical: 'Loose motions / Diarrhea',
    redFlag: false,
    patterns: [
      'loose motion', 'loose motions', 'diarrhea', 'diarrhoea', 'dast', 'दस्त', 'patla pakhana', 'upset stomach'
    ]
  },
  {
    canonical: 'Acidity / Heartburn',
    redFlag: false,
    patterns: [
      'acidity', 'heartburn', 'gas', 'jalan', 'acid reflux', 'आम्लपित्त', 'khatti dakar', 'bloating'
    ]
  },
  {
    canonical: 'Vomiting / Nausea',
    redFlag: false,
    patterns: [
      'vomiting', 'vomit', 'nausea', 'ulti', 'ji machlana', 'उल्टी', 'bomi', 'vaanthi'
    ]
  },
  {
    canonical: 'Dizziness',
    redFlag: false,
    patterns: [
      'dizzy', 'dizziness', 'chakkar', 'chakar', 'चक्कर', 'ghurni', 'mayakkam', 'lightheaded'
    ]
  },
  {
    canonical: 'Fatigue',
    redFlag: false,
    patterns: [
      'fatigue', 'tired', 'weakness', 'thakan', 'kamzori', 'थकान', 'कमजोरी', 'ashakti', 'low energy'
    ]
  },
  {
    canonical: 'Skin rash / Itching',
    redFlag: false,
    patterns: [
      'rash', 'itching', 'khujli', 'खुजली', 'allergy', 'daane', 'hives', 'skin'
    ]
  },
  {
    canonical: 'Insomnia / Poor sleep',
    redFlag: false,
    patterns: [
      'cant sleep', "can't sleep", 'insomnia', 'neend nahi', 'नींद नहीं', 'sleepless', 'poor sleep'
    ]
  }
];

const SEVERITY_RULES = [
  { level: 'Severe', patterns: ['severe', 'unbearable', 'bahut zyada', 'tez', 'intense', 'ekdum tez', 'बहुत ज्यादा', 'असहनीय', 'khub jast'] },
  { level: 'Moderate', patterns: ['moderate', 'medium', 'theek thak', 'kaafi', 'beech ka', 'मध्यम', 'madhyam'] },
  { level: 'Mild', patterns: ['mild', 'light', 'slight', 'halka', 'thoda', 'thoda halka', 'हल्का', 'थोड़ा', 'kam'] }
];

const DURATION_PATTERNS = [
  { regex: /(\d+)\s*(day|days|din|dina|naal|roj|दिवस)/i, format: (m) => `${m[1]} day(s)` },
  { regex: /(\d+)\s*(hour|hours|ghante|ghanta|तास)/i, format: (m) => `${m[1]} hour(s)` },
  { regex: /(\d+)\s*(week|weeks|hafte|hafta|आठवडा)/i, format: (m) => `${m[1]} week(s)` },
  { regex: /(since yesterday|kal se|kal ratri|yesterday|कल से|netru|kal thi)/i, format: () => 'Since yesterday (~24 hours)' },
  { regex: /(since morning|subah se|aaj subah|today morning|सुबह से|sakali)/i, format: () => 'Since this morning' },
  { regex: /(since tonight|raat se|last night|रात से|ratri)/i, format: () => 'Since last night' }
];

const MEDICATION_PATTERNS = [
  'paracetamol', 'dolo', 'crocin', 'ibuprofen', 'combiflam', 'pan-d', 'pantoprazole',
  'antacid', 'eno', 'digene', 'azithromycin', 'cetirizine', 'aspirin', 'metformin', 'medicine', 'dawai', 'tablet'
];

const HISTORY_PATTERNS = [
  'diabetes', 'sugar', 'hypertension', 'blood pressure', 'bp', 'asthma', 'thyroid', 'migraine', 'heart'
];

const COPY = {
  en: {
    greetingReply: 'Namaste! I am here to help. Please tell me what health concern or symptom you are experiencing today (for example: fever, headache, stomach pain, or cough).',
    generalAck: (txt) => `Thank you for sharing ("${txt}"). Could you tell me if you are feeling pain, fever, weakness, or discomfort—and whether it is mild, moderate, or severe?`,
    askSeverity: (s) => `Got it (${s}). Is the discomfort mild, moderate, or severe?`,
    askDuration: (s) => `Understood. How long have you been experiencing ${s} (for example: since morning, yesterday, or 2 days)?`,
    askAssociated: 'Thank you. Are you also noticing any fever, vomiting, dizziness, or blurred vision?',
    complete: 'Thank you for sharing all details. Your structured symptom summary and safe next steps are ready in Symptom Analysis.'
  },
  hi: {
    greetingReply: 'Namaste! Main aapki madad ke liye hoon. Kripya batayein aapko abhi kya takleef ho rahi hai (jaise bukhar, sir dard, pet dard, ya khansi)?',
    generalAck: (txt) => `Aapki baat samajh aayi ("${txt}"). Kripya batayein kya aapko dard, bukhar ya kamzori mehsoos ho rahi hai, aur yeh halki hai ya zyada tez?`,
    askSeverity: (s) => `Samajh gaya (${s}). Kya yeh takleef halki hai, madhyam hai, ya bahut zyada tez hai?`,
    askDuration: (s) => `Theek hai. Aapko ${s} kab se ho raha hai (jaise aaj subah se, kal se, ya kuch dino se)?`,
    askAssociated: 'Dhanyawad. Kya aapko iske saath fever, vomiting, chakkar ya blurred vision bhi ho raha hai?',
    complete: 'Saari jaankari dene ke liye dhanyawad. Aapka symptom summary aur surakshit salah taiyaar hai.'
  },
  bn: {
    greetingReply: 'Nomoshkar! Ami apnake shahajjo korte achi. Doya kore bolun apnar ki shomossha hocche (jemon jor, matha byatha, ba pet byatha)?',
    generalAck: (txt) => `Bujhlam ("${txt}"). Doya kore bolun eita ki halka naki beshi, ebong kotodin dhore hocche?`,
    askSeverity: (s) => `Bujhlam (${s}). Eita ki halka, majhari, naki khub beshi?`,
    askDuration: (s) => `Thik ache. Apnar ${s} kotodin dhore hocche?`,
    askAssociated: 'Dhonnobad. Er sathe ki jor, bomi, matha ghora ba chokhe jhapsha dekha jacche?',
    complete: 'Tothyo dewar jonno dhonnobad. Apnar symptom summary ebong triage guidance toiri.'
  },
  ta: {
    greetingReply: 'Vanakkam! Naan ungalukku udhava irukkiren. Ungalukku enna siramam irukkiradhu (kaaichal, thalai vali, vayiru vali)?',
    generalAck: (txt) => `Purindhadhu ("${txt}"). Idhu lesaana valiya alladhu adhigamaana valiya, matrum ethanai naalaaga irukkiradhu?`,
    askSeverity: (s) => `Purindhadhu (${s}). Idhu lesaana valiya, midhamaana valiya, alladhu adhigamaana valiya?`,
    askDuration: (s) => `Sari. ${s} ethanai naalaaga alladhu eppodhil irundhu irukkiradhu?`,
    askAssociated: 'Nandri. Idhanudan kaaichal, vaandhi, mayakkam alladhu paarvai mangal irukkiradha?',
    complete: 'Thagavalukku nandri. Ungal symptom summary matrum triage vazhikaattal thayaaraaga ulladhu.'
  },
  mr: {
    greetingReply: 'Namaskar! Mi tumchya madatisathi aahe. Krupaya sanga tumhala kay tras hot aahe (ud. taap, doke dukhi, pot dukhi)?',
    generalAck: (txt) => `Samajle ("${txt}"). Krupaya sanga ha tras halka aahe ki jast, ani kadhi pasun hot aahe?`,
    askSeverity: (s) => `Samajle (${s}). Ha tras halka aahe, madhyam aahe, ki khup jast aahe?`,
    askDuration: (s) => `Thik aahe. Tumhala ${s} kadhi pasun hot aahe?`,
    askAssociated: 'Dhanyawad. Yachyasobat taap, ulti, chakkar kinva dhundhla disne ase kahihi hot aahe ka?',
    complete: 'Mahiti dilyabaddal dhanyawad. Tumcha symptom summary ani triage margadarshan tayar aahe.'
  },
  te: {
    greetingReply: 'Namaskaram! Meeku sahayam cheyadaniki nenu unnanu. Meeku em ibbandi ga undho cheppandi (ud. jwaram, tala noppi, kadupu noppi)?',
    generalAck: (txt) => `Arthamaindi ("${txt}"). Idi teelikapaati da leka ekkuva ga unda, mariyu eppati nundi undi?`,
    askSeverity: (s) => `Arthamaindi (${s}). Idi teelikapaati da, madhyastham ga unda, leka chala ekkuva ga unda?`,
    askDuration: (s) => `Sare. Meeku ${s} eppati nundi undi?`,
    askAssociated: 'Dhanyavaadalu. Deenitho paatu jwaram, vaanthulu, thala thiragadam leda choopu mabbu unda?',
    complete: 'Vivaraalu ichinanduku dhanyavaadalu. Mee symptom summary mariyu triage guidance siddham ga undi.'
  },
  gu: {
    greetingReply: 'Namaste! Hu tamari madad mate chu. Krupaya kaho tamne shu taklif che (jem ke tav, mathu dukhavu, pet dukhavu)?',
    generalAck: (txt) => `Samjhyu ("${txt}"). Aa taklif halki che ke vadhu, ane kyare thi thai rahi che?`,
    askSeverity: (s) => `Samjhyu (${s}). Aa taklif halki che, madhyam che, ke khub vadhu che?`,
    askDuration: (s) => `Barabar. Tamne ${s} kyare thi thai rahyu che?`,
    askAssociated: 'Aabhar. Aa sathe tamne tav, ulti, chakkar ke jhankhu dekhavu evu kai thay che?',
    complete: 'Mahiti aapva badal aabhar. Tamaru symptom summary ane triage margadarshan taiyaar che.'
  }
};

export function extractSymptomsFromText(text = '', previousContext = {}, language = 'en') {
  const cleanText = text.trim();
  const lower = cleanText.toLowerCase();
  const langCopy = COPY[language] || COPY.en;

  const detectedSymptoms = new Set(previousContext.symptoms || []);
  const detectedRedFlags = new Set(previousContext.redFlags || []);

  for (const item of SYMPTOM_PATTERNS) {
    if (item.patterns.some((p) => lower.includes(p.toLowerCase()))) {
      detectedSymptoms.add(item.canonical);
      if (item.redFlag) {
        detectedRedFlags.add(item.canonical);
      }
    }
  }

  let severity = previousContext.severity || null;
  for (const rule of SEVERITY_RULES) {
    if (rule.patterns.some((p) => lower.includes(p.toLowerCase()))) {
      severity = rule.level;
      break;
    }
  }

  let duration = previousContext.duration || null;
  for (const dp of DURATION_PATTERNS) {
    const match = cleanText.match(dp.regex);
    if (match) {
      duration = dp.format(match);
      break;
    }
  }

  const existingMedications = new Set(previousContext.existingMedications || []);
  for (const med of MEDICATION_PATTERNS) {
    if (lower.includes(med)) {
      existingMedications.add(med.charAt(0).toUpperCase() + med.slice(1));
    }
  }

  const medicalHistory = new Set(previousContext.medicalHistory || []);
  for (const hist of HISTORY_PATTERNS) {
    if (lower.includes(hist)) {
      medicalHistory.add(hist.charAt(0).toUpperCase() + hist.slice(1));
    }
  }

  const isGreetingOnly =
    detectedSymptoms.size === 0 &&
    GREETING_WORDS.some((g) => lower === g || lower.startsWith(`${g} `) || lower.endsWith(` ${g}`));

  const deniedAssociated =
    lower.includes('no fever') ||
    lower.includes('nahi') ||
    lower.includes('none') ||
    lower.includes('nothing else') ||
    lower.includes('illai') ||
    lower.includes('naa');

  const symptomsList = Array.from(detectedSymptoms);
  const primarySymptom = symptomsList[0] || null;
  const associatedSymptoms = symptomsList.slice(1);

  const missingFields = [];
  if (symptomsList.length === 0) missingFields.push('symptom');
  if (!severity) missingFields.push('severity');
  if (!duration) missingFields.push('duration');
  if (associatedSymptoms.length === 0 && !deniedAssociated && !previousContext.askedAssociated) {
    missingFields.push('associatedSymptoms');
  }

  let assistantReply = langCopy.complete;
  let nextAskedAssociated = Boolean(previousContext.askedAssociated);

  if (detectedRedFlags.size > 0) {
    assistantReply =
      language === 'hi'
        ? 'Chetavni: Aapke lakshan gambhir ho sakte hain. Kripya turant nazdiki hospital ya emergency seva (112 / 108) se sampark karein.'
        : 'Important: You mentioned a potential warning sign. Please seek immediate medical attention or call emergency services (112 / 108) right away.';
  } else if (isGreetingOnly) {
    assistantReply = langCopy.greetingReply;
  } else if (symptomsList.length === 0) {
    assistantReply = langCopy.generalAck(cleanText.slice(0, 60));
  } else if (!severity) {
    assistantReply = langCopy.askSeverity(primarySymptom);
  } else if (!duration) {
    assistantReply = langCopy.askDuration(primarySymptom);
  } else if (missingFields.includes('associatedSymptoms')) {
    assistantReply = langCopy.askAssociated;
    nextAskedAssociated = true;
  }

  return {
    extracted: {
      primarySymptom,
      symptoms: symptomsList,
      severity,
      duration,
      associatedSymptoms,
      existingMedications: Array.from(existingMedications),
      medicalHistory: Array.from(medicalHistory),
      redFlags: Array.from(detectedRedFlags),
      askedAssociated: nextAskedAssociated
    },
    missingFields,
    assistantReply,
    isComplete: missingFields.length === 0 || detectedRedFlags.size > 0
  };
}
