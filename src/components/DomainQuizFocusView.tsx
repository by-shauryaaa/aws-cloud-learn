import { useCallback, useEffect, useMemo, useState } from 'react';
import { ReaderSettingsMenu } from './ui/ReaderSettingsMenu';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Clock,
  Lightbulb,
  Minimize2,
  RotateCcw,
  Shuffle,
  XCircle,
} from 'lucide-react';
import type { PracticeQuestion } from '../types';
import type { DomainQuizConfig } from '../data/domainQuizzes';

interface DomainQuizFocusViewProps {
  quiz: DomainQuizConfig;
  questions: PracticeQuestion[];
  explanations: Record<number, string>;
  cautionsBadgeLabel?: string;
  bookmarks: number[];
  quizTimerLabel?: string;
  quizTimerOver?: boolean;
  onToggleBookmark: (qId: number) => void;
  onSaveScore: (domainId: string, correct: number, total: number) => void;
  onExit: () => void;
  onGoToNextDomain: (nextBlockId: string) => void;
}

interface ShuffledOption {
  displayLabel: string; // A..E on screen
  originalLabel: string; // A..E from source file
  text: string;
}

interface PreparedSession {
  ids: number[];
  optionsByQ: Record<number, ShuffledOption[]>;
  origToDisplayByQ: Record<number, Record<string, string>>;
}

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildSession(
  poolIds: number[],
  sampleCount: number,
  questionMap: Map<number, PracticeQuestion>
): PreparedSession {
  const picked = shuffleArray(poolIds).slice(0, Math.min(sampleCount, poolIds.length));
  const optionsByQ: Record<number, ShuffledOption[]> = {};
  const origToDisplayByQ: Record<number, Record<string, string>> = {};

  for (const id of picked) {
    const q = questionMap.get(id);
    if (!q) continue;
    const shuffled = shuffleArray(q.options);
    const map: Record<string, string> = {};
    optionsByQ[id] = shuffled.map((opt, idx) => {
      const displayLabel = LETTERS[idx] || opt.label;
      map[opt.label] = displayLabel;
      return {
        displayLabel,
        originalLabel: opt.label,
        text: opt.text,
      };
    });
    origToDisplayByQ[id] = map;
  }

  return { ids: picked, optionsByQ, origToDisplayByQ };
}

/**
 * Remaps original option letters (A..F) referenced in explanation text to their
 * shuffled display letters so feedback always matches the options on screen.
 */
function remapBodyLetters(
  body: string,
  origToDisplay: Record<string, string>
): string {
  return body.replace(
    /(^|[\s(,·/→])([A-F])(?=[,):;.\s/→]|$)/g,
    (match, pre: string, letter: string, offset: number, full: string) => {
      const after = full.slice(offset + match.length);
      if (letter === 'A' && after.startsWith('/B')) return match;
      if (letter === 'B' && pre.endsWith('/')) return match;
      // Avoid turning English article "A" before a regular lowercase word into another letter
      if (letter === 'A' && /^\s+[a-z]/.test(after) && !/^\s+(?:and|or|is|are)\b/.test(after)) {
        return match;
      }
      return `${pre}${origToDisplay[letter] || letter}`;
    }
  );
}

