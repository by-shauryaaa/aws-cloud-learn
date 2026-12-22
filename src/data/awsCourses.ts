import rawClfGuide from './studyGuide.json';
import rawClfQuestions from './questions.json';
import rawAifGuide from './aifStudyGuide.json';
import rawAifQuestions from './aifQuestions.json';
import rawAifDomainQuizzes from './aifDomainQuizzes.json';
import type { PracticeQuestion, StudyGuideData } from '../types';
import type { Tint } from '../lib/palette';
import {
  DOMAIN_QUIZZES as CLF_DOMAIN_QUIZZES,
  DOMAIN_QUIZ_BY_END_BLOCK as CLF_QUIZ_BY_END_BLOCK,
  DOMAIN_QUIZ_BY_ID as CLF_QUIZ_BY_ID,
  QUESTION_EXPLANATIONS as CLF_EXPLANATIONS,
  type DomainQuizConfig,
} from './domainQuizzes';
import {
  STUDY_SCHEDULE as CLF_SCHEDULE,
  resolveActiveScheduleBlock as resolveClfScheduleBlock,
  type ScheduleBlock,
  type ScheduleBlockId,
} from './studySchedule';
import {
  AIF_STUDY_SCHEDULE,
  AIF_THEORY_MAP,
  resolveAifScheduleBlock,
} from './aifStudySchedule';

export type AwsCourseId = 'aws' | 'aif';

export interface KeyNumberRow {
  category: string;
  metric: string;
  value: string;
  note: string;
}

export interface AwsCourseConfig {
  id: AwsCourseId;
  code: string;
  title: string;
  fullTitle: string;
  hubBadge: string;
  hubDescription: string;
  tint: Tint;
  hashPrefix: string; // '' for CLF-C02, 'aif' for AIF-C01
  storagePrefix: string;
  firstBlockId: string;
  firstBlockLabel: string;
  overviewDescription: string;
  overviewStatCard4: { label: string; value: string };
  totalQuestionLabel: string;
  multiSelectLabel: string;
  cautionsPillLabel: string;
  cautionsTabLabel: string;
  cautionsTitle: string;
  cautionsBannerTitle: string;
  cautionsBannerBody: string;
  cautionsButtonLabel: string;
  cautionsBadgeLabel: string;
  searchPlaceholder: string;
  searchBarLabel: string;
  sidebarFooter: string;
  ratioNote: string;
  studyGuide: StudyGuideData;
  questions: PracticeQuestion[];
  domainQuizzes: DomainQuizConfig[];
  domainQuizByEndBlock: Record<string, DomainQuizConfig>;
  domainQuizById: Record<string, DomainQuizConfig>;
  explanations: Record<number, string>;
  shortDomainNames: Record<number, string>;
  schedule: ScheduleBlock[];
  scheduleTheoryMap: Record<string, string[]>;
  resolveScheduleBlock: (
    view: string,
    blockId: string | undefined,
    activeDomainQuizId: string | null,
    breakActive: boolean
  ) => ScheduleBlockId | null;
  partRanges: Array<{ value: string; label: string }>;
  keyNumbers: KeyNumberRow[];
}

