import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  ChevronRight,
  FileText,
  HelpCircle,
  Layers,
  Sparkles,
} from 'lucide-react';
import { BilingualText } from '../context/TranslationContext';
import { useData } from '../context/DataContext';
import { ProgressBanner } from '../components/ProgressBanner';

export const HomePage: React.FC = () => {
  const { lessons, questions, pastPapers, extras } = useData();

  const proverbs = extras.filter(
    (e) => e.published && e.category === 'Methali' && e.termSw
  );
  const featuredProverb = proverbs[Math.floor(Date.now() / 86400000) % Math.max(proverbs.length, 1)];

  const modules = [
    {
      to: '/masomo',
      title: 'Masomo [Structured Lessons]',
      desc: 'Sarufi, Ngeli, Insha, Ufahamu na Tafsiri kwa S3–S4 [Grammar, Noun Classes, Composition & Translation].',
      count: lessons.filter((l) => l.published).length,
      unit: 'Masomo [Lessons]',
      icon: BookOpen,
      iconStyle:
        'bg-emerald-500/10 text-[#065F46] dark:bg-[#10B981]/15 dark:text-[#10B981] border-emerald-500/20',
    },
    {
      to: '/maswali',
      title: 'Benki ya Maswali [Question Bank & CBC]',
      desc: 'Shughuli Jumuishi za maisha halisi na mwongozo wa UNEB [Real-life CBC scenarios & UNEB marking guides].',
      count: questions.filter((q) => q.published).length,
      unit: 'Maswali [Items]',
      icon: HelpCircle,
      iconStyle:
        'bg-amber-500/10 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400 border-amber-500/20',
    },
    {
      to: '/karatasi',
      title: 'Karatasi za Zamani [Past Papers]',
      desc: 'Mifano ya UNEB 336/1 & 336/2 pamoja na vidokezo vya mtahini [UNEB sample papers & examiner tips].',
      count: pastPapers.filter((p) => p.published).length,
      unit: 'Karatasi [Papers]',
      icon: FileText,
      iconStyle:
        'bg-sky-500/10 text-sky-700 dark:bg-sky-500/15 dark:text-sky-400 border-sky-500/20',
    },
    {
      to: '/nyenzo',
      title: 'Nyenzo za Ziada [Extra Materials]',
      desc: 'Methali, Nahau, Msamiati Muhimu na orodha ya mtihani [Proverbs, Idioms, Vocabulary & checklists].',
      count: extras.filter((e) => e.published).length,
      unit: 'Nyenzo [Cards]',
      icon: Layers,
      iconStyle:
        'bg-violet-500/10 text-violet-700 dark:bg-violet-500/15 dark:text-violet-400 border-violet-500/20',
    },
  ];

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Compact, High-Impact Hero */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#064E3B] via-[#065F46] to-[#047857] dark:from-[#064E3B] dark:via-[#065F46]/95 dark:to-[#0D3B2E] border border-emerald-700/50 dark:border-emerald-500/25 px-4 py-5 sm:px-7 sm:py-8 shadow-sm">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(52,211,153,0.22),transparent_55%)]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-16 -left-10 w-56 h-56 rounded-full bg-emerald-400/10 blur-3xl kh-glow"
          aria-hidden="true"
        />
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-6">
          <div className="space-y-2 sm:space-y-2.5 max-w-2xl en-on-emerald">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 text-[11px] font-medium text-emerald-50">
              <Sparkles className="w-3 h-3 text-emerald-300 shrink-0" />
              <span>UCE 336 • S3 &amp; S4 New CBC Curriculum</span>
            </div>

            <h1 className="font-heading text-xl sm:text-[28px] font-bold leading-snug text-white">
              <BilingualText text="Faulu Kiswahili cha UCE kwa Kujiamini [Excel in UCE Kiswahili with Confidence]." />
            </h1>

            <p className="text-xs sm:text-sm text-emerald-50/90 leading-relaxed max-w-xl">
              <BilingualText text="Fanya mazoezi ya hali halisi (CBC), ngeli, na insha kwa urahisi kwenye simu yako [Master real-life CBC scenarios, noun classes, and composition effortlessly on mobile]." />
            </p>
          </div>

          <div className="shrink-0 pt-0.5 sm:pt-0">
            <Link
              to="/masomo"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-4 py-2.5 rounded-xl bg-white hover:bg-emerald-50 text-[#065F46] font-heading font-bold text-xs sm:text-sm transition-all shadow-xs min-h-[42px] group"
            >
              <span>
                <BilingualText text="Anza Kusoma [Start Revising]" />
              </span>
              <ArrowRight className="w-4 h-4 shrink-0 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Zero-login Student Progress */}
      <ProgressBanner />

      {/* Sleek, Scannable Four Modules Grid */}
      <section className="space-y-2.5 sm:space-y-3">
        <div className="flex items-center justify-between px-0.5">
          <h2 className="font-heading text-base sm:text-lg font-bold text-[#0F172A] dark:text-[#F8FAFC]">
            <BilingualText text="Moduli za Marudio [Revision Modules]" mutedBracket />
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3.5">
          {modules.map((mod, idx) => {
            const Icon = mod.icon;
            return (
              <Link
                key={mod.to}
                to={mod.to}
                style={{ animationDelay: `${idx * 70}ms` }}
                className="kh-rise kh-card group rounded-2xl bg-white dark:bg-[#131C31] border border-[#E2E8F0] dark:border-[#1E293B] hover:border-[#065F46]/45 dark:hover:border-[#10B981]/50 p-3.5 sm:p-4 flex items-center gap-3.5 shadow-2xs"
              >
                <div
                  className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl border ${mod.iconStyle} flex items-center justify-center shrink-0`}
                >
                  <Icon className="w-5 h-5" />
                </div>

                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-heading text-sm sm:text-[15px] font-bold text-[#0F172A] dark:text-[#F8FAFC] group-hover:text-[#065F46] dark:group-hover:text-[#10B981] transition-colors truncate">
                      <BilingualText text={mod.title} mutedBracket />
                    </h3>
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-slate-100 dark:bg-slate-800/90 text-slate-600 dark:text-slate-300 border border-[#E2E8F0] dark:border-[#1E293B] shrink-0">
                      {mod.count}
                    </span>
                  </div>

                  <p className="text-xs sm:text-[13px] text-slate-500 dark:text-slate-400 leading-snug line-clamp-2">
                    <BilingualText text={mod.desc} mutedBracket />
                  </p>
                </div>

                <ChevronRight className="w-4 h-4 text-slate-400 dark:text-slate-500 group-hover:text-[#065F46] dark:group-hover:text-[#10B981] group-hover:translate-x-0.5 transition-all shrink-0" />
              </Link>
            );
          })}
        </div>
      </section>

      {/* Daily Methali strip — rotates from real seed content */}
      {featuredProverb && (
        <Link
          to="/nyenzo"
          className="kh-rise block rounded-2xl bg-gradient-to-r from-amber-500/10 to-emerald-500/10 dark:from-amber-500/10 dark:to-[#10B981]/10 border border-amber-500/25 dark:border-amber-500/20 p-3.5 sm:p-4 hover:border-amber-500/45 transition-colors group"
          style={{ animationDelay: '300ms' }}
        >
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 mb-1">
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <BilingualText text="Methali ya Leo [Proverb of the Day]" mutedBracket />
          </div>
          <p className="font-heading text-sm sm:text-base font-bold text-[#0F172A] dark:text-[#F8FAFC] group-hover:text-[#92400E] dark:group-hover:text-amber-300 transition-colors">
            <BilingualText text={featuredProverb.termSw} />
          </p>
          <p className="text-xs sm:text-[13px] text-slate-500 dark:text-slate-400 mt-1 leading-snug line-clamp-1">
            <BilingualText text={featuredProverb.meaning} mutedBracket />
          </p>
        </Link>
      )}
    </div>
  );
};
