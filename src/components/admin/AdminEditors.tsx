import React, { useState } from 'react';
import { Info, X } from 'lucide-react';
import { BilingualText } from '../../context/TranslationContext';
import { generateId } from '../../services/contentService';
import type {
  ClassLevel,
  CurriculumTopic,
  ExtraCategory,
  ExtraMaterial,
  Lesson,
  PastPaper,
  QuestionItem,
  QuestionType,
} from '../../types/curriculum';

const TOPICS: CurriculumTopic[] = [
  'Sarufi',
  'Insha',
  'Ufahamu',
  'Ufupisho',
  'Tafsiri',
  'Fasihi',
  'Kusikiliza na Kuzungumza',
];

const LEVELS: ClassLevel[] = ['S3', 'S4', 'S3-S4'];

const fieldClass =
  'w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] dark:bg-[#0B1120] border border-[#E2E8F0] dark:border-[#1E293B] text-sm text-[#0F172A] dark:text-[#F8FAFC] placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#065F46]/20 dark:focus:ring-[#10B981]/25 focus:border-[#065F46] dark:focus:border-[#10B981]';

const labelClass = 'block text-xs font-semibold text-slate-700 dark:text-slate-300';

const BracketHint: React.FC<{ sample?: string }> = ({
  sample = 'Kichwa cha habari [Heading].',
}) => (
  <div className="rounded-xl bg-emerald-500/8 dark:bg-[#10B981]/10 border border-emerald-500/20 p-3 text-xs text-slate-700 dark:text-slate-200 flex items-start gap-2">
    <Info className="w-4 h-4 text-[#065F46] dark:text-[#10B981] shrink-0 mt-0.5" />
    <div className="space-y-1">
      <p>
        <strong className="text-[#0F172A] dark:text-white">[EN] Bracket Tip:</strong> Wrap English
        translations in{' '}
        <code className="px-1 py-0.5 rounded bg-white dark:bg-[#131C31] border border-[#E2E8F0] dark:border-[#1E293B] font-mono text-[11px]">
          [square brackets]
        </code>{' '}
        (e.g. <code className="font-mono text-[11px]">{sample}</code>). Students can toggle them
        ON/OFF globally.
      </p>
      <p className="text-slate-600 dark:text-slate-300">
        Live preview: <BilingualText text={sample} />
      </p>
    </div>
  </div>
);

const ModalShell: React.FC<{
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}> = ({ title, onClose, children }) => (
  <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
    <div className="bg-white dark:bg-[#131C31] border border-[#E2E8F0] dark:border-[#1E293B] w-full sm:max-w-2xl max-h-[92vh] rounded-t-3xl sm:rounded-2xl shadow-xl flex flex-col overflow-hidden">
      <div className="px-5 py-4 border-b border-[#E2E8F0] dark:border-[#1E293B] flex items-center justify-between">
        <h2 className="font-heading text-base sm:text-lg font-bold text-[#0F172A] dark:text-[#F8FAFC]">
          {title}
        </h2>
        <button
          type="button"
          onClick={onClose}
          className="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
      <div className="p-5 overflow-y-auto space-y-4">{children}</div>
    </div>
  </div>
);

const ModalActions: React.FC<{
  onClose: () => void;
  saving: boolean;
  saveLabel: string;
}> = ({ onClose, saving, saveLabel }) => (
  <div className="flex justify-end gap-2 pt-2">
    <button
      type="button"
      onClick={onClose}
      className="px-4 py-2.5 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
    >
      Cancel
    </button>
    <button
      type="submit"
      disabled={saving}
      className="px-5 py-2.5 rounded-xl bg-[#065F46] hover:bg-[#047857] dark:bg-[#10B981] dark:hover:bg-emerald-400 disabled:opacity-60 text-white dark:text-[#0B1120] text-xs sm:text-sm font-heading font-bold cursor-pointer"
    >
      {saving ? 'Saving...' : saveLabel}
    </button>
  </div>
);

