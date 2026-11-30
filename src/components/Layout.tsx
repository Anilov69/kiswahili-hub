import React from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import {
  BookOpen,
  FileText,
  HelpCircle,
  Home,
  Layers,
  Moon,
  ShieldCheck,
  Sun,
} from 'lucide-react';
import { BilingualText, useTranslationToggle } from '../context/TranslationContext';
import { useTheme } from '../context/ThemeContext';

const NAV_ITEMS = [
  { to: '/', short: 'Nyumbani', icon: Home },
  { to: '/masomo', short: 'Masomo', icon: BookOpen },
  { to: '/maswali', short: 'Maswali', icon: HelpCircle },
  { to: '/karatasi', short: 'Karatasi', icon: FileText },
  { to: '/nyenzo', short: 'Nyenzo', icon: Layers },
];

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { showEnglish, toggleEnglish } = useTranslationToggle();
  const { isDark, toggleTheme } = useTheme();
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-[#0B1120] text-[#0F172A] dark:text-[#F8FAFC] transition-colors duration-150">
      {/* Clean Single-Row Sticky Header */}
      <header className="sticky top-0 z-40 bg-[#F8FAFC]/85 dark:bg-[#0B1120]/85 backdrop-blur-xl border-b border-[#E2E8F0] dark:border-[#1E293B]">
        <div className="max-w-5xl mx-auto px-3.5 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2 flex-nowrap">
          {/* Brand: K Monogram + Kiswahili Hub Wordmark */}
          <Link to="/" className="flex items-center gap-2 sm:gap-2.5 min-w-0 shrink-0 group">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#065F46] dark:bg-[#10B981] text-white dark:text-[#0B1120] flex items-center justify-center font-heading font-extrabold text-sm sm:text-base shadow-xs group-hover:opacity-95 transition-opacity shrink-0">
              K
            </div>
            <span className="font-heading font-bold text-[15px] sm:text-lg text-[#0F172A] dark:text-[#F8FAFC] tracking-tight whitespace-nowrap">
              Kiswahili Hub
            </span>
            <span className="hidden md:inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold bg-emerald-500/10 text-[#065F46] dark:text-[#10B981] border border-emerald-500/20 whitespace-nowrap">
              UCE 336
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-1 bg-white dark:bg-[#131C31] border border-[#E2E8F0] dark:border-[#1E293B] p-1 rounded-xl"
            aria-label="Main Navigation"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-[#065F46] dark:bg-[#10B981] text-white dark:text-[#0B1120] shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-white hover:bg-slate-100/80 dark:hover:bg-slate-800/60'
                  }`
                }
              >
                {item.short}
              </NavLink>
            ))}
          </nav>

          {/* Right Controls: Compact [EN] Pill + Dark Mode Toggle + Subtle Admin Icon */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 flex-nowrap">
            <button
              type="button"
              onClick={toggleEnglish}
              aria-pressed={showEnglish}
              title="Toggle inline [English] translations"
              className={`inline-flex items-center gap-1.5 h-9 px-2.5 sm:px-3 rounded-full text-xs font-semibold border transition-all cursor-pointer whitespace-nowrap ${
                showEnglish
                  ? 'bg-[#065F46] dark:bg-[#10B981]/15 text-white dark:text-[#10B981] border-[#065F46] dark:border-[#10B981]/40 hover:bg-[#047857] dark:hover:bg-[#10B981]/25'
                  : 'bg-white dark:bg-[#131C31] text-slate-600 dark:text-slate-400 border-[#E2E8F0] dark:border-[#1E293B] hover:border-slate-300 dark:hover:border-slate-700 hover:text-[#0F172A] dark:hover:text-white'
              }`}
            >
              <span className="font-mono text-[11px] tracking-tight">[EN]</span>
              <span className="hidden md:inline font-medium">Tafsiri</span>
              <span
                className={`px-1.5 py-0.5 rounded-full text-[10px] font-mono leading-none ${
                  showEnglish
                    ? 'bg-white/20 dark:bg-[#10B981]/25 text-white dark:text-[#10B981]'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                }`}
              >
                {showEnglish ? 'ON' : 'OFF'}
              </span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="w-9 h-9 rounded-xl inline-flex items-center justify-center bg-white dark:bg-[#131C31] border border-[#E2E8F0] dark:border-[#1E293B] text-slate-600 dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-white hover:border-slate-300 dark:hover:border-slate-700 transition-colors cursor-pointer shrink-0"
            >
              {isDark ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-slate-600" />
              )}
            </button>

            <Link
              to="/admin"
              aria-label="Admin Dashboard"
              title="Admin Dashboard"
              className={`h-9 w-9 sm:w-auto sm:px-2.5 rounded-xl inline-flex items-center justify-center gap-1.5 text-xs font-medium border transition-colors shrink-0 ${
                isAdminRoute
                  ? 'bg-emerald-500/10 text-[#065F46] dark:text-[#10B981] border-emerald-500/30'
                  : 'bg-white dark:bg-[#131C31] text-slate-500 dark:text-slate-400 border-[#E2E8F0] dark:border-[#1E293B] hover:text-[#0F172A] dark:hover:text-white hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              <span className="hidden sm:inline">Admin</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 pt-4 sm:pt-6 pb-36 lg:pb-12">
        {children}
      </main>

      {/* Desktop Footer */}
      <footer className="hidden lg:block border-t border-[#E2E8F0] dark:border-[#1E293B] bg-white/60 dark:bg-[#131C31]/50 py-5 mt-auto">
        <div className="max-w-5xl mx-auto px-6 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <p>
            <strong className="font-heading text-[#0F172A] dark:text-[#F8FAFC]">
              Kiswahili Hub
            </strong>{' '}
            — <BilingualText text="Jukwaa la Marudio ya UCE (336) [UCE (336) Revision Platform]" mutedBracket />
          </p>
          <p>Uganda NCDC / UNEB Competency-Based Curriculum (S3 &amp; S4)</p>
        </div>
      </footer>

      {/* Mobile Bottom Navigation (Generous pb-16 safe-area padding to clear floating badges) */}
      <nav
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 dark:bg-[#131C31]/95 backdrop-blur-xl border-t border-[#E2E8F0] dark:border-[#1E293B] pt-1.5 pb-16"
        aria-label="Mobile Navigation"
      >
        <div className="grid grid-cols-5 max-w-lg mx-auto px-2">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `flex flex-col items-center justify-center gap-1 py-1 rounded-xl text-[11px] font-medium transition-colors ${
                    isActive
                      ? 'text-[#065F46] dark:text-[#10B981] font-semibold'
                      : 'text-slate-500 dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <div
                      className={`px-3 py-1 rounded-full transition-colors ${
                        isActive ? 'bg-[#065F46]/10 dark:bg-[#10B981]/15' : ''
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="truncate max-w-full px-1 leading-none">{item.short}</span>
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
