import { extractSymptomsFromText } from '../engines/symptomExtractor.js';
import { evaluateTriage } from '../engines/triageEngine.js';
import { generateConversationalReply } from '../engines/conversationalResponder.js';

/**
 * AI Service Abstraction.
 * - Uses Google Gemini API (gemini-2.0-flash) when GEMINI_API_KEY is configured,
 *   combining natural conversational replies with deterministic conservative triage guardrails.
 * - Falls back cleanly to the transparent rule-based multilingual NLU engine when offline or unconfigured.
 */

const LANGUAGE_NAMES = {
  en: 'English',
  hi: 'Hindi / Hinglish (easy to understand for Indian users)',
  bn: 'Bengali',
  ta: 'Tamil',
  mr: 'Marathi',
  te: 'Telugu',
  gu: 'Gujarati'
};

class RuleBasedDemoProvider {
  constructor() {
    this.providerName = 'Multilingual NLU + Conservative Rule-Based Triage';
    this.isExternalConnected = false;
  }

  async analyzeConversation({ text, previousContext = {}, language = 'en' }) {
    const extraction = extractSymptomsFromText(text, previousContext, language);
    const triage = evaluateTriage(extraction.extracted);
    const assistantReply = generateConversationalReply({
      text,
      extracted: extraction.extracted,
      triage,
      language,
      missingFields: extraction.missingFields
    });
    return {
      provider: this.providerName,
      isExternalConnected: this.isExternalConnected,
      ...extraction,
      assistantReply,
      triage
    };
  }
}

class GeminiApiProvider {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.providerName = 'Gemini 2.0 Flash + Conservative Triage Guardrails';
    this.isExternalConnected = true;
    this.fallback = new RuleBasedDemoProvider();
  }

  async analyzeConversation(payload) {
    const base = await this.fallback.analyzeConversation(payload);
    const { text, language = 'en', history = [] } = payload;

    // Never override emergency RED escalation
    if (base.triage?.category === 'RED') {
      return { ...base, provider: this.providerName };
    }

    try {
      const targetLang = LANGUAGE_NAMES[language] || 'English';
      const recentHistory = (Array.isArray(history) ? history : [])
        .slice(-6)
        .map((m) => `${m.role === 'user' ? 'User' : 'Assistant'}: ${m.text}`)
        .join('\n');

      const prompt = [
        `You are Swasth Saathi Voice, a warm, empathetic, ChatGPT-like Indian health companion.`,
        `Respond naturally in ${targetLang} in 2-3 clear, friendly sentences understandable by both rural and urban users.`,
        recentHistory ? `Recent conversation:\n${recentHistory}` : '',
        `Latest user message: "${text}".`,
        `Extracted symptoms: ${base.extracted.symptoms.join(', ') || 'none yet'} | Severity: ${base.extracted.severity || 'unknown'} | Duration: ${base.extracted.duration || 'unknown'}.`,
        `General OTC references available: ${base.triage?.otcOptions?.map((o) => o.name).join(', ') || 'none'}.`,
        `Suggested lab tests for doctor consideration: ${base.triage?.suggestedLabTests?.map((l) => l.testName).join(', ') || 'none'}.`,
        `Safety rules: Never claim a confirmed diagnosis or prescribe individualized drug dosages. Mention general OTC options (like Paracetamol/ORS) only as clinician-reviewed references to confirm with a pharmacist/doctor, and suggest relevant lab tests for a doctor to consider.`
      ]
        .filter(Boolean)
        .join('\n');

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(this.apiKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { temperature: 0.4, maxOutputTokens: 140 }
          })
        }
      );

      if (response.ok) {
        const json = await response.json();
        const aiText = json?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        if (aiText) {
          return {
            ...base,
            assistantReply: aiText,
            provider: this.providerName
          };
        }
      }
    } catch {
      // Fall back seamlessly to local NLU reply
    }

    return base;
  }
}

export function createAiService() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (apiKey && apiKey.trim().length > 0) {
    return new GeminiApiProvider(apiKey.trim());
  }
  return new RuleBasedDemoProvider();
}

export let aiService = createAiService();

export function setRuntimeGeminiKey(apiKey) {
  if (apiKey && apiKey.trim().length > 0) {
    aiService = new GeminiApiProvider(apiKey.trim());
    return { mode: 'full_llm', provider: aiService.providerName };
  }
  aiService = new RuleBasedDemoProvider();
  return { mode: 'local_conversational', provider: aiService.providerName };
}