// ==========================================
// 1. LESSON EDITOR
// ==========================================
export const LessonEditorModal: React.FC<{
  initial?: Lesson | null;
  onSave: (lesson: Lesson) => Promise<void>;
  onClose: () => void;
}> = ({ initial, onSave, onClose }) => {
  const [title, setTitle] = useState(initial?.title ?? '');
  const [topic, setTopic] = useState<CurriculumTopic>(initial?.topic ?? 'Sarufi');
  const [level, setLevel] = useState<ClassLevel>(initial?.level ?? 'S3-S4');
  const [summary, setSummary] = useState(initial?.summary ?? '');
  const [takeawaysText, setTakeawaysText] = useState((initial?.takeaways ?? []).join('\n'));
  const [content, setContent] = useState(initial?.content ?? '');
  const [examplesText, setExamplesText] = useState(
    (initial?.examples ?? []).map((e) => (e.note ? `${e.sw} | ${e.note}` : e.sw)).join('\n')
  );
  const [published, setPublished] = useState(initial?.published ?? true);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const takeaways = takeawaysText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean);
      const examples = examplesText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line) => {
          const [sw, note] = line.split('|').map((p) => p.trim());
          return note ? { sw, note } : { sw };
        });

      await onSave({
        id: initial?.id ?? generateId('lesson'),
        title,
        topic,
        level,
        summary,
        takeaways,
        content,
        examples,
        practice: initial?.practice,
        published,
        createdAt: initial?.createdAt ?? new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <ModalShell title={initial ? 'Edit Lesson (Somo)' : 'New Lesson (Somo Jipya)'} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <BracketHint />

        <div className="space-y-1">
          <label className={labelClass}>Title</label>
          <input
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Uandishi wa Hotuba [Speech Writing]"
            className={fieldClass}
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className={labelClass}>Topic</label>
            <select
              value={topic}
              onChange={(e) => setTopic(e.target.value as CurriculumTopic)}
              className={fieldClass}
            >
              {TOPICS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1">
            <label className={labelClass}>Class Level</label>
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value as ClassLevel)}
              className={fieldClass}
            >
              {LEVELS.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-1">
          <label className={labelClass}>Short Summary</label>
          <textarea
            required
            rows={2}
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            placeholder="Muhtasari mfupi [Short summary]."
            className={fieldClass}
          />
        </div>

        <div className="space-y-1">
          <label className={labelClass}>Key Takeaways (one per line)</label>
          <textarea
            rows={3}
            value={takeawaysText}
            onChange={(e) => setTakeawaysText(e.target.value)}
            placeholder="Jambo muhimu la kwanza [First key takeaway]."
            className={fieldClass}
          />
        </div>

        <div className="space-y-1">
          <label className={labelClass}>Lesson Body / Notes</label>
          <textarea
            required
            rows={5}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Maelezo kamili ya somo [Full lesson explanation]..."
            className={fieldClass}
          />
        </div>

        <div className="space-y-1">
          <label className={labelClass}>Example Sentences (one per line, optional `| note`)</label>
          <textarea
            rows={3}
            value={examplesText}
            onChange={(e) => setExamplesText(e.target.value)}
            placeholder="Kitabu changu kimepotea [My book is lost]. | KI-VI singular"
            className={fieldClass}
          />
        </div>

        <label className="flex items-center gap-2 text-sm font-medium text-[#0F172A] dark:text-slate-200 cursor-pointer">
          <input
            type="checkbox"
            checked={published}
            onChange={(e) => setPublished(e.target.checked)}
            className="w-4 h-4 accent-[#065F46] dark:accent-[#10B981]"
          />
          <span>Publish immediately to students</span>
        </label>

        <ModalActions onClose={onClose} saving={saving} saveLabel="Save Lesson" />
      </form>
    </ModalShell>
  );
};

