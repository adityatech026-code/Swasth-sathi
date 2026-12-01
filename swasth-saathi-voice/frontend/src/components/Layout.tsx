import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Mic,
  Stethoscope,
  BookOpen,
  TrendingUp,
  HeartHandshake,
  MapPin,
  ShieldCheck,
  WifiOff,
  Sparkles,
  Globe,
  PhoneCall,
  Volume2,
  LogIn
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SUPPORTED_LANGUAGES } from '../data/languages';
import { useTranslation } from '../data/uiTranslations';
import { speakText } from '../services/speechAdapter';
import { LanguageCode } from '../types/health';

export const Layout: React.FC = () => {
  const { language, setLanguage, isOnline, privacySettings, userProfile } = useApp();
  const t = useTranslation(language);
  const navigate = useNavigate();

  const NAV_ITEMS = [
    { to: '/dashboard', label: t.nav.dashboard, icon: LayoutDashboard },
    { to: '/voice', label: t.nav.voice, icon: Mic },
    { to: '/analysis', label: t.nav.analysis, icon: Stethoscope },
    { to: '/notebook', label: t.nav.notebook, icon: BookOpen },
    { to: '/progress', label: t.nav.progress, icon: TrendingUp },
    { to: '/habits', label: t.nav.habits, icon: HeartHandshake },
    { to: '/discover', label: t.nav.discover, icon: MapPin },
    { to: '/privacy', label: t.nav.privacy, icon: ShieldCheck }
  ];

  const MOBILE_NAV = NAV_ITEMS.slice(0, 5);

  const handleReadAloud = () => {
    speakText(`${t.appName}. ${t.dashboard.greeting} ${userProfile.name}. ${t.dashboard.question}`, language);
  };

  return (
    <div className="min-h-screen flex bg-transparent text-[#0F172A]">
      {/* Persistent Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 border-r border-teal-900/10 bg-white/90 backdrop-blur-xl">
        <div
          onClick={() => navigate('/')}
          className="flex items-center gap-3 px-6 py-5 border-b border-emerald-900/5 cursor-pointer"
        >
          <div className="w-9 h-9 rounded-xl emerald-gradient flex items-center justify-center text-white shadow-sm">
            <Mic className="w-4 h-4" />
          </div>
          <div>
            <div className="font-display font-bold text-sm text-emerald-950 leading-tight">
              {t.appName}
            </div>
            <div className="text-[11px] font-medium text-emerald-700 truncate max-w-[155px]">
              {t.tagline}
            </div>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-teal-700 text-white shadow-sm'
                      : 'text-slate-600 hover:bg-teal-50 hover:text-teal-900'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="p-4 border-t border-emerald-900/5 space-y-2.5">
          {privacySettings.demoMode ? (
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs text-emerald-900 flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
              <div className="min-w-0">
                <div className="font-semibold">{t.demoMode}</div>
                <div className="text-[11px] text-emerald-700 truncate">{userProfile.name}</div>
              </div>
            </div>
          ) : (
            <div className="rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 text-xs text-slate-800">
              <div className="font-semibold truncate">{userProfile.name}</div>
              <div className="text-[11px] text-slate-50 truncate">{userProfile.email}</div>
            </div>
          )}

          <button
            onClick={() => navigate('/auth')}
            className="w-full flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white py-2 text-xs font-semibold text-slate-700 hover:border-emerald-400 hover:text-emerald-900 transition"
          >
            <LogIn className="w-3.5 h-3.5" />
            {t.auth.signInTab} / {t.auth.signUpTab}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-h-screen pb-20 lg:pb-6">
        {/* Top Bar */}
        <header className="sticky top-0 z-20 bg-[#F4F8F7]/85 backdrop-blur-md border-b border-teal-900/10 px-4 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2">
            <span className="lg:hidden font-display font-bold text-sm text-emerald-950">
              {t.appName}
            </span>
            {privacySettings.demoMode && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-900">
                <Sparkles className="w-3 h-3" /> {t.demoMode}
              </span>
            )}
            {!isOnline && (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-900">
                <WifiOff className="w-3 h-3" /> {t.offlineMode}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={handleReadAloud}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:border-emerald-400 transition"
              title={t.readAloud}
            >
              <Volume2 className="w-3.5 h-3.5 text-emerald-700" />
              <span className="hidden sm:inline">{t.readAloud}</span>
            </button>

            <a
              href="tel:112"
              className="inline-flex items-center gap-1.5 rounded-xl bg-rose-50 border border-rose-200 px-2.5 py-1.5 text-xs font-semibold text-rose-800 hover:bg-rose-100 transition"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>{t.emergencySos}</span>
            </a>

            <div className="flex items-center gap-1.5 rounded-xl bg-white border border-emerald-200 px-2.5 py-1.5 text-xs shadow-sm">
              <Globe className="w-3.5 h-3.5 text-emerald-700" />
              <select
                aria-label="Select Language"
                value={language}
                onChange={(e) => setLanguage(e.target.value as LanguageCode)}
                className="bg-transparent font-semibold text-emerald-950 focus:outline-none cursor-pointer"
              >
                {SUPPORTED_LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.nativeName} ({lang.name})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-8 py-6 max-w-6xl w-full mx-auto">
          <Outlet />
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-lg border-t border-slate-200 px-2 py-1.5 flex justify-around">
        {MOBILE_NAV.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-xl text-[10px] font-medium ${
                  isActive ? 'text-emerald-900 bg-emerald-50' : 'text-slate-500'
                }`
              }
            >
              <Icon className="w-4 h-4" />
              <span className="truncate max-w-[60px]">{item.label.split(' ')[0]}</span>
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
};
