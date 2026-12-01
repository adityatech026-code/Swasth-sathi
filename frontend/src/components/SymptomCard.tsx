import React from 'react';
import { Activity, Clock, Pill, AlertCircle, FileCode2 } from 'lucide-react';
import { ExtractedSymptoms, Icd10Reference } from '../types/health';

interface SymptomCardProps {
  extracted: ExtractedSymptoms;
  icd10References?: Icd10Reference[];
}

export const SymptomCard: React.FC<SymptomCardProps> = ({ extracted, icd10References = [] }) => {
  return (
    <div className="glass-card rounded-2xl p-5 shadow-soft space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="rounded-xl bg-emerald-50 p-2 text-emerald-700">
            <Activity className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900">Structured Symptom Card</h3>
            <p className="text-xs text-slate-500">Extracted live without assuming missing details</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
        <div className="rounded-xl bg-slate-50/80 p-3 border border-slate-100">
          <span className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
            Reported Symptoms
          </span>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {extracted.symptoms.length > 0 ? (
              extracted.symptoms.map((s) => (
                <span
                  key={s}
                  className="rounded-lg bg-emerald-100/80 px-2.5 py-1 text-xs font-medium text-emerald-900"
                >
                  {s}
                </span>
              ))
            ) : (
              <span className="text-xs text-slate-400 italic">Waiting for symptom input...</span>
            )}
          </div>
        </div>

        <div className="rounded-xl bg-slate-50/80 p-3 border border-slate-100">
          <span className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
            Severity & Duration
          </span>
          <div className="mt-1.5 space-y-1 text-xs text-slate-700">
            <div className="flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 text-emerald-700" />
              <span>
                Severity:{' '}
                <strong className={extracted.severity ? 'text-slate-900' : 'text-amber-700'}>
                  {extracted.severity || 'Not yet specified'}
                </strong>
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-emerald-700" />
              <span>
                Duration:{' '}
                <strong className={extracted.duration ? 'text-slate-900' : 'text-amber-700'}>
                  {extracted.duration || 'Not yet specified'}
                </strong>
              </span>
            </div>
          </div>
        </div>
      </div>

      {(extracted.existingMedications.length > 0 || extracted.medicalHistory.length > 0) && (
        <div className="rounded-xl bg-emerald-50/50 p-3 border border-emerald-100 text-xs text-slate-700 space-y-1">
          {extracted.existingMedications.length > 0 && (
            <div className="flex items-center gap-1.5">
              <Pill className="w-3.5 h-3.5 text-emerald-700" />
              <span>Medications mentioned: {extracted.existingMedications.join(', ')}</span>
            </div>
          )}
          {extracted.medicalHistory.length > 0 && (
            <div>History noted: {extracted.medicalHistory.join(', ')}</div>
          )}
        </div>
      )}

      {icd10References.length > 0 && (
        <div className="border-t border-slate-100 pt-3">
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500 mb-1.5">
            <FileCode2 className="w-3.5 h-3.5 text-emerald-700" />
            <span>ICD-10 Reference Terminology (Non-diagnostic classification)</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {icd10References.map((ref) => (
              <span
                key={ref.code}
                className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-mono text-slate-700"
              >
                {ref.code}: {ref.label}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
