/**
 * Conversational AI Responder (ChatGPT-style local NLU + Knowledge Responses).
 * Handles multi-turn health conversations, diet/lifestyle questions, symptom follow-ups,
 * and Devanagari / Hinglish / regional phrases without ever repeating robotic prompts.
 */

const TOPIC_RESPONSES = [
  {
    match: ['thank', 'thanks', 'dhanyawad', 'shukriya', 'धन्यवाद', 'शुक्रिया', 'ok', 'okay', 'theek hai', 'ठीक है', 'acha', 'अच्छा'],
    hi: 'Aapka swagat hai! Agar aap chahein toh is jaankari ko apne Health Notebook mein save kar sakte hain. Koi aur sawaal ho toh zaroor poochein.',
    en: 'You are very welcome! You can save this check-in to your Health Notebook anytime. Feel free to ask if you have any other health questions.'
  },
  {
    match: ['kya khaye', 'kya khana', 'diet', 'food', 'khana', 'खाना', 'क्या खाएं', 'भोजन', 'eat'],
    hi: 'Halka aur ghar ka bana taaza khana sabse achha rehta hai—jaise moong dal khichdi, daliya, lauki/tori ki sabzi, dahi, aur garam paani ya nariyal paani. Bahut zyada tala-bhuna, teekha aur bahar ka khana abhi avoid karein.',
    en: 'Light, freshly cooked home food works best—such as moong dal khichdi, vegetable soup, curd rice, and plenty of water or coconut water. Try to avoid very oily, spicy, or outside food for a couple of days.'
  },
  {
    match: ['dawai', 'medicine', 'tablet', 'goli', 'दवाई', 'दवा', 'गोली', 'paracetamol', 'dolo', 'medician'],
    hi: 'Aam taur par halke bukhar, sir dard ya badan dard mein log doctor ya pharmacist ki salah se Paracetamol (jaise Dolo/Crocin — label ke anusaar) lete hain, aur acidity mein Antacid ya kamzori/dast mein ORS. Dhyaan rahe: khali pet painkiller aur bina doctor ke antibiotic na lein.',
    en: 'For general mild fever, headache, or body ache, Paracetamol is a commonly used OTC reference (always confirm standard label dose with a pharmacist/doctor and avoid if you have liver issues). For acidity, an Antacid may help, and for weakness/loose motions, WHO ORS is best. Never take unprescribed antibiotics.'
  },
  {
    match: ['test', 'lab', 'blood', 'जांच', 'टेस्ट', 'ब्लड', 'report'],
    hi: 'Agar bukhar 2 din se zyada rahe toh doctor CBC aur Fever Panel (Malaria/Dengue/Typhoid) ki salah de sakte hain. Kamzori ya thakan mein CBC, Thyroid (TSH), Vitamin B12/D aur Blood Sugar test upyogi ho sakte hain.',
    en: 'Depending on symptoms, a doctor may consider tests like CBC & Fever Panel (for persistent fever), or CBC, Thyroid (TSH), Vitamin B12/D & Fasting Glucose (for fatigue/dizziness). You can view specific lab suggestions in the Symptom Analysis tab.'
  },
  {
    match: ['paani', 'water', 'hydration', 'ors', 'पानी', 'प्यास'],
    hi: 'Din bhar mein kam se kam 8–10 gilaas saaf paani, nimbu paani (kam cheeni), chaas ya ORS thoda-thoda karke peete rahein. Agar kamzori ya chakkar aa rahe hain toh ORS bahut madadgar hota hai.',
    en: 'Aim to sip 8–10 glasses of clean water through the day, along with ORS, nimbu pani, or buttermilk (chaas) if you feel weak or dehydrated.'
  },
  {
    match: ['neend', 'sleep', 'sone', 'नींद', 'सोना', 'insomnia'],
    hi: 'Achhi neend ke liye sone se 45 minute pehle phone/TV band kar dein, kamre ki light halki rakhein, aur roz ek hi samay par sone ki aadat banayein. Gunguna doodh ya haldi-doodh bhi aaram de sakta hai.',
    en: 'For better sleep, dim screens 45 minutes before bed, keep your room cool and quiet, and stick to a consistent bedtime. A cup of warm milk or chamomile tea can also help you unwind.'
  },
  {
    match: ['tabiyat', 'bimar', 'sick', 'unwell', 'theek nahi', 'तबीयत', 'बीमार', 'ठीक नहीं', 'अच्छा नहीं'],
    hi: 'Yeh sunkar bura laga ki aapki tabiyat theek nahi hai. Mujhe thoda aur batayein—kya aapko bukhar, sir dard, pet mein takleef, ya kamzori mehsoos ho rahi hai?',
    en: 'I am sorry to hear you are not feeling well. Tell me a little more—are you having fever, pain, stomach discomfort, or weakness?'
  }
];

