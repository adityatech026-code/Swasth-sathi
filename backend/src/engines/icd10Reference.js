/**
 * ICD-10 Terminology Reference Mapper (Demo / Informational Only).
 * IMPORTANT: This is NOT a certified medical knowledge graph or diagnostic engine.
 * It maps user-reported symptom terms to standard ICD-10 reference codes for
 * structured health notebook organization and clinician communication.
 */
export const ICD10_REFERENCE_MAP = {
  Headache: {
    code: 'R51.9',
    label: 'Headache, unspecified',
    possibleExplanations: [
      'Tension-type headache (often linked to stress, posture, or screen strain)',
      'Dehydration or skipped meals',
      'Viral prodrome or sinus congestion'
    ],
    uncertaintyNote:
      'Headache has many benign and serious causes; duration, severity, and red-flag symptoms determine urgency.'
  },
  Fever: {
    code: 'R50.9',
    label: 'Fever, unspecified',
    possibleExplanations: [
      'Common viral upper respiratory infection',
      'Seasonal vector-borne or bacterial infection (requires clinician evaluation if persistent)',
      'Post-vaccination or inflammatory response'
    ],
    uncertaintyNote:
      'A fever alone cannot distinguish viral from bacterial or tropical infections without clinical examination.'
  },
  'Sore throat': {
    code: 'J02.9',
    label: 'Acute pharyngitis, unspecified',
    possibleExplanations: [
      'Viral pharyngitis or common cold',
      'Dry air, pollution, or vocal strain',
      'Streptococcal throat infection (requires clinician swab/exam if severe or with high fever)'
    ],
    uncertaintyNote: 'Visual throat exam by a doctor is needed if accompanied by high fever or difficulty swallowing.'
  },
  'Dry cough': {
    code: 'R05.9',
    label: 'Cough, unspecified',
    possibleExplanations: [
      'Post-viral airway irritation',
      'Allergic rhinitis or air quality sensitivity',
      'Gastroesophageal reflux irritation'
    ],
    uncertaintyNote: 'Cough lasting >7 days or with breathlessness requires medical assessment.'
  },
  'Abdominal discomfort': {
    code: 'R10.9',
    label: 'Unspecified abdominal pain',
    possibleExplanations: [
      'Gastritis or acid reflux',
      'Mild dietary indigestion or gas',
      'Gastroenteritis (if paired with loose stools or nausea)'
    ],
    uncertaintyNote: 'Localized severe pain (especially lower right) or persistent vomiting requires urgent care.'
  },
  'Acidity / Heartburn': {
    code: 'K21.9',
    label: 'Gastro-esophageal reflux disease without esophagitis',
    possibleExplanations: [
      'Acid reflux after spicy, oily, or late meals',
      'Irregular meal timings or high caffeine intake'
    ],
    uncertaintyNote: 'Chest-area burning can occasionally mimic cardiac symptoms; escalate if radiating or with sweating.'
  },
  Dizziness: {
    code: 'R42',
    label: 'Dizziness and giddiness',
    possibleExplanations: [
      'Mild dehydration or low blood sugar',
      'Orthostatic drop in blood pressure',
      'Inner ear (vestibular) disturbance'
    ],
    uncertaintyNote: 'Dizziness with fainting, slurred speech, or weakness is an emergency.'
  },
  Fatigue: {
    code: 'R53.83',
    label: 'Other fatigue',
    possibleExplanations: [
      'Inadequate sleep or overwork',
      'Mild dehydration or nutritional gaps (e.g., iron, Vitamin B12/D)',
      'Recovery phase after an infection'
    ],
    uncertaintyNote: 'Persistent fatigue (>2 weeks) warrants basic blood work advised by a physician.'
  },
  'Chest pain': {
    code: 'R07.9',
    label: 'Chest pain, unspecified',
    possibleExplanations: [
      'Requires immediate medical rule-out of cardiac or pulmonary causes'
    ],
    uncertaintyNote: 'Chest pain is treated conservatively as a potential emergency.'
  },
  'Shortness of breath': {
    code: 'R06.02',
    label: 'Shortness of breath',
    possibleExplanations: [
      'Requires immediate medical evaluation of airway, lungs, and heart'
    ],
    uncertaintyNote: 'Difficulty breathing is treated conservatively as an urgent warning sign.'
  },
  'Body ache': {
    code: 'M79.1',
    label: 'Myalgia (Muscle / Body ache)',
    possibleExplanations: [
      'Viral fever prodrome or seasonal flu',
      'Physical exertion, dehydration, or electrolyte imbalance',
      'Vitamin D or B12 deficiency if chronic'
    ],
    uncertaintyNote: 'Body ache with high fever or rash requires medical checkup.'
  },
  'Cold / Runny nose': {
    code: 'J00',
    label: 'Acute nasopharyngitis (Common cold)',
    possibleExplanations: [
      'Viral upper respiratory infection',
      'Allergic rhinitis (dust, weather change, pollen)'
    ],
    uncertaintyNote: 'Usually self-limiting in 3–5 days; escalate if breathing difficulty or high fever occurs.'
  },
  'Loose motions / Diarrhea': {
    code: 'A09',
    label: 'Infectious gastroenteritis and colitis, unspecified',
    possibleExplanations: [
      'Food or water-borne stomach infection',
      'Dietary intolerance or mild viral gastroenteritis'
    ],
    uncertaintyNote: 'Focus on ORS hydration; seek urgent care if blood in stool, high fever, or severe dehydration occurs.'
  },
  'Back / Joint pain': {
    code: 'M54.9',
    label: 'Dorsalgia / Joint discomfort, unspecified',
    possibleExplanations: [
      'Posture strain or muscle spasm',
      'Mild joint inflammation or overuse'
    ],
    uncertaintyNote: 'Back pain with numbness, leg weakness, or trauma needs prompt medical review.'
  },
  'Skin rash / Itching': {
    code: 'R21',
    label: 'Rash and other nonspecific skin eruption',
    possibleExplanations: [
      'Contact allergy, heat rash, or insect bite',
      'Fungal or viral skin irritation'
    ],
    uncertaintyNote: 'Seek urgent care if rash spreads rapidly with swelling of lips/face or breathing trouble.'
  },
  'Insomnia / Poor sleep': {
    code: 'G47.00',
    label: 'Insomnia, unspecified',
    possibleExplanations: [
      'Stress, irregular sleep schedule, or late screen use',
      'Late caffeine or heavy dinner'
    ],
    uncertaintyNote: 'Persistent sleep loss (>2 weeks) benefits from lifestyle & clinician review.'
  }
};

export function mapSymptomsToIcd10(symptoms = []) {
  return symptoms.map((symptom) => {
    const ref = ICD10_REFERENCE_MAP[symptom];
    if (!ref) {
      return {
        symptom,
        code: 'R69',
        label: `${symptom} (General ICD-10 Reference)`,
        possibleExplanations: ['Requires clinician context to narrow down possible causes.'],
        uncertaintyNote: 'Reference label only — not a confirmed diagnosis.'
      };
    }
    return {
      symptom,
      ...ref
    };
  });
}
