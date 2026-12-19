import { useMemo } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  ClipboardCheck,
  Clock,
  Minimize2,
  Moon,
  Sun,
} from 'lucide-react';
import type { StudyBlock } from '../types';
import { DOMAIN_QUIZ_BY_END_BLOCK } from '../data/domainQuizzes';
import { StudyMarkdownContent } from './StudyMarkdownContent';
import type { ActiveRoute } from './Sidebar';

export type FocusTextSize = 'sm' | 'md' | 'lg';

interface FocusModeViewProps {
  block: StudyBlock;
  prevBlock: StudyBlock | null;
  nextBlock: StudyBlock | null;
  blockPosition: number; // 1-based among all blocks
  totalBlocks: number;
  isCompleted: boolean;
  completedCount: number;
  totalTrackable: number;
  blockTimerLabel?: string;
  blockTimerOver?: boolean;
  domainBestScores: Record<string, { correct: number; total: number }>;
  darkMode: boolean;
  textSize: FocusTextSize;
  onChangeTextSize: (size: FocusTextSize) => void;
  onToggleTheme: () => void;
  onToggleComplete: (blockId: string) => void;
  onStartDomainQuiz: (domainId: string) => void;
  onExitFocus: () => void;
  onNavigate: (route: ActiveRoute) => void;
}

