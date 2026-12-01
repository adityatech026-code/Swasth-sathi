import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  Search,
  Download,
  Share2,
  Trash2,
  Edit3,
  X,
  Check
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { TriageBadge } from '../components/TriageBadge';
import { exportHealthRecordsToPdf } from '../services/pdfExport';
import { HealthRecord } from '../types/health';

export const HealthNotebookPage: React.FC = () => {
  const { records, updateRecord, deleteRecord, userProfile } = useApp();
  const [search, setSearch] = useState('');
  const [symptomFilter, setSymptomFilter] = useState('');
  const [selectedRecord, setSelectedRecord] = useState<HealthRecord | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editNote, setEditNote] = useState('');
  const [shareConfirmOpen, setShareConfirmOpen] = useState(false);

  const uniqueSymptoms = useMemo(() => {
    const set = new Set<string>();
    records.forEach((r) => r.symptoms.forEach((s) => set.add(s)));
    return Array.from(set);
  }, [records]);

  const filtered = useMemo(() => {
    return records.filter((r) => {
      const q = search.toLowerCase();
      const matchesSearch =
        !q ||
        r.transcript.toLowerCase().includes(q) ||
        r.recommendation.toLowerCase().includes(q) ||
        r.symptoms.some((s) => s.toLowerCase().includes(q));
      const matchesSymptom = !symptomFilter || r.symptoms.includes(symptomFilter);
      return matchesSearch && matchesSymptom;
    });
  }, [records, search, symptomFilter]);

  const handleStartEdit = (rec: HealthRecord) => {
    setEditingId(rec.id);
    setEditNote(rec.recommendation);
  };

  const handleSaveEdit = async (id: string) => {
    await updateRecord(id, { recommendation: editNote });
    setEditingId(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-emerald-950">
            Personal Health Notebook
          </h1>
          <p className="text-xs text-slate-500">
            Encrypted locally on your device. Sample records are clearly labeled.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => exportHealthRecordsToPdf(filtered, { patientLabel: userProfile.name })}
            className="inline-flex items-center gap-1.5 rounded-xl bg-white border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:border-emerald-400 transition"
          >
            <Download className="w-3.5 h-3.5 text-emerald-700" /> Export PDF
          </button>
          <button
            onClick={() => setShareConfirmOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-800 transition"
          >
            <Share2 className="w-3.5 h-3.5" /> Share PDF with Physician
          </button>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="glass-card rounded-2xl p-4 shadow-soft flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search transcripts, symptoms, or guidance..."
            className="w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 py-2 text-sm focus:outline-none focus:border-emerald-600"
          />
        </div>
        <select
          value={symptomFilter}
          onChange={(e) => setSymptomFilter(e.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:outline-none focus:border-emerald-600"
        >
          <option value="">All Symptoms</option>
          {uniqueSymptoms.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {/* Records List */}
      {filtered.length === 0 ? (
        <div className="glass-card rounded-3xl p-10 text-center space-y-2">
          <BookOpen className="w-8 h-8 text-emerald-700 mx-auto" />
          <div className="font-display font-semibold text-slate-900">No matching records</div>
          <p className="text-xs text-slate-500">
            Try clearing filters or start a new check-in in the Voice Assistant.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((rec) => (
            <div key={rec.id} className="glass-card rounded-2xl p-5 shadow-soft space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <TriageBadge category={rec.triageCategory} size="sm" />
                  <span
                    className={`rounded-md px-2 py-0.5 text-[10px] font-semibold ${
                      rec.isSample
                        ? 'bg-slate-200/80 text-slate-700'
                        : 'bg-emerald-100 text-emerald-900'
                    }`}
                  >
                    {rec.isSample ? 'SAMPLE DATA' : 'USER RECORD'}
                  </span>
                  <span className="text-xs font-mono text-slate-500 uppercase">{rec.language}</span>
                </div>
                <span className="text-xs text-slate-400">
                  {new Date(rec.timestamp).toLocaleString()}
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {rec.symptoms.map((s) => (
                  <span
                    key={s}
                    className="rounded-lg bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-xs font-medium text-emerald-900"
                  >
                    {s}
                  </span>
                ))}
                <span className="text-xs text-slate-500 self-center ml-1">
                  Severity: <strong>{rec.severity}</strong> • Duration: <strong>{rec.duration}</strong>
                </span>
              </div>

              <p className="text-sm text-slate-700 italic">&ldquo;{rec.transcript}&rdquo;</p>

              {editingId === rec.id ? (
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={editNote}
                    onChange={(e) => setEditNote(e.target.value)}
                    className="flex-1 rounded-xl border border-emerald-300 px-3 py-1.5 text-xs"
                  />
                  <button
                    onClick={() => handleSaveEdit(rec.id)}
                    className="rounded-xl bg-emerald-900 px-3 py-1.5 text-xs text-white flex items-center gap-1"
                  >
                    <Check className="w-3.5 h-3.5" /> Save
                  </button>
                </div>
              ) : (
                <p className="text-xs text-slate-600">{rec.recommendation}</p>
              )}

              <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                <button
                  onClick={() => setSelectedRecord(rec)}
                  className="text-xs font-semibold text-emerald-800 hover:underline"
                >
                  Open Full Record
                </button>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleStartEdit(rec)}
                    className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100"
                    aria-label="Edit record"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => deleteRecord(rec.id)}
                    className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50"
                    aria-label="Delete record"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Record Detail Modal */}
      {selectedRecord && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <TriageBadge category={selectedRecord.triageCategory} />
              <button
                onClick={() => setSelectedRecord(null)}
                className="p-1.5 rounded-xl hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="text-xs text-slate-400">
              {new Date(selectedRecord.timestamp).toLocaleString()}
            </div>
            <div className="space-y-2 text-sm">
              <div>
                <strong>Symptoms:</strong> {selectedRecord.symptoms.join(', ')}
              </div>
              <div>
                <strong>Severity:</strong> {selectedRecord.severity} | <strong>Duration:</strong>{' '}
                {selectedRecord.duration}
              </div>
              <div>
                <strong>Transcript:</strong> &ldquo;{selectedRecord.transcript}&rdquo;
              </div>
              <div>
                <strong>Guidance:</strong> {selectedRecord.recommendation}
              </div>
            </div>
            <button
              onClick={() => exportHealthRecordsToPdf([selectedRecord], { patientLabel: userProfile.name })}
              className="w-full rounded-xl bg-emerald-900 py-2.5 text-xs font-semibold text-white"
            >
              Export This Record as PDF
            </button>
          </div>
        </div>
      )}

      {/* Explicit Physician Share Consent Modal */}
      {shareConfirmOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-xl space-y-4">
            <h3 className="font-display font-bold text-base text-emerald-950">
              Confirm Physician PDF Export
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Swasth Saathi only generates a physician-ready PDF after your explicit confirmation.
              This will include {filtered.length} selected record(s) with clear sample-data labels.
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => setShareConfirmOpen(false)}
                className="flex-1 rounded-xl border border-slate-200 py-2.5 text-xs font-semibold text-slate-700"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  exportHealthRecordsToPdf(filtered, {
                    physicianShare: true,
                    patientLabel: userProfile.name
                  });
                  setShareConfirmOpen(false);
                }}
                className="flex-1 rounded-xl bg-emerald-900 py-2.5 text-xs font-semibold text-white"
              >
                Generate Physician PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