const CLF_KEY_NUMBERS: KeyNumberRow[] = [
  { category: 'Exam Format', metric: 'Total questions (scored + unscored)', value: '65 (50 + 15)', note: 'Multiple choice & multiple response (Choose two+)' },
  { category: 'Exam Format', metric: 'Duration & pass mark', value: '90 min · 700 / 1,000', note: 'Scaled score; no negative marking' },
  { category: 'Domain Weights', metric: 'Domain 1 · Cloud Concepts', value: '24% (~16 Qs)', note: 'Tasks 1.1 – 1.4' },
  { category: 'Domain Weights', metric: 'Domain 2 · Security & Compliance', value: '30% (~19 Qs)', note: 'Tasks 2.1 – 2.4' },
  { category: 'Domain Weights', metric: 'Domain 3 · Cloud Tech & Services', value: '34% (~22 Qs)', note: 'Tasks 3.1 – 3.8' },
  { category: 'Domain Weights', metric: 'Domain 4 · Billing, Pricing & Support', value: '12% (~8 Qs)', note: 'Tasks 4.1 – 4.3' },
  { category: 'Frameworks', metric: 'Advantages of Cloud Computing', value: '6 advantages', note: 'Always fixed (CapEx) → variable (OpEx)' },
  { category: 'Frameworks', metric: 'Well-Architected Framework pillars', value: '6 pillars', note: 'O-S-R-P-C-S (no Availability/Elasticity/Scalability)' },
  { category: 'Frameworks', metric: 'CAF perspectives & phases', value: '6 perspectives · 4 phases', note: 'B-P-G-P-S-O · Envision → Align → Launch → Scale' },
  { category: 'Frameworks', metric: 'Migration strategies ("Rs")', value: '7 Rs', note: 'Rehost, Replatform, Refactor, Repurchase, Retire, Retain, Relocate' },
  { category: 'Compute', metric: 'AWS Lambda max runtime', value: '15 minutes', note: 'Event-driven, pay per request & duration' },
  { category: 'Pricing', metric: 'Spot Instances discount', value: 'Up to 90%', note: 'Interruptible, fault-tolerant / batch workloads' },
  { category: 'Pricing', metric: 'Savings Plans / Reserved Instances', value: 'Up to ~72%', note: '1-year or 3-year commitment for steady workloads' },
  { category: 'Pricing', metric: 'AWS Free Tier plan update', value: 'July 2025', note: 'Free/Paid account-plan credits & always-free offers' },
  { category: 'Storage', metric: 'Amazon S3 durability', value: '11 nines', note: '99.999999999% object durability' },
  { category: 'Storage', metric: 'S3 Glacier Flexible retrieval', value: '< 12 hours', note: 'Standard/Expedited/Bulk retrieval options' },
  { category: 'Storage', metric: 'S3 Glacier Deep Archive retrieval', value: '12 – 48 hours', note: 'Lowest-cost archival storage class' },
  { category: 'Transfer', metric: 'Snowball Edge free period', value: '10 days', note: 'Ingress transfer into S3 is free' },
  { category: 'Transfer', metric: 'Snowmobile capacity (exam bank)', value: '50 – 75 PB', note: 'Legacy / closed to new customers' },
  { category: 'Governance', metric: 'Trusted Advisor categories', value: '5 categories', note: 'Cost, Performance, Security, Fault Tolerance, Service Limits' },
];

const AIF_KEY_NUMBERS: KeyNumberRow[] = [
  { category: 'Exam Format', metric: 'Total questions (scored + unscored)', value: '65 (50 + 15)', note: 'Multiple choice & multiple response (Choose two+)' },
  { category: 'Exam Format', metric: 'Duration & pass mark', value: '90 min · 700 / 1,000', note: 'Scaled score; compensatory; no negative marking' },
  { category: 'Domain Weights', metric: 'Domain 1 · Fundamentals of AI and ML', value: '20% (~10 scored)', note: 'Tasks 1.1 – 1.3 · 79 Qs in bank' },
  { category: 'Domain Weights', metric: 'Domain 2 · Fundamentals of Generative AI', value: '24% (~12 scored)', note: 'Tasks 2.1 – 2.3 · 113 Qs in bank' },
  { category: 'Domain Weights', metric: 'Domain 3 · Applications of Foundation Models', value: '28% (~14 scored)', note: 'Tasks 3.1 – 3.4 · 104 Qs in bank' },
  { category: 'Domain Weights', metric: 'Domain 4 · Guidelines for Responsible AI', value: '14% (~7 scored)', note: 'Tasks 4.1 – 4.2 · 70 Qs in bank' },
  { category: 'Domain Weights', metric: 'Domain 5 · Security, Compliance & Governance', value: '14% (~7 scored)', note: 'Tasks 5.1 – 5.2 · 49 Qs in bank' },
  { category: 'Inference Params', metric: 'Deterministic / factual temperature', value: 'Temperature = 0', note: 'Higher temperature = more creative/random outputs' },
  { category: 'Inference Params', metric: 'Top-p vs Top-k sampling', value: 'Cumulative p vs Fixed k', note: 'Top-p = dynamic nucleus probability; Top-k = fixed candidate count' },
  { category: 'SageMaker Deploy', metric: 'Asynchronous inference max payload', value: 'Up to 1 GB', note: 'Queue-based with processing up to 1 hour & scale-to-zero' },
  { category: 'SageMaker Deploy', metric: 'Asynchronous inference max timeout', value: 'Up to 1 hour', note: 'Near real-time latency for large video/document payloads' },
  { category: 'Metrics', metric: 'Classification Accuracy / Precision / Recall', value: 'Precision vs Recall', note: 'High cost of false miss → Recall; high cost of false alarm → Precision' },
  { category: 'Metrics', metric: 'F1 Score & AUC-ROC', value: 'Harmonic mean · Near 1.0', note: 'F1 balances precision & recall; AUC-ROC measures threshold separation' },
  { category: 'Metrics', metric: 'Perplexity', value: 'Lower = better fluency', note: 'Measures next-token prediction confidence (not factual accuracy)' },
  { category: 'Metrics', metric: 'BLEU / ROUGE vs BERTScore', value: 'N-gram vs Embeddings', note: 'BLEU (translation precision), ROUGE (summary recall), BERTScore (meaning)' },
  { category: 'Metrics', metric: 'RAG evaluation triad', value: '3 core dimensions', note: 'Faithfulness, Context Relevance, Answer Relevance' },
  { category: 'Responsible AI', metric: 'AWS Responsible AI core dimensions', value: '9 dimensions (6 core tested)', note: 'Fairness, Explainability, Privacy & Security, Robustness, Safety, Governance' },
  { category: 'Governance', metric: 'Bedrock log retention benchmark', value: 'CloudTrail + S3 + KMS', note: 'Invocation logging stores prompts/outputs; CloudTrail audits API callers' },
];

