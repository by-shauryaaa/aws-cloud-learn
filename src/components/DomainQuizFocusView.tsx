import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Clock,
  Lightbulb,
  Minimize2,
  Moon,
  RotateCcw,
  Sun,
  XCircle,
} from 'lucide-react';
import type { PracticeQuestion } from '../types';
import {
  QUESTION_EXPLANATIONS,
  type DomainQuizConfig,
} from '../data/domainQuizzes';

interface DomainQuizFocusViewProps {
  quiz: DomainQuizConfig;
  questions: PracticeQuestion[];
  bookmarks: number[];
  quizTimerLabel?: string;
  quizTimerOver?: boolean;
  darkMode: boolean;
  onToggleTheme: () => void;
  onToggleBookmark: (qId: number) => void;
  onSaveScore: (domainId: string, correct: number, total: number) => void;
  onExit: () => void;
  onGoToNextDomain: (nextBlockId: string) => void;
}

function arraysEqualSorted(a: string[], b: string[]): boolean {
  if (a.length !== b.length) return false;
  const sa = [...a].sort();
  const sb = [...b].sort();
  return sa.every((v, i) => v === sb[i]);
}

export function DomainQuizFocusView({
  quiz,
  questions,
  bookmarks,
  quizTimerLabel,
  quizTimerOver,
  darkMode,
  onToggleTheme,
  onToggleBookmark,
  onSaveScore,
  onExit,
  onGoToNextDomain,
}: DomainQuizFocusViewProps) {
  const questionMap = useMemo(() => new Map(questions.map((q) => [q.id, q])), [questions]);
  const bookmarkSet = useMemo(() => new Set(bookmarks), [bookmarks]);

  const [activeIds, setActiveIds] = useState<number[]>(quiz.questionIds);
  const [isRetryRun, setIsRetryRun] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selections, setSelections] = useState<Record<number, string[]>>({});
  const [checkedIds, setCheckedIds] = useState<number[]>([]);
  const [phase, setPhase] = useState<'running' | 'summary'>('running');

  const activeQuestions = useMemo(
    () => activeIds.map((id) => questionMap.get(id)).filter(Boolean) as PracticeQuestion[],
    [activeIds, questionMap]
  );

  const currentQ = activeQuestions[currentIndex];
  const currentSelection = currentQ ? selections[currentQ.id] || [] : [];
  const isChecked = currentQ ? checkedIds.includes(currentQ.id) : false;
  const isCorrectNow =
    isChecked && currentQ ? arraysEqualSorted(currentSelection, currentQ.correctAnswer) : false;

  const selectOptionInstant = useCallback(
    (label: string) => {
      if (!currentQ) return;
      // Lock after answer has been checked so user sees clear feedback
      if (checkedIds.includes(currentQ.id)) return;

      const existing = selections[currentQ.id] || [];
      let next: string[];

      if (currentQ.multiSelect) {
        if (existing.includes(label)) {
          next = existing.filter((x) => x !== label);
        } else {
          next = [...existing, label].sort();
        }
      } else {
        next = [label];
      }

      setSelections((prev) => ({ ...prev, [currentQ.id]: next }));

      // Instant check as soon as required selection count is reached (1 for single, 2 for Choose two)
      if (next.length === currentQ.selectCount) {
        setCheckedIds((prev) => (prev.includes(currentQ.id) ? prev : [...prev, currentQ.id]));
      }
    },
    [currentQ, checkedIds, selections]
  );

  const summary = useMemo(() => {
    let correct = 0;
    const missedIds: number[] = [];
    for (const q of activeQuestions) {
      const sel = selections[q.id] || [];
      if (arraysEqualSorted(sel, q.correctAnswer)) {
        correct++;
      } else {
        missedIds.push(q.id);
      }
    }
    const total = activeQuestions.length;
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
    const scaled = Math.round((correct / Math.max(1, total)) * 1000);
    return { correct, total, pct, scaled, passed: scaled >= 700, missedIds };
  }, [activeQuestions, selections]);

  const openSummary = useCallback(() => {
    if (!isRetryRun) {
      onSaveScore(quiz.domainId, summary.correct, summary.total);
    }
    setPhase('summary');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [isRetryRun, onSaveScore, quiz.domainId, summary.correct, summary.total]);

  const goPrev = useCallback(() => {
    setCurrentIndex((i) => Math.max(0, i - 1));
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const goNext = useCallback(() => {
    if (currentIndex < activeQuestions.length - 1) {
      setCurrentIndex((i) => i + 1);
      window.scrollTo({ top: 0, behavior: 'auto' });
    } else {
      openSummary();
    }
  }, [currentIndex, activeQuestions.length, openSummary]);

  const retryMissed = () => {
    if (summary.missedIds.length === 0) return;
    setActiveIds(summary.missedIds);
    setIsRetryRun(true);
    setCurrentIndex(0);
    setSelections({});
    setCheckedIds([]);
    setPhase('running');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const restartFull = () => {
    setActiveIds(quiz.questionIds);
    setIsRetryRun(false);
    setCurrentIndex(0);
    setSelections({});
    setCheckedIds([]);
    setPhase('running');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onExit();
        return;
      }
      if (phase !== 'running' || !currentQ) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      const key = e.key.toUpperCase();
      const idxMap: Record<string, number> = {
        A: 0,
        B: 1,
        C: 2,
        D: 3,
        E: 4,
        '1': 0,
        '2': 1,
        '3': 2,
        '4': 3,
        '5': 4,
      };
      if (key in idxMap) {
        const opt = currentQ.options[idxMap[key]];
        if (opt) {
          e.preventDefault();
          selectOptionInstant(opt.label);
        }
      } else if (e.key === 'Enter' || e.key === 'ArrowRight') {
        if (isChecked || e.key === 'ArrowRight') {
          e.preventDefault();
          goNext();
        }
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, currentQ, isChecked, onExit, selectOptionInstant, goNext, goPrev]);

  const answeredCount = checkedIds.length;
  const progressPct =
    activeQuestions.length > 0
      ? Math.round(((currentIndex + 1) / activeQuestions.length) * 100)
      : 0;

  return (
    <div
      className="min-h-screen w-full"
      style={{
        backgroundColor: 'var(--bg-page)',
        color: 'var(--text-primary)',
      }}
    >
      <div className="w-full max-w-[780px] mx-auto px-4 sm:px-8 pt-6 pb-16 sm:pt-10 sm:pb-24">
        {/* Top utility bar — scrollable */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <button
            type="button"
            onClick={onExit}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md border text-xs font-semibold cursor-pointer transition-colors hover:border-[var(--accent)]"
            style={{
              backgroundColor: 'var(--bg-surface-alt)',
              borderColor: 'var(--border-color)',
              color: 'var(--text-primary)',
            }}
          >
            <Minimize2 className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
            <span>Exit Focus Mode</span>
            <kbd
              className="hidden sm:inline font-mono text-[10px] px-1 py-0.5 rounded border"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-color)',
                color: 'var(--text-muted)',
              }}
            >
              Esc
            </kbd>
          </button>

          <div className="flex items-center gap-2">
            {quizTimerLabel && (
              <span
                className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-md border font-mono text-xs font-semibold"
                style={{
                  backgroundColor: quizTimerOver ? 'var(--error-bg)' : 'var(--bg-surface-alt)',
                  borderColor: quizTimerOver ? 'var(--error-border)' : 'var(--border-color)',
                  color: quizTimerOver ? 'var(--aws-red)' : 'var(--text-primary)',
                }}
              >
                <Clock
                  className="w-3.5 h-3.5"
                  style={{ color: quizTimerOver ? 'var(--aws-red)' : 'var(--accent)' }}
                />
                {quizTimerLabel}
              </span>
            )}
            <button
              type="button"
              onClick={onToggleTheme}
              className="h-8 px-2.5 rounded-md border inline-flex items-center gap-1.5 text-xs font-medium cursor-pointer transition-colors hover:border-[var(--accent)]"
              style={{
                backgroundColor: 'var(--bg-surface-alt)',
                borderColor: 'var(--border-color)',
                color: 'var(--text-primary)',
              }}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {darkMode ? (
                <>
                  <Sun className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
                  <span className="hidden sm:inline">Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5" style={{ color: 'var(--text-secondary)' }} />
                  <span className="hidden sm:inline">Dark</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Quiz Header & Progress */}
        <div className="mb-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <div>
              <h1
                className="text-lg sm:text-xl font-bold tracking-tight"
                style={{ color: 'var(--ink-strong)' }}
              >
                {quiz.title} Quiz Session
                {isRetryRun && (
                  <span
                    className="ml-2 text-xs font-mono font-semibold px-2 py-0.5 rounded align-middle"
                    style={{
                      backgroundColor: 'var(--accent-soft)',
                      color: 'var(--accent-text)',
                    }}
                  >
                    Retry Missed
                  </span>
                )}
              </h1>
            </div>
            {phase === 'running' && (
              <span className="text-xs font-mono font-semibold" style={{ color: 'var(--text-secondary)' }}>
                Question {currentIndex + 1} of {activeQuestions.length} · Checked {answeredCount}/{activeQuestions.length}
              </span>
            )}
          </div>

          <div
            className="w-full h-2 rounded-full overflow-hidden"
            style={{ backgroundColor: 'var(--border-color)' }}
          >
            <div
              className="h-full rounded-full transition-[width] duration-150"
              style={{
                width: `${phase === 'summary' ? 100 : progressPct}%`,
                backgroundColor: 'var(--accent)',
              }}
            />
          </div>
        </div>

        {/* RUNNING PHASE */}
        {phase === 'running' && currentQ && (
          <div className="space-y-5">
            <div
              className="rounded-lg border p-5 sm:p-7"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-color)',
              }}
            >
              {/* Meta row */}
              <div className="flex items-start justify-between gap-3 mb-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="font-mono text-xs font-bold px-2.5 py-1 rounded"
                    style={{
                      backgroundColor: 'var(--bg-table-head)',
                      color: 'var(--text-table-head)',
                    }}
                  >
                    Q{currentQ.id}
                  </span>
                  {quiz.topicByQuestion[currentQ.id] && (
                    <span
                      className="text-xs font-medium px-2 py-0.5 rounded border"
                      style={{
                        backgroundColor: 'var(--badge-bg)',
                        borderColor: 'var(--border-color)',
                        color: 'var(--badge-text)',
                      }}
                    >
                      {quiz.topicByQuestion[currentQ.id]}
                    </span>
                  )}
                  {currentQ.multiSelect && (
                    <span
                      className="text-xs font-semibold px-2 py-0.5 rounded"
                      style={{
                        backgroundColor: 'var(--accent-soft)',
                        color: 'var(--accent-text)',
                      }}
                    >
                      Choose {currentQ.selectCount} ({currentSelection.length}/{currentQ.selectCount})
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onToggleBookmark(currentQ.id)}
                  className="p-1.5 rounded-md border cursor-pointer shrink-0 transition-colors"
                  style={{
                    backgroundColor: bookmarkSet.has(currentQ.id)
                      ? 'var(--accent-soft)'
                      : 'var(--bg-surface-alt)',
                    borderColor: bookmarkSet.has(currentQ.id)
                      ? 'var(--accent)'
                      : 'var(--border-color)',
                    color: bookmarkSet.has(currentQ.id)
                      ? 'var(--accent)'
                      : 'var(--text-muted)',
                  }}
                  title={bookmarkSet.has(currentQ.id) ? 'Remove bookmark' : 'Bookmark for review'}
                  aria-label={`Bookmark Q${currentQ.id}`}
                >
                  <Bookmark
                    className={`w-4 h-4 ${bookmarkSet.has(currentQ.id) ? 'fill-current' : ''}`}
                  />
                </button>
              </div>

              {/* Prompt */}
              <h2
                className="text-base sm:text-lg font-semibold leading-relaxed mb-5"
                style={{ color: 'var(--ink-strong)' }}
              >
                {currentQ.prompt}
              </h2>

              {/* Options — instant grade on click */}
              <div className="space-y-2.5">
                {currentQ.options.map((opt) => {
                  const isSelected = currentSelection.includes(opt.label);
                  const isRightOpt = currentQ.correctAnswer.includes(opt.label);

                  let bg = 'var(--bg-surface-alt)';
                  let border = 'var(--border-color)';
                  let badgeBg = 'var(--badge-bg)';
                  let badgeColor = 'var(--badge-text)';

                  if (isChecked) {
                    if (isRightOpt) {
                      bg = 'var(--success-bg)';
                      border = 'var(--success-border)';
                      badgeBg = 'var(--aws-green)';
                      badgeColor = '#FFFFFF';
                    } else if (isSelected && !isRightOpt) {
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
                      disabled={isChecked}
                      onClick={() => selectOptionInstant(opt.label)}
                      className={`w-full flex items-start gap-3 p-3.5 rounded-lg border text-left text-sm transition-colors ${
                        isChecked ? 'cursor-default' : 'cursor-pointer hover:border-[var(--accent)]'
                      }`}
                      style={{ backgroundColor: bg, borderColor: border }}
                    >
                      <span
                        className="font-mono font-bold text-xs w-6 h-6 rounded shrink-0 inline-flex items-center justify-center mt-0.5 border"
                        style={{
                          backgroundColor: badgeBg,
                          borderColor: isChecked && (isRightOpt || isSelected) ? 'transparent' : 'var(--border-color)',
                          color: badgeColor,
                        }}
                      >
                        {opt.label}
                      </span>
                      <span className="flex-1 leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                        {opt.text}
                      </span>
                      {isChecked && isRightOpt && (
                        <CheckCircle2
                          className="w-4 h-4 shrink-0 mt-1"
                          style={{ color: 'var(--aws-green)' }}
                        />
                      )}
                      {isChecked && isSelected && !isRightOpt && (
                        <XCircle
                          className="w-4 h-4 shrink-0 mt-1"
                          style={{ color: 'var(--aws-red)' }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Helper hint for Choose two before checking */}
              {currentQ.multiSelect && !isChecked && (
                <p className="text-xs mt-3 font-medium" style={{ color: 'var(--text-muted)' }}>
                  Select {currentQ.selectCount} options — your answer is graded immediately on the
                  second click.
                </p>
              )}

              {/* INSTANT FEEDBACK & EXPLANATION */}
              {isChecked && (
                <div className="mt-5 space-y-3">
                  <div
                    className="rounded-r-md border-l-4 px-4 py-3.5 text-sm"
                    style={{
                      backgroundColor: isCorrectNow ? 'var(--success-bg)' : 'var(--error-bg)',
                      borderLeftColor: isCorrectNow
                        ? 'var(--success-border)'
                        : 'var(--error-border)',
                    }}
                  >
                    <div
                      className="font-bold flex items-center gap-2"
                      style={{ color: isCorrectNow ? 'var(--aws-green)' : 'var(--aws-red)' }}
                    >
                      {isCorrectNow ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 shrink-0" />
                          Correct!
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4 h-4 shrink-0" />
                          Incorrect — Correct answer: {currentQ.correctAnswer.join(' & ')}
                        </>
                      )}
                    </div>
                  </div>

                  {/* Explanation box */}
                  <div
                    className="rounded-r-md border-l-4 px-4 py-3.5 text-sm leading-relaxed"
                    style={{
                      backgroundColor: 'var(--callout-note-bg)',
                      borderLeftColor: 'var(--callout-note-border)',
                    }}
                  >
                    <div
                      className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider mb-1"
                      style={{ color: 'var(--callout-note-title)' }}
                    >
                      <Lightbulb className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
                      Explanation
                    </div>
                    <p className="whitespace-pre-line" style={{ color: 'var(--text-primary)' }}>
                      {QUESTION_EXPLANATIONS[currentQ.id] ||
                        currentQ.pdfNote ||
                        `Official answer: ${currentQ.correctAnswer.join(', ')}.`}
                    </p>
                  </div>

                  {/* Corrected PDF Key warning badge */}
                  {currentQ.correction && (
                    <div
                      className="rounded-r-md border-l-4 px-4 py-3 text-xs leading-relaxed"
                      style={{
                        backgroundColor: 'var(--callout-trap-bg)',
                        borderLeftColor: 'var(--callout-trap-border)',
                      }}
                    >
                      <div
                        className="flex items-center gap-1.5 font-bold mb-0.5"
                        style={{ color: 'var(--callout-trap-title)' }}
                      >
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                        PDF Answer-Key Correction (raw key: {currentQ.correction.rawPdfKey})
                      </div>
                      <span>Official AWS Answer: {currentQ.correction.officialLabel}</span>
                    </div>
                  )}
                </div>
              )}

              {/* Bottom Controls */}
              <div
                className="mt-6 pt-4 border-t flex items-center justify-between gap-3"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <button
                  type="button"
                  disabled={currentIndex === 0}
                  onClick={goPrev}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border text-xs font-semibold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed hover:border-[var(--accent)]"
                  style={{
                    backgroundColor: 'var(--bg-surface-alt)',
                    borderColor: 'var(--border-color)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Back
                </button>

                <button
                  type="button"
                  onClick={goNext}
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-md text-xs font-bold cursor-pointer"
                  style={{
                    backgroundColor: isChecked ? 'var(--accent)' : 'var(--bg-table-head)',
                    color: isChecked ? 'var(--accent-fg)' : 'var(--text-table-head)',
                  }}
                >
                  {currentIndex < activeQuestions.length - 1
                    ? 'Next Question'
                    : 'View Summary'}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div
              className="text-center text-[11px] font-mono"
              style={{ color: 'var(--text-muted)' }}
            >
              Shortcuts: A–E pick &amp; check · Enter next · ←/→ navigate · Esc exit
            </div>
          </div>
        )}

        {/* SUMMARY PHASE */}
        {phase === 'summary' && (
          <div className="space-y-6">
            <div
              className="rounded-lg border p-6 sm:p-8"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: summary.passed ? 'var(--success-border)' : 'var(--error-border)',
              }}
            >
              <span
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded"
                style={{
                  backgroundColor: summary.passed ? 'var(--success-bg)' : 'var(--error-bg)',
                  color: summary.passed ? 'var(--aws-green)' : 'var(--aws-red)',
                }}
              >
                {summary.passed ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Pass Benchmark Reached ({summary.scaled}/1000)
                  </>
                ) : (
                  <>
                    <XCircle className="w-3.5 h-3.5" />
                    Below 700/1000 Pass Mark ({summary.scaled}/1000)
                  </>
                )}
              </span>

              <h2
                className="text-2xl font-bold mt-3"
                style={{ color: 'var(--ink-strong)' }}
              >
                {summary.correct} / {summary.total} Correct ({summary.pct}%)
              </h2>
              <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
                {quiz.title} {isRetryRun ? '— Retry Missed Run' : `(${quiz.weight} of exam)`}
              </p>

              {/* Missed Question Numbers */}
              <div className="mt-5 pt-5 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
                <div
                  className="text-xs font-bold uppercase tracking-wider mb-2"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Missed Questions ({summary.missedIds.length})
                </div>
                {summary.missedIds.length === 0 ? (
                  <p className="text-sm font-medium" style={{ color: 'var(--aws-green)' }}>
                    Perfect score — zero missed questions!
                  </p>
                ) : (
                  <div className="flex flex-wrap gap-1.5">
                    {summary.missedIds.map((qId) => (
                      <button
                        key={qId}
                        type="button"
                        onClick={() => {
                          const idx = activeIds.indexOf(qId);
                          if (idx >= 0) {
                            setCurrentIndex(idx);
                            setPhase('running');
                            window.scrollTo({ top: 0, behavior: 'auto' });
                          }
                        }}
                        className="font-mono text-xs font-semibold px-2.5 py-1 rounded border cursor-pointer hover:border-[var(--accent)]"
                        style={{
                          backgroundColor: 'var(--error-bg)',
                          borderColor: 'var(--error-border)',
                          color: 'var(--aws-red)',
                        }}
                        title={`Review Q${qId}`}
                      >
                        Q{qId}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="mt-6 flex flex-wrap gap-3">
                {summary.missedIds.length > 0 && (
                  <button
                    type="button"
                    onClick={retryMissed}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md text-xs font-bold cursor-pointer"
                    style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-fg)' }}
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Retry Missed Questions ({summary.missedIds.length})
                  </button>
                )}

                <button
                  type="button"
                  onClick={restartFull}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border text-xs font-semibold cursor-pointer hover:border-[var(--accent)]"
                  style={{
                    backgroundColor: 'var(--bg-surface-alt)',
                    borderColor: 'var(--border-color)',
                    color: 'var(--text-primary)',
                  }}
                >
                  Retake Full Quiz ({quiz.questionIds.length})
                </button>

                {quiz.nextBlockId && (
                  <button
                    type="button"
                    onClick={() => onGoToNextDomain(quiz.nextBlockId!)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md text-xs font-bold cursor-pointer ml-auto"
                    style={{
                      backgroundColor: 'var(--bg-table-head)',
                      color: 'var(--text-table-head)',
                    }}
                  >
                    {quiz.nextLabel}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