// ==========================================
// 2. QUESTION / CBC SCENARIO EDITOR
// ==========================================
export const QuestionEditorModal: React.FC<{
  initial?: QuestionItem | null;
  onSave: (item: QuestionItem) => Promise<void>;
  onClose: () => void;
}> = ({ initial, onSave, onClose }) => {
  const [title, setTitle] = useState(initial?.title ?? '');
  const [topic, setTopic] = useState<CurriculumTopic>(initial?.topic ?? 'Insha');
  const [level, setLevel] = useState<ClassLevel>(initial?.level ?? 'S4');
  const [type, setType] = useState<QuestionType>(initial?.type ?? 'cbc_scenario');
  const [scenarioContext, setScenarioContext] = useState(initial?.scenarioContext ?? '');
  const [prompt, setPrompt] = useState(initial?.prompt ?? '');
  const [markingGuide, setMarkingGuide] = useState(initial?.markingGuide ?? '');
  const [sampleApproach, setSampleApproach] = useState(initial?.sampleApproach ?? '');
  const [optionsText, setOptionsText] = useState((initial?.quizOptions ?? []).join('\n'));
  const [correctOptionIndex, setCorrectOptionIndex] = useState(initial?.correctOptionIndex ?? 0);
  const [explanation, setExplanation] = useState(initial?.explanation ?? '');
  const [published, setPublished] = useState(initial?.published ?? true);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const quizOptions = optionsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean);

      await onSave({
        id: initial?.id ?? generateId('question'),
        title,
        topic,
        level,
        type,
        scenarioContext: scenarioContext.trim() || undefined,
        prompt,
        markingGuide: markingGuide.trim() || undefined,
        sampleApproach: sampleApproach.trim() || undefined,
        quizOptions: type === 'quick_drill' ? quizOptions : undefined,
        correctOptionIndex: type === 'quick_drill' ? Number(correctOptionIndex) : undefined,
        explanation: type === 'quick_drill' ? explanation.trim() || undefined : undefined,
        published,
        createdAt: initial?.createdAt ?? new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <ModalShell
      title={initial ? 'Edit Question / CBC Scenario' : 'New Question / CBC Scenario'}
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <BracketHint sample="Andika hotuba fupi [Write a short speech]." />

        <div className="space-y-1">
          <label className={labelClass}>Title</label>
          <input
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Shughuli Jumuishi: Hotuba ya Siku ya Mazingira [Environment Day Speech]"
            className={fieldClass}
          />
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          <div className="space-y-1">
            <label className={labelClass}>Type</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as QuestionType)}
              className={fieldClass}
            >
              <option value="cbc_scenario">CBC Scenario</option>
              <option value="quick_drill">Quick Drill Quiz</option>
            </select>
          </div>
          <div className="space-y-1">
            <label className={labelClass}>Topic</label>
            <select
              value={topic}
              onChange={(e) => setTopic(e.target.value as CurriculumTopic)}
              className={fieldClass}
            >
              {TOPICS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1">
            <label className={labelClass}>Level</label>
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value as ClassLevel)}
              className={fieldClass}
            >
              {LEVELS.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>
          </div>
        </div>

        {type === 'cbc_scenario' && (
          <div className="space-y-1">
            <label className={labelClass}>Scenario Context (Muktadha / Hali Halisi)</label>
            <textarea
              rows={3}
              value={scenarioContext}
              onChange={(e) => setScenarioContext(e.target.value)}
              placeholder="Eleza hali halisi ya kijamii au shuleni [Describe the real-life situation]..."
              className={fieldClass}
            />
          </div>
        )}

        <div className="space-y-1">
          <label className={labelClass}>Task / Question Prompt</label>
          <textarea
            required
            rows={3}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Jukumu la mwanafunzi [Student task]..."
            className={fieldClass}
          />
        </div>

        {type === 'quick_drill' ? (
          <div className="space-y-3 rounded-xl bg-[#F8FAFC] dark:bg-[#0B1120]/70 border border-[#E2E8F0] dark:border-[#1E293B] p-3.5">
            <div className="space-y-1">
              <label className={labelClass}>Quiz Options (one per line)</label>
              <textarea
                rows={4}
                value={optionsText}
                onChange={(e) => setOptionsText(e.target.value)}
                placeholder={'Chaguo A [Option A]\nChaguo B [Option B]'}
                className={fieldClass}
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className={labelClass}>Correct Option Index (0-based)</label>
                <input
                  type="number"
                  min={0}
                  value={correctOptionIndex}
                  onChange={(e) => setCorrectOptionIndex(Number(e.target.value))}
                  className={fieldClass}
                />
              </div>
              <div className="space-y-1">
                <label className={labelClass}>Explanation</label>
                <input
                  value={explanation}
                  onChange={(e) => setExplanation(e.target.value)}
                  placeholder="Sababu ya jibu sahihi [Why it is correct]"
                  className={fieldClass}
                />
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="space-y-1">
              <label className={labelClass}>UNEB Marking Guide (Mwongozo wa Majibu)</label>
              <textarea
                rows={4}
                value={markingGuide}
                onChange={(e) => setMarkingGuide(e.target.value)}
                placeholder={'1. Itifaki [Protocol]...\n2. Maudhui [Content]...'}
                className={fieldClass}
              />
            </div>
            <div className="space-y-1">
              <label className={labelClass}>Sample Approach (Mfano wa Jibu)</label>
              <textarea
                rows={3}
                value={sampleApproach}
                onChange={(e) => setSampleApproach(e.target.value)}
                placeholder="Mfano wa mwanzo wa jibu [Sample opening]..."
                className={fieldClass}
              />
            </div>
          </>
        )}

        <label className="flex items-center gap-2 text-sm font-medium text-[#0F172A] dark:text-slate-200 cursor-pointer">
          <input
            type="checkbox"
            checked={published}
            onChange={(e) => setPublished(e.target.checked)}
            className="w-4 h-4 accent-[#065F46] dark:accent-[#10B981]"
          />
          <span>Publish immediately to students</span>
        </label>

        <ModalActions onClose={onClose} saving={saving} saveLabel="Save Question" />
      </form>
    </ModalShell>
  );
};

