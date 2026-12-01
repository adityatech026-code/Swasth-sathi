import React, { useEffect, useState } from 'react';
import { MapPin, Star, Phone, ShieldCheck, Search, FlaskConical, WifiOff } from 'lucide-react';
import { apiClient } from '../services/apiClient';
import { DoctorListing, LabListing } from '../types/health';
import { useApp } from '../context/AppContext';

export const DiscoveryPage: React.FC = () => {
  const { isOnline } = useApp();
  const [tab, setTab] = useState<'doctors' | 'labs'>('doctors');
  const [cityFilter, setCityFilter] = useState('');
  const [query, setQuery] = useState('');
  const [doctors, setDoctors] = useState<DoctorListing[]>([]);
  const [labs, setLabs] = useState<LabListing[]>([]);

  useEffect(() => {
    apiClient.getDoctors({ city: cityFilter, q: query }).then(setDoctors);
    apiClient.getLabs({ city: cityFilter, q: query }).then(setLabs);
  }, [cityFilter, query]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-emerald-950">
            Find Doctors &amp; Diagnostic Centres
          </h1>
          <p className="text-xs text-slate-500">
            Sample directory listings with integration-ready adapters (Practo, Tata 1mg, Google Maps).
          </p>
        </div>
        <span className="rounded-xl bg-amber-50 border border-amber-200 px-3 py-1.5 text-[11px] font-semibold text-amber-900">
          DEMO LISTINGS • Sample Data Only
        </span>
      </div>

      {!isOnline && (
        <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3.5 text-xs text-amber-900 flex items-center gap-2">
          <WifiOff className="w-4 h-4 shrink-0" />
          You are offline. Live doctor/lab discovery is unavailable offline; showing cached sample listings.
        </div>
      )}

      {/* Search & Tabs */}
      <div className="glass-card rounded-2xl p-4 shadow-soft flex flex-col sm:flex-row gap-3">
        <div className="flex rounded-xl bg-slate-100 p-1 shrink-0">
          <button
            onClick={() => setTab('doctors')}
            className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition ${
              tab === 'doctors' ? 'bg-white text-emerald-950 shadow-sm' : 'text-slate-600'
            }`}
          >
            Doctors ({doctors.length})
          </button>
          <button
            onClick={() => setTab('labs')}
            className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition ${
              tab === 'labs' ? 'bg-white text-emerald-950 shadow-sm' : 'text-slate-600'
            }`}
          >
            Diagnostic Labs ({labs.length})
          </button>
        </div>

        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search specialty, doctor, or test..."
            className="w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 py-2 text-xs focus:outline-none focus:border-emerald-600"
          />
        </div>

        <select
          value={cityFilter}
          onChange={(e) => setCityFilter(e.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700"
        >
          <option value="">All Cities</option>
          <option value="Bengaluru">Bengaluru</option>
          <option value="Mumbai">Mumbai</option>
          <option value="Kolkata">Kolkata</option>
          <option value="Delhi">Delhi NCR</option>
        </select>
      </div>

      {tab === 'doctors' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {doctors.map((doc) => (
            <div key={doc.id} className="glass-card rounded-2xl p-5 shadow-soft space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-display font-semibold text-base text-emerald-950">
                    {doc.name}
                  </h3>
                  <div className="text-xs font-medium text-emerald-700">{doc.specialty}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{doc.clinic}</div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-lg bg-amber-50 px-2 py-1 text-xs font-semibold text-amber-800">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" /> {doc.rating}
                </span>
              </div>

              <div className="flex flex-wrap gap-3 text-xs text-slate-600">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-emerald-700" /> {doc.city} • {doc.distanceKm} km
                </span>
                <span>Fee: ₹{doc.consultationFeeInr}</span>
              </div>

              <div className="text-xs text-emerald-800 font-medium">{doc.availability}</div>

              {doc.insuranceVerified ? (
                <div className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-2.5 py-1 text-[11px] font-medium text-emerald-900">
                  <ShieldCheck className="w-3.5 h-3.5" /> {doc.insuranceNote}
                </div>
              ) : (
                <div className="text-[11px] text-slate-400">{doc.insuranceNote}</div>
              )}

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-400">{doc.sourceAdapter}</span>
                <span className="inline-flex items-center gap-1 font-semibold text-emerald-900">
                  <Phone className="w-3.5 h-3.5" /> {doc.phone}
                </span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {labs.map((lab) => (
            <div key={lab.id} className="glass-card rounded-2xl p-5 shadow-soft space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-display font-semibold text-base text-emerald-950 flex items-center gap-2">
                    <FlaskConical className="w-4 h-4 text-emerald-700" /> {lab.name}
                  </h3>
                  <div className="text-xs text-slate-500">
                    {lab.type} • {lab.city} ({lab.distanceKm} km)
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-lg bg-amber-50 px-2 py-1 text-xs font-semibold text-amber-800">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" /> {lab.rating}
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {lab.popularPackages.map((pkg) => (
                  <span
                    key={pkg}
                    className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-700"
                  >
                    {pkg}
                  </span>
                ))}
              </div>

              <div className="text-xs text-slate-600">
                Timings: {lab.timings} • {lab.homeCollection ? 'Home Sample Collection Available' : 'Walk-in Only'}
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-400">{lab.sourceAdapter}</span>
                <span className="inline-flex items-center gap-1 font-semibold text-emerald-900">
                  <Phone className="w-3.5 h-3.5" /> {lab.phone}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