function remapExplanationLetters(
  text: string,
  origToDisplay: Record<string, string> | undefined
): string {
  if (!origToDisplay) return text;
  const lines = text.split('\n');

  // If this looks like AIF option-by-option explanation ("A: ...", "A — ...", "A (key): ..."),
  // remap leading option tags + inline option letters and sort single-option lines A..F.
  const hasOptionLines = lines.some((l) => /^[A-F]\s*(?:—|:|\(key)/.test(l));
  if (hasOptionLines) {
    const mapped = lines.map((line) => {
      const singlePrefix = line.match(/^([A-F])(\s*(?:—|:|\(key).*)$/);
      if (singlePrefix) {
        const newLetter = origToDisplay[singlePrefix[1]] || singlePrefix[1];
        return {
          sortKey: newLetter,
          text: `${newLetter}${remapBodyLetters(singlePrefix[2], origToDisplay)}`,
        };
      }
      return {
        sortKey: null as string | null,
        text: remapBodyLetters(line, origToDisplay),
      };
    });

    // Sort contiguous runs of single-letter explanation lines into A..F display order
    const out: string[] = [];
    let run: Array<{ sortKey: string; text: string }> = [];
    const flushRun = () => {
      if (run.length > 0) {
        run.sort((a, b) => a.sortKey.localeCompare(b.sortKey));
        for (const item of run) out.push(item.text);
        run = [];
      }
    };
    for (const item of mapped) {
      if (item.sortKey) run.push({ sortKey: item.sortKey, text: item.text });
      else {
        flushRun();
        out.push(item.text);
      }
    }
    flushRun();
    return out.join('\n');
  }

  // Legacy CLF-C02 format: line 0 uses parenthetical "(A)", subsequent lines use "Why not others: ..."
  const remapLine1 = (line: string) =>
    line.replace(/\(([A-F])(?=[,)\s])/g, (_m, letter: string) => `(${origToDisplay[letter] || letter}`);

  const remapWhyLine = (line: string) => {
    const prefix = 'Why not others: ';
    if (!line.startsWith(prefix)) return remapLine1(line);
    const body = line.slice(prefix.length);
    return `${prefix}${remapBodyLetters(body, origToDisplay)}`;
  };

  return lines.map((line, i) => (i === 0 ? remapLine1(line) : remapWhyLine(line))).join('\n');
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
  explanations,
  cautionsBadgeLabel = 'PDF Answer-Key Correction',
  bookmarks,
  quizTimerLabel,
  quizTimerOver,
  onToggleBookmark,
  onSaveScore,
  onExit,
  onGoToNextDomain,
}: DomainQuizFocusViewProps) {
  const questionMap = useMemo(() => new Map(questions.map((q) => [q.id, q])), [questions]);
  const bookmarkSet = useMemo(() => new Set(bookmarks), [bookmarks]);

  const [session, setSession] = useState<PreparedSession>(() =>
    buildSession(quiz.questionIds, quiz.sampleSize, questionMap)
  );
  const [isRetryRun, setIsRetryRun] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  // Selections store ORIGINAL option labels so grading stays invariant even if options shuffle
  const [selections, setSelections] = useState<Record<number, string[]>>({});
  const [checkedIds, setCheckedIds] = useState<number[]>([]);
  const [phase, setPhase] = useState<'running' | 'summary'>('running');

  const activeQuestions = useMemo(
    () => session.ids.map((id) => questionMap.get(id)).filter(Boolean) as PracticeQuestion[],
    [session.ids, questionMap]
  );

  const currentQ = activeQuestions[currentIndex];
  const currentOptions = currentQ ? session.optionsByQ[currentQ.id] || [] : [];
  const currentOrigToDisplay = currentQ ? session.origToDisplayByQ[currentQ.id] : undefined;
  const currentSelection = currentQ ? selections[currentQ.id] || [] : [];
  const isChecked = currentQ ? checkedIds.includes(currentQ.id) : false;
  const isCorrectNow =
    isChecked && currentQ ? arraysEqualSorted(currentSelection, currentQ.correctAnswer) : false;

  const displayedCorrectLabels = useMemo(() => {
    if (!currentQ || !currentOrigToDisplay) return [];
    return currentQ.correctAnswer
      .map((orig) => currentOrigToDisplay[orig] || orig)
      .sort();
  }, [currentQ, currentOrigToDisplay]);

  const selectOptionInstant = useCallback(
    (originalLabel: string) => {
      if (!currentQ) return;
      if (checkedIds.includes(currentQ.id)) return;

      const existing = selections[currentQ.id] || [];
      let next: string[];

      if (currentQ.multiSelect) {
        if (existing.includes(originalLabel)) {
          next = existing.filter((x) => x !== originalLabel);
        } else {
          next = [...existing, originalLabel].sort();
        }
      } else {
        next = [originalLabel];
      }

      setSelections((prev) => ({ ...prev, [currentQ.id]: next }));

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
    setSession(buildSession(summary.missedIds, summary.missedIds.length, questionMap));
    setIsRetryRun(true);
    setCurrentIndex(0);
    setSelections({});
    setCheckedIds([]);
    setPhase('running');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const startNewRandomSet = () => {
    setSession(buildSession(quiz.questionIds, quiz.sampleSize, questionMap));
    setIsRetryRun(false);
    setCurrentIndex(0);
    setSelections({});
    setCheckedIds([]);
    setPhase('running');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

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
        F: 5,
        '1': 0,
        '2': 1,
        '3': 2,
        '4': 3,
        '5': 4,
        '6': 5,
      };
      if (key in idxMap) {
        const opt = currentOptions[idxMap[key]];
        if (opt) {
          e.preventDefault();
          selectOptionInstant(opt.originalLabel);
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
  }, [phase, currentQ, currentOptions, isChecked, onExit, selectOptionInstant, goNext, goPrev]);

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
              className="hidden sm:inline font-mono text-[11px] px-1 py-0.5 rounded border"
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
            <ReaderSettingsMenu />
          </div>
        </div>

        {/* Quiz Header & Progress */}
        <div className="mb-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <div>
              <h1
                className="font-display text-lg sm:text-xl font-medium tracking-tight"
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
              {!isRetryRun && (
                <p className="text-xs font-mono mt-0.5" style={{ color: 'var(--text-muted)' }}>
                  {activeQuestions.length} random from {quiz.questionIds.length}-Q pool · shuffled options
                </p>
              )}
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
              className="rounded-xl border p-5 sm:p-7"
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

              {/* Shuffled Options — instant grade on click */}
              <div className="space-y-2.5">
                {currentOptions.map((opt) => {
                  const isSelected = currentSelection.includes(opt.originalLabel);
                  const isRightOpt = currentQ.correctAnswer.includes(opt.originalLabel);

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
                      key={opt.originalLabel}
                      type="button"
                      disabled={isChecked}
                      onClick={() => selectOptionInstant(opt.originalLabel)}
                      className={`w-full flex items-start gap-3 p-3.5 rounded-xl border text-left text-sm transition-colors ${
                        isChecked ? 'cursor-default' : 'cursor-pointer hover:border-[var(--accent)]'
                      }`}
                      style={{ backgroundColor: bg, borderColor: border }}
                    >
                      <span
                        className="font-mono font-bold text-xs w-6 h-6 rounded shrink-0 inline-flex items-center justify-center mt-0.5 border"
                        style={{
                          backgroundColor: badgeBg,
                          borderColor:
                            isChecked && (isRightOpt || isSelected)
                              ? 'transparent'
                              : 'var(--border-color)',
                          color: badgeColor,
                        }}
                      >
                        {opt.displayLabel}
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
                    className="rounded-xl border px-4 py-3.5 text-sm"
                    style={{
                      backgroundColor: isCorrectNow ? 'var(--success-bg)' : 'var(--error-bg)',
                      borderColor: `color-mix(in srgb, ${isCorrectNow
                        ? 'var(--success-border)'
                        : 'var(--error-border)'} 45%, transparent)`,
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
                          Incorrect — Correct answer: {displayedCorrectLabels.join(' & ')}
                        </>
                      )}
                    </div>
                  </div>

                  {/* Explanation box */}
                  <div
                    className="rounded-xl border px-4 py-3.5 text-sm leading-relaxed"
                    style={{
                      backgroundColor: 'var(--callout-note-bg)',
                      borderColor: 'color-mix(in srgb, var(--callout-note-border) 45%, transparent)',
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
                      {remapExplanationLetters(
                        explanations[currentQ.id] ||
                          currentQ.pdfNote ||
                          `Official answer: ${displayedCorrectLabels.join(', ')}.`,
                        currentOrigToDisplay
                      )}
                    </p>
                  </div>

                  {/* Corrected PDF Key warning badge */}
                  {currentQ.correction && (
                    <div
                      className="rounded-xl border px-4 py-3 text-xs leading-relaxed"
                      style={{
                        backgroundColor: 'var(--callout-trap-bg)',
                        borderColor: 'color-mix(in srgb, var(--callout-trap-border) 45%, transparent)',
                      }}
                    >
                      <div
                        className="flex items-center gap-1.5 font-bold mb-0.5"
                        style={{ color: 'var(--callout-trap-title)' }}
                      >
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                        {cautionsBadgeLabel} (raw key: {currentQ.correction.rawPdfKey})
                      </div>
                      <span>Official / Clarification: {currentQ.correction.officialLabel}</span>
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
              className="text-center text-xs font-mono"
              style={{ color: 'var(--text-muted)' }}
            >
              Shortcuts: A–F pick &amp; check · Enter next · ←/→ navigate · Esc exit
            </div>
          </div>
        )}

        {/* SUMMARY PHASE */}
        {phase === 'summary' && (
          <div className="space-y-6">
            <div
              className="rounded-xl border p-6 sm:p-8"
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
                {quiz.title}{' '}
                {isRetryRun
                  ? '— Retry Missed Run'
                  : `(${quiz.weight} of exam · sampled from ${quiz.questionIds.length}-Q pool)`}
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
                          const idx = session.ids.indexOf(qId);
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
                  onClick={startNewRandomSet}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border text-xs font-semibold cursor-pointer hover:border-[var(--accent)]"
                  style={{
                    backgroundColor: 'var(--bg-surface-alt)',
                    borderColor: 'var(--border-color)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <Shuffle className="w-3.5 h-3.5" />
                  New Random Set ({quiz.sampleSize} Qs)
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
