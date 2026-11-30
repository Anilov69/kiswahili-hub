import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  FileText,
  HelpCircle,
  Languages,
  Layers,
  Sparkles,
} from 'lucide-react';
import { BilingualText, useTranslationToggle } from '../context/TranslationContext';
import { useData } from '../context/DataContext';
import { ProgressBanner } from '../components/ProgressBanner';

export const HomePage: React.FC = () => {
  const { lessons, questions, pastPapers, extras } = useData();
  const { showEnglish, toggleEnglish } = useTranslationToggle();

  const modules = [
    {
      to: '/masomo',
      title: 'Masomo [Structured Lessons]',
      desc: 'Sarufi, Ngeli, Insha, Ufahamu na Tafsiri kwa S3–S4 [Grammar, Noun Classes, Composition, Comprehension & Translation for S3–S4].',
      count: lessons.filter((l) => l.published).length,
      unit: 'Masomo [Lessons]',
      icon: BookOpen,
      accent: 'bg-emerald-900 text-white',
    },
    {
      to: '/maswali',
      title: 'Benki ya Maswali [Question Bank & CBC]',
      desc: 'Shughuli Jumuishi za maisha halisi na mwongozo wa UNEB [Real-life Activities of Integration & UNEB marking guides].',
      count: questions.filter((q) => q.published).length,
      unit: 'Maswali [Items]',
      icon: HelpCircle,
      accent: 'bg-amber-700 text-white',
    },
    {
      to: '/karatasi',
      title: 'Karatasi za Zamani [Past Papers]',
      desc: 'Mifano ya UNEB 336/1 & 336/2 na vidokezo vya mtahini [UNEB 336/1 & 336/2 sample papers and examiner tips].',
      count: pastPapers.filter((p) => p.published).length,
      unit: 'Karatasi [Papers]',
      icon: FileText,
      accent: 'bg-slate-800 text-white',
    },
    {
      to: '/nyenzo',
      title: 'Nyenzo za Ziada [Extra Materials]',
      desc: 'Methali, Nahau, Msamiati Muhimu na orodha ya mtihani [Proverbs, Idioms, Core Vocabulary & exam checklists].',
      count: extras.filter((e) => e.published).length,
      unit: 'Nyenzo [Cards]',
      icon: Layers,
      accent: 'bg-teal-800 text-white',
    },
  ];

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Editorial Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-950 via-emerald-900 to-emerald-800 text-white p-6 sm:p-10 shadow-md">
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-medium text-emerald-100">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Uganda UCE (336) • New Lower Secondary Curriculum (CBC)</span>
          </div>

          <h1 className="font-editorial text-2xl sm:text-4xl font-bold leading-tight text-white">
            <BilingualText text="Faulu Kiswahili cha UCE kwa Kujiamini [Excel in UCE Kiswahili with Confidence]" />
          </h1>

          <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed max-w-2xl">
            <BilingualText text="Jukwaa maalum la wanafunzi wa Kidato cha 3 na 4 nchini Uganda. Fanya mazoezi ya hali halisi (CBC), jifunze ngeli na insha, na ujimudu bila intaneti nzito [A dedicated platform for Senior 3 & 4 students in Uganda. Practice real-life CBC scenarios, master noun classes and composition, and revise fast on any phone]." />
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              to="/masomo"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-semibold text-sm transition-colors shadow-sm min-h-[44px]"
            >
              <span>
                <BilingualText text="Anza Masomo [Start Learning]" />
              </span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <button
              type="button"
              onClick={toggleEnglish}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-medium transition-colors cursor-pointer min-h-[44px]"
            >
              <Languages className="w-4 h-4" />
              <span>
                {showEnglish
                  ? 'Ficha Kiingereza [Hide English]'
                  : 'Onyesha Kiingereza [Show English]'}
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Zero-login Student Progress */}
      <ProgressBanner />

      {/* Four Core Modules Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-editorial text-xl sm:text-2xl font-bold text-slate-900">
            <BilingualText text="Moduli za Marudio [Revision Modules]" />
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {modules.map((mod) => {
            const Icon = mod.icon;
            return (
              <Link
                key={mod.to}
                to={mod.to}
                className="group rounded-2xl bg-white border border-stone-200/90 p-5 hover:border-emerald-700/60 hover:shadow-md transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`w-11 h-11 rounded-xl ${mod.accent} flex items-center justify-center shrink-0 shadow-xs`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-mono font-medium bg-stone-100 text-slate-700 border border-stone-200">
                      {mod.count} <span className="ml-1 font-sans"><BilingualText text={mod.unit} mutedBracket /></span>
                    </span>
                  </div>

                  <h3 className="font-editorial text-lg font-bold text-slate-900 group-hover:text-emerald-900 transition-colors">
                    <BilingualText text={mod.title} />
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    <BilingualText text={mod.desc} />
                  </p>
                </div>

                <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-800 group-hover:gap-2.5 transition-all">
                  <span>
                    <BilingualText text="Fungua Moduli [Open Module]" />
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
};
