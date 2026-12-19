import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Info,
  Play,
  RotateCcw,
  Shuffle,
  XCircle,
} from 'lucide-react';
import type { PracticeQuestion } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { DOMAIN_QUIZZES, QUESTION_EXPLANATIONS } from '../data/domainQuizzes';
import { formatDuration } from '../data/studySchedule';

interface QuizViewProps {
  questions: PracticeQuestion[];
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

const ALL_DOMAIN_IDS = DOMAIN_QUIZZES.map((d) => d.domainId);

export function QuizView({
  questions,
  bookmarks,
  initialRange,
  onToggleBookmark,
}: QuizViewProps) {
  const [session, setSession] = useLocalStorage<SavedQuizSession>(
    'clf-c02-quiz-session',
    DEFAULT_SESSION
  );

  // Setup state
  const [selectedDomains, setSelectedDomains] = useState<string[]>(ALL_DOMAIN_IDS);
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
      setSelectedDomains(ALL_DOMAIN_IDS);
    }
  }, [initialRange]);

  const questionMap = useMemo(() => new Map(questions.map((q) => [q.id, q])), [questions]);
  const bookmarkSet = useMemo(() => new Set(bookmarks), [bookmarks]);

  const allSelected = selectedDomains.length === ALL_DOMAIN_IDS.length && !specialFilter;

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
    setSelectedDomains(ALL_DOMAIN_IDS);
  };

  const poolForSetup = useMemo(() => {
    if (specialFilter === 'bookmarked') return questions.filter((q) => bookmarkSet.has(q.id));
    if (specialFilter === 'corrected') return questions.filter((q) => !!q.correction);
    const idSet = new Set<number>();
    for (const d of DOMAIN_QUIZZES) {
      if (selectedDomains.includes(d.domainId)) {
        for (const id of d.questionIds) idSet.add(id);
      }
    }
    return questions.filter((q) => idSet.has(q.id));
  }, [questions, selectedDomains, specialFilter, bookmarkSet]);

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
          ? 'Corrected Keys'
          : allSelected
            ? 'All Domains'
            : selectedDomains
                .map((id) => `D${DOMAIN_QUIZZES.find((d) => d.domainId === id)?.domainNumber || ''}`)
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
      const idxMap: Record<string, number> = { A: 0, B: 1, C: 2, D: 3, E: 4, '1': 0, '2': 1, '3': 2, '4': 3, '5': 4 };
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
    return (
      <div className="w-full max-w-[820px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2.5">
            <ClipboardCheck className="w-6 h-6" style={{ color: 'var(--accent)' }} />
            Interactive Quiz Mode
          </h1>
          <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
            Configure a Study Mode drill (instant feedback) or Exam Mode simulation (graded at the
            end). Both single-choice and &ldquo;Choose two&rdquo; questions are scored strictly.
          </p>
        </div>

        <div
          className="rounded-md border p-5 sm:p-6 space-y-6"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-color)',
          }}
        >
          {/* Domain Multi-Select */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <label className="block text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
                1. Domains (select one or more)
              </label>
              {specialFilter && (
                <button
                  type="button"
                  onClick={selectAllDomains}
                  className="text-[11px] font-semibold cursor-pointer hover:underline"
                  style={{ color: 'var(--accent-text)' }}
                >
                  Clear {specialFilter} filter
                </button>
              )}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {DOMAIN_QUIZZES.map((d) => {
                const active = !specialFilter && selectedDomains.includes(d.domainId);
                return (
                  <button
                    key={d.domainId}
                    type="button"
                    onClick={() => toggleDomain(d.domainId)}
                    className="px-3 py-2.5 rounded border text-left cursor-pointer transition-colors"
                    style={
                      active
                        ? {
                            backgroundColor: 'var(--bg-table-head)',
                            borderColor: 'var(--accent)',
                            color: 'var(--text-table-head)',
                          }
                        : {
                            backgroundColor: 'var(--bg-page)',
                            borderColor: 'var(--border-color)',
                            color: 'var(--text-primary)',
                          }
                    }
                  >
                    <div className="text-xs font-bold">Domain {d.domainNumber}</div>
                    <div
                      className="text-[11px] font-mono mt-0.5"
                      style={{ color: active ? '#FFD08A' : 'var(--text-muted)' }}
                    >
                      {d.questionIds.length} Qs · {d.weight}
                    </div>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={selectAllDomains}
                className="px-3 py-2.5 rounded border text-left cursor-pointer transition-colors"
                style={
                  allSelected
                    ? {
                        backgroundColor: 'var(--bg-table-head)',
                        borderColor: 'var(--accent)',
                        color: 'var(--text-table-head)',
                      }
                    : {
                        backgroundColor: 'var(--bg-page)',
                        borderColor: 'var(--border-color)',
                        color: 'var(--text-primary)',
                      }
                }
              >
                <div className="text-xs font-bold">All</div>
                <div
                  className="text-[11px] font-mono mt-0.5"
                  style={{ color: allSelected ? '#FFD08A' : 'var(--text-muted)' }}
                >
                  {questions.length} Qs
                </div>
              </button>
            </div>
          </div>

          {/* Mode Selection */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider mb-2.5" style={{ color: 'var(--text-secondary)' }}>
              2. Grading Mode
            </label>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
              {
                id: 'study' as const,
                title: 'Study Mode (Instant Check)',
                desc: 'Click an option to immediately see green/red feedback, explanations, and official PDF corrections.',
              },
                {
                  id: 'exam' as const,
                  title: 'Exam Mode (Grade at End)',
                  desc: 'Simulates the real CLF-C02 exam. Answer all questions before viewing your score and explanations.',
                },
              ].map((m) => {
                const active = mode === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMode(m.id)}
                    className="p-3.5 rounded border text-left cursor-pointer transition-colors"
                    style={
                      active
                        ? {
                            backgroundColor: 'var(--accent-soft)',
                            borderColor: 'var(--accent)',
                          }
                        : {
                            backgroundColor: 'var(--bg-page)',
                            borderColor: 'var(--border-color)',
                          }
                    }
                  >
                    <div className="text-sm font-bold">{m.title}</div>
                    <div className="text-xs mt-1 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {m.desc}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Length & Randomize */}
          <div className="grid sm:grid-cols-2 gap-4 pt-1">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <label className="block text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
                  3. Session Length
                </label>
                <div
                  className="inline-flex rounded border p-0.5 text-[11px] font-semibold"
                  style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-color)' }}
                >
                  <button
                    type="button"
                    onClick={() => setLengthMode('time')}
                    className="px-2 py-0.5 rounded cursor-pointer transition-colors"
                    style={
                      lengthMode === 'time'
                        ? { backgroundColor: 'var(--bg-table-head)', color: 'var(--text-table-head)' }
                        : { color: 'var(--text-secondary)' }
                    }
                  >
                    By Time
                  </button>
                  <button
                    type="button"
                    onClick={() => setLengthMode('questions')}
                    className="px-2 py-0.5 rounded cursor-pointer transition-colors"
                    style={
                      lengthMode === 'questions'
                        ? { backgroundColor: 'var(--bg-table-head)', color: 'var(--text-table-head)' }
                        : { color: 'var(--text-secondary)' }
                    }
                  >
                    By Questions
                  </button>
                </div>
              </div>

              {lengthMode === 'time' ? (
                <select
                  value={timeMinutes}
                  onChange={(e) => setTimeMinutes(parseInt(e.target.value, 10))}
                  className="w-full h-10 px-3 rounded border text-sm font-medium cursor-pointer"
                  style={{
                    backgroundColor: 'var(--bg-page)',
                    borderColor: 'var(--border-color)',
                    color: 'var(--text-primary)',
                  }}
                >
                  {TIME_PRESETS_MIN.map((mins) => {
                    const qsForMins = Math.min(poolForSetup.length, questionsForMinutes(mins));
                    return (
                      <option key={mins} value={mins}>
                        {mins} min ({qsForMins} Qs{mins === 90 ? ' · Full AWS Exam' : ''})
                      </option>
                    );
                  })}
                </select>
              ) : (
                <select
                  value={limit}
                  onChange={(e) => setLimit(e.target.value)}
                  className="w-full h-10 px-3 rounded border text-sm font-medium cursor-pointer"
                  style={{
                    backgroundColor: 'var(--bg-page)',
                    borderColor: 'var(--border-color)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <option value="all">All selected ({poolForSetup.length} questions)</option>
                  <option value="10">Quick 10 questions</option>
                  <option value="25">Practice 25 questions</option>
                  <option value="50">Full 50 scored questions</option>
                  <option value="65">Exam simulation (65 questions)</option>
                </select>
              )}
            </div>

            <div className="flex items-end">
              <button
                type="button"
                onClick={() => setRandomize((v) => !v)}
                className="w-full h-10 px-3.5 rounded border inline-flex items-center justify-between text-sm font-medium cursor-pointer transition-colors"
                style={
                  randomize
                    ? { backgroundColor: 'var(--bg-table-head)', borderColor: 'var(--bg-table-head)', color: 'var(--text-table-head)' }
                    : {
                        backgroundColor: 'var(--bg-page)',
                        borderColor: 'var(--border-color)',
                        color: 'var(--text-primary)',
                      }
                }
              >
                <span className="inline-flex items-center gap-2">
                  <Shuffle className="w-4 h-4" />
                  Randomize Order
                </span>
                <span
                  className="text-xs font-mono font-bold px-1.5 py-0.5 rounded"
                  style={{
                    backgroundColor: randomize ? 'var(--accent)' : 'var(--badge-bg)',
                    color: randomize ? 'var(--accent-fg)' : 'var(--text-secondary)',
                  }}
                >
                  {randomize ? 'ON' : 'OFF'}
                </span>
              </button>
            </div>
          </div>

          {/* Info note about corrections */}
          <div
            className="rounded-r border-l-4 px-3.5 py-2.5 text-xs flex items-start gap-2"
            style={{
              backgroundColor: 'var(--callout-note-bg)',
              borderLeftColor: 'var(--callout-note-border)',
            }}
          >
            <Info className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              Corrected answer-key notes automatically surface for{' '}
              <strong className="font-mono">Q29, Q126, Q170, Q202,</strong> and{' '}
              <strong className="font-mono">Q249</strong>. Keyboard shortcuts: <code className="font-mono">A–E</code>{' '}
              to pick, <code className="font-mono">Enter</code> to check/next, <code className="font-mono">B</code>{' '}
              to bookmark.
            </span>
          </div>

          {/* Launch button */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
            <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
              {poolForSetup.length === 0
                ? 'No questions in this selection'
                : lengthMode === 'time' && activeTimeLimitSeconds
                  ? `Ready: ${targetCount} Qs · ${Math.round(activeTimeLimitSeconds / 60)} min (AWS pace: 65 Qs / 90 min)`
                  : `Ready: ${targetCount} question(s) from ${poolForSetup.length}-Q pool`}
            </span>
            <button
              type="button"
              disabled={poolForSetup.length === 0}
              onClick={() => startQuiz()}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded font-bold text-sm cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-fg)' }}
            >
              <Play className="w-4 h-4 fill-current" />
              Start {mode === 'study' ? 'Study' : 'Exam'} Session
            </button>
          </div>
        </div>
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
              <h1 className="text-2xl font-bold mt-2">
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
                <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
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
                <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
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
              label: `Corrected Keys (${sessionQuestions.filter((q) => !!q.correction).length})`,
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
                        className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded"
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
                          <span className="text-[10px] font-bold uppercase shrink-0" style={{ color: 'var(--aws-green)' }}>
                            Correct
                          </span>
                        )}
                        {picked && !right && (
                          <span className="text-[10px] font-bold uppercase shrink-0" style={{ color: 'var(--aws-red)' }}>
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
                    <strong>Official Answer-Key Correction ({q.correction.officialLabel}):</strong>{' '}
                    {q.correction.explanation}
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
            className="text-[11px] font-mono px-2 py-0.5 rounded uppercase"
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

            {QUESTION_EXPLANATIONS[currentQ.id] && (
              <div
                className="rounded-r border-l-4 px-4 py-3 text-xs sm:text-sm leading-relaxed"
                style={{
                  backgroundColor: 'var(--callout-note-bg)',
                  borderLeftColor: 'var(--callout-note-border)',
                }}
              >
                <div
                  className="text-[11px] font-bold uppercase tracking-wider mb-1"
                  style={{ color: 'var(--callout-note-title)' }}
                >
                  Explanation
                </div>
                <div className="whitespace-pre-line">{QUESTION_EXPLANATIONS[currentQ.id]}</div>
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
              <button
                type="button"
                disabled={currentSelection.length !== currentQ.selectCount}
                onClick={checkCurrentAnswer}
                className="px-5 py-2 rounded text-xs font-bold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-fg)' }}
              >
                Check Answer
              </button>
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
          <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
            Question Navigator
          </span>
          <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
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
                className="relative w-8 h-7 rounded text-[11px] font-mono font-semibold border cursor-pointer flex items-center justify-center"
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
