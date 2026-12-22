import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Info,
  ListOrdered,
  Play,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import type { PracticeQuestion } from '../types';
import type { AwsCourseConfig } from '../data/awsCourses';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { formatDuration } from '../data/studySchedule';

interface QuizViewProps {
  course: AwsCourseConfig;
  bookmarks: number[];
  initialRange?: string;
  onToggleBookmark: (id: number) => void;
}

type QuizMode = 'study' | 'exam';
type QuizPhase = 'setup' | 'running' | 'results';

interface SavedQuizSession {
  phase: QuizPhase;
  mode: QuizMode;
  rangeLabel: string;
  questionIds: number[];
  currentIndex: number;
  selections: Record<number, string[]>;
  checkedIds: number[];
  timeLimitSeconds?: number | null;
  remainingSeconds?: number | null;
}

const DEFAULT_SESSION: SavedQuizSession = {
  phase: 'setup',
  mode: 'study',
  rangeLabel: 'All Domains',
  questionIds: [],
  currentIndex: 0,
  selections: {},
  checkedIds: [],
  timeLimitSeconds: null,
  remainingSeconds: null,
};

function arraysEqualSorted(a: string[], b: string[]): boolean {
  if (a.length !== b.length) return false;
  const sa = [...a].sort();
  const sb = [...b].sort();
  return sa.every((v, i) => v === sb[i]);
}

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Exact official AWS CLF-C02 exam ratio: 65 questions in 90 minutes
const AWS_EXAM_QS = 65;
const AWS_EXAM_MINUTES = 90;
const TIME_PRESETS_MIN = [15, 20, 30, 45, 60, 90];

function questionsForMinutes(minutes: number): number {
  return Math.max(1, Math.round((minutes * AWS_EXAM_QS) / AWS_EXAM_MINUTES));
}

