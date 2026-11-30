import type { ExtraMaterial, Lesson, PastPaper, QuestionItem } from '../types/curriculum';

/**
 * Minimal Seed Data Policy:
 * Exactly 1 high-accuracy UCE sample entry per module (4 sample items total).
 * Admins add all live lessons, CBC scenarios, past papers, and extras via /admin.
 */

export const SEED_LESSONS: Lesson[] = [
  {
    id: 'seed-lesson-ngeli-ki-vi',
    title: 'Ngeli ya KI–VI na Upatanisho wa Kisarufi [KI–VI Noun Class & Concordial Agreement]',
    topic: 'Sarufi',
    level: 'S3-S4',
    summary:
      'Jifunze jinsi nomino za ngeli ya KI–VI zinavyotawala viambishi vya vitenzi, vivumishi, na vimilikishi katika sentensi sahihi za UCE [Learn how KI–VI class nouns govern verb, adjective, and possessive prefixes in accurate UCE sentences].',
    takeaways: [
      'Nomino nyingi za vitu visivyo na uhai huanza kwa ki- (umoja) na vi- (wingi) [Most inanimate object nouns start with ki- (singular) and vi- (plural)].',
      'Nomino zinazoanza kwa ch- (umoja) na vy- (wingi) pia huingia katika ngeli hii (k.m. chakula / vyakula) [Nouns starting with ch- (singular) and vy- (plural) also belong here (e.g. food)].',
      'Tahadhari: Nomino za viumbe hai kama "kijana" au "kiongozi" hufuata ngeli ya A–WA, si KI–VI! [Caution: Living beings like "youth" or "leader" follow A–WA concord, not KI–VI!]',
    ],
    content:
      'Katika mtihani wa UNEB (336), wanafunzi wengi hupoteza alama kwa kuchanganya viambishi vya ngeli ya KI–VI [In the UNEB (336) exam, many students lose marks by mixing up KI–VI class prefixes].\n\nKanuni Kuu [Core Rule]:\n• Umoja [Singular]: Kiambishi awali cha kitenzi ni ki- (kiwakilishi cha nomino) na cha kimilikishi ni ch- (changu, chako, chake) [The verb subject prefix is ki- and the possessive prefix is ch-].\n• Wingi [Plural]: Kiambishi awali cha kitenzi ni vi- na cha kimilikishi ni vy- (vyangu, vyako, vyake) [The verb subject prefix is vi- and the possessive prefix is vy-].\n\nKwa nini ni muhimu? [Why does it matter?]\nKatika insha na tafsiri, upatanisho wa kisarufi huonyesha umahiri wa lugha (Accuracy) [In composition and translation, grammatical agreement demonstrates language accuracy].',
    examples: [
      {
        sw: 'Kitabu changu kipya kimepotea darasani [My new book has gotten lost in the classroom].',
        note: 'Umoja [Singular]: ki-tabu → ch-angu → ki-pya → ki-mepotea',
      },
      {
        sw: 'Vitabu vyangu vipya vimepotea darasani [My new books have gotten lost in the classroom].',
        note: 'Wingi [Plural]: vi-tabu → vy-angu → vi-pya → vi-mepotea',
      },
      {
        sw: 'Chakula kizuri kimepikwa na mpishi [Good food has been cooked by the chef].',
        note: 'Nomino ya ch- [ch- noun]: ch-akula → ki-zuri → ki-mepikwa',
      },
    ],
    practice: {
      question:
        'Chagua sentensi yenye upatanisho sahihi wa kisarufi [Choose the sentence with correct grammatical agreement]:',
      options: [
        'Viti zetu mpya zimevunjika [Our new chairs are broken - incorrect concord].',
        'Viti vyetu vipya vimevunjika [Our new chairs are broken - correct KI–VI concord].',
        'Viti wetu wapya wamevunjika [Our new chairs are broken - A-WA concord].',
        'Viti letu lipya limevunjika [Our new chairs are broken - LI-YA concord].',
      ],
      correctIndex: 1,
      explanation:
        '"Viti" ni wingi wa "kiti" katika ngeli ya KI–VI. Kwa hivyo hutumia "vyetu" (kimilikishi), "vipya" (kivumishi), na "vimevunjika" (kitenzi) ["Viti" is the plural of "kiti" in KI–VI, so it takes vyetu, vipya, and vimevunjika].',
    },
    published: true,
    createdAt: '2026-11-30T10:00:00.000Z',
    updatedAt: '2026-11-30T10:00:00.000Z',
  },
];

