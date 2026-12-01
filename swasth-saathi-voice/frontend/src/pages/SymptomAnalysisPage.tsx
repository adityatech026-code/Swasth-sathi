import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Stethoscope,
  AlertCircle,
  Droplets,
  Moon,
  Utensils,
  ShieldAlert,
  Mic,
  MapPin,
  Pill,
  FlaskConical
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SymptomCard } from '../components/SymptomCard';
import { EmergencyBanner, TriageBadge } from '../components/TriageBadge';

export const SymptomAnalysisPage: React.FC = () => {
  const { extractedSymptoms, currentTriage } = useApp();
  const navigate = useNavigate();

  if (!currentTriage || extractedSymptoms.symptoms.length === 0) {
    return (
      <div className="glass-card rounded-3xl p-10 text-center space-y-4 max-w-xl mx-auto mt-8">
        <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-800 flex items-center justify-center mx-auto">
          <Stethoscope className="w-6 h-6" />
        </div>
        <h1 className="font-display text-xl font-bold text-emerald-950">
          No Active Symptom Session
        </h1>
        <p className="text-sm text-slate-600">
          Start a voice or text check-in with Swasth Saathi to view structured symptom extraction,
          ICD-10 reference explanations, and conservative triage guidance.
        </p>
        <button
          onClick={() => navigate('/voice')}
          className="inline-flex items-center gap-2 rounded-2xl emerald-gradient px-5 py-3 text-sm font-semibold text-white"
        >
          <Mic className="w-4 h-4" /> Go to Voice Assistant
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-emerald-950">
            Symptom Analysis &amp; Triage
          </h1>
          <p className="text-xs text-slate-500">
            Transparent rule-based demo triage with ICD-10 reference terminology
          </p>
        </div>
        <TriageBadge category={currentTriage.category} />
      </div>

      <EmergencyBanner triage={currentTriage} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 space-y-4">
          <SymptomCard
            extracted={extractedSymptoms}
            icd10References={currentTriage.icd10References}
          />

          <div className="glass-card rounded-2xl p-5 shadow-soft space-y-2">
            <div className="text-xs font-semibold text-slate-500">Confidence / Uncertainty</div>
            <div className="text-sm font-semibold text-emerald-950">
              {currentTriage.confidenceIndicator}
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">{currentTriage.summary}</p>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-4">
          {/* Possible Explanations (Non-diagnostic) */}
          <div className="glass-card rounded-2xl p-5 shadow-soft space-y-3">
            <h2 className="font-display font-semibold text-base text-slate-900">
              Possible Explanations (Informational Only — Not a Diagnosis)
            </h2>
            <div className="space-y-3">
              {currentTriage.icd10References.map((ref) => (
                <div key={ref.code} className="rounded-xl bg-slate-50 p-3.5 border border-slate-100">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-emerald-950">
                      {ref.symptom || ref.label}
                    </span>
                    <span className="text-[11px] font-mono bg-white px-2 py-0.5 rounded border border-slate-200 text-slate-600">
                      ICD-10 Ref: {ref.code}
                    </span>
                  </div>
                  {ref.possibleExplanations && (
                    <ul className="mt-2 list-disc list-inside text-xs text-slate-600 space-y-1">
                      {ref.possibleExplanations.map((exp) => (
                        <li key={exp}>{exp}</li>
                      ))}
                    </ul>
                  )}
                  {ref.uncertaintyNote && (
                    <p className="mt-2 text-[11px] text-amber-800">{ref.uncertaintyNote}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Recommended Next Steps */}
          <div className="glass-card rounded-2xl p-5 shadow-soft space-y-3">
            <h2 className="font-display font-semibold text-base text-slate-900">
              Recommended Next Steps
            </h2>
            <ul className="space-y-2">
              {currentTriage.nextSteps.map((step) => (
                <li key={step} className="flex items-start gap-2 text-sm text-slate-700">
                  <AlertCircle className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>

            {currentTriage.category !== 'GREEN' && (
              <button
                onClick={() => navigate('/discover')}
                className="mt-2 inline-flex items-center gap-2 rounded-xl bg-emerald-900 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 transition"
              >
                <MapPin className="w-3.5 h-3.5" /> Find Doctors &amp; Diagnostic Centres
              </button>
            )}
          </div>

          {/* Self-Care Guidance */}
          {currentTriage.selfCareGuidance && (
            <div className="glass-card rounded-2xl p-5 shadow-soft grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-xl bg-cyan-50/70 p-3">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-cyan-900">
                  <Droplets className="w-3.5 h-3.5" /> Hydration
                </div>
                <p className="mt-1 text-xs text-slate-700">{currentTriage.selfCareGuidance.hydration}</p>
              </div>
              <div className="rounded-xl bg-emerald-50/70 p-3">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-900">
                  <Moon className="w-3.5 h-3.5" /> Rest
                </div>
                <p className="mt-1 text-xs text-slate-700">{currentTriage.selfCareGuidance.rest}</p>
              </div>
              <div className="rounded-xl bg-amber-50/70 p-3">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-900">
                  <Utensils className="w-3.5 h-3.5" /> Diet
                </div>
                <p className="mt-1 text-xs text-slate-700">{currentTriage.selfCareGuidance.diet}</p>
              </div>
            </div>
          )}

          {/* General OTC Medicine Reference Cards */}
          {currentTriage.otcOptions && currentTriage.otcOptions.length > 0 && (
            <div className="glass-card rounded-2xl p-5 shadow-soft space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-display font-semibold text-base text-slate-900 flex items-center gap-2">
                  <Pill className="w-4 h-4 text-teal-700" />
                  General OTC Medicine Reference
                </h2>
                <span className="text-[11px] font-medium text-teal-800 bg-teal-50 px-2.5 py-0.5 rounded-full">
                  Confirm with Pharmacist / Doctor
                </span>
              </div>
              <div className="space-y-2.5">
                {currentTriage.otcOptions.map((item) => (
                  <div key={item.name} className="rounded-xl bg-teal-50/60 border border-teal-100 p-3.5 space-y-1">
                    <div className="text-sm font-semibold text-teal-950">{item.name}</div>
                    <p className="text-xs text-slate-700">{item.usedFor}</p>
                    <p className="text-[11px] text-amber-800 font-medium">Caution: {item.caution}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Suggested Lab Tests (For Doctor Consideration) */}
          {currentTriage.suggestedLabTests && currentTriage.suggestedLabTests.length > 0 && (
            <div className="glass-card rounded-2xl p-5 shadow-soft space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display font-semibold text-base text-slate-900 flex items-center gap-2">
                  <FlaskConical className="w-4 h-4 text-sky-700" />
                  Suggested Lab Tests (For Doctor Consideration)
                </h2>
                <button
                  onClick={() => navigate('/discover')}
                  className="text-xs font-semibold text-teal-800 hover:underline"
                >
                  Find Labs &rarr;
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {currentTriage.suggestedLabTests.map((lab) => (
                  <div key={lab.testName} className="rounded-xl bg-sky-50/70 border border-sky-100 p-3">
                    <div className="text-xs font-bold text-sky-950">{lab.testName}</div>
                    <p className="mt-1 text-[11px] text-slate-600">{lab.reason}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* OTC & Contraindication Safety Box */}
          <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-4 space-y-2 text-xs text-amber-950">
            <div className="flex items-center gap-1.5 font-semibold">
              <ShieldAlert className="w-4 h-4 text-amber-700" />
              Safety, OTC Reference &amp; Contraindications
            </div>
            {currentTriage.otcReference && (
              <p>
                <strong>{currentTriage.otcReference.note}</strong>{' '}
                {currentTriage.otcReference.guidance}
              </p>
            )}
            <ul className="list-disc list-inside space-y-1">
              {currentTriage.contraindicationWarnings.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
          </div>

          <p className="text-xs text-slate-500 border-t border-slate-200 pt-3">
            <strong>Disclaimer:</strong> {currentTriage.disclaimer}
          </p>
        </div>
      </div>
    </div>
  );
};
