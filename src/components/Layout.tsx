import React from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import {
  BookOpen,
  FileText,
  HelpCircle,
  Home,
  Languages,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { BilingualText, useTranslationToggle } from '../context/TranslationContext';

const NAV_ITEMS = [
  { to: '/', label: 'Nyumbani [Home]', short: 'Nyumbani', icon: Home },
  { to: '/masomo', label: 'Masomo [Lessons]', short: 'Masomo', icon: BookOpen },
  { to: '/maswali', label: 'Maswali [Questions]', short: 'Maswali', icon: HelpCircle },
  { to: '/karatasi', label: 'Karatasi [Papers]', short: 'Karatasi', icon: FileText },
  { to: '/nyenzo', label: 'Nyenzo [Extras]', short: 'Nyenzo', icon: Layers },
];

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { showEnglish, toggleEnglish } = useTranslationToggle();
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F5] text-[#0F172A]">
      {/* Sticky Glassmorphic Header */}
      <header className="sticky top-0 z-40 bg-[#FAF9F5]/85 backdrop-blur-md border-b border-stone-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          {/* Brand */}
          <Link to="/" className="flex items-center gap-2.5 min-w-0 group">
            <div className="w-9 h-9 rounded-xl bg-emerald-900 text-amber-50 flex items-center justify-center font-editorial font-bold text-lg shadow-sm group-hover:bg-emerald-800 transition-colors shrink-0">
              K
            </div>
            <div className="leading-tight truncate">
              <div className="flex items-center gap-1.5">
                <span className="font-editorial font-bold text-base sm:text-lg text-slate-900 tracking-tight">
                  Kiswahili Hub
                </span>
                <span className="hidden xs:inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold bg-emerald-100 text-emerald-900 border border-emerald-200">
                  UCE 336
                </span>
              </div>
              <p className="text-[11px] text-slate-500 hidden sm:block">
                <BilingualText text="Mtaala Mpya wa S3–S4 [New S3–S4 Curriculum]" mutedBracket />
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main Navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-emerald-900 text-white shadow-xs'
                      : 'text-slate-700 hover:bg-stone-200/70 hover:text-slate-900'
                  }`
                }
              >
                {item.short}
              </NavLink>
            ))}
          </nav>

          {/* Right Controls: Signature [EN] Bracket Toggle + Admin Link */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleEnglish}
              aria-pressed={showEnglish}
              title="Toggle inline [English] translations across the platform"
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all cursor-pointer min-h-[40px] ${
                showEnglish
                  ? 'bg-emerald-900 text-white border-emerald-900 shadow-sm hover:bg-emerald-800'
                  : 'bg-white text-slate-700 border-stone-300 hover:border-emerald-700 hover:text-emerald-900'
              }`}
            >
              <Languages className="w-4 h-4 shrink-0" />
              <span className="font-mono text-xs">[EN]</span>
              <span className="hidden sm:inline">Tafsiri:</span>
              <span
                className={`px-1.5 py-0.5 rounded text-[10px] font-mono uppercase ${
                  showEnglish ? 'bg-emerald-700 text-emerald-50' : 'bg-stone-200 text-slate-700'
                }`}
              >
                {showEnglish ? 'ON' : 'OFF'}
              </span>
            </button>

            <Link
              to="/admin"
              className={`inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-medium border transition-colors min-h-[40px] ${
                isAdminRoute
                  ? 'bg-amber-100 text-amber-950 border-amber-300'
                  : 'bg-white/70 text-slate-600 border-stone-200 hover:border-stone-300 hover:text-slate-900'
              }`}
              title="Admin Dashboard"
            >
              <ShieldCheck className="w-4 h-4" />
              <span className="hidden sm:inline">Admin</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 pb-24 lg:pb-12">
        {children}
      </main>

      {/* Desktop Footer */}
      <footer className="hidden lg:block border-t border-stone-200 bg-[#F3F1EA]/60 py-6 mt-auto">
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between text-xs text-slate-500">
          <p>
            <strong className="text-slate-700">Kiswahili Hub</strong> —{' '}
            <BilingualText text="Jukwaa la Marudio ya UCE (336) [UCE (336) Revision Platform]" />
          </p>
          <p>Uganda NCDC / UNEB Competency-Based Curriculum (S3 &amp; S4)</p>
        </div>
      </footer>

      {/* Mobile Bottom Navigation (Thumb-friendly one-handed use) */}
      <nav
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#FAF9F5]/95 backdrop-blur-md border-t border-stone-200 pb-safe"
        aria-label="Mobile Navigation"
      >
        <div className="grid grid-cols-5 h-16 max-w-lg mx-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors ${
                    isActive ? 'text-emerald-900 font-semibold' : 'text-slate-500 hover:text-slate-800'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <div
                      className={`p-1 rounded-lg transition-colors ${
                        isActive ? 'bg-emerald-100 text-emerald-900' : ''
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="truncate max-w-full px-1">{item.short}</span>
                  </>
                )}
              </NavLink>
            );
          })}
        </div>
      </nav>
    </div>
  );
};
