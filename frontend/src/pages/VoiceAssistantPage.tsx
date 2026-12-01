import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Mic,
  Square,
  Volume2,
  VolumeX,
  Send,
  RotateCcw,
  BookmarkPlus,
  Stethoscope,
  Sparkles,
  CheckCircle2,
  Thermometer,
  Brain,
  Wind,
  Activity,
  AlertTriangle,
  Cpu,
  Pill,
  FlaskConical
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SUPPORTED_LANGUAGES, getLanguageOption } from '../data/languages';
import { useTranslation } from '../data/uiTranslations';
import { VoiceWave } from '../components/VoiceWave';
import { SymptomCard } from '../components/SymptomCard';
import { EmergencyBanner, TriageBadge } from '../components/TriageBadge';
import { browserSpeechAdapter, speakText, stopSpeaking } from '../services/speechAdapter';
import { apiClient } from '../services/apiClient';
import { LanguageCode, VoiceState } from '../types/health';

export const VoiceAssistantPage: React.FC = () => {
  const {
    language,
    setLanguage,
    messages,
    setMessages,
    extractedSymptoms,
    setExtractedSymptoms,
    currentTriage,
    setCurrentTriage,
    resetVoiceSession,
    addRecord
  } = useApp();

  const t = useTranslation(language);
  const navigate = useNavigate();
  const [voiceState, setVoiceState] = useState<VoiceState>('idle');
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [inputText, setInputText] = useState('');
  const [interimTranscript, setInterimTranscript] = useState('');
  const [notice, setNotice] = useState<string | null>(null);
  const [savedToast, setSavedToast] = useState(false);
  const [aiStatus, setAiStatus] = useState<{ provider: string; isFullLlm: boolean }>({
    provider: 'Smart Conversational AI',
    isFullLlm: false
  });
  const [showLlmModal, setShowLlmModal] = useState(false);
  const [geminiKeyInput, setGeminiKeyInput] = useState('');

  React.useEffect(() => {
    apiClient.getAiStatus().then(setAiStatus).catch(() => {});
  }, []);

  const handleActivateLlm = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await apiClient.configureLlm(geminiKeyInput);
      setAiStatus({ provider: res.provider, isFullLlm: res.mode === 'full_llm' });
      setShowLlmModal(false);
      setGeminiKeyInput('');
    } catch {
      setNotice('Could not update AI mode right now.');
    }
  };

  const activeLangOption = getLanguageOption(language);
  const speechSupported = browserSpeechAdapter.isSupported();

  const handleLanguageChange = (newLang: LanguageCode) => {
    setLanguage(newLang);
    stopSpeaking();
    resetVoiceSession(newLang);
    setNotice(null);
  };

  const processUserUtterance = async (utterance: string) => {
    const trimmed = utterance.trim();
    if (!trimmed) return;

    const userMsg = {
      id: `u-${Date.now()}`,
      role: 'user' as const,
      text: trimmed,
      timestamp: new Date().toISOString(),
      language
    };
    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setInterimTranscript('');
    setVoiceState('processing');
    setNotice(null);

    try {
      const res = await apiClient.analyzeSymptoms({
        text: trimmed,
        previousContext: extractedSymptoms,
        language,
        history: messages.slice(-6).map((m) => ({ role: m.role, text: m.text }))
      });

      setExtractedSymptoms(res.extracted);
      setCurrentTriage(res.triage);

      const botMsg = {
        id: `a-${Date.now()}`,
        role: 'assistant' as const,
        text: res.assistantReply,
        timestamp: new Date().toISOString(),
        language
      };
      setMessages((prev) => [...prev, botMsg]);

      if (autoSpeak) {
        speakText(
          res.assistantReply,
          language,
          () => setVoiceState('speaking'),
          () => setVoiceState('idle')
        );
      } else {
        setVoiceState('idle');
      }
    } catch {
      setVoiceState('idle');
      setNotice('Unable to process right now. Please try again.');
    }
  };

  const toggleMic = () => {
    if (voiceState === 'listening' || voiceState === 'recording') {
      browserSpeechAdapter.stopListening();
      setVoiceState('idle');
      return;
    }

    if (voiceState === 'speaking') {
      stopSpeaking();
      setVoiceState('idle');
      return;
    }

    setNotice(null);
    setVoiceState('listening');
    browserSpeechAdapter.startListening(
      language,
      (transcript, isFinal) => {
        if (isFinal) {
          setVoiceState('recording');
          processUserUtterance(transcript);
        } else {
          setInterimTranscript(transcript);
        }
      },
      (errMsg) => {
        setNotice(errMsg);
        setVoiceState('idle');
      },
      () => {
        setVoiceState((prev) => (prev === 'listening' ? 'idle' : prev));
      }
    );
  };

  const handleReplayLast = () => {
    const lastBot = [...messages].reverse().find((m) => m.role === 'assistant');
    if (!lastBot) return;
    speakText(
      lastBot.text,
      language,
      () => setVoiceState('speaking'),
      () => setVoiceState('idle')
    );
  };

  const handleSaveToNotebook = async () => {
    const userTranscripts = messages
      .filter((m) => m.role === 'user')
      .map((m) => m.text)
      .join(' | ');

    if (!userTranscripts) return;

    await addRecord({
      timestamp: new Date().toISOString(),
      language,
      transcript: userTranscripts,
      symptoms: extractedSymptoms.symptoms,
      severity: extractedSymptoms.severity || 'Not specified',
      duration: extractedSymptoms.duration || 'Not specified',
      associatedSymptoms: extractedSymptoms.associatedSymptoms,
      existingMedications: extractedSymptoms.existingMedications,
      medicalHistory: extractedSymptoms.medicalHistory,
      icd10References: currentTriage?.icd10References || [],
      triageCategory: currentTriage?.category || 'AMBER',
      recommendation:
        currentTriage?.summary || 'Consult a clinician if symptoms persist or worsen.'
    });

    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 3000);
  };

  const stateLabel: Record<VoiceState, string> = {
    idle: t.voice.tapToSpeak,
    listening: t.voice.listening,
    recording: t.voice.recording,
    processing: t.voice.processing,
    speaking: t.voice.speaking
  };

  const visualQuickSymptoms = [
    { label: t.voice.quickSymptoms.fever, prompt: 'I have fever', icon: Thermometer, color: 'bg-amber-50 text-amber-800 border-amber-200' },
    { label: t.voice.quickSymptoms.headache, prompt: 'I have headache', icon: Brain, color: 'bg-emerald-50 text-emerald-900 border-emerald-200' },
    { label: t.voice.quickSymptoms.coughCold, prompt: 'I have cough and cold', icon: Wind, color: 'bg-cyan-50 text-cyan-900 border-cyan-200' },
    { label: t.voice.quickSymptoms.stomach, prompt: 'I have stomach pain and acidity', icon: Activity, color: 'bg-emerald-50 text-emerald-900 border-emerald-200' },
    { label: t.voice.quickSymptoms.bodyPain, prompt: 'I have body pain and weakness', icon: Sparkles, color: 'bg-slate-50 text-slate-800 border-slate-200' },
    { label: t.voice.quickSymptoms.emergency, prompt: 'I have chest pain and difficulty breathing', icon: AlertTriangle, color: 'bg-rose-50 text-rose-800 border-rose-200' }
  ];

  return (
    <div className="space-y-6">
      {/* Header & Language Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="font-display text-2xl font-bold text-slate-900">{t.voice.title}</h1>
            <button
              type="button"
              onClick={() => setShowLlmModal((s) => !s)}
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold border transition ${
                aiStatus.isFullLlm
                  ? 'bg-teal-50 text-teal-900 border-teal-200'
                  : 'bg-sky-50 text-sky-900 border-sky-200 hover:bg-sky-100'
              }`}
            >
              <Cpu className="w-3 h-3" />
              {aiStatus.isFullLlm ? 'Full LLM: Gemini 2.0 Flash' : 'Smart AI • Enable Full LLM'}
            </button>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">{t.voice.subtitle}</p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {SUPPORTED_LANGUAGES.map((l) => (
            <button
              key={l.code}
              onClick={() => handleLanguageChange(l.code)}
              className={`rounded-xl px-3 py-1.5 text-xs font-medium transition ${
                language === l.code
                  ? 'bg-emerald-900 text-white shadow-sm'
                  : 'bg-white border border-slate-200 text-slate-600 hover:border-emerald-300'
              }`}
            >
              {l.nativeName}
            </button>
          ))}
        </div>
      </div>

      {showLlmModal && (
        <form
          onSubmit={handleActivateLlm}
          className="glass-card rounded-2xl p-4 flex flex-col sm:flex-row items-center gap-3 border border-teal-200"
        >
          <input
            type="password"
            value={geminiKeyInput}
            onChange={(e) => setGeminiKeyInput(e.target.value)}
            placeholder="Paste Google Gemini API Key to activate Full LLM Mode (stored in backend memory only)..."
            className="flex-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs focus:outline-none focus:border-teal-600"
          />
          <div className="flex gap-2 shrink-0">
            <button
              type="submit"
              className="rounded-xl bg-teal-700 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-800"
            >
              Activate Full LLM
            </button>
            <button
              type="button"
              onClick={() => setShowLlmModal(false)}
              className="rounded-xl bg-slate-100 px-3 py-2 text-xs font-medium text-slate-600"
            >
              Close
            </button>
          </div>
        </form>
      )}

      {currentTriage?.category === 'RED' && <EmergencyBanner triage={currentTriage} />}

      {/* Rural / Low-Literacy Visual Symptom Quick-Tap Strip */}
      <div className="glass-card rounded-2xl p-4 shadow-soft space-y-2.5">
        <div className="text-xs font-semibold text-emerald-900">{t.voice.quickTapTitle}</div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
          {visualQuickSymptoms.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => processUserUtterance(item.prompt)}
                className={`flex flex-col items-center justify-center gap-1.5 rounded-2xl border p-3 text-xs font-semibold hover:scale-[1.02] transition ${item.color}`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-center leading-tight">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Voice Centerpiece + Conversation */}
        <div className="lg:col-span-7 space-y-4">
          {/* Mic & Waveform Stage */}
          <div className="glass-card rounded-3xl p-6 shadow-soft text-center space-y-4">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span className="font-semibold text-emerald-800">
                {activeLangOption.name} ({activeLangOption.nativeName})
              </span>
              <span className="font-medium text-slate-600">{stateLabel[voiceState]}</span>
            </div>

            <div className="flex flex-col items-center justify-center py-2">
              <motion.button
                type="button"
                onClick={toggleMic}
                whileTap={{ scale: 0.94 }}
                className={`relative w-20 h-20 rounded-full flex items-center justify-center text-white shadow-glass transition ${
                  voiceState === 'listening' || voiceState === 'recording'
                    ? 'bg-rose-600 ring-8 ring-rose-100'
                    : voiceState === 'speaking'
                    ? 'bg-cyan-600 ring-8 ring-cyan-100'
                    : 'emerald-gradient hover:opacity-95'
                }`}
                aria-label="Toggle Microphone"
              >
                {voiceState === 'listening' || voiceState === 'recording' ? (
                  <Square className="w-7 h-7" />
                ) : (
                  <Mic className="w-8 h-8" />
                )}
              </motion.button>

              <div className="mt-3 w-full">
                <VoiceWave state={voiceState} />
              </div>

              {interimTranscript && (
                <p className="text-xs text-emerald-800 italic mt-1">
                  &ldquo;{interimTranscript}&rdquo;
                </p>
              )}
            </div>

            {/* Voice Controls */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => setAutoSpeak((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium transition ${
                  autoSpeak
                    ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                {autoSpeak ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                {t.voice.autoSpeak}
              </button>
              <button
                type="button"
                onClick={handleReplayLast}
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition"
              >
                <Volume2 className="w-3.5 h-3.5" /> {t.voice.replay}
              </button>
              <button
                type="button"
                onClick={() => {
                  stopSpeaking();
                  browserSpeechAdapter.stopListening();
                  setVoiceState('idle');
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition"
              >
                <Square className="w-3 h-3" /> {t.voice.stopAudio}
              </button>
              <button
                type="button"
                onClick={() => resetVoiceSession()}
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition"
              >
                <RotateCcw className="w-3.5 h-3.5" /> {t.voice.newCheckin}
              </button>
            </div>

            {!speechSupported && (
              <p className="text-[11px] text-amber-700 bg-amber-50 rounded-xl px-3 py-2">
                Browser SpeechRecognition is unavailable here. Use the visual icons or text input below.
              </p>
            )}
            {notice && (
              <p className="text-[11px] text-amber-800 bg-amber-50 rounded-xl px-3 py-2">{notice}</p>
            )}
          </div>

          {/* Chat History & Text Fallback */}
          <div className="glass-card rounded-3xl p-5 shadow-soft space-y-4">
            <div className="max-h-72 overflow-y-auto space-y-3 pr-1">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-emerald-900 text-white rounded-br-sm'
                        : 'bg-slate-100 text-slate-800 rounded-bl-sm'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => processUserUtterance(activeLangOption.samplePrompt)}
                className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-[11px] font-medium text-emerald-900 hover:bg-emerald-100 transition"
              >
                <Sparkles className="w-3 h-3" /> &ldquo;{activeLangOption.samplePrompt}&rdquo;
              </button>
              <button
                type="button"
                onClick={() => processUserUtterance('Mild, since yesterday')}
                className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-200 transition"
              >
                &ldquo;Mild, since yesterday&rdquo;
              </button>
              <button
                type="button"
                onClick={() => processUserUtterance('No fever or vomiting')}
                className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-200 transition"
              >
                &ldquo;No fever or vomiting&rdquo;
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                processUserUtterance(inputText);
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={t.voice.typePlaceholder}
                className="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm focus:outline-none focus:border-emerald-600"
              />
              <button
                type="submit"
                disabled={!inputText.trim() || voiceState === 'processing'}
                className="rounded-xl bg-emerald-900 p-2.5 text-white hover:bg-emerald-800 disabled:opacity-40 transition"
                aria-label="Send message"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        {/* Right: Structured Symptom Card & Actions */}
        <div className="lg:col-span-5 space-y-4">
          <SymptomCard
            extracted={extractedSymptoms}
            icd10References={currentTriage?.icd10References || []}
          />

          {currentTriage && (
            <div className="glass-card rounded-2xl p-5 shadow-soft space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">Current Triage</span>
                <TriageBadge category={currentTriage.category} size="sm" />
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">{currentTriage.summary}</p>
              {currentTriage.otcOptions && currentTriage.otcOptions.length > 0 && (
                <div className="rounded-xl bg-teal-50/70 border border-teal-100 p-2.5 text-[11px] text-teal-950 flex items-start gap-2">
                  <Pill className="w-3.5 h-3.5 text-teal-700 shrink-0 mt-0.5" />
                  <span>
                    <strong>OTC Reference:</strong>{' '}
                    {currentTriage.otcOptions.map((o) => o.name).join(', ')}
                  </span>
                </div>
              )}
              {currentTriage.suggestedLabTests && currentTriage.suggestedLabTests.length > 0 && (
                <div className="rounded-xl bg-sky-50/70 border border-sky-100 p-2.5 text-[11px] text-sky-950 flex items-start gap-2">
                  <FlaskConical className="w-3.5 h-3.5 text-sky-700 shrink-0 mt-0.5" />
                  <span>
                    <strong>Lab Suggestions:</strong>{' '}
                    {currentTriage.suggestedLabTests.map((l) => l.testName).join(', ')}
                  </span>
                </div>
              )}
              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  onClick={() => navigate('/analysis')}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-900 px-3.5 py-2.5 text-xs font-semibold text-white hover:bg-emerald-800 transition"
                >
                  <Stethoscope className="w-3.5 h-3.5" /> {t.voice.fullAnalysis}
                </button>
                <button
                  onClick={handleSaveToNotebook}
                  disabled={messages.filter((m) => m.role === 'user').length === 0}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-xs font-semibold text-emerald-900 hover:bg-emerald-100 disabled:opacity-40 transition"
                >
                  <BookmarkPlus className="w-3.5 h-3.5" /> {t.voice.saveNotebook}
                </button>
              </div>
              {savedToast && (
                <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-800 bg-emerald-50 rounded-xl px-3 py-2">
                  <CheckCircle2 className="w-4 h-4" /> {t.voice.savedToast}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
