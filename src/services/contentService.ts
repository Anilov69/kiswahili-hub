import {
  SEED_EXTRAS,
  SEED_LESSONS,
  SEED_PAST_PAPERS,
  SEED_QUESTIONS,
} from '../data/seedData';
import type {
  AdminUser,
  ExtraMaterial,
  Lesson,
  PastPaper,
  QuestionItem,
  StudentProgress,
} from '../types/curriculum';
import { isCloudEnabled, supabase } from './supabaseClient';

const KEYS = {
  LESSONS: 'kh_lessons_v1',
  QUESTIONS: 'kh_questions_v1',
  PAPERS: 'kh_papers_v1',
  EXTRAS: 'kh_extras_v1',
  PROGRESS: 'kh_student_progress_v1',
  ADMIN_USERS: 'kh_admin_users_v1',
  ADMIN_SESSION: 'kh_admin_session_v1',
} as const;

interface StoredAdminAccount {
  id: string;
  email: string;
  name: string;
  passwordHash: string;
  createdAt: string;
}

function readLocalList<T>(key: string, seed: T[]): T[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) {
      localStorage.setItem(key, JSON.stringify(seed));
      return seed;
    }
    return JSON.parse(raw) as T[];
  } catch {
    return seed;
  }
}

function writeLocalList<T>(key: string, data: T[]): void {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    // Ignore quota errors
  }
}

async function hashPassword(password: string): Promise<string> {
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const encoder = new TextEncoder();
    const data = encoder.encode(`kh_salt_${password}`);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(hashBuffer))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  return btoa(password);
}

export function generateId(prefix = 'item'): string {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

// ==========================================
// STUDENT PROGRESS (Zero-Login Local Storage)
// ==========================================
export function loadStudentProgress(): StudentProgress {
  try {
    const raw = localStorage.getItem(KEYS.PROGRESS);
    if (!raw) return { completedIds: [], bookmarkedIds: [] };
    const parsed = JSON.parse(raw) as Partial<StudentProgress>;
    return {
      completedIds: Array.isArray(parsed.completedIds) ? parsed.completedIds : [],
      bookmarkedIds: Array.isArray(parsed.bookmarkedIds) ? parsed.bookmarkedIds : [],
    };
  } catch {
    return { completedIds: [], bookmarkedIds: [] };
  }
}

export function saveStudentProgress(progress: StudentProgress): void {
  try {
    localStorage.setItem(KEYS.PROGRESS, JSON.stringify(progress));
  } catch {
    // Ignore storage errors
  }
}

// ==========================================
// INSTANT ADMIN AUTH (No OTP / No Verification)
// ==========================================
export async function getCurrentAdmin(): Promise<AdminUser | null> {
  if (isCloudEnabled && supabase) {
    const { data } = await supabase.auth.getUser();
    if (data.user) {
      return {
        id: data.user.id,
        email: data.user.email ?? '',
        name: (data.user.user_metadata?.name as string) || data.user.email?.split('@')[0] || 'Admin',
        createdAt: data.user.created_at,
      };
    }
    return null;
  }

  try {
    const raw = localStorage.getItem(KEYS.ADMIN_SESSION);
    return raw ? (JSON.parse(raw) as AdminUser) : null;
  } catch {
    return null;
  }
}

export async function signUpAdminInstant(
  email: string,
  password: string,
  name?: string
): Promise<AdminUser> {
  const cleanEmail = email.trim().toLowerCase();
  const displayName = (name || cleanEmail.split('@')[0] || 'Admin').trim();

  if (!cleanEmail || !cleanEmail.includes('@')) {
    throw new Error('Weka barua pepe sahihi [Enter a valid email address].');
  }
  if (password.length < 6) {
    throw new Error('Nenosiri lazima liwe na herufi 6 au zaidi [Password must be at least 6 characters].');
  }

  if (isCloudEnabled && supabase) {
    const { data, error } = await supabase.auth.signUp({
      email: cleanEmail,
      password,
      options: {
        data: { name: displayName },
      },
    });
    if (error) throw new Error(error.message);
    if (!data.user) throw new Error('Usajili umeshindwa [Registration failed].');
    if (!data.session) {
      throw new Error(
        'Akaunti imeundwa lakini uthibitisho wa barua pepe umewashwa kwenye Supabase. Zima "Confirm email" kwenye Supabase Auth Settings ili kuingia papo hapo.'
      );
    }
    return {
      id: data.user.id,
      email: data.user.email ?? cleanEmail,
      name: displayName,
      createdAt: data.user.created_at,
    };
  }

  // Zero-config Local Mode: immediate activation, zero OTP
  const users = readLocalList<StoredAdminAccount>(KEYS.ADMIN_USERS, []);
  if (users.some((u) => u.email === cleanEmail)) {
    throw new Error('Barua pepe hii tayari imesajiliwa. Tafadhali ingia [This email is already registered. Please sign in].');
  }

  const passwordHash = await hashPassword(password);
  const newUser: StoredAdminAccount = {
    id: generateId('admin'),
    email: cleanEmail,
    name: displayName,
    passwordHash,
    createdAt: new Date().toISOString(),
  };

  writeLocalList(KEYS.ADMIN_USERS, [...users, newUser]);

  const sessionUser: AdminUser = {
    id: newUser.id,
    email: newUser.email,
    name: newUser.name,
    createdAt: newUser.createdAt,
  };
  localStorage.setItem(KEYS.ADMIN_SESSION, JSON.stringify(sessionUser));
  return sessionUser;
}

export async function signInAdminInstant(email: string, password: string): Promise<AdminUser> {
  const cleanEmail = email.trim().toLowerCase();

  if (isCloudEnabled && supabase) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: cleanEmail,
      password,
    });
    if (error) throw new Error(error.message);
    if (!data.user) throw new Error('Kuingia kumeshindwa [Sign in failed].');
    return {
      id: data.user.id,
      email: data.user.email ?? cleanEmail,
      name: (data.user.user_metadata?.name as string) || cleanEmail.split('@')[0] || 'Admin',
      createdAt: data.user.created_at,
    };
  }

  const users = readLocalList<StoredAdminAccount>(KEYS.ADMIN_USERS, []);
  const passwordHash = await hashPassword(password);
  const found = users.find((u) => u.email === cleanEmail && u.passwordHash === passwordHash);

  if (!found) {
    throw new Error('Barua pepe au nenosiri si sahihi [Invalid email or password].');
  }

  const sessionUser: AdminUser = {
    id: found.id,
    email: found.email,
    name: found.name,
    createdAt: found.createdAt,
  };
  localStorage.setItem(KEYS.ADMIN_SESSION, JSON.stringify(sessionUser));
  return sessionUser;
}