export function FocusModeView({
  block,
  prevBlock,
  nextBlock,
  blockPosition,
  totalBlocks,
  isCompleted,
  completedCount,
  totalTrackable,
  blockTimerLabel,
  blockTimerOver,
  domainBestScores,
  darkMode,
  textSize,
  onChangeTextSize,
  onToggleTheme,
  onToggleComplete,
  onStartDomainQuiz,
  onExitFocus,
  onNavigate,
}: FocusModeViewProps) {
  const remainingCount = Math.max(0, totalTrackable - completedCount);
  const progressPct = totalTrackable > 0 ? Math.round((completedCount / totalTrackable) * 100) : 0;
  const endDomainQuiz = DOMAIN_QUIZ_BY_END_BLOCK[block.id];
  const domainBest = endDomainQuiz ? domainBestScores[endDomainQuiz.domainId] : undefined;

  const readingMinutes = useMemo(() => {
    const words = block.plainText.trim().split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.round(words / 190));
  }, [block.plainText]);

  const goToBlock = (targetId: string) => {
    onNavigate({ view: 'block', blockId: targetId });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <div
      className="min-h-screen w-full"
      style={{
        backgroundColor: 'var(--bg-surface)',
        color: 'var(--text-primary)',
      }}
    >
      {/* Entire Focus Mode scrolls naturally — ZERO sticky or fixed bars */}
      <div className="w-full max-w-[780px] mx-auto px-5 sm:px-8 pt-6 pb-16 sm:pt-10 sm:pb-24">
        {/* Top scrollable utility row */}
        <div
          className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <button
            type="button"
            onClick={onExitFocus}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md border text-xs font-semibold cursor-pointer transition-colors hover:border-[var(--accent)]"
            style={{
              backgroundColor: 'var(--bg-surface-alt)',
              borderColor: 'var(--border-color)',
              color: 'var(--text-primary)',
            }}
            title="Exit Focus Mode (Esc)"
          >
            <Minimize2 className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
            <span>Exit Focus</span>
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
            {/* Reading comfort text size */}
            <div
              className="inline-flex items-center rounded-md border p-0.5"
              style={{
                backgroundColor: 'var(--bg-surface-alt)',
                borderColor: 'var(--border-color)',
              }}
              role="group"
              aria-label="Reading text size"
            >
              {(
                [
                  { id: 'sm' as const, label: 'A-', title: 'Compact text' },
                  { id: 'md' as const, label: 'A', title: 'Standard reading text' },
                  { id: 'lg' as const, label: 'A+', title: 'Large relaxed text' },
                ] as const
              ).map((opt) => {
                const active = textSize === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onChangeTextSize(opt.id)}
                    title={opt.title}
                    className="px-2 py-1 rounded text-[11px] font-semibold cursor-pointer transition-colors"
                    style={
                      active
                        ? {
                            backgroundColor: 'var(--accent)',
                            color: 'var(--accent-fg)',
                          }
                        : { color: 'var(--text-secondary)' }
                    }
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            {/* Theme toggle */}
            <button
              type="button"
              onClick={onToggleTheme}
              className="h-8 px-2.5 rounded-md border inline-flex items-center gap-1.5 text-xs font-medium cursor-pointer transition-colors hover:border-[var(--accent)]"
              style={{
                backgroundColor: 'var(--bg-surface-alt)',
                borderColor: 'var(--border-color)',
                color: 'var(--text-primary)',
              }}
              aria-label={darkMode ? 'Switch to light reading mode' : 'Switch to dark reading mode'}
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

        {/* Scrollable Progress & Reading Context Banner */}
        <div
          className="mt-6 mb-10 rounded-lg border p-4 sm:p-5"
          style={{
            backgroundColor: 'var(--bg-surface-alt)',
            borderColor: 'var(--border-color)',
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 flex-wrap">
              <span
                className="font-mono text-[11px] font-bold px-2 py-0.5 rounded uppercase tracking-wide"
                style={{
                  backgroundColor: 'var(--bg-table-head)',
                  color: 'var(--text-table-head)',
                }}
              >
                {block.code}
              </span>
              <span className="font-semibold" style={{ color: 'var(--ink-strong)' }}>
                {block.domainTitle}
                {block.domainWeight ? ` · ${block.domainWeight}` : ''}
              </span>
            </div>

            <div
              className="flex items-center gap-3 font-mono text-[11px] flex-wrap"
              style={{ color: 'var(--text-secondary)' }}
            >
              {blockTimerLabel && (
                <span
                  className="inline-flex items-center gap-1 font-semibold px-2 py-0.5 rounded border"
                  style={{
                    backgroundColor: blockTimerOver ? 'var(--error-bg)' : 'var(--bg-surface)',
                    borderColor: blockTimerOver ? 'var(--error-border)' : 'var(--border-color)',
                    color: blockTimerOver ? 'var(--aws-red)' : 'var(--ink-strong)',
                  }}
                >
                  <Clock
                    className="w-3 h-3"
                    style={{ color: blockTimerOver ? 'var(--aws-red)' : 'var(--accent)' }}
                  />
                  {blockTimerLabel}
                </span>
              )}
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />~{readingMinutes} min read
              </span>
              <span>
                Section {blockPosition} of {totalBlocks}
              </span>
            </div>
          </div>

          {/* Done vs Left Progress Bar */}
          <div className="mt-3.5">
            <div className="flex items-center justify-between text-xs mb-1.5 gap-2">
              <span className="font-medium" style={{ color: 'var(--ink-strong)' }}>
                <strong>{completedCount}</strong> done · <strong>{remainingCount}</strong> left
              </span>
              <span className="font-mono font-bold" style={{ color: 'var(--accent-text)' }}>
                {progressPct}% complete
              </span>
            </div>
            <div
              className="w-full h-2 rounded-full overflow-hidden"
              style={{ backgroundColor: 'var(--border-color)' }}
            >
              <div
                className="h-full rounded-full transition-[width] duration-200"
                style={{
                  width: `${progressPct}%`,
                  backgroundColor: progressPct === 100 ? 'var(--aws-green)' : 'var(--accent)',
                }}
              />
            </div>
          </div>
        </div>

        {/* Pure Study Content */}
        <article>
          <StudyMarkdownContent
            markdown={block.markdown}
            darkMode={darkMode}
            className={`focus-prose focus-prose-${textSize}`}
          />
        </article>

        {/* Scrollable Bottom Actions: Mark Complete, Back, Next */}
        <footer
          className="mt-14 pt-8 border-t space-y-6"
          style={{ borderColor: 'var(--border-color)' }}
        >
          {/* End-of-Domain Quiz CTA */}
          {endDomainQuiz && (
            <div
              className="rounded-lg border p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              style={{
                backgroundColor: 'var(--bg-surface-alt)',
                borderColor: 'var(--accent)',
              }}
            >
              <div>
                <div
                  className="text-[11px] font-mono font-bold uppercase tracking-wider"
                  style={{ color: 'var(--accent-text)' }}
                >
                  End of Domain {endDomainQuiz.domainNumber} · {endDomainQuiz.sampleSize} random of{' '}
                  {endDomainQuiz.questionIds.length} Qs
                  {domainBest ? ` · Best: ${domainBest.correct}/${domainBest.total}` : ''}
                </div>
                <div className="text-sm font-bold mt-0.5" style={{ color: 'var(--ink-strong)' }}>
                  Check your mastery with instant explanations
                </div>
              </div>
              <button
                type="button"
                onClick={() => onStartDomainQuiz(endDomainQuiz.domainId)}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md text-xs font-bold shrink-0 cursor-pointer"
                style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-fg)' }}
              >
                <ClipboardCheck className="w-4 h-4" />
                Start Domain {endDomainQuiz.domainNumber} Quiz Session
              </button>
            </div>
          )}

          {/* Primary Mark Complete button */}
          {block.isTrackable && (
            <div className="flex flex-col items-center gap-2">
              <button
                type="button"
                onClick={() => onToggleComplete(block.id)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3 rounded-lg font-semibold text-sm cursor-pointer border transition-colors"
                style={
                  isCompleted
                    ? {
                        backgroundColor: 'var(--success-bg)',
                        borderColor: 'var(--success-border)',
                        color: 'var(--aws-green)',
                      }
                    : {
                        backgroundColor: 'var(--accent)',
                        borderColor: 'var(--accent)',
                        color: 'var(--accent-fg)',
                      }
                }
              >
                {isCompleted ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    Completed — Click to Unmark
                  </>
                ) : (
                  <>
                    <Circle className="w-4 h-4" />
                    Mark Block Complete
                  </>
                )}
              </button>
              <span className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
                {completedCount} of {totalTrackable} study blocks done
                {remainingCount > 0 ? ` · ${remainingCount} remaining` : ' · All complete!'}
              </span>
            </div>
          )}

          {/* Back & Next Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {prevBlock ? (
              <button
                type="button"
                onClick={() => goToBlock(prevBlock.id)}
                className="flex items-center gap-3 p-4 rounded-lg border text-left cursor-pointer transition-colors hover:border-[var(--accent)]"
                style={{
                  backgroundColor: 'var(--bg-surface-alt)',
                  borderColor: 'var(--border-color)',
                }}
              >
                <ArrowLeft className="w-4 h-4 shrink-0" style={{ color: 'var(--text-secondary)' }} />
                <div className="min-w-0">
                  <div className="text-[11px] font-medium" style={{ color: 'var(--text-muted)' }}>
                    Back
                  </div>
                  <div
                    className="text-sm font-semibold truncate"
                    style={{ color: 'var(--ink-strong)' }}
                  >
                    {prevBlock.code} · {prevBlock.shortTitle}
                  </div>
                </div>
              </button>
            ) : (
              <div />
            )}

            {nextBlock ? (
              <button
                type="button"
                onClick={() => goToBlock(nextBlock.id)}
                className="flex items-center justify-end gap-3 p-4 rounded-lg border text-right cursor-pointer transition-colors hover:border-[var(--accent)]"
                style={{
                  backgroundColor: 'var(--bg-surface-alt)',
                  borderColor: 'var(--border-color)',
                }}
              >
                <div className="min-w-0">
                  <div className="text-[11px] font-medium" style={{ color: 'var(--text-muted)' }}>
                    Next
                  </div>
                  <div
                    className="text-sm font-semibold truncate"
                    style={{ color: 'var(--ink-strong)' }}
                  >
                    {nextBlock.code} · {nextBlock.shortTitle}
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  onExitFocus();
                  onNavigate({ view: 'quiz' });
                }}
                className="flex items-center justify-end gap-3 p-4 rounded-lg border text-right cursor-pointer transition-colors hover:border-[var(--accent)]"
                style={{
                  backgroundColor: 'var(--accent-soft)',
                  borderColor: 'var(--accent)',
                }}
              >
                <div className="min-w-0">
                  <div className="text-[11px] font-medium" style={{ color: 'var(--accent-text)' }}>
                    All Reading Complete
                  </div>
                  <div
                    className="text-sm font-semibold truncate"
                    style={{ color: 'var(--ink-strong)' }}
                  >
                    Exit Focus &amp; Start Quiz
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} />
              </button>
            )}
          </div>

          <div
            className="text-center text-[11px] font-mono pt-2"
            style={{ color: 'var(--text-muted)' }}
          >
            Shortcuts: Esc exit · M mark complete · [ back · ] next
          </div>
        </footer>
      </div>
    </div>
  );
}
