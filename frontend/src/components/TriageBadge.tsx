import React from 'react';
import { AlertTriangle, CheckCircle2, Clock, PhoneCall } from 'lucide-react';
import { TriageCategory, TriageResult } from '../types/health';

export const TriageBadge: React.FC<{ category: TriageCategory; size?: 'sm' | 'md' }> = ({
  category,
  size = 'md'
}) => {
  const styles: Record<TriageCategory, { bg: string; text: string; border: string; icon: React.ReactNode; label: string }> = {
    GREEN: {
      bg: 'bg-emerald-50',
      text: 'text-emerald-800',
      border: 'border-emerald-200',
      icon: <CheckCircle2 className="w-3.5 h-3.5" />,
      label: 'GREEN • Self-Care'
    },
    AMBER: {
      bg: 'bg-amber-50',
      text: 'text-amber-800',
      border: 'border-amber-200',
      icon: <Clock className="w-3.5 h-3.5" />,
      label: 'AMBER • Consult Doctor'
    },
    RED: {
      bg: 'bg-rose-50',
      text: 'text-rose-800',
      border: 'border-rose-300',
      icon: <AlertTriangle className="w-3.5 h-3.5" />,
      label: 'RED • Urgent Care'
    }
  };

  const s = styles[category];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-semibold ${s.bg} ${s.text} ${s.border} ${
        size === 'sm' ? 'px-2.5 py-0.5 text-xs' : 'px-3 py-1 text-xs'
      }`}
    >
      {s.icon}
      {s.label}
    </span>
  );
};

export const EmergencyBanner: React.FC<{ triage: TriageResult }> = ({ triage }) => {
  if (triage.category !== 'RED') return null;

  return (
    <div className="rounded-2xl border-2 border-rose-400 bg-rose-50 p-5 shadow-sm">
      <div className="flex items-start gap-3">
        <div className="rounded-xl bg-rose-600 p-2.5 text-white shrink-0">
          <AlertTriangle className="w-6 h-6" />
        </div>
        <div className="flex-1">
          <h3 className="text-base font-bold text-rose-900">
            Urgent Medical Attention Recommended (RED)
          </h3>
          <p className="mt-1 text-sm text-rose-800">{triage.summary}</p>
          <div className="mt-3 flex flex-wrap gap-2.5">
            {(triage.emergencyContacts || [
              { label: 'National Emergency (India)', number: '112' },
              { label: 'Ambulance', number: '108' }
            ]).map((c) => (
              <a
                key={c.number}
                href={`tel:${c.number}`}
                className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-rose-700 transition"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                {c.label}: {c.number}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