export async function signOutAdmin(): Promise<void> {
  if (isCloudEnabled && supabase) {
    await supabase.auth.signOut();
    return;
  }
  localStorage.removeItem(KEYS.ADMIN_SESSION);
}

// ==========================================
// LESSONS CRUD
// ==========================================
export async function fetchLessons(): Promise<Lesson[]> {
  if (isCloudEnabled && supabase) {
    const { data, error } = await supabase
      .from('lessons')
      .select('*')
      .order('created_at', { ascending: false });
    if (!error && data) {
      return data.map((row) => ({
        id: row.id,
        title: row.title,
        topic: row.topic,
        level: row.level,
        summary: row.summary,
        takeaways: row.takeaways ?? [],
        content: row.content,
        examples: row.examples ?? [],
        practice: row.practice_question ?? undefined,
        published: row.published,
        createdAt: row.created_at,
        updatedAt: row.updated_at,
      }));
    }
  }
  return readLocalList<Lesson>(KEYS.LESSONS, SEED_LESSONS);
}

export async function upsertLesson(lesson: Lesson): Promise<Lesson[]> {
  const now = new Date().toISOString();
  const payload: Lesson = { ...lesson, updatedAt: now, createdAt: lesson.createdAt || now };

  if (isCloudEnabled && supabase) {
    const { error } = await supabase.from('lessons').upsert({
      id: payload.id,
      title: payload.title,
      topic: payload.topic,
      level: payload.level,
      summary: payload.summary,
      takeaways: payload.takeaways,
      content: payload.content,
      examples: payload.examples,
      practice_question: payload.practice ?? null,
      published: payload.published,
      created_at: payload.createdAt,
      updated_at: payload.updatedAt,
    });
    if (error) throw new Error(error.message);
    return fetchLessons();
  }

  const current = readLocalList<Lesson>(KEYS.LESSONS, SEED_LESSONS);
  const exists = current.some((l) => l.id === payload.id);
  const next = exists
    ? current.map((l) => (l.id === payload.id ? payload : l))
    : [payload, ...current];
  writeLocalList(KEYS.LESSONS, next);
  return next;
}