// ==========================================
// 3. PAST PAPER EDITOR
// ==========================================
export const PastPaperEditorModal: React.FC<{
  initial?: PastPaper | null;
  onSave: (paper: PastPaper) => Promise<void>;
  onClose: () => void;
}> = ({ initial, onSave, onClose }) => {
  const [title, setTitle] = useState(initial?.title ?? '');
  const [year, setYear] = useState(initial?.year ?? 2025);
  const [term, setTerm] = useState(initial?.term ?? 'Term 3 Mock');
  const [paperNumber, setPaperNumber] = useState(initial?.paperNumber ?? '336/1');
  const [source, setSource] = useState(initial?.source ?? '');
  const [resourceUrl, setResourceUrl] = useState(initial?.resourceUrl ?? '');
  const [examinerTips, setExaminerTips] = useState(initial?.examinerTips ?? '');
  const [published, setPublished] = useState(initial?.published ?? true);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSave({
        id: initial?.id ?? generateId('paper'),
        title,
        year: Number(year),
        term,
        paperNumber,
        source,
        resourceUrl,
        examinerTips,
        published,
        createdAt: initial?.createdAt ?? new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <ModalShell title={initial ? 'Edit Past Paper' : 'Add Past Paper'} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <BracketHint sample="Mtihani wa Mwisho wa Mwaka [End of Year Exam]." />

        <div className="space-y-1">
          <label className={labelClass}>Paper Title</label>
          <input
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. UNEB 336/1 — Karatasi ya Mfano [Sample Paper]"
            className={fieldClass}
          />
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          <div className="space-y-1">
            <label className={labelClass}>Year</label>
            <input
              type="number"
              required
              value={year}
              onChange={(e) => setYear(Number(e.target.value))}
              className={fieldClass}
            />
          </div>
          <div className="space-y-1">
            <label className={labelClass}>Paper No.</label>
            <select
              value={paperNumber}
              onChange={(e) => setPaperNumber(e.target.value)}
              className={fieldClass}
            >
              <option value="336/1">336/1</option>
              <option value="336/2">336/2</option>
            </select>
          </div>
          <div className="space-y-1">
            <label className={labelClass}>Term / Set</label>
            <input
              required
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              placeholder="Term 3 / UNEB"
              className={fieldClass}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className={labelClass}>Source / School</label>
            <input
              required
              value={source}
              onChange={(e) => setSource(e.target.value)}
              placeholder="e.g. UNEB / Wakisha / Kampala Mock"
              className={fieldClass}
            />
          </div>
          <div className="space-y-1">
            <label className={labelClass}>PDF / Resource URL</label>
            <input
              required
              type="url"
              value={resourceUrl}
              onChange={(e) => setResourceUrl(e.target.value)}
              placeholder="https://..."
              className={fieldClass}
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className={labelClass}>Examiner Tips (Vidokezo vya Mtahini)</label>
          <textarea
            required
            rows={3}
            value={examinerTips}
            onChange={(e) => setExaminerTips(e.target.value)}
            placeholder="Tahadhari muhimu kwa watahiniwa [Key traps to avoid]..."
            className={fieldClass}
          />
        </div>

        <label className="flex items-center gap-2 text-sm font-medium text-[#0F172A] dark:text-slate-200 cursor-pointer">
          <input
            type="checkbox"
            checked={published}
            onChange={(e) => setPublished(e.target.checked)}
            className="w-4 h-4 accent-[#065F46] dark:accent-[#10B981]"
          />
          <span>Publish immediately to students</span>
        </label>

        <ModalActions onClose={onClose} saving={saving} saveLabel="Save Past Paper" />
      </form>
    </ModalShell>
  );
};

// ==========================================
// 4. EXTRA REVISION MATERIAL EDITOR
// ==========================================
export const ExtraEditorModal: React.FC<{
  initial?: ExtraMaterial | null;
  onSave: (extra: ExtraMaterial) => Promise<void>;
  onClose: () => void;
}> = ({ initial, onSave, onClose }) => {
  const [title, setTitle] = useState(initial?.title ?? '');
  const [category, setCategory] = useState<ExtraCategory>(initial?.category ?? 'Methali');
  const [termSw, setTermSw] = useState(initial?.termSw ?? '');
  const [meaning, setMeaning] = useState(initial?.meaning ?? '');
  const [usageExample, setUsageExample] = useState(initial?.usageExample ?? '');
  const [examTip, setExamTip] = useState(initial?.examTip ?? '');
  const [published, setPublished] = useState(initial?.published ?? true);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSave({
        id: initial?.id ?? generateId('extra'),
        title,
        category,
        termSw,
        meaning,
        usageExample,
        examTip: examTip.trim() || undefined,
        published,
        createdAt: initial?.createdAt ?? new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <ModalShell
      title={initial ? 'Edit Extra Material' : 'New Extra Material (Nyenzo)'}
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <BracketHint sample="Kufa moyo [To lose heart / give up]." />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className={labelClass}>Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as ExtraCategory)}
              className={fieldClass}
            >
              <option value="Methali">Methali [Proverb]</option>
              <option value="Nahau">Nahau [Idiom]</option>
              <option value="Msamiati">Msamiati [Vocabulary]</option>
              <option value="Checklist">Checklist [Exam Checklist]</option>
            </select>
          </div>
          <div className="space-y-1">
            <label className={labelClass}>Label / Subtitle</label>
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Nahau ya Uvumilivu [Idiom of Perseverance]"
              className={fieldClass}
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className={labelClass}>Proverb / Idiom / Term (Kiswahili + [EN])</label>
          <input
            required
            value={termSw}
            onChange={(e) => setTermSw(e.target.value)}
            placeholder="e.g. Mgeni njoo mwenyeji apone [Welcome guest, host prospers]."
            className={fieldClass}
          />
        </div>

        <div className="space-y-1">
          <label className={labelClass}>Meaning (Maana)</label>
          <textarea
            required
            rows={2}
            value={meaning}
            onChange={(e) => setMeaning(e.target.value)}
            className={fieldClass}
          />
        </div>

        <div className="space-y-1">
          <label className={labelClass}>Usage Example (Matumizi)</label>
          <textarea
            required
            rows={2}
            value={usageExample}
            onChange={(e) => setUsageExample(e.target.value)}
            className={fieldClass}
          />
        </div>

        <div className="space-y-1">
          <label className={labelClass}>Exam Tip (Optional)</label>
          <input
            value={examTip}
            onChange={(e) => setExamTip(e.target.value)}
            className={fieldClass}
          />
        </div>

        <label className="flex items-center gap-2 text-sm font-medium text-[#0F172A] dark:text-slate-200 cursor-pointer">
          <input
            type="checkbox"
            checked={published}
            onChange={(e) => setPublished(e.target.checked)}
            className="w-4 h-4 accent-[#065F46] dark:accent-[#10B981]"
          />
          <span>Publish immediately to students</span>
        </label>

        <ModalActions onClose={onClose} saving={saving} saveLabel="Save Material" />
      </form>
    </ModalShell>
  );
};