export function generateConversationalReply({
  text,
  extracted,
  triage,
  language = 'en',
  missingFields = []
}) {
  const lower = text.toLowerCase();
  const isHindi = language === 'hi';

  // 1. Emergency RED escalation always takes top priority
  if (triage?.category === 'RED') {
    return isHindi
      ? 'Yeh lakshan gambhir ho sakte hain. Kripya der na karein—turant nazdiki hospital ke emergency ward mein jayein ya 112 / 108 par call karein.'
      : 'These symptoms could be serious. Please do not wait—visit the nearest hospital emergency department immediately or call 112 / 108.';
  }

  // 2. Check if the user asked a direct conversational question (diet, medicine, water, sleep, thanks)
  for (const topic of TOPIC_RESPONSES) {
    if (topic.match.some((kw) => lower.includes(kw))) {
      return isHindi ? topic.hi : topic.en;
    }
  }

  // 3. If symptoms were detected, respond naturally like ChatGPT with empathy + practical comfort tip + 1 follow-up
  if (extracted.symptoms.length > 0) {
    const primary = extracted.primarySymptom;
    const hasSeverity = Boolean(extracted.severity);
    const hasDuration = Boolean(extracted.duration);

    if (!hasSeverity) {
      return isHindi
        ? `Samajh gaya, aapko ${primary} ki takleef hai. Aaram karein aur paani peete rahein. Kya yeh dard/takleef halki hai, madhyam hai, ya bahut zyada tez hai?`
        : `I understand you are dealing with ${primary}. Try to rest and stay hydrated. Would you say it feels mild, moderate, or severe right now?`;
    }

    if (!hasDuration) {
      return isHindi
        ? `Theek hai (${primary}, ${extracted.severity}). Yeh takleef aapko kab se ho rahi hai—aaj subah se, kal se, ya kuch dino se?`
        : `Got it (${primary}, ${extracted.severity}). How long has this been going on—since this morning, yesterday, or a few days?`;
    }

    if (missingFields.includes('associatedSymptoms')) {
      return isHindi
        ? `Dhanyawad. ${primary} ke saath kya aapko bukhar, ulti, chakkar, ya aankhon ke aage dhundhlapan bhi mehsoos ho raha hai?`
        : `Thanks for sharing. Along with ${primary}, are you also having any fever, vomiting, dizziness, or blurred vision?`;
    }

    // Complete summary response with OTC & Lab suggestions
    const otcHint =
      triage?.otcOptions?.length > 0
        ? ` General OTC reference: ${triage.otcOptions.map((o) => o.name).join(', ')} (confirm with pharmacist/doctor).`
        : '';
    const labHint =
      triage?.suggestedLabTests?.length > 0
        ? ` Suggested lab tests for doctor review: ${triage.suggestedLabTests.map((l) => l.testName).join(', ')}.`
        : '';

    return isHindi
      ? `Aapki saari baatein note kar li hain (${extracted.symptoms.join(', ')}, ${extracted.severity}, ${extracted.duration}). ${triage?.summary || ''}${otcHint}${labHint} Aap "पूरी रिपोर्ट देखें" par click karke vistaar se dekh sakte hain.`
      : `I have noted everything (${extracted.symptoms.join(', ')}, ${extracted.severity}, ${extracted.duration}). ${triage?.summary || ''}${otcHint}${labHint} Click "View Full Analysis" for details.`;
  }

  // 4. Smart general fallback — reflect what they said naturally instead of repeating "I am listening"
  const snippet = text.trim().slice(0, 50);
  if (isHindi) {
    return `Maine aapki baat suni ("${snippet}"). Main aapki madad karne ke liye taiyaar hoon—kya aap bata sakte hain ki sharir ke kis hisse mein takleef hai, ya aapko kis vishay (jaise diet, neend, ya bukhar) par salah chahiye?`;
  }
  return `I hear you ("${snippet}"). I'm here to chat and help—could you share which part of your body feels uncomfortable, or if you'd like advice on diet, sleep, or a specific symptom?`;
}