export async function removeLesson(id: string): Promise<Lesson[]> {
  if (isCloudEnabled && supabase) {
    const { error } = await supabase.from('lessons').delete().eq('id', id);
    if (error) throw new Error(error.message);
    return fetchLessons();
  }
  const next = readLocalList<Lesson>(KEYS.LESSONS, SEED_LESSONS).filter((l) => l.id !== id);
  writeLocalList(KEYS.LESSONS, next);
  return next;
}

// ==========================================
// QUESTIONS & CBC SCENARIOS CRUD
// ==========================================
export async function fetchQuestions(): Promise<QuestionItem[]> {
  if (isCloudEnabled && supabase) {
    const { data, error } = await supabase
      .from('questions')
      .select('*')
      .order('created_at', { ascending: false });
    if (!error && data) {
      return data.map((row) => ({
        id: row.id,
        title: row.title,
        topic: row.topic,
        level: row.level,
        type: row.type,
        scenarioContext: row.scenario_context ?? undefined,
        prompt: row.prompt,
        markingGuide: row.marking_guide ?? undefined,
        sampleApproach: row.sample_approach ?? undefined,
        quizOptions: row.quiz_options ?? undefined,
        correctOptionIndex: row.correct_option_index ?? undefined,
        explanation: row.explanation ?? undefined,
        published: row.published,
        createdAt: row.created_at,
        updatedAt: row.updated_at,
      }));
    }
  }
  return readLocalList<QuestionItem>(KEYS.QUESTIONS, SEED_QUESTIONS);
}

export async function upsertQuestion(item: QuestionItem): Promise<QuestionItem[]> {
  const now = new Date().toISOString();
  const payload: QuestionItem = { ...item, updatedAt: now, createdAt: item.createdAt || now };

  if (isCloudEnabled && supabase) {
    const { error } = await supabase.from('questions').upsert({
      id: payload.id,
      title: payload.title,
      topic: payload.topic,
      level: payload.level,
      type: payload.type,
      scenario_context: payload.scenarioContext ?? null,
      prompt: payload.prompt,
      marking_guide: payload.markingGuide ?? null,
      sample_approach: payload.sampleApproach ?? null,
      quiz_options: payload.quizOptions ?? [],
      correct_option_index: payload.correctOptionIndex ?? null,
      explanation: payload.explanation ?? null,
      published: payload.published,
      created_at: payload.createdAt,
      updated_at: payload.updatedAt,
    });
    if (error) throw new Error(error.message);
    return fetchQuestions();
  }

  const current = readLocalList<QuestionItem>(KEYS.QUESTIONS, SEED_QUESTIONS);
  const exists = current.some((q) => q.id === payload.id);
  const next = exists
    ? current.map((q) => (q.id === payload.id ? payload : q))
    : [payload, ...current];
  writeLocalList(KEYS.QUESTIONS, next);
  return next;
}

export async function removeQuestion(id: string): Promise<QuestionItem[]> {
  if (isCloudEnabled && supabase) {
    const { error } = await supabase.from('questions').delete().eq('id', id);
    if (error) throw new Error(error.message);
    return fetchQuestions();
  }
  const next = readLocalList<QuestionItem>(KEYS.QUESTIONS, SEED_QUESTIONS).filter((q) => q.id !== id);
  writeLocalList(KEYS.QUESTIONS, next);
  return next;
}

// ==========================================
// PAST PAPERS CRUD
// ==========================================
export async function fetchPastPapers(): Promise<PastPaper[]> {
  if (isCloudEnabled && supabase) {
    const { data, error } = await supabase
      .from('past_papers')
      .select('*')
      .order('year', { ascending: false });
    if (!error && data) {
      return data.map((row) => ({
        id: row.id,
        title: row.title,
        year: row.year,
        term: row.term,
        paperNumber: row.paper_number,
        source: row.source,
        resourceUrl: row.resource_url,
        examinerTips: row.examiner_tips,
        published: row.published,
        createdAt: row.created_at,
        updatedAt: row.updated_at,
      }));
    }
  }
  return readLocalList<PastPaper>(KEYS.PAPERS, SEED_PAST_PAPERS);
}

