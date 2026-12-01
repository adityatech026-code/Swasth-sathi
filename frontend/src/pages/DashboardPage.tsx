import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Mic,
  BookOpen,
  TrendingUp,
  MapPin,
  HeartHandshake,
  ArrowRight,
  Droplets,
  Moon
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useTranslation } from '../data/uiTranslations';
import { TriageBadge } from '../components/TriageBadge';

export const DashboardPage: React.FC = () => {
  const { userProfile, records, privacySettings, language } = useApp();
  const t = useTranslation(language);
  const navigate = useNavigate();

  const latestRecord = records[0];
  const userRecordCount = records.filter((r) => !r.isSample).length;

  return (
    <div className="space-y-6">
      {/* Welcome & Primary Voice CTA */}
      <div className="rounded-3xl emerald-gradient p-6 sm:p-8 text-white shadow-glass flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="text-xs font-medium text-emerald-100">
            {t.dashboard.greeting}, {userProfile.name}
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold">
            {t.dashboard.question}
          </h1>
          <p className="text-sm text-emerald-50 max-w-xl">{t.dashboard.subtitle}</p>
        </div>
        <button
          onClick={() => navigate('/voice')}
          className="shrink-0 rounded-2xl bg-white px-5 py-3.5 text-sm font-semibold text-emerald-950 hover:bg-emerald-50 transition flex items-center gap-2.5 shadow-sm"
        >
          <Mic className="w-4 h-4 text-emerald-700" />
          {t.dashboard.startVoiceBtn}
        </button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-card rounded-2xl p-5 shadow-soft">
          <div className="text-xs font-medium text-slate-500">{t.dashboard.notebookEntries}</div>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="font-display text-2xl font-bold text-emerald-950">
              {records.length}
            </span>
            <span className="text-xs text-slate-500">
              ({userRecordCount} yours • {records.length - userRecordCount} sample)
            </span>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-5 shadow-soft">
          <div className="text-xs font-medium text-slate-500 flex items-center gap-1.5">
            <Droplets className="w-3.5 h-3.5 text-cyan-600" /> {t.dashboard.hydrationGoal}
          </div>
          <div className="mt-1 font-display text-2xl font-bold text-emerald-950">2.5 L</div>
          <div className="text-xs text-slate-500">Nimbu pani, water, or chaas</div>
        </div>

        <div className="glass-card rounded-2xl p-5 shadow-soft">
          <div className="text-xs font-medium text-slate-500 flex items-center gap-1.5">
            <Moon className="w-3.5 h-3.5 text-emerald-700" /> {t.dashboard.sleepTarget}
          </div>
          <div className="mt-1 font-display text-2xl font-bold text-emerald-950">7.5 hrs</div>
          <div className="text-xs text-slate-500">
            {privacySettings.demoMode ? 'Sample wellness baseline' : 'Personal goal'}
          </div>
        </div>
      </div>

      {/* Latest Check-in & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-card rounded-2xl p-6 shadow-soft space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-semibold text-base text-slate-900">
              {t.dashboard.latestCheckin}
            </h2>
            <button
              onClick={() => navigate('/notebook')}
              className="text-xs font-semibold text-emerald-800 hover:underline flex items-center gap-1"
            >
              {t.nav.notebook} <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {latestRecord ? (
            <div className="rounded-2xl bg-slate-50/80 border border-slate-100 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <TriageBadge category={latestRecord.triageCategory} size="sm" />
                  {latestRecord.isSample && (
                    <span className="rounded-md bg-slate-200/80 px-2 py-0.5 text-[10px] font-semibold text-slate-700">
                      SAMPLE RECORD
                    </span>
                  )}
                </div>
                <span className="text-xs text-slate-400">
                  {new Date(latestRecord.timestamp).toLocaleDateString()}
                </span>
              </div>
              <p className="text-sm text-slate-800 font-medium">
                {latestRecord.symptoms.join(', ') || 'General Check-in'} ({latestRecord.severity})
              </p>
              <p className="text-xs text-slate-600 italic">&ldquo;{latestRecord.transcript}&rdquo;</p>
              <p className="text-xs text-slate-600">{latestRecord.recommendation}</p>
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-200 p-8 text-center text-sm text-slate-500">
              No health records yet. Start a voice conversation to create your first entry.
            </div>
          )}
        </div>

        <div className="glass-card rounded-2xl p-6 shadow-soft space-y-3">
          <h2 className="font-display font-semibold text-base text-slate-900">
            {t.dashboard.quickTools}
          </h2>
          {[
            { label: t.nav.progress, icon: TrendingUp, to: '/progress' },
            { label: t.nav.habits, icon: HeartHandshake, to: '/habits' },
            { label: t.nav.discover, icon: MapPin, to: '/discover' },
            { label: t.nav.notebook, icon: BookOpen, to: '/notebook' }
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.to}
                onClick={() => navigate(item.to)}
                className="w-full flex items-center justify-between rounded-xl bg-slate-50 hover:bg-emerald-50 px-4 py-3 text-sm font-medium text-slate-700 hover:text-emerald-900 transition"
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4 text-emerald-700" />
                  {item.label}
                </span>
                <ArrowRight className="w-4 h-4 opacity-50" />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
