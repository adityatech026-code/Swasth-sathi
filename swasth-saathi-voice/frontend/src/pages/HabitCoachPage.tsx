import React, { useEffect, useState } from 'react';
import { HeartHandshake, Sparkles, BellPlus, CheckCircle2, Utensils } from 'lucide-react';
import { apiClient } from '../services/apiClient';
import { SAMPLE_MEAL_PLAN } from '../data/demoData';
import { HabitDetection, HabitReminder, MealPlanDay } from '../types/health';

export const HabitCoachPage: React.FC = () => {
  const [habitInput, setHabitInput] = useState(
    'I sit at my laptop for 10 hours, drink sweet chai 3 times, and sleep late around 1 AM.'
  );
  const [detected, setDetected] = useState<HabitDetection[]>([]);
  const [motivation, setMotivation] = useState(
    'Small, steady changes beat extreme routines. Share your daily routine below for gentle, Indian-friendly suggestions.'
  );
  const [mealPlan, setMealPlan] = useState<MealPlanDay[]>(SAMPLE_MEAL_PLAN);
  const [reminders, setReminders] = useState<HabitReminder[]>([]);
  const [newReminderTitle, setNewReminderTitle] = useState('');
  const [newReminderTime, setNewReminderTime] = useState('08:30 AM');
  const [weeklyCheck, setWeeklyCheck] = useState<Record<string, boolean>>({
    Mon: true,
    Tue: true,
    Wed: false,
    Thu: true,
    Fri: false,
    Sat: false,
    Sun: false
  });

  useEffect(() => {
    apiClient.getHabitPlan().then((data) => {
      if (data.mealPlan?.length) setMealPlan(data.mealPlan);
      if (data.reminders?.length) setReminders(data.reminders);
    });
  }, []);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!habitInput.trim()) return;
    try {
      const res = await apiClient.analyzeHabits(habitInput);
      setDetected(res.detectedHabits);
      setMotivation(res.motivationalMessage);
      if (res.mealPlan?.length) setMealPlan(res.mealPlan);
    } catch {
      // Offline fallback
      setMotivation('Stay hydrated, aim for 20 minutes of walking, and wind down 30 minutes earlier tonight.');
    }
  };

  const handleAddReminder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReminderTitle.trim()) return;
    try {
      const res = await apiClient.createReminder({
        title: newReminderTitle.trim(),
        time: newReminderTime,
        category: 'Wellness'
      });
      setReminders((prev) => [res.reminder, ...prev]);
      setNewReminderTitle('');
    } catch {
      setReminders((prev) => [
        {
          id: `rem-${Date.now()}`,
          title: newReminderTitle.trim(),
          time: newReminderTime,
          category: 'Wellness',
          enabled: true
        },
        ...prev
      ]);
      setNewReminderTitle('');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-emerald-950">Habit Coach</h1>
        <p className="text-xs text-slate-500">
          Non-judgmental lifestyle guidance, Indian meal plans, and gentle daily reminders.
        </p>
      </div>

      {/* Habit Analyzer */}
      <div className="glass-card rounded-3xl p-6 shadow-soft space-y-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-emerald-950">
          <HeartHandshake className="w-4 h-4 text-emerald-700" />
          Share your daily routine or habit goal
        </div>
        <form onSubmit={handleAnalyze} className="space-y-3">
          <textarea
            rows={2}
            value={habitInput}
            onChange={(e) => setHabitInput(e.target.value)}
            placeholder="Mention sleep, sugar/chai, sitting hours, smoking, or alcohol..."
            className="w-full rounded-2xl border border-slate-200 bg-white p-3.5 text-sm focus:outline-none focus:border-emerald-600"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl emerald-gradient px-5 py-2.5 text-xs font-semibold text-white"
          >
            <Sparkles className="w-3.5 h-3.5" /> Analyze Routine
          </button>
        </form>

        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-xs text-emerald-950">
          {motivation}
        </div>

        {detected.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {detected.map((d) => (
              <div key={d.key} className="rounded-2xl bg-white border border-slate-200 p-4 space-y-1.5">
                <div className="text-xs font-bold text-emerald-900">{d.label}</div>
                <p className="text-xs text-slate-600">{d.tip}</p>
                <div className="text-[11px] font-medium text-cyan-800 pt-1">Goal: {d.goal}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Weekly Habit Progress Tracker */}
      <div className="glass-card rounded-2xl p-5 shadow-soft space-y-3">
        <h2 className="font-display font-semibold text-sm text-slate-900">
          Weekly Habit Progress Tracker
        </h2>
        <div className="flex flex-wrap gap-2">
          {Object.entries(weeklyCheck).map(([day, done]) => (
            <button
              key={day}
              onClick={() => setWeeklyCheck((prev) => ({ ...prev, [day]: !done }))}
              className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                done
                  ? 'bg-emerald-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              {day}
            </button>
          ))}
        </div>
      </div>

      {/* Indian Meal Plan & Reminders */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 glass-card rounded-2xl p-5 shadow-soft space-y-3">
          <div className="flex items-center gap-2 font-display font-semibold text-sm text-slate-900">
            <Utensils className="w-4 h-4 text-emerald-700" /> Balanced Indian Weekly Meal Suggestions
          </div>
          <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
            {mealPlan.map((m) => (
              <div key={m.day} className="rounded-xl bg-slate-50 p-3 border border-slate-100 text-xs">
                <div className="font-bold text-emerald-900 mb-1">{m.day}</div>
                <div className="text-slate-700">
                  <strong>Breakfast:</strong> {m.breakfast}
                </div>
                <div className="text-slate-700">
                  <strong>Lunch:</strong> {m.lunch}
                </div>
                <div className="text-slate-700">
                  <strong>Dinner:</strong> {m.dinner}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 glass-card rounded-2xl p-5 shadow-soft space-y-4">
          <div className="flex items-center gap-2 font-display font-semibold text-sm text-slate-900">
            <BellPlus className="w-4 h-4 text-emerald-700" /> Customizable Reminders
          </div>
          <form onSubmit={handleAddReminder} className="space-y-2">
            <input
              type="text"
              value={newReminderTitle}
              onChange={(e) => setNewReminderTitle(e.target.value)}
              placeholder="e.g., Drink 1 glass of water"
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:outline-none focus:border-emerald-600"
            />
            <div className="flex gap-2">
              <input
                type="text"
                value={newReminderTime}
                onChange={(e) => setNewReminderTime(e.target.value)}
                className="w-28 rounded-xl border border-slate-200 px-3 py-2 text-xs"
              />
              <button
                type="submit"
                className="flex-1 rounded-xl bg-emerald-900 px-3 py-2 text-xs font-semibold text-white"
              >
                Add Reminder
              </button>
            </div>
          </form>

          <div className="space-y-2">
            {reminders.map((r) => (
              <div
                key={r.id}
                className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2.5 text-xs"
              >
                <div>
                  <div className="font-medium text-slate-800">{r.title}</div>
                  <div className="text-[11px] text-slate-400">{r.time}</div>
                </div>
                <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-900">
                  Active
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