export function QuizView({
  course,
  bookmarks,
  initialRange,
  onToggleBookmark,
}: QuizViewProps) {
  const {
    questions,
    domainQuizzes,
    explanations,
    shortDomainNames,
    ratioNote,
    cautionsPillLabel,
    cautionsBadgeLabel,
    storagePrefix,
    studyGuide,
  } = course;
  const allDomainIds = useMemo(() => domainQuizzes.map((d) => d.domainId), [domainQuizzes]);

  const [session, setSession] = useLocalStorage<SavedQuizSession>(
    `${storagePrefix}-quiz-session`,
    DEFAULT_SESSION
  );

  // Setup state
  const [selectedDomains, setSelectedDomains] = useState<string[]>(allDomainIds);
  const [specialFilter, setSpecialFilter] = useState<'bookmarked' | 'corrected' | null>(
    initialRange === 'bookmarked' || initialRange === 'corrected' ? initialRange : null
  );
  const [mode, setMode] = useState<QuizMode>('study');
  const [randomize, setRandomize] = useState<boolean>(true);
  const [lengthMode, setLengthMode] = useState<'questions' | 'time'>('time');
  const [limit, setLimit] = useState<string>('all');
  const [timeMinutes, setTimeMinutes] = useState<number>(30);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'incorrect' | 'correct' | 'bookmarked' | 'corrected'>('all');

  useEffect(() => {
    if (initialRange === 'bookmarked' || initialRange === 'corrected') {
      setSpecialFilter(initialRange);
    } else if (initialRange) {
      setSpecialFilter(null);
      setSelectedDomains(allDomainIds);
    }
  }, [initialRange, allDomainIds]);

  const questionMap = useMemo(() => new Map(questions.map((q) => [q.id, q])), [questions]);
  const bookmarkSet = useMemo(() => new Set(bookmarks), [bookmarks]);

  const allSelected = selectedDomains.length === allDomainIds.length && !specialFilter;

  const toggleDomain = (domainId: string) => {
    setSpecialFilter(null);
    setSelectedDomains((prev) => {
      if (prev.includes(domainId)) {
        const next = prev.filter((id) => id !== domainId);
        return next.length > 0 ? next : [domainId]; // always keep at least 1 selected
      }
      return [...prev, domainId];
    });
  };

  const selectAllDomains = () => {
    setSpecialFilter(null);
    setSelectedDomains(allDomainIds);
  };

  const poolForSetup = useMemo(() => {
    if (specialFilter === 'bookmarked') return questions.filter((q) => bookmarkSet.has(q.id));
    if (specialFilter === 'corrected') return questions.filter((q) => !!q.correction);
    const idSet = new Set<number>();
    for (const d of domainQuizzes) {
      if (selectedDomains.includes(d.domainId)) {
        for (const id of d.questionIds) idSet.add(id);
      }
    }
    return questions.filter((q) => idSet.has(q.id));
  }, [questions, domainQuizzes, selectedDomains, specialFilter, bookmarkSet]);

  const targetCount = useMemo(() => {
    if (lengthMode === 'time') {
      return Math.min(poolForSetup.length, questionsForMinutes(timeMinutes));
    }
    if (limit === 'all') return poolForSetup.length;
    const cap = parseInt(limit, 10);
    return Number.isFinite(cap) && cap > 0 ? Math.min(poolForSetup.length, cap) : poolForSetup.length;
  }, [lengthMode, timeMinutes, limit, poolForSetup.length]);

  const activeTimeLimitSeconds = useMemo(() => {
    if (lengthMode !== 'time') return null;
    // Scale seconds proportionally if pool has fewer questions than the time preset requests
    const fullPresetQs = questionsForMinutes(timeMinutes);
    if (targetCount < fullPresetQs && fullPresetQs > 0) {
      return Math.max(60, Math.round((targetCount * AWS_EXAM_MINUTES * 60) / AWS_EXAM_QS));
    }
    return timeMinutes * 60;
  }, [lengthMode, timeMinutes, targetCount]);

  const startQuiz = (customIds?: number[], customMode?: QuizMode, customLabel?: string) => {
    let ids = customIds ? [...customIds] : poolForSetup.map((q) => q.id);
    if (ids.length === 0) return;

    if (!customIds && randomize) {
      ids = shuffleArray(ids);
    }
    if (!customIds && targetCount < ids.length) {
      ids = ids.slice(0, targetCount);
    }

    const chosenMode = customMode || mode;
    const label = customLabel
      ? customLabel
      : specialFilter === 'bookmarked'
        ? 'Bookmarked'
        : specialFilter === 'corrected'
          ? 'Flagged Keys'
          : allSelected
            ? 'All Domains'
            : selectedDomains
                .map((id) => `D${domainQuizzes.find((d) => d.domainId === id)?.domainNumber || ''}`)
                .join(' + ');

    const timeLimit = customIds ? null : activeTimeLimitSeconds;
    setSession({
      phase: 'running',
      mode: chosenMode,
      rangeLabel: label,
      questionIds: ids,
      currentIndex: 0,
      selections: {},
      checkedIds: [],
      timeLimitSeconds: timeLimit,
      remainingSeconds: timeLimit,
    });
    setReviewFilter('all');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const sessionQuestions = useMemo(
    () => session.questionIds.map((id) => questionMap.get(id)).filter(Boolean) as PracticeQuestion[],
    [session.questionIds, questionMap]
  );

  const currentQ = sessionQuestions[session.currentIndex];
  const currentSelection = currentQ ? session.selections[currentQ.id] || [] : [];
  const isCurrentChecked = currentQ ? session.checkedIds.includes(currentQ.id) : false;
  const showFeedback = session.mode === 'study' && isCurrentChecked;

  const toggleOption = useCallback(
    (label: string) => {
      if (!currentQ) return;
      if (session.mode === 'study' && session.checkedIds.includes(currentQ.id)) return;

      setSession((prev) => {
        const existing = prev.selections[currentQ.id] || [];
        let next: string[];
        if (currentQ.multiSelect) {
          if (existing.includes(label)) {
            next = existing.filter((x) => x !== label);
          } else if (existing.length < currentQ.selectCount) {
            next = [...existing, label].sort();
          } else {
            next = [...existing.slice(1), label].sort();
          }
        } else {
          next = [label];
        }

        // In Study Mode, check immediately as soon as required selection count is met
        const shouldInstantCheck =
          prev.mode === 'study' &&
          next.length === currentQ.selectCount &&
          !prev.checkedIds.includes(currentQ.id);

        return {
          ...prev,
          selections: { ...prev.selections, [currentQ.id]: next },
          checkedIds: shouldInstantCheck ? [...prev.checkedIds, currentQ.id] : prev.checkedIds,
        };
      });
    },
    [currentQ, session.mode, session.checkedIds, setSession]
  );

  const checkCurrentAnswer = useCallback(() => {
    if (!currentQ) return;
    if (currentSelection.length !== currentQ.selectCount) return;
    setSession((prev) => ({
      ...prev,
      checkedIds: prev.checkedIds.includes(currentQ.id)
        ? prev.checkedIds
        : [...prev.checkedIds, currentQ.id],
    }));
  }, [currentQ, currentSelection.length, setSession]);

  const goPrev = useCallback(() => {
    setSession((prev) => ({ ...prev, currentIndex: Math.max(0, prev.currentIndex - 1) }));
  }, [setSession]);

  const goNext = useCallback(() => {
    setSession((prev) => ({
      ...prev,
      currentIndex: Math.min(prev.questionIds.length - 1, prev.currentIndex + 1),
    }));
  }, [setSession]);

  const finishExam = useCallback(() => {
    setSession((prev) => ({ ...prev, phase: 'results' }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [setSession]);

  // Countdown timer for timed quiz sessions (pauses while tab is hidden)
  useEffect(() => {
    if (session.phase !== 'running') return;
    if (typeof session.remainingSeconds !== 'number') return;
    if (session.remainingSeconds <= 0) {
      finishExam();
      return;
    }
    const timer = window.setInterval(() => {
      if (document.visibilityState !== 'visible') return;
      setSession((prev) => {
        if (prev.phase !== 'running' || typeof prev.remainingSeconds !== 'number') return prev;
        const next = Math.max(0, prev.remainingSeconds - 1);
        return {
          ...prev,
          remainingSeconds: next,
          phase: next === 0 ? 'results' : prev.phase,
        };
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [session.phase, session.remainingSeconds, setSession, finishExam]);

  // Keyboard shortcuts during quiz
  useEffect(() => {
    if (session.phase !== 'running' || !currentQ) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.metaKey ||
        e.ctrlKey ||
        e.altKey
      ) {
        return;
      }
      const key = e.key.toUpperCase();
      const idxMap: Record<string, number> = { A: 0, B: 1, C: 2, D: 3, E: 4, F: 5, '1': 0, '2': 1, '3': 2, '4': 3, '5': 4, '6': 5 };
      if (key in idxMap) {
        const opt = currentQ.options[idxMap[key]];
        if (opt) {
          e.preventDefault();
          toggleOption(opt.label);
        }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (session.mode === 'study' && !isCurrentChecked) {
          checkCurrentAnswer();
        } else if (session.currentIndex < sessionQuestions.length - 1) {
          goNext();
        } else {
          finishExam();
        }
      } else if (e.key === 'ArrowRight') {
        goNext();
      } else if (e.key === 'ArrowLeft') {
        goPrev();
      } else if (key === 'B') {
        onToggleBookmark(currentQ.id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  // Compute results summary
  const scoreSummary = useMemo(() => {
    let correct = 0;
    let answered = 0;
    const incorrectIds: number[] = [];
    for (const q of sessionQuestions) {
      const sel = session.selections[q.id] || [];
      if (sel.length > 0) answered++;
      if (arraysEqualSorted(sel, q.correctAnswer)) {
        correct++;
      } else {
        incorrectIds.push(q.id);
      }
    }
    const total = sessionQuestions.length;
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
    const scaled = Math.round((correct / Math.max(1, total)) * 1000);
    return { correct, answered, total, pct, scaled, passed: scaled >= 700, incorrectIds };
  }, [sessionQuestions, session.selections]);

  // --- SETUP VIEW ---
  if (session.phase === 'setup') {
    const questionPresets = [
      { value: '10', label: '10 Qs', sub: 'Quick drill' },
      { value: '25', label: '25 Qs', sub: 'Practice' },
      { value: '50', label: '50 Qs', sub: 'Scored set' },
      { value: '65', label: '65 Qs', sub: 'Full exam' },
      { value: 'all', label: 'All', sub: `${poolForSetup.length} Qs` },
    ];

    return (
      <div className="w-full max-w-[820px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="mb-6">
          <h1
            className="font-display text-[2rem] sm:text-[2.4rem] leading-tight font-medium tracking-tight flex items-center gap-2.5"
            style={{ color: 'var(--ink-strong)' }}
          >
            <ClipboardCheck className="w-6 h-6" style={{ color: 'var(--accent)' }} />
            Interactive Quiz Mode
          </h1>
          <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
            Build a custom timed simulation or untimed drill from any combination of domains.
          </p>
        </div>

        <div
          className="rounded-xl border overflow-hidden"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-color)',
          }}
        >
          {/* Step 1: Domains */}
          <div className="p-5 sm:p-6 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
              <div className="flex items-center gap-2">
                <span
                  className="font-mono text-xs font-bold px-1.5 py-0.5 rounded"
                  style={{ backgroundColor: 'var(--badge-bg)', color: 'var(--text-secondary)' }}
                >
                  1
                </span>
                <label
                  className="text-xs font-bold uppercase tracking-wider"
                  style={{ color: 'var(--ink-strong)' }}
                >
                  Select Domains
                </label>
                <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                  · {poolForSetup.length} Qs in pool
                </span>
              </div>

              <div className="flex items-center gap-2">
                {specialFilter && (
                  <button
                    type="button"
                    onClick={selectAllDomains}
                    className="text-xs font-semibold cursor-pointer hover:underline"
                    style={{ color: 'var(--accent-text)' }}
                  >
                    Clear {specialFilter} filter
                  </button>
                )}
                <button
                  type="button"
                  onClick={selectAllDomains}
                  className="px-2.5 py-1 rounded-md border text-xs font-semibold cursor-pointer transition-colors hover:border-[var(--accent)]"
                  style={
                    allSelected
                      ? {
                          backgroundColor: 'var(--accent-soft)',
                          borderColor: 'var(--accent)',
                          color: 'var(--accent-text)',
                        }
                      : {
                          backgroundColor: 'var(--bg-surface-alt)',
                          borderColor: 'var(--border-color)',
                          color: 'var(--text-secondary)',
                        }
                  }
                >
                  {allSelected ? `All ${domainQuizzes.length} Selected` : `Select All (${questions.length})`}
                </button>
              </div>
            </div>

            <div className={`grid grid-cols-1 sm:grid-cols-2 ${domainQuizzes.length >= 5 ? 'lg:grid-cols-5' : 'lg:grid-cols-4'} gap-2.5`}>
              {domainQuizzes.map((d) => {
                const active = !specialFilter && selectedDomains.includes(d.domainId);
                return (
                  <button
                    key={d.domainId}
                    type="button"
                    onClick={() => toggleDomain(d.domainId)}
                    className="flex items-start gap-2.5 p-3 rounded-xl border text-left cursor-pointer transition-colors hover:border-[var(--accent)]"
                    style={{
                      backgroundColor: active ? 'var(--bg-surface-alt)' : 'var(--bg-page)',
                      borderColor: active ? 'var(--accent)' : 'var(--border-color)',
                    }}
                  >
                    <span
                      className="mt-0.5 w-4 h-4 rounded shrink-0 flex items-center justify-center border transition-colors"
                      style={
                        active
                          ? {
                              backgroundColor: 'var(--accent)',
                              borderColor: 'var(--accent)',
                              color: 'var(--accent-fg)',
                            }
                          : {
                              backgroundColor: 'var(--bg-surface)',
                              borderColor: 'var(--border-color)',
                            }
                      }
                    >
                      {active && <Check className="w-3 h-3 stroke-[3]" />}
                    </span>
                    <div className="min-w-0">
                      <div
                        className="text-xs font-bold leading-snug"
                        style={{ color: 'var(--ink-strong)' }}
                      >
                        Domain {d.domainNumber}
                      </div>
                      <div
                        className="text-xs truncate"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {shortDomainNames[d.domainNumber]}
                      </div>
                      <div
                        className="text-xs font-mono mt-1"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {d.questionIds.length} Qs · {d.weight}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Grading Mode */}
          <div className="p-5 sm:p-6 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
            <div className="flex items-center gap-2 mb-3.5">
              <span
                className="font-mono text-xs font-bold px-1.5 py-0.5 rounded"
                style={{ backgroundColor: 'var(--badge-bg)', color: 'var(--text-secondary)' }}
              >
                2
              </span>
              <label
                className="text-xs font-bold uppercase tracking-wider"
                style={{ color: 'var(--ink-strong)' }}
              >
                Grading Mode
              </label>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              {[
                {
                  id: 'study' as const,
                  title: 'Study Mode',
                  badge: 'Instant feedback',
                  desc: 'Click an option to check right away and see explanations below.',
                },
                {
                  id: 'exam' as const,
                  title: 'Exam Mode',
                  badge: 'Grade at end',
                  desc: 'Hold feedback until you submit, mirroring the real exam.',
                },
              ].map((m) => {
                const active = mode === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMode(m.id)}
                    className="flex items-start gap-3 p-3.5 rounded-xl border text-left cursor-pointer transition-colors hover:border-[var(--accent)]"
                    style={{
                      backgroundColor: active ? 'var(--bg-surface-alt)' : 'var(--bg-page)',
                      borderColor: active ? 'var(--accent)' : 'var(--border-color)',
                    }}
                  >
                    <span
                      className="mt-0.5 w-4 h-4 rounded-full shrink-0 flex items-center justify-center border"
                      style={{
                        borderColor: active ? 'var(--accent)' : 'var(--border-color)',
                      }}
                    >
                      {active && (
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: 'var(--accent)' }}
                        />
                      )}
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-bold" style={{ color: 'var(--ink-strong)' }}>
                          {m.title}
                        </span>
                        <span
                          className="text-[11px] font-mono font-semibold px-1.5 py-0.5 rounded"
                          style={{
                            backgroundColor: active ? 'var(--accent-soft)' : 'var(--badge-bg)',
                            color: active ? 'var(--accent-text)' : 'var(--text-secondary)',
                          }}
                        >
                          {m.badge}
                        </span>
                      </div>
                      <p
                        className="text-xs mt-1 leading-relaxed"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {m.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Session Length (Full-width segmented panel: By Time vs By Questions) */}
          <div className="p-5 sm:p-6 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
            <div className="flex items-center gap-2 mb-3.5">
              <span
                className="font-mono text-xs font-bold px-1.5 py-0.5 rounded"
                style={{ backgroundColor: 'var(--badge-bg)', color: 'var(--text-secondary)' }}
              >
                3
              </span>
              <label
                className="text-xs font-bold uppercase tracking-wider"
                style={{ color: 'var(--ink-strong)' }}
              >
                Session Length
              </label>
            </div>

            <div
              className="rounded-xl border overflow-hidden"
              style={{
                backgroundColor: 'var(--bg-page)',
                borderColor: 'var(--border-color)',
              }}
            >
              {/* Segmented full-width header tabs */}
              <div
                className="grid grid-cols-2 border-b"
                style={{ borderColor: 'var(--border-color)' }}
              >
                <button
                  type="button"
                  onClick={() => setLengthMode('time')}
                  className="flex items-center justify-center gap-2 py-2.5 px-3 text-xs font-bold cursor-pointer border-b-2 transition-colors"
                  style={
                    lengthMode === 'time'
                      ? {
                          backgroundColor: 'var(--bg-surface-alt)',
                          borderBottomColor: 'var(--accent)',
                          color: 'var(--ink-strong)',
                        }
                      : {
                          backgroundColor: 'transparent',
                          borderBottomColor: 'transparent',
                          color: 'var(--text-secondary)',
                        }
                  }
                >
                  <Clock
                    className="w-3.5 h-3.5"
                    style={{ color: lengthMode === 'time' ? 'var(--accent)' : 'currentColor' }}
                  />
                  By Time
                  <span
                    className="hidden sm:inline font-mono text-[11px] font-normal"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    (AWS Pace)
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setLengthMode('questions')}
                  className="flex items-center justify-center gap-2 py-2.5 px-3 text-xs font-bold cursor-pointer border-l border-b-2 transition-colors"
                  style={
                    lengthMode === 'questions'
                      ? {
                          backgroundColor: 'var(--bg-surface-alt)',
                          borderLeftColor: 'var(--border-color)',
                          borderBottomColor: 'var(--accent)',
                          color: 'var(--ink-strong)',
                        }
                      : {
                          backgroundColor: 'transparent',
                          borderLeftColor: 'var(--border-color)',
                          borderBottomColor: 'transparent',
                          color: 'var(--text-secondary)',
                        }
                  }
                >
                  <ListOrdered
                    className="w-3.5 h-3.5"
                    style={{ color: lengthMode === 'questions' ? 'var(--accent)' : 'currentColor' }}
                  />
                  By Questions
                  <span
                    className="hidden sm:inline font-mono text-[11px] font-normal"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    (Untimed)
                  </span>
                </button>
              </div>

              {/* Panel Body */}
              <div className="p-4">
                {lengthMode === 'time' ? (
                  <>
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                      {TIME_PRESETS_MIN.map((mins) => {
                        const active = timeMinutes === mins;
                        const qsForMins = Math.min(poolForSetup.length, questionsForMinutes(mins));
                        return (
                          <button
                            key={mins}
                            type="button"
                            onClick={() => setTimeMinutes(mins)}
                            className="py-2.5 px-2 rounded-xl border text-center cursor-pointer transition-colors hover:border-[var(--accent)]"
                            style={
                              active
                                ? {
                                    backgroundColor: 'var(--accent)',
                                    borderColor: 'var(--accent)',
                                    color: 'var(--accent-fg)',
                                  }
                                : {
                                    backgroundColor: 'var(--bg-surface)',
                                    borderColor: 'var(--border-color)',
                                    color: 'var(--ink-strong)',
                                  }
                            }
                          >
                            <div className="text-sm font-bold leading-tight">{mins} min</div>
                            <div
                              className="text-xs font-mono mt-0.5"
                              style={{
                                color: active ? 'rgba(17, 17, 19, 0.78)' : 'var(--text-muted)',
                              }}
                            >
                              {qsForMins} Qs
                            </div>
                          </button>
                        );
                      })}
                    </div>
                    <p
                      className="text-xs mt-3 flex items-center gap-1.5"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      <Clock className="w-3 h-3 shrink-0" />
                      {ratioNote}
                    </p>
                  </>
                ) : (
                  <>
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                      {questionPresets.map((preset) => {
                        const active = limit === preset.value;
                        return (
                          <button
                            key={preset.value}
                            type="button"
                            onClick={() => setLimit(preset.value)}
                            className="py-2.5 px-2 rounded-xl border text-center cursor-pointer transition-colors hover:border-[var(--accent)]"
                            style={
                              active
                                ? {
                                    backgroundColor: 'var(--accent)',
                                    borderColor: 'var(--accent)',
                                    color: 'var(--accent-fg)',
                                  }
                                : {
                                    backgroundColor: 'var(--bg-surface)',
                                    borderColor: 'var(--border-color)',
                                    color: 'var(--ink-strong)',
                                  }
                            }
                          >
                            <div className="text-sm font-bold leading-tight">{preset.label}</div>
                            <div
                              className="text-xs font-mono mt-0.5"
                              style={{
                                color: active ? 'rgba(17, 17, 19, 0.78)' : 'var(--text-muted)',
                              }}
                            >
                              {preset.sub}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                    <p className="text-xs mt-3" style={{ color: 'var(--text-muted)' }}>
                      Untimed session — no countdown timer, work through questions at your own
                      pace.
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Launch Footer with compact Randomize checkbox */}
          <div
            className="px-5 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            style={{ backgroundColor: 'var(--bg-surface-alt)' }}
          >
            <div className="space-y-1.5">
              <label className="inline-flex items-center gap-2 cursor-pointer select-none text-xs font-semibold">
                <input
                  type="checkbox"
                  checked={randomize}
                  onChange={(e) => setRandomize(e.target.checked)}
                  className="w-4 h-4 rounded cursor-pointer accent-[#FF9900]"
                />
                <span style={{ color: 'var(--ink-strong)' }}>Randomize question order</span>
              </label>
              <div className="text-xs font-mono" style={{ color: 'var(--text-secondary)' }}>
                {poolForSetup.length === 0
                  ? 'No questions in this selection'
                  : lengthMode === 'time' && activeTimeLimitSeconds
                    ? `Ready: ${targetCount} Qs · ${Math.round(activeTimeLimitSeconds / 60)} min countdown`
                    : `Ready: ${targetCount} Qs · Untimed (from ${poolForSetup.length}-Q pool)`}
              </div>
            </div>

            <button
              type="button"
              disabled={poolForSetup.length === 0}
              onClick={() => startQuiz()}
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg font-bold text-sm cursor-pointer shrink-0 disabled:opacity-40 disabled:cursor-not-allowed transition-opacity hover:opacity-95"
              style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-fg)' }}
            >
              <Play className="w-4 h-4 fill-current" />
              Start {mode === 'study' ? 'Study' : 'Exam'} Session
            </button>
          </div>
        </div>

        {/* Subtle one-line footer hint */}
        <p
          className="mt-3 text-xs flex items-center gap-1.5 px-1"
          style={{ color: 'var(--text-muted)' }}
        >
          <Info className="w-3.5 h-3.5 shrink-0" />
          <span>
            Shortcuts: <code className="font-mono">A–F</code> pick ·{' '}
            <code className="font-mono">Enter</code> next · <code className="font-mono">B</code>{' '}
            bookmark. {studyGuide.corrections.length} flagged notes/keys are highlighted automatically.
          </span>
        </p>
      </div>
    );
  }

  // --- RESULTS VIEW ---
  if (session.phase === 'results') {
    const filteredReview = sessionQuestions.filter((q) => {
      const sel = session.selections[q.id] || [];
      const isRight = arraysEqualSorted(sel, q.correctAnswer);
      if (reviewFilter === 'incorrect') return !isRight;
      if (reviewFilter === 'correct') return isRight;
      if (reviewFilter === 'bookmarked') return bookmarkSet.has(q.id);
      if (reviewFilter === 'corrected') return !!q.correction;
      return true;
    });

    return (
      <div className="w-full max-w-[920px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        <div
          className="rounded-md border p-6"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: scoreSummary.passed ? 'var(--success-border)' : 'var(--error-border)',
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded"
                style={{
                  backgroundColor: scoreSummary.passed ? 'var(--success-bg)' : 'var(--error-bg)',
                  color: scoreSummary.passed ? 'var(--aws-green)' : 'var(--aws-red)',
                }}
              >
                {scoreSummary.passed ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Pass Benchmark Reached
                  </>
                ) : (
                  <>
                    <XCircle className="w-3.5 h-3.5" />
                    Below 700 / 1,000 Pass Mark
                  </>
                )}
              </span>
              <h1 className="font-display text-[2rem] sm:text-[2.4rem] leading-tight font-medium mt-2">
                {session.rangeLabel} — Session Complete
              </h1>
              <p className="text-xs mt-1 font-mono" style={{ color: 'var(--text-secondary)' }}>
                {scoreSummary.answered} / {scoreSummary.total} answered ·{' '}
                {session.mode === 'study' ? 'Study Mode' : 'Exam Mode'}
              </p>
            </div>

            <div className="flex gap-4 text-center">
              <div
                className="rounded border px-4 py-2.5"
                style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-color)' }}
              >
                <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  Correct
                </div>
                <div className="text-xl font-bold font-mono">
                  {scoreSummary.correct}/{scoreSummary.total}
                </div>
              </div>
              <div
                className="rounded border px-4 py-2.5"
                style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-color)' }}
              >
                <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  Est. Scaled
                </div>
                <div
                  className="text-xl font-bold font-mono"
                  style={{ color: scoreSummary.passed ? 'var(--aws-green)' : 'var(--aws-red)' }}
                >
                  {scoreSummary.scaled}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2.5">
            {scoreSummary.incorrectIds.length > 0 && (
              <button
                type="button"
                onClick={() =>
                  startQuiz(scoreSummary.incorrectIds, 'study', 'Retake Missed Questions')
                }
                className="inline-flex items-center gap-2 px-4 py-2 rounded text-xs font-bold cursor-pointer"
                style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-fg)' }}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Retake Missed ({scoreSummary.incorrectIds.length})
              </button>
            )}
            <button
              type="button"
              onClick={() => setSession(DEFAULT_SESSION)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded border text-xs font-semibold cursor-pointer hover:border-[var(--accent)]"
              style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-color)' }}
            >
              Configure New Quiz
            </button>
          </div>
        </div>

        {/* Review filters */}
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'all' as const, label: `All (${sessionQuestions.length})` },
            { id: 'incorrect' as const, label: `Incorrect (${scoreSummary.incorrectIds.length})` },
            { id: 'correct' as const, label: `Correct (${scoreSummary.correct})` },
            {
              id: 'bookmarked' as const,
              label: `Bookmarked (${sessionQuestions.filter((q) => bookmarkSet.has(q.id)).length})`,
            },
            {
              id: 'corrected' as const,
              label: `${cautionsPillLabel.replace(/\s*\(\d+\)$/, '')} (${sessionQuestions.filter((q) => !!q.correction).length})`,
            },
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setReviewFilter(f.id)}
              className="px-3 py-1.5 rounded border text-xs font-semibold cursor-pointer"
              style={
                reviewFilter === f.id
                  ? { backgroundColor: 'var(--bg-table-head)', borderColor: 'var(--bg-table-head)', color: 'var(--text-table-head)' }
                  : {
                      backgroundColor: 'var(--bg-surface)',
                      borderColor: 'var(--border-color)',
                      color: 'var(--text-secondary)',
                    }
              }
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Detailed review list */}
        <div className="space-y-4">
          {filteredReview.map((q) => {
            const sel = session.selections[q.id] || [];
            const isRight = arraysEqualSorted(sel, q.correctAnswer);
            const isBookmarked = bookmarkSet.has(q.id);
            return (
              <div
                key={q.id}
                className="rounded-md border p-5"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: isRight ? 'var(--success-border)' : 'var(--error-border)',
                }}
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="font-mono text-xs font-bold px-2 py-0.5 rounded"
                      style={{ backgroundColor: 'var(--bg-table-head)', color: 'var(--text-table-head)' }}
                    >
                      Q{q.id}
                    </span>
                    <span
                      className="text-xs font-bold"
                      style={{ color: isRight ? 'var(--aws-green)' : 'var(--aws-red)' }}
                    >
                      {isRight ? 'Correct' : sel.length === 0 ? 'Unanswered' : 'Incorrect'}
                    </span>
                    {q.correction && (
                      <span
                        className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded"
                        style={{
                          backgroundColor: 'var(--callout-trap-bg)',
                          color: 'var(--callout-trap-title)',
                        }}
                      >
                        <AlertTriangle className="w-3 h-3" />
                        Corrected Key
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleBookmark(q.id)}
                    className="p-1.5 rounded border cursor-pointer"
                    style={{
                      backgroundColor: isBookmarked ? 'var(--callout-trap-bg)' : 'var(--bg-page)',
                      borderColor: isBookmarked ? 'var(--accent)' : 'var(--border-color)',
                      color: isBookmarked ? 'var(--accent)' : 'var(--text-muted)',
                    }}
                  >
                    <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
                  </button>
                </div>

                <p className="text-sm font-medium mb-3 leading-relaxed">{q.prompt}</p>

                <ul className="space-y-1.5">
                  {q.options.map((opt) => {
                    const picked = sel.includes(opt.label);
                    const right = q.correctAnswer.includes(opt.label);
                    return (
                      <li
                        key={opt.label}
                        className="flex items-start gap-2.5 px-3 py-2 rounded border text-xs sm:text-sm"
                        style={{
                          backgroundColor: right
                            ? 'var(--success-bg)'
                            : picked
                              ? 'var(--error-bg)'
                              : 'var(--bg-page)',
                          borderColor: right
                            ? 'var(--success-border)'
                            : picked
                              ? 'var(--error-border)'
                              : 'var(--border-subtle)',
                        }}
                      >
                        <span className="font-mono font-bold shrink-0">{opt.label}.</span>
                        <span className="flex-1">{opt.text}</span>
                        {right && (
                          <span className="text-[11px] font-bold uppercase shrink-0" style={{ color: 'var(--aws-green)' }}>
                            Correct
                          </span>
                        )}
                        {picked && !right && (
                          <span className="text-[11px] font-bold uppercase shrink-0" style={{ color: 'var(--aws-red)' }}>
                            Your Pick
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ul>

                {q.correction && (
                  <div
                    className="mt-3 rounded-r border-l-4 px-3.5 py-2.5 text-xs leading-relaxed"
                    style={{
                      backgroundColor: 'var(--callout-trap-bg)',
                      borderLeftColor: 'var(--callout-trap-border)',
                    }}
                  >
                    <strong>{cautionsBadgeLabel} ({q.correction.officialLabel}):</strong>{' '}
                    {q.correction.explanation}
                  </div>
                )}

                {explanations[q.id] && (
                  <div
                    className="mt-2 rounded-r border-l-4 px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line"
                    style={{
                      backgroundColor: 'var(--callout-note-bg)',
                      borderLeftColor: 'var(--callout-note-border)',
                    }}
                  >
                    <strong style={{ color: 'var(--callout-note-title)' }}>Explanation:</strong>{' '}
                    {explanations[q.id]}
                  </div>
                )}

                {q.pdfNote && (
                  <div
                    className="mt-2 rounded-r border-l-4 px-3.5 py-2 text-xs"
                    style={{
                      backgroundColor: 'var(--callout-note-bg)',
                      borderLeftColor: 'var(--callout-note-border)',
                    }}
                  >
                    {q.pdfNote}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // --- RUNNING VIEW ---
  if (!currentQ) {
    return (
      <div className="p-8 text-center">
        <button
          type="button"
          onClick={() => setSession(DEFAULT_SESSION)}
          className="px-4 py-2 rounded font-semibold text-sm cursor-pointer"
          style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-fg)' }}
        >
          Reset Quiz Setup
        </button>
      </div>
    );
  }

  const isBookmarked = bookmarkSet.has(currentQ.id);
  const isCorrectNow = showFeedback && arraysEqualSorted(currentSelection, currentQ.correctAnswer);
  const answeredCount = sessionQuestions.filter((q) => (session.selections[q.id] || []).length > 0).length;

  return (
    <div className="w-full max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-5">
      {/* Top Quiz Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            type="button"
            onClick={() => setSession(DEFAULT_SESSION)}
            className="text-xs font-semibold px-2.5 py-1.5 rounded border cursor-pointer hover:border-[var(--accent)]"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-color)' }}
          >
            ← Exit
          </button>
          <span className="text-sm font-bold">{session.rangeLabel}</span>
          <span
            className="text-xs font-mono px-2 py-0.5 rounded uppercase"
            style={{ backgroundColor: 'var(--badge-bg)', color: 'var(--badge-text)' }}
          >
            {session.mode === 'study' ? 'Study Mode' : 'Exam Mode'}
          </span>
        </div>

        <div className="flex items-center gap-3 text-xs font-mono">
          {typeof session.remainingSeconds === 'number' && (
            <span
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border font-semibold"
              style={{
                backgroundColor:
                  session.remainingSeconds <= 120 ? 'var(--error-bg)' : 'var(--bg-surface)',
                borderColor:
                  session.remainingSeconds <= 120 ? 'var(--error-border)' : 'var(--border-color)',
                color:
                  session.remainingSeconds <= 120 ? 'var(--aws-red)' : 'var(--text-primary)',
              }}
              title="Remaining time (AWS exam pace: 65 Qs / 90 min)"
            >
              <Clock
                className="w-3.5 h-3.5"
                style={{
                  color:
                    session.remainingSeconds <= 120 ? 'var(--aws-red)' : 'var(--accent)',
                }}
              />
              {formatDuration(session.remainingSeconds)}
            </span>
          )}
          <span style={{ color: 'var(--text-secondary)' }}>
            Answered {answeredCount}/{sessionQuestions.length}
          </span>
          <button
            type="button"
            onClick={finishExam}
            className="px-3 py-1.5 rounded font-sans font-bold cursor-pointer"
            style={{ backgroundColor: 'var(--bg-table-head)', color: 'var(--text-table-head)' }}
          >
            Finish &amp; Grade
          </button>
        </div>
      </div>

      {/* Progress Strip */}
      <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--border-color)' }}>
        <div
          className="h-full transition-[width] duration-150"
          style={{
            width: `${((session.currentIndex + 1) / sessionQuestions.length) * 100}%`,
            backgroundColor: 'var(--accent)',
          }}
        />
      </div>

      {/* Active Question Card */}
      <div
        className="rounded-md border p-5 sm:p-7"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-color)',
        }}
      >
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="font-mono text-xs font-bold px-2.5 py-1 rounded"
              style={{ backgroundColor: 'var(--bg-table-head)', color: 'var(--text-table-head)' }}
            >
              {session.currentIndex + 1} / {sessionQuestions.length} · Q{currentQ.id}
            </span>
            {currentQ.multiSelect && (
              <span
                className="text-xs font-semibold px-2 py-0.5 rounded"
                style={{
                  backgroundColor: 'var(--callout-note-bg)',
                  color: 'var(--callout-note-title)',
                }}
              >
                Choose {currentQ.selectCount} ({currentSelection.length}/{currentQ.selectCount} selected)
              </span>
            )}
            {currentQ.correction && showFeedback && (
              <span
                className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded"
                style={{
                  backgroundColor: 'var(--callout-trap-bg)',
                  color: 'var(--callout-trap-title)',
                }}
              >
                <AlertTriangle className="w-3.5 h-3.5" />
                PDF Key Corrected
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => onToggleBookmark(currentQ.id)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded border text-xs font-semibold cursor-pointer shrink-0 transition-colors"
            style={{
              backgroundColor: isBookmarked ? 'var(--callout-trap-bg)' : 'var(--bg-page)',
              borderColor: isBookmarked ? 'var(--accent)' : 'var(--border-color)',
              color: isBookmarked ? 'var(--accent-text)' : 'var(--text-secondary)',
            }}
          >
            <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
            <span className="hidden sm:inline">{isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
          </button>
        </div>

        <h2 className="text-base sm:text-lg font-semibold leading-relaxed mb-5">
          {currentQ.prompt}
        </h2>

        {/* Options */}
        <div className="space-y-2.5">
          {currentQ.options.map((opt) => {
            const isSelected = currentSelection.includes(opt.label);
            const isRightOption = currentQ.correctAnswer.includes(opt.label);

            let bg = 'var(--bg-page)';
            let border = 'var(--border-color)';
            let badgeBg = 'var(--badge-bg)';
            let badgeColor = 'var(--badge-text)';

            if (showFeedback) {
              if (isRightOption) {
                bg = 'var(--success-bg)';
                border = 'var(--success-border)';
                badgeBg = 'var(--aws-green)';
                badgeColor = '#FFFFFF';
              } else if (isSelected && !isRightOption) {
                bg = 'var(--error-bg)';
                border = 'var(--error-border)';
                badgeBg = 'var(--aws-red)';
                badgeColor = '#FFFFFF';
              }
            } else if (isSelected) {
              bg = 'var(--accent-soft)';
              border = 'var(--accent)';
              badgeBg = 'var(--accent)';
              badgeColor = 'var(--accent-fg)';
            }

            return (
              <button
                key={opt.label}
                type="button"
                onClick={() => toggleOption(opt.label)}
                className="w-full flex items-start gap-3 p-3.5 rounded-md border text-left text-sm cursor-pointer transition-colors hover:border-[var(--accent)]"
                style={{ backgroundColor: bg, borderColor: border }}
              >
                <span
                  className="font-mono font-bold text-xs w-6 h-6 rounded shrink-0 inline-flex items-center justify-center mt-0.5"
                  style={{ backgroundColor: badgeBg, color: badgeColor }}
                >
                  {opt.label}
                </span>
                <span className="flex-1 leading-relaxed">{opt.text}</span>
                {showFeedback && isRightOption && (
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-1" style={{ color: 'var(--aws-green)' }} />
                )}
                {showFeedback && isSelected && !isRightOption && (
                  <XCircle className="w-4 h-4 shrink-0 mt-1" style={{ color: 'var(--aws-red)' }} />
                )}
              </button>
            );
          })}
        </div>

        {/* Study Mode Instant Feedback */}
        {showFeedback && (
          <div className="mt-5 space-y-3">
            <div
              className="rounded-r border-l-4 px-4 py-3 text-sm"
              style={{
                backgroundColor: isCorrectNow ? 'var(--success-bg)' : 'var(--error-bg)',
                borderLeftColor: isCorrectNow ? 'var(--success-border)' : 'var(--error-border)',
              }}
            >
              <div
                className="font-bold"
                style={{ color: isCorrectNow ? 'var(--aws-green)' : 'var(--aws-red)' }}
              >
                {isCorrectNow
                  ? 'Correct!'
                  : `Incorrect — Official answer: ${currentQ.correctAnswer.join(', ')}`}
              </div>
              {currentQ.correction && (
                <div className="text-xs mt-1 leading-relaxed">
                  <strong>PDF Answer-Key Correction (raw key: {currentQ.correction.rawPdfKey}):</strong>{' '}
                  {currentQ.correction.explanation}
                </div>
              )}
            </div>

            {explanations[currentQ.id] && (
              <div
                className="rounded-r border-l-4 px-4 py-3 text-xs sm:text-sm leading-relaxed"
                style={{
                  backgroundColor: 'var(--callout-note-bg)',
                  borderLeftColor: 'var(--callout-note-border)',
                }}
              >
                <div
                  className="text-xs font-bold uppercase tracking-wider mb-1"
                  style={{ color: 'var(--callout-note-title)' }}
                >
                  Explanation
                </div>
                <div className="whitespace-pre-line">{explanations[currentQ.id]}</div>
              </div>
            )}

            {currentQ.pdfNote && (
              <div
                className="rounded-r border-l-4 px-4 py-2.5 text-xs flex items-start gap-2"
                style={{
                  backgroundColor: 'var(--callout-note-bg)',
                  borderLeftColor: 'var(--callout-note-border)',
                }}
              >
                <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                <span>{currentQ.pdfNote}</span>
              </div>
            )}
          </div>
        )}

        {/* Controls Footer */}
        <div
          className="mt-6 pt-4 border-t flex flex-wrap items-center justify-between gap-3"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <button
            type="button"
            disabled={session.currentIndex === 0}
            onClick={goPrev}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded border text-xs font-semibold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-color)' }}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Previous
          </button>

          <div className="flex items-center gap-2">
            {session.mode === 'study' && !isCurrentChecked && (
              <span className="text-xs" style={{ color: 'var(--text-muted)' }} aria-live="polite">
                {currentQ.selectCount > 1
                  ? `Pick ${currentQ.selectCount} answers (${currentSelection.length}/${currentQ.selectCount}) — graded instantly`
                  : 'Pick an answer — graded instantly'}
              </span>
            )}

            {(session.mode === 'exam' || isCurrentChecked) &&
              (session.currentIndex < sessionQuestions.length - 1 ? (
                <button
                  type="button"
                  onClick={goNext}
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded text-xs font-bold cursor-pointer"
                  style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-fg)' }}
                >
                  Next Question
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={finishExam}
                  className="px-5 py-2 rounded text-xs font-bold cursor-pointer"
                  style={{ backgroundColor: 'var(--aws-green)', color: '#FFFFFF' }}
                >
                  Finish &amp; See Results
                </button>
              ))}
          </div>
        </div>
      </div>

      {/* Compact Question Navigator Grid */}
      <div
        className="rounded-md border p-4"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-color)',
        }}
      >
        <div className="flex items-center justify-between mb-2.5">
          <span className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
            Question Navigator
          </span>
          <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
            Click to jump
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto">
          {sessionQuestions.map((q, idx) => {
            const isCurrent = idx === session.currentIndex;
            const sel = session.selections[q.id] || [];
            const checked = session.mode === 'study' && session.checkedIds.includes(q.id);
            const right = checked && arraysEqualSorted(sel, q.correctAnswer);
            const wrong = checked && !right;
            const bmk = bookmarkSet.has(q.id);

            let bg = 'var(--bg-page)';
            let color = 'var(--text-secondary)';
            let border = 'var(--border-color)';

            if (right) {
              bg = 'var(--success-bg)';
              color = 'var(--aws-green)';
              border = 'var(--success-border)';
            } else if (wrong) {
              bg = 'var(--error-bg)';
              color = 'var(--aws-red)';
              border = 'var(--error-border)';
            } else if (sel.length > 0) {
              bg = 'var(--bg-table-head)';
              color = 'var(--text-table-head)';
              border = 'var(--bg-table-head)';
            }

            if (isCurrent) {
              border = 'var(--accent)';
            }

            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setSession((prev) => ({ ...prev, currentIndex: idx }))}
                className="relative w-8 h-7 rounded text-xs font-mono font-semibold border cursor-pointer flex items-center justify-center"
                style={{
                  backgroundColor: bg,
                  color,
                  borderColor: border,
                  boxShadow: isCurrent ? '0 0 0 1px var(--accent)' : undefined,
                }}
                title={`Question ${idx + 1} (Q${q.id})`}
              >
                {idx + 1}
                {bmk && (
                  <span
                    className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full"
                    style={{ backgroundColor: 'var(--accent)' }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
