import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Mic,
  ArrowRight,
  ShieldCheck,
  Languages,
  Stethoscope,
  BookOpen,
  Lock,
  Sparkles,
  Globe
} from 'lucide-react';
import { VoiceWave } from '../components/VoiceWave';
import { SUPPORTED_LANGUAGES } from '../data/languages';
import { useApp } from '../context/AppContext';
import { useTranslation } from '../data/uiTranslations';
import { LanguageCode } from '../types/health';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const { language, setLanguage } = useApp();
  const t = useTranslation(language);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1E293B]">
      {/* Minimal Header with Language Switcher */}
      <header className="max-w-6xl mx-auto px-6 py-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl emerald-gradient flex items-center justify-center text-white">
            <Mic className="w-4 h-4" />
          </div>
          <div>
            <span className="font-display font-bold text-base text-emerald-950">
              {t.appName}
            </span>
            <span className="hidden md:inline-block ml-2 text-xs text-emerald-700 font-medium">
              {t.tagline}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5 rounded-xl bg-white border border-emerald-200 px-2.5 py-1.5 text-xs shadow-sm">
            <Globe className="w-3.5 h-3.5 text-emerald-700" />
            <select
              aria-label="Choose Language"
              value={language}
              onChange={(e) => setLanguage(e.target.value as LanguageCode)}
              className="bg-transparent font-semibold text-emerald-950 focus:outline-none cursor-pointer"
            >
              {SUPPORTED_LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.nativeName} ({l.name})
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={() => navigate('/auth')}
            className="text-sm font-medium text-slate-600 hover:text-emerald-900 transition px-2"
          >
            {t.landing.signIn}
          </button>
          <button
            onClick={() => navigate('/voice')}
            className="rounded-xl bg-emerald-900 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800 transition shadow-sm"
          >
            {t.landing.openApp}
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-5xl mx-auto px-6 pt-10 pb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 rounded-full bg-emerald-50 border border-emerald-200 px-3.5 py-1 text-xs font-semibold text-emerald-900 mb-6"
        >
          <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
          {t.landing.badge}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.05 }}
          className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-emerald-950 leading-tight max-w-3xl mx-auto"
        >
          {t.landing.heroTitle}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="mt-5 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed"
        >
          {t.landing.heroSubtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.15 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
        >
          <button
            onClick={() => navigate('/voice')}
            className="inline-flex items-center gap-2.5 rounded-2xl emerald-gradient px-6 py-3.5 text-sm font-semibold text-white shadow-glass hover:opacity-95 transition"
          >
            <Mic className="w-4 h-4" />
            {t.landing.startTalking}
          </button>
          <a
            href="#features"
            className="inline-flex items-center gap-2 rounded-2xl bg-white border border-slate-200 px-6 py-3.5 text-sm font-semibold text-slate-700 hover:border-emerald-300 hover:text-emerald-900 transition"
          >
            {t.landing.exploreFeatures}
            <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>

        {/* Animated Voice-Wave Visualization */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 max-w-xl mx-auto glass-card rounded-3xl p-6 shadow-soft"
        >
          <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
            <span className="font-medium text-emerald-800">Sample Voice Check-in • हिन्दी / Hinglish</span>
            <span>Live Waveform Preview</span>
          </div>
          <VoiceWave state="listening" bars={24} />
          <p className="mt-3 text-sm text-slate-700 italic">
            &ldquo;Mujhe kal se headache ho raha hai.&rdquo; &rarr; &ldquo;Samajh gaya. Kya headache halka hai ya bahut zyada?&rdquo;
          </p>
        </motion.div>
      </section>

      {/* Three Feature Highlights */}
      <section id="features" className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: <Languages className="w-5 h-5" />,
              title: 'Natural Multilingual Voice',
              desc: 'Full UI & voice support in 7 Indian languages—English, Hindi, Bengali, Tamil, Marathi, Telugu, and Gujarati—plus one-tap visual symptom icons for rural accessibility.'
            },
            {
              icon: <Stethoscope className="w-5 h-5" />,
              title: 'Conservative Safe Triage',
              desc: 'Structured symptom extraction mapped to ICD-10 reference codes with clear GREEN, AMBER, and RED emergency escalation.'
            },
            {
              icon: <BookOpen className="w-5 h-5" />,
              title: 'Personal Health Notebook',
              desc: 'Encrypted local storage, symptom trend analytics, Indian habit coaching, and one-click PDF export for your doctor.'
            }
          ].map((f) => (
            <div key={f.title} className="glass-card rounded-2xl p-6 shadow-soft">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center mb-4">
                {f.icon}
              </div>
              <h3 className="font-display font-semibold text-base text-slate-900">{f.title}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="rounded-3xl bg-white border border-emerald-900/10 p-8 shadow-soft">
          <h2 className="font-display text-2xl font-bold text-emerald-950 text-center">
            {t.landing.howItWorks}
          </h2>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Select Language', desc: 'Choose from 7 Indian languages anytime.' },
              { step: '02', title: 'Tap Mic or Icon', desc: 'Speak naturally, tap an icon, or type.' },
              { step: '03', title: 'Answer Follow-ups', desc: 'Clarify severity, duration, and red flags.' },
              { step: '04', title: 'Triage & Save', desc: 'Get safe next steps and save to your notebook.' }
            ].map((item) => (
              <div key={item.step} className="space-y-2">
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg">
                  STEP {item.step}
                </span>
                <h3 className="font-display font-semibold text-sm text-slate-900 pt-1">{item.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Seven Supported Languages */}
      <section className="max-w-6xl mx-auto px-6 py-10 text-center">
        <h2 className="font-display text-xl font-bold text-emerald-950">
          {t.landing.supportedLangs}
        </h2>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {SUPPORTED_LANGUAGES.map((l) => (
            <button
              key={l.code}
              onClick={() => {
                setLanguage(l.code);
                navigate('/voice');
              }}
              className={`rounded-2xl border px-4 py-2.5 text-sm transition shadow-sm ${
                language === l.code
                  ? 'bg-emerald-900 text-white border-emerald-900'
                  : 'bg-white border-emerald-900/10 hover:border-emerald-500'
              }`}
            >
              <span className="font-semibold">{l.nativeName}</span>
              <span className="ml-1.5 text-xs opacity-75">({l.name})</span>
            </button>
          ))}
        </div>
      </section>

      {/* Privacy-first Section */}
      <section className="max-w-5xl mx-auto px-6 py-12">
        <div className="rounded-3xl emerald-gradient p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-100">
              <Lock className="w-4 h-4" /> Privacy-First Architecture
            </div>
            <h2 className="font-display text-2xl font-bold">{t.landing.privacyTitle}</h2>
            <p className="text-sm text-emerald-50 leading-relaxed">
              Records are encrypted locally in your browser, work offline as a PWA for basic triage,
              and are never shared with physicians without your explicit export action.
            </p>
          </div>
          <button
            onClick={() => navigate('/privacy')}
            className="shrink-0 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-emerald-950 hover:bg-emerald-50 transition flex items-center gap-2"
          >
            <ShieldCheck className="w-4 h-4" />
            {t.nav.privacy}
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="max-w-6xl mx-auto px-6 py-8 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
        <div>
          <strong className="text-emerald-950">{t.appName}</strong> — {t.tagline}
        </div>
        <div>
          Informational guidance only. Does not replace a qualified healthcare professional.
        </div>
      </footer>
    </div>
  );
};
