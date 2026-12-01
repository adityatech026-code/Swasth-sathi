import React, { useEffect, useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts';
import { TrendingUp, Info, Droplets, Moon } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { apiClient } from '../services/apiClient';
import { SAMPLE_PROGRESS_DATA } from '../data/demoData';
import { ProgressData } from '../types/health';

export const HealthProgressPage: React.FC = () => {
  const { records, isOnline } = useApp();
  const [progress, setProgress] = useState<ProgressData>(SAMPLE_PROGRESS_DATA);

  useEffect(() => {
    if (!isOnline) return;
    apiClient
      .getProgress()
      .then(setProgress)
      .catch(() => {
        // Keep local/sample progress
      });
  }, [isOnline, records.length]);

  const userEnteredCount = records.filter((r) => !r.isSample).length;
  const sampleCount = records.filter((r) => r.isSample).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-emerald-950">Health Progress</h1>
          <p className="text-xs text-slate-500">
            Symptom patterns, weekly activity, hydration, and sleep trends.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-xl bg-white border border-slate-200 px-3 py-1.5 text-xs text-slate-600">
          <span className="w-2 h-2 rounded-full bg-emerald-600" />
          <span>{userEnteredCount} User-entered</span>
          <span className="text-slate-300">|</span>
          <span className="w-2 h-2 rounded-full bg-slate-400" />
          <span>{sampleCount} Sample demo</span>
        </div>
      </div>

      {/* Insight Banner */}
      <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 flex items-start gap-3">
        <Info className="w-5 h-5 text-emerald-800 shrink-0 mt-0.5" />
        <div className="text-sm text-emerald-950">
          <strong>Weekly Pattern Insight:</strong> You reported headaches three times this week
          (including sample demo baseline). Staying hydrated and taking 20-20-20 screen breaks may
          help reduce frequency.
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-card rounded-2xl p-5 shadow-soft">
          <div className="text-xs text-slate-500">Total Consultations</div>
          <div className="mt-1 font-display text-2xl font-bold text-emerald-950">
            {records.length}
          </div>
          <div className="text-[11px] text-slate-500 mt-0.5">
            {userEnteredCount > 0 ? `${userEnteredCount} recorded by you` : 'Showing demo baseline'}
          </div>
        </div>
        <div className="glass-card rounded-2xl p-5 shadow-soft">
          <div className="text-xs text-slate-500 flex items-center gap-1">
            <Droplets className="w-3.5 h-3.5 text-cyan-600" /> Avg Hydration (Sample)
          </div>
          <div className="mt-1 font-display text-2xl font-bold text-emerald-950">2.3 L / day</div>
        </div>
        <div className="glass-card rounded-2xl p-5 shadow-soft">
          <div className="text-xs text-slate-500 flex items-center gap-1">
            <Moon className="w-3.5 h-3.5 text-emerald-700" /> Avg Sleep (Sample)
          </div>
          <div className="mt-1 font-display text-2xl font-bold text-emerald-950">7.3 hrs</div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Commonly Reported Symptoms */}
        <div className="glass-card rounded-2xl p-5 shadow-soft space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-semibold text-sm text-slate-900">
              Commonly Reported Symptoms
            </h2>
            <span className="text-[11px] text-slate-400">Combined Demo + User</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={progress.commonSymptoms}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="count" fill="#065F46" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Severity Trend */}
        <div className="glass-card rounded-2xl p-5 shadow-soft space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-semibold text-sm text-slate-900">
              Symptom Severity Trend (1=Mild, 2=Moderate, 3=Severe)
            </h2>
            <span className="text-[11px] text-slate-400">Sample Trend</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={progress.severityTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                <YAxis domain={[0, 3]} ticks={[1, 2, 3]} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="severityScore"
                  stroke="#0891B2"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: '#064E3B' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Hydration & Sleep Weekly Tracking */}
        <div className="lg:col-span-2 glass-card rounded-2xl p-5 shadow-soft space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-semibold text-sm text-slate-900 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-700" />
              Weekly Sleep (hrs) &amp; Hydration (L) Tracking
            </h2>
            <span className="text-[11px] text-slate-400">Sample Weekly Wellness Log</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={progress.weeklyActivity}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="day" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Line type="monotone" dataKey="sleepHours" name="Sleep (hrs)" stroke="#065F46" strokeWidth={2.5} />
                <Line type="monotone" dataKey="hydrationLitres" name="Hydration (L)" stroke="#0891B2" strokeWidth={2.5} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
