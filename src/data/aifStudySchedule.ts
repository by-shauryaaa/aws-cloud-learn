import type { ScheduleBlock, ScheduleBlockId } from './studySchedule';

export const AIF_STUDY_SCHEDULE: ScheduleBlock[] = [
  {
    id: 'd1-theory',
    label: 'Domain 1 Theory',
    subtitle: '20%',
    targetMinutes: 15,
    targetSeconds: 15 * 60,
    kind: 'theory',
    targetBlockId: 'section-1-1',
  },
  {
    id: 'd1-quiz',
    label: 'Domain 1 Quiz',
    subtitle: 'Focus Mode',
    targetMinutes: 15,
    targetSeconds: 15 * 60,
    kind: 'quiz',
    quizDomainId: 'domain-1',
  },
  {
    id: 'd2-theory',
    label: 'Domain 2 Theory',
    subtitle: '24%',
    targetMinutes: 20,
    targetSeconds: 20 * 60,
    kind: 'theory',
    targetBlockId: 'section-2-1',
  },
  {
    id: 'd2-quiz',
    label: 'Domain 2 Quiz',
    subtitle: 'Focus Mode',
    targetMinutes: 20,
    targetSeconds: 20 * 60,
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
    subtitle: '28%',
    targetMinutes: 30,
    targetSeconds: 30 * 60,
    kind: 'theory',
    targetBlockId: 'section-3-1',
  },
  {
    id: 'd3-quiz',
    label: 'Domain 3 Quiz',
    subtitle: 'Focus Mode',
    targetMinutes: 25,
    targetSeconds: 25 * 60,
    kind: 'quiz',
    quizDomainId: 'domain-3',
  },
  {
    id: 'd4-theory',
    label: 'Domain 4 Theory',
    subtitle: '14%',
    targetMinutes: 15,
    targetSeconds: 15 * 60,
    kind: 'theory',
    targetBlockId: 'section-4-1',
  },
  {
    id: 'd4-quiz',
    label: 'Domain 4 Quiz',
    subtitle: 'Focus Mode',
    targetMinutes: 15,
    targetSeconds: 15 * 60,
    kind: 'quiz',
    quizDomainId: 'domain-4',
  },
  {
    id: 'd5-theory',
    label: 'Domain 5 Theory',
    subtitle: '14%',
    targetMinutes: 15,
    targetSeconds: 15 * 60,
    kind: 'theory',
    targetBlockId: 'section-5-1',
  },
  {
    id: 'd5-quiz',
    label: 'Domain 5 Quiz',
    subtitle: 'Focus Mode',
    targetMinutes: 15,
    targetSeconds: 15 * 60,
    kind: 'quiz',
    quizDomainId: 'domain-5',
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

export const AIF_THEORY_MAP: Record<string, string[]> = {
  'd1-theory': ['section-1-1', 'section-1-2', 'section-1-3', 'section-1-4', 'section-1-5', 'section-1-6'],
  'd2-theory': ['section-2-1', 'section-2-2', 'section-2-3', 'section-2-4', 'section-2-5'],
  'd3-theory': ['section-3-1', 'section-3-2', 'section-3-3', 'section-3-4', 'section-3-5', 'section-3-6', 'section-3-7'],
  'd4-theory': ['section-4-1', 'section-4-2', 'section-4-3', 'section-4-4', 'section-4-5'],
  'd5-theory': ['section-5-1', 'section-5-2', 'section-5-3', 'section-5-4', 'section-5-5'],
};

export function resolveAifScheduleBlock(
  view: string,
  blockId: string | undefined,
  activeDomainQuizId: string | null,
  breakActive: boolean
): ScheduleBlockId | null {
  if (activeDomainQuizId === 'domain-1') return 'd1-quiz';
  if (activeDomainQuizId === 'domain-2') return 'd2-quiz';
  if (activeDomainQuizId === 'domain-3') return 'd3-quiz';
  if (activeDomainQuizId === 'domain-4') return 'd4-quiz';
  if (activeDomainQuizId === 'domain-5') return 'd5-quiz';

  if (breakActive) return 'reset-break';

  if (view === 'block' && blockId) {
    if (blockId.startsWith('section-1-')) return 'd1-theory';
    if (blockId.startsWith('section-2-')) return 'd2-theory';
    if (blockId.startsWith('section-3-')) return 'd3-theory';
    if (blockId.startsWith('section-4-')) return 'd4-theory';
    if (blockId.startsWith('section-5-')) return 'd5-theory';
    if (blockId === 'final-boss') return 'final-sweep';
  }

  if (view === 'cheatsheet') return 'final-sweep';

  return null;
}