export const SEED_QUESTIONS: QuestionItem[] = [
  {
    id: 'seed-question-cbc-barua-rasmi',
    title: 'Shughuli Jumuishi: Barua Rasmi Kuhusu Usafi Shuleni [Activity of Integration: Formal Letter on School Hygiene]',
    topic: 'Insha',
    level: 'S4',
    type: 'cbc_scenario',
    scenarioContext:
      'Katika shule yako ya sekondari, tatizo la uchafu na ukosefu wa maji safi ya kunywa limeanza kuathiri afya ya wanafunzi. Wanafunzi wengi wanakosa masomo kwa sababu ya magonjwa ya tumbo [At your secondary school, poor hygiene and lack of clean drinking water have begun affecting student health. Many students are missing lessons due to stomach illnesses].',
    prompt:
      'Wewe ni Kiongozi wa Afya shuleni [You are the School Health Prefect]. Andika barua rasmi kwa Mkuu wa Shule ukieleza chanzo cha tatizo hili na kupendekeza hatua tatu madhubuti za kulitatua haraka [Write a formal letter to the Headteacher explaining the root cause of this problem and proposing three concrete steps to solve it urgently].',
    markingGuide:
      'Mgawanyo wa Alama wa UNEB (RACE Rubric) [UNEB Scoring Breakdown]:\n1. Itifaki ya Barua Rasmi [Formal Letter Protocol — Coherence]: Anwani mbili (ya mwandishi na ya Mkuu wa Shule), tarehe, Kichwa cha habari (KICHWA) kilichopigiwa mstari, maamkizi rasmi (Ndugu / Mheshimiwa Mkuu wa Shule), na hitimisho la heshima (Wako mwaminifu, sahihi, jina, cheo) [Two addresses, date, underlined heading, formal salutation, and respectful sign-off].\n2. Maudhui na Utatuzi wa Tatizo [Content & Problem-Solving — Relevance]: Kutaja chanzo cha tatizo na kutoa mapendekezo matatu yanayotekelezeka (k.m. kuchemsha maji, kuweka mapipa ya taka, kampeni ya usafi) [Stating root cause and three actionable solutions].\n3. Sarufi na Msamiati [Grammar & Vocabulary — Accuracy & Excellence]: Matumizi sahihi ya nyakati, ngeli, tahajia, na lugha ya staha [Correct tenses, noun classes, spelling, and polite register].',
    sampleApproach:
      'KICHWA: OMBI LA KUBORESHA USAFI NA UPATIKANAJI WA MAJI SAFI SHULENI [REQUEST TO IMPROVE HYGIENE AND CLEAN WATER ACCESS AT SCHOOL]\n\nNdugu Mkuu wa Shule [Dear Headteacher],\nNinaandika barua hii kwa heshima kuwasilisha malalamiko ya wanafunzi kuhusu hali ya usafi shuleni mwetu... [I am writing this letter respectfully to present students’ concerns regarding hygiene in our school...]',
    published: true,
    createdAt: '2026-11-30T10:05:00.000Z',
    updatedAt: '2026-11-30T10:05:00.000Z',
  },
];

export const SEED_PAST_PAPERS: PastPaper[] = [
  {
    id: 'seed-paper-uneb-336-sample',
    title: 'UNEB UCE Kiswahili 336/1 — Karatasi ya Mfano (Mtaala Mpya) [UNEB UCE Kiswahili 336/1 — Sample Paper (New Curriculum)]',
    year: 2025,
    term: 'UNEB Sample [Mfano wa UNEB]',
    paperNumber: '336/1',
    source: 'NCDC / UNEB Official Sample',
    resourceUrl: 'https://www.uneb.ac.ug',
    examinerTips:
      'Vidokezo vya Mtahini [Examiner Tips]: Soma muktadha (scenario) mara mbili kabla ya kuandika. Hakikisha unajibu kama mhusika uliyepewa katika swali (k.m. mwenyekiti, katibu, au mwanafunzi) na epuka tafsiri sisisi kutoka Kiingereza [Read the scenario twice before writing. Ensure you adopt the exact role assigned in the prompt and avoid literal English-to-Swahili translation].',
    published: true,
    createdAt: '2026-11-30T10:10:00.000Z',
    updatedAt: '2026-11-30T10:10:00.000Z',
  },
];

export const SEED_EXTRAS: ExtraMaterial[] = [
  {
    id: 'seed-extra-methali-haraka',
    title: 'Methali ya Msingi ya Ushauri [Core Advisory Proverb]',
    category: 'Methali',
    termSw: 'Haraka haraka haina baraka [Hurry, hurry has no blessing].',
    meaning:
      'Kufanya jambo kwa pupa bila kufikiria husababisha makosa au hasara [Doing things hastily without careful thought leads to mistakes or loss].',
    usageExample:
      'Katika insha ya ushauri kwa vijana: "Ni vyema kupanga mipango yenu kwa makini kwani wahenga walisema haraka haraka haina baraka." [In an advisory essay for youth: "It is wise to plan carefully because elders said haste makes waste."]',
    examTip:
      'Tumia methali moja au mbili kwa usahihi ndani ya insha au hotuba ili kupata alama za juu za Umahiri (Excellence) [Use one or two proverbs accurately in a composition or speech to earn high Excellence marks].',
    published: true,
    createdAt: '2026-11-30T10:15:00.000Z',
    updatedAt: '2026-11-30T10:15:00.000Z',
  },
];
