export type CurriculumTopic =
  | 'Sarufi'
  | 'Insha'
  | 'Ufahamu'
  | 'Ufupisho'
  | 'Tafsiri'
  | 'Fasihi'
  | 'Kusikiliza na Kuzungumza';

export type ClassLevel = 'S3' | 'S4' | 'S3-S4';

export type ModuleKey = 'lessons' | 'questions' | 'past_papers' | 'extras';

export interface LessonExample {
  sw: string;
  note?: string;
}

export interface LessonPracticeCheck {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Lesson {
  id: string;
  title: string;
  topic: CurriculumTopic;
  level: ClassLevel;
  summary: string;
  takeaways: string[];
  content: string;
  examples: LessonExample[];
  practice?: LessonPracticeCheck;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

export type QuestionType = 'cbc_scenario' | 'quick_drill';

export interface QuestionItem {
  id: string;
  title: string;
  topic: CurriculumTopic;
  level: ClassLevel;
  type: QuestionType;
  scenarioContext?: string;
  prompt: string;
  markingGuide?: string;
  sampleApproach?: string;
  quizOptions?: string[];
  correctOptionIndex?: number;
  explanation?: string;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface PastPaper {
  id: string;
  title: string;
  year: number;
  term: string;
  paperNumber: string;
  source: string;
  resourceUrl: string;
  examinerTips: string;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

export type ExtraCategory = 'Methali' | 'Nahau' | 'Msamiati' | 'Checklist';

export interface ExtraMaterial {
  id: string;
  title: string;
  category: ExtraCategory;
  termSw: string;
  meaning: string;
  usageExample: string;
  examTip?: string;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  createdAt: string;
}

export interface StudentProgress {
  completedIds: string[];
  bookmarkedIds: string[];
}