export async function upsertPastPaper(paper: PastPaper): Promise<PastPaper[]> {
  const now = new Date().toISOString();
  const payload: PastPaper = { ...paper, updatedAt: now, createdAt: paper.createdAt || now };

  if (isCloudEnabled && supabase) {
    const { error } = await supabase.from('past_papers').upsert({
      id: payload.id,
      title: payload.title,
      year: payload.year,
      term: payload.term,
      paper_number: payload.paperNumber,
      source: payload.source,
      resource_url: payload.resourceUrl,
      examiner_tips: payload.examinerTips,
      published: payload.published,
      created_at: payload.createdAt,
      updated_at: payload.updatedAt,
    });
    if (error) throw new Error(error.message);
    return fetchPastPapers();
  }

  const current = readLocalList<PastPaper>(KEYS.PAPERS, SEED_PAST_PAPERS);
  const exists = current.some((p) => p.id === payload.id);
  const next = exists
    ? current.map((p) => (p.id === payload.id ? payload : p))
    : [payload, ...current];
  writeLocalList(KEYS.PAPERS, next);
  return next;
}

export async function removePastPaper(id: string): Promise<PastPaper[]> {
  if (isCloudEnabled && supabase) {
    const { error } = await supabase.from('past_papers').delete().eq('id', id);
    if (error) throw new Error(error.message);
    return fetchPastPapers();
  }
  const next = readLocalList<PastPaper>(KEYS.PAPERS, SEED_PAST_PAPERS).filter((p) => p.id !== id);
  writeLocalList(KEYS.PAPERS, next);
  return next;
}

// ==========================================
// EXTRA REVISION MATERIALS CRUD
// ==========================================
export async function fetchExtras(): Promise<ExtraMaterial[]> {
  if (isCloudEnabled && supabase) {
    const { data, error } = await supabase
      .from('extras')
      .select('*')
      .order('created_at', { ascending: false });
    if (!error && data) {
      return data.map((row) => ({
        id: row.id,
        title: row.title,
        category: row.category,
        termSw: row.term_sw,
        meaning: row.meaning,
        usageExample: row.usage_example,
        examTip: row.exam_tip ?? undefined,
        published: row.published,
        createdAt: row.created_at,
        updatedAt: row.updated_at,
      }));
    }
  }
  return readLocalList<ExtraMaterial>(KEYS.EXTRAS, SEED_EXTRAS);
}

export async function upsertExtra(extra: ExtraMaterial): Promise<ExtraMaterial[]> {
  const now = new Date().toISOString();
  const payload: ExtraMaterial = { ...extra, updatedAt: now, createdAt: extra.createdAt || now };

  if (isCloudEnabled && supabase) {
    const { error } = await supabase.from('extras').upsert({
      id: payload.id,
      title: payload.title,
      category: payload.category,
      term_sw: payload.termSw,
      meaning: payload.meaning,
      usage_example: payload.usageExample,
      exam_tip: payload.examTip ?? null,
      published: payload.published,
      created_at: payload.createdAt,
      updated_at: payload.updatedAt,
    });
    if (error) throw new Error(error.message);
    return fetchExtras();
  }

  const current = readLocalList<ExtraMaterial>(KEYS.EXTRAS, SEED_EXTRAS);
  const exists = current.some((e) => e.id === payload.id);
  const next = exists
    ? current.map((e) => (e.id === payload.id ? payload : e))
    : [payload, ...current];
  writeLocalList(KEYS.EXTRAS, next);
  return next;
}

export async function removeExtra(id: string): Promise<ExtraMaterial[]> {
  if (isCloudEnabled && supabase) {
    const { error } = await supabase.from('extras').delete().eq('id', id);
    if (error) throw new Error(error.message);
    return fetchExtras();
  }
  const next = readLocalList<ExtraMaterial>(KEYS.EXTRAS, SEED_EXTRAS).filter((e) => e.id !== id);
  writeLocalList(KEYS.EXTRAS, next);
  return next;
}
