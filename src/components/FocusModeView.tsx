import { useMemo } from 'react';
import { CheckCircle2, Circle, ClipboardCheck, Clock } from 'lucide-react';
import type { StudyBlock } from '../types';
import type { AwsCourseConfig } from '../data/awsCourses';
import { DOMAIN_TINTS } from '../lib/palette';
import { StudyMarkdownContent } from './StudyMarkdownContent';
import { splitLeadingHeading } from './StudyBlockView';
import { Dot } from './ui/Shell';
import { FocusLayout } from './ui/FocusLayout';
import type { ActiveRoute } from './Sidebar';

interface FocusModeViewProps {
  course: AwsCourseConfig;
  block: StudyBlock;
  prevBlock: StudyBlock | null;
  nextBlock: StudyBlock | null;
  blockPosition: number;
  totalBlocks: number;
  isCompleted: boolean;
  completedCount: number;
  totalTrackable: number;
  blockTimerLabel?: string;
  blockTimerOver?: boolean;
  domainBestScores: Record<string, { correct: number; total: number }>;
  onToggleComplete: (blockId: string) => void;
  onStartDomainQuiz: (domainId: string) => void;
  onExitFocus: () => void;
  onNavigate: (route: ActiveRoute) => void;
}

export function FocusModeView({
  course,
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
  onToggleComplete,
  onStartDomainQuiz,
  onExitFocus,
  onNavigate,
}: FocusModeViewProps) {
  const endDomainQuiz = course.domainQuizByEndBlock[block.id];
  const domainBest = endDomainQuiz ? domainBestScores[endDomainQuiz.domainId] : undefined;
  const split = splitLeadingHeading(block.markdown);
  const heading = split.heading && /^(?:Task\s|\d+\.\d+\s)/.test(split.heading) ? split.heading : null;
  const body = heading ? split.body : block.markdown;
  const title =
    block.id === 'overview' ? course.fullTitle : (heading ?? block.title).replace(/^(?:Task\s+)?\d+\.\d+:?\s*/, '');

  const readingMinutes = useMemo(() => {
    const words = block.plainText.trim().split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.round(words / 190));
  }, [block.plainText]);

  const go = (id: string) => onNavigate({ view: 'block', blockId: id });

  return (
    <FocusLayout
      onExit={onExitFocus}
      context={
        <>
          <Dot tint={DOMAIN_TINTS[block.domainId] ?? 'orange'} />
          <span>
            {block.domainTitle}
            {block.domainWeight ? ` · ${block.domainWeight}` : ''}
          </span>
          {block.code !== 'Guide' && block.code !== 'Overview' && (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-mono">{block.code}</span>
            </>
          )}
        </>
      }
      title={title}
      meta={
        <>
          {blockTimerLabel && (
            <span
              className="inline-flex items-center gap-1 font-mono px-2 py-0.5 rounded-full border"
              style={{
                backgroundColor: blockTimerOver ? 'var(--bad-bg)' : 'transparent',
                borderColor: blockTimerOver ? 'var(--bad)' : 'var(--border-color)',
                color: blockTimerOver ? 'var(--bad)' : 'var(--text-secondary)',
              }}
            >
              <Clock className="w-3 h-3" />
              {blockTimerLabel}
            </span>
          )}
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />~{readingMinutes} min read
          </span>
          <span>
            Section {blockPosition} of {totalBlocks}
          </span>
        </>
      }
      progress={{ done: completedCount, total: totalTrackable, label: 'study blocks done' }}
      footer={
        <>
          {endDomainQuiz && (
            <div className={`rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 tint-${DOMAIN_TINTS[block.domainId] ?? 'orange'}`}>
              <div>
                <div className="text-[0.82rem]" style={{ color: 'var(--text-secondary)' }}>
                  End of Domain {endDomainQuiz.domainNumber} · {endDomainQuiz.sampleSize} random of {endDomainQuiz.questionIds.length} questions
                  {domainBest ? ` · Best: ${domainBest.correct}/${domainBest.total}` : ''}
                </div>
                <div className="font-display text-lg font-medium mt-0.5" style={{ color: 'var(--ink-strong)' }}>
                  Check your understanding with instant explanations
                </div>
              </div>
              <button type="button" onClick={() => onStartDomainQuiz(endDomainQuiz.domainId)} className="ui-btn ui-btn-primary rounded-full shrink-0">
                <ClipboardCheck className="w-4 h-4" />
                Start Domain {endDomainQuiz.domainNumber} quiz
              </button>
            </div>
          )}
          {block.isTrackable && (
            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => onToggleComplete(block.id)}
                className={`ui-btn rounded-full h-11 px-6 ${isCompleted ? '' : 'ui-btn-primary'}`}
                style={isCompleted ? { backgroundColor: 'var(--ok-bg)', borderColor: 'var(--ok)', color: 'var(--ok)' } : undefined}
                aria-pressed={isCompleted}
              >
                {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
                {isCompleted ? 'Completed — click to unmark' : 'Mark block complete'}
              </button>
            </div>
          )}
        </>
      }
      prev={prevBlock ? { label: `${prevBlock.code} · ${prevBlock.shortTitle}`, onClick: () => go(prevBlock.id) } : null}
      next={
        nextBlock
          ? { label: `${nextBlock.code} · ${nextBlock.shortTitle}`, onClick: () => go(nextBlock.id) }
          : {
              label: 'Exit focus & start the quiz',
              kicker: 'All reading complete',
              onClick: () => {
                onExitFocus();
                onNavigate({ view: 'quiz' });
              },
            }
      }
      shortcuts="Esc exit · M mark complete · [ previous · ] next"
    >
      <StudyMarkdownContent markdown={body} className="focus-prose" />
    </FocusLayout>
  );
}
