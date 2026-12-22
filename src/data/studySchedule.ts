export type ScheduleBlockId =
  | 'd1-theory'
  | 'd1-quiz'
  | 'd2-theory'
  | 'd2-quiz'
  | 'reset-break'
  | 'd3-theory'
  | 'd3-quiz'
  | 'd4-theory'
  | 'd4-quiz'
  | 'd5-theory'
  | 'd5-quiz'
  | 'final-sweep';

export interface ScheduleBlock {
  id: ScheduleBlockId;
  label: string;
  subtitle?: string;
  targetMinutes: number;
  targetSeconds: number;
  kind: 'theory' | 'quiz' | 'break' | 'sweep';
  targetBlockId?: string; // for theory/sweep navigation
  quizDomainId?: string; // for Focus Mode quiz launch
}

export const STUDY_SCHEDULE: ScheduleBlock[] = [
  {
    id: 'd1-theory',
    label: 'Domain 1 Theory',
    subtitle: '24%',
    targetMinutes: 15,
    targetSeconds: 15 * 60,
    kind: 'theory',
    targetBlockId: 'task-1-1',
  },
  {
    id: 'd1-quiz',
    label: 'Domain 1 Quiz',
    subtitle: 'Focus Mode',
    targetMinutes: 20,
    targetSeconds: 20 * 60,
    kind: 'quiz',
    quizDomainId: 'domain-1',
  },
  {
    id: 'd2-theory',
    label: 'Domain 2 Theory',
    subtitle: '30%',
    targetMinutes: 25,
    targetSeconds: 25 * 60,
    kind: 'theory',
    targetBlockId: 'task-2-1',
  },
  {
    id: 'd2-quiz',
    label: 'Domain 2 Quiz',
    subtitle: 'Focus Mode',
    targetMinutes: 25,
    targetSeconds: 25 * 60,
    kind: 'quiz',
    quizDomainId: 'domain-2',
  },
  {
    id: 'reset-break',
    label: 'Reset Break',
    targetMinutes: 10,
    targetSeconds: 10 * 60,
    kind: 'break',
  },
  {
    id: 'd3-theory',
    label: 'Domain 3 Theory',
    subtitle: '34%',
    targetMinutes: 30,
    targetSeconds: 30 * 60,
    kind: 'theory',
    targetBlockId: 'task-3-1',
  },
  {
    id: 'd3-quiz',
    label: 'Domain 3 Quiz',
    subtitle: 'Focus Mode',
    targetMinutes: 35,
    targetSeconds: 35 * 60,
    kind: 'quiz',
    quizDomainId: 'domain-3',
  },
  {
    id: 'd4-theory',
    label: 'Domain 4 Theory',
    subtitle: '12%',
    targetMinutes: 15,
    targetSeconds: 15 * 60,
    kind: 'theory',
    targetBlockId: 'task-4-1',
  },
  {
    id: 'd4-quiz',
    label: 'Domain 4 Quiz',
    subtitle: 'Focus Mode',
    targetMinutes: 20,
    targetSeconds: 20 * 60,
    kind: 'quiz',
    quizDomainId: 'domain-4',
  },
  {
    id: 'final-sweep',
    label: 'Final Sweep',
    targetMinutes: 15,
    targetSeconds: 15 * 60,
    kind: 'sweep',
    targetBlockId: 'final-boss',
  },
];

export const TOTAL_SCHEDULE_MINUTES = STUDY_SCHEDULE.reduce(
  (sum, b) => sum + b.targetMinutes,
  0
);
export const TOTAL_SCHEDULE_SECONDS = TOTAL_SCHEDULE_MINUTES * 60;

export const SCHEDULE_BY_ID: Record<ScheduleBlockId, ScheduleBlock> = Object.fromEntries(
  STUDY_SCHEDULE.map((b) => [b.id, b])
) as Record<ScheduleBlockId, ScheduleBlock>;

/**
 * Maps current active view / block / domain quiz into the corresponding schedule block.
 * Returns null on screens that don't automatically accrue block time (e.g. Overview or Schedule itself).
 */
export function resolveActiveScheduleBlock(
  view: string,
  blockId: string | undefined,
  activeDomainQuizId: string | null,
  breakActive: boolean
): ScheduleBlockId | null {
  if (activeDomainQuizId === 'domain-1') return 'd1-quiz';
  if (activeDomainQuizId === 'domain-2') return 'd2-quiz';
  if (activeDomainQuizId === 'domain-3') return 'd3-quiz';
  if (activeDomainQuizId === 'domain-4') return 'd4-quiz';

  if (breakActive) return 'reset-break';

  if (view === 'block' && blockId) {
    if (blockId.startsWith('task-1-')) return 'd1-theory';
    if (blockId.startsWith('task-2-')) return 'd2-theory';
    if (blockId.startsWith('task-3-')) return 'd3-theory';
    if (blockId.startsWith('task-4-')) return 'd4-theory';
    if (blockId === 'final-boss') return 'final-sweep';
  }

  if (view === 'cheatsheet') return 'final-sweep';

  return null;
}

export function formatDuration(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  if (hrs > 0) {
    return `${hrs}:${pad(mins)}:${pad(secs)}`;
  }
  return `${pad(mins)}:${pad(secs)}`;
}