const clfGuide = rawClfGuide as StudyGuideData;
const clfQuestions = rawClfQuestions as PracticeQuestion[];
const aifGuide = rawAifGuide as StudyGuideData;
const aifQuestions = rawAifQuestions as PracticeQuestion[];
const aifDomainQuizzes = rawAifDomainQuizzes as unknown as DomainQuizConfig[];

const AIF_EXPLANATIONS: Record<number, string> = Object.fromEntries(
  aifQuestions.map((q) => [q.id, q.explanation || ''])
);

export const AWS_COURSES: Record<AwsCourseId, AwsCourseConfig> = {
  aws: {
    id: 'aws',
    code: 'CLF-C02',
    title: 'AWS Cloud Practitioner',
    fullTitle: 'AWS Certified Cloud Practitioner',
    hubBadge: 'Multiple choice · CLF-C02',
    hubDescription: `The 2026 official study guide, a timed study plan, a ${clfGuide.totalServices}-service cheat sheet, and 450 practice questions with timed quizzes.`,
    tint: 'orange',
    hashPrefix: '',
    storagePrefix: 'clf-c02',
    firstBlockId: 'task-1-1',
    firstBlockLabel: 'Start Task 1.1',
    overviewDescription:
      'The 2026 official exam guide, 450 practice questions with answer-key corrections, and a timed study plan. Read the task statements in order, mark each one complete, then quiz yourself at the end of every domain.',
    overviewStatCard4: { label: 'Key corrections', value: '5 flagged' },
    totalQuestionLabel: '450 Qs',
    multiSelectLabel: 'Choose Two (59)',
    cautionsPillLabel: 'Corrected Keys (5)',
    cautionsTabLabel: 'Answer-key corrections',
    cautionsTitle: 'Answer-Key Corrections (5)',
    cautionsBannerTitle: 'Trust Official AWS Documentation:',
    cautionsBannerBody:
      'The source PDF answer key contains 5 known errors or omissions. The interactive Quiz Mode automatically grades against the corrected official answers (and flags Q202\u2019s missing option wording).',
    cautionsButtonLabel: 'Drill All 5 Corrected Questions →',
    cautionsBadgeLabel: 'PDF Answer-Key Correction',
    searchPlaceholder: 'Search services, concepts, or a question number like Q29',
    searchBarLabel: 'Search notes & 450 questions…',
    sidebarFooter: 'Pass mark 700/1000 · 65 questions · 90 minutes',
    ratioNote: 'Matches the real AWS CLF-C02 ratio (65 Qs / 90 min ≈ 83 sec per Q) with a live countdown timer.',
    studyGuide: clfGuide,
    questions: clfQuestions,
    domainQuizzes: CLF_DOMAIN_QUIZZES,
    domainQuizByEndBlock: CLF_QUIZ_BY_END_BLOCK,
    domainQuizById: CLF_QUIZ_BY_ID,
    explanations: CLF_EXPLANATIONS,
    shortDomainNames: {
      1: 'Cloud Concepts',
      2: 'Security & Compliance',
      3: 'Cloud Tech & Services',
      4: 'Billing & Support',
    },
    schedule: CLF_SCHEDULE,
    scheduleTheoryMap: {
      'd1-theory': ['task-1-1', 'task-1-2', 'task-1-3', 'task-1-4'],
      'd2-theory': ['task-2-1', 'task-2-2', 'task-2-3', 'task-2-4'],
      'd3-theory': [
        'task-3-1',
        'task-3-2',
        'task-3-3',
        'task-3-4',
        'task-3-5',
        'task-3-6',
        'task-3-7',
        'task-3-8',
      ],
      'd4-theory': ['task-4-1', 'task-4-2', 'task-4-3'],
    },
    resolveScheduleBlock: resolveClfScheduleBlock,
    partRanges: [
      { value: '1–100', label: 'Q1–100' },
      { value: '101–250', label: 'Q101–250' },
      { value: '251–350', label: 'Q251–350' },
      { value: '351–400', label: 'Q351–400' },
      { value: '401–450', label: 'Q401–450' },
    ],
    keyNumbers: CLF_KEY_NUMBERS,
  },
  aif: {
    id: 'aif',
    code: 'AIF-C01',
    title: 'AWS AI Practitioner',
    fullTitle: 'AWS Certified AI Practitioner',
    hubBadge: 'Multiple choice · AIF-C01',
    hubDescription: `Complete 5-domain exam notes, a timed study plan, a ${aifGuide.totalServices}-service AI/GenAI cheat sheet, and 368 explained questions (415 quiz items).`,
    tint: 'violet',
    hashPrefix: 'aif',
    storagePrefix: 'aif-c01',
    firstBlockId: 'section-1-1',
    firstBlockLabel: 'Start 1.1 Hierarchy',
    overviewDescription:
      'Complete 5-domain exam notes paired with 368 explained practice questions (415 quiz items), Bedrock/SageMaker cheat sheets, and a timed study plan. Read each domain in order, mark sections complete, then test yourself in Focus Mode.',
    overviewStatCard4: { label: 'Explained items', value: '368 → 415' },
    totalQuestionLabel: '415 Qs',
    multiSelectLabel: 'Multi-Select (31)',
    cautionsPillLabel: 'Key Cautions (7)',
    cautionsTabLabel: 'Key cautions & notes',
    cautionsTitle: 'Bank Cautions (7)',
    cautionsBannerTitle: 'Question-Bank Clarifications:',
    cautionsBannerBody:
      '7 items from the source PDFs have nuance or wording caveats (for example SSE-S3 vs SSE-KMS on Q390, or Neptune ML vs Neptune Analytics on Q97). Quizzes still match the bank keys while surfacing official guidance.',
    cautionsButtonLabel: 'Drill All 7 Flagged Questions →',
    cautionsBadgeLabel: 'Bank Caution / Official Note',
    searchPlaceholder: 'Search Bedrock, SageMaker, concepts, or Q# (e.g. Q390)',
    searchBarLabel: 'Search AI notes & 415 questions…',
    sidebarFooter: 'Pass mark 700/1000 · 65 questions · 90 minutes',
    ratioNote: 'Matches the real AWS AIF-C01 ratio (65 Qs / 90 min ≈ 83 sec per Q) with a live countdown timer.',
    studyGuide: aifGuide,
    questions: aifQuestions,
    domainQuizzes: aifDomainQuizzes,
    domainQuizByEndBlock: Object.fromEntries(aifDomainQuizzes.map((d) => [d.endBlockId, d])),
    domainQuizById: Object.fromEntries(aifDomainQuizzes.map((d) => [d.domainId, d])),
    explanations: AIF_EXPLANATIONS,
    shortDomainNames: {
      1: 'AI & ML Fundamentals',
      2: 'GenAI Fundamentals',
      3: 'Foundation Models',
      4: 'Responsible AI',
      5: 'Security & Governance',
    },
    schedule: AIF_STUDY_SCHEDULE,
    scheduleTheoryMap: AIF_THEORY_MAP,
    resolveScheduleBlock: resolveAifScheduleBlock,
    partRanges: [
      { value: '1–60', label: 'Q1–60 (60 Qs Set)' },
      { value: '61–160', label: 'Q61–160 (75 Essential)' },
      { value: '161–415', label: 'Q161–415 (233 Explained)' },
    ],
    keyNumbers: AIF_KEY_NUMBERS,
  },
};
