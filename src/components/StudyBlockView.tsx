import { useState } from 'react';
import { BookOpen, CheckCircle2, Circle, ClipboardCheck, FileSearch, GitCompare, List, Maximize2 } from 'lucide-react';
import type { StudyBlock } from '../types';
import { DOMAIN_QUIZ_BY_END_BLOCK } from '../data/domainQuizzes';
import { DOMAIN_TINTS } from '../lib/palette';
import { StudyMarkdownContent } from './StudyMarkdownContent';
import { NavCard } from './DbmsUnitView';
import { Dot, PageHeader } from './ui/Shell';
import type { ActiveRoute } from './Sidebar';

interface StudyBlockViewProps {
  block: StudyBlock;
  prevBlock: StudyBlock | null;
  nextBlock: StudyBlock | null;
  isCompleted: boolean;
  completedCount: number;
  totalTrackable: number;
  domainBestScores: Record<string, { correct: number; total: number }>;
  onToggleComplete: (blockId: string) => void;
  onEnterFocus: () => void;
  onStartDomainQuiz: (domainId: string) => void;
  onNavigate: (route: ActiveRoute) => void;
}

/** Use the block's leading "## Heading" as the page title (rendering only — content untouched). */
// eslint-disable-next-line react-refresh/only-export-components
export function splitLeadingHeading(md: string): { heading: string | null; body: string } {
  const m = md.match(/^##\s+(.+)\n/);
  if (!m) return { heading: null, body: md };
  return { heading: m[1].trim(), body: md.slice(m[0].length) };
}

export function StudyBlockView({
  block,
  prevBlock,
  nextBlock,
  isCompleted,
  completedCount,
  totalTrackable,
  domainBestScores,
  onToggleComplete,
  onEnterFocus,
  onStartDomainQuiz,
  onNavigate,
}: StudyBlockViewProps) {
  const [tocOpenMobile, setTocOpenMobile] = useState(false);
  const split = splitLeadingHeading(block.markdown);
  // Only task pages lead with their own title heading; overview / final boss keep theirs in the body
  const heading = split.heading && /^Task\s/.test(split.heading) ? split.heading : null;
  const body = heading ? split.body : block.markdown;
  const pageTitle =
    block.id === 'overview'
      ? 'AWS Certified Cloud Practitioner'
      : (heading ?? block.title).replace(/^Task\s+\d+\.\d+:\s*/, '');
  const tocHeadings = heading ? block.headings.slice(1) : block.headings;
  const showToc = tocHeadings.length > 1;
  const endDomainQuiz = DOMAIN_QUIZ_BY_END_BLOCK[block.id];
  const domainBest = endDomainQuiz ? domainBestScores[endDomainQuiz.domainId] : undefined;
  const tint = DOMAIN_TINTS[block.domainId] ?? 'orange';
  const markdown = body;

  const tocLinks = (onPick?: () => void) => (
    <ul className="space-y-0.5 text-[0.85rem]">
      {tocHeadings.map((h) => (
        <li key={h.id} style={{ paddingLeft: `${(h.level - 2) * 12}px` }}>
          <a
            href={`#${h.id}`}
            onClick={(e) => {
              e.preventDefault();
              document.getElementById(h.id)?.scrollIntoView({ behavior: 'smooth' });
              onPick?.();
            }}
            className="block py-1 leading-snug hover:underline"
            style={{ color: 'var(--text-secondary)' }}
          >
            {h.text}
          </a>
        </li>
      ))}
    </ul>
  );

  const completeButton = block.isTrackable && (
    <button
      type="button"
      onClick={() => onToggleComplete(block.id)}
      className="ui-btn rounded-full"
      style={isCompleted ? { backgroundColor: 'var(--ok-bg)', borderColor: 'var(--ok)', color: 'var(--ok)' } : undefined}
      aria-pressed={isCompleted}
    >
      {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
      {isCompleted ? 'Completed' : 'Mark complete'}
    </button>
  );

  return (
    <div className="w-full max-w-[1180px] mx-auto px-4 sm:px-8 lg:px-10 py-8 sm:py-10">
      <div className="flex items-start gap-10">
        <article className="min-w-0 flex-1 max-w-[860px]">
          <PageHeader
            eyebrow={
              <>
                <Dot tint={tint} />
                <span>
                  {block.domainTitle}
                  {block.domainWeight ? ` · ${block.domainWeight} of exam` : ''}
                </span>
                {block.code !== 'Guide' && block.code !== 'Overview' && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono">{block.code}</span>
                  </>
                )}
              </>
            }
            title={pageTitle}
            description={
              block.id === 'overview'
                ? 'The 2026 official exam guide, 450 practice questions with answer-key corrections, and a timed study plan. Read the task statements in order, mark each one complete, then quiz yourself at the end of every domain.'
                : undefined
            }
            actions={
              <>
                <button type="button" onClick={onEnterFocus} className="ui-btn rounded-full" title="Focus mode (F)">
                  <Maximize2 className="w-3.5 h-3.5" />
                  Focus mode
                </button>
                {completeButton}
              </>
            }
          />

          {block.id === 'overview' && (
            <div className="mb-8">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { label: 'Study progress', value: `${completedCount} / ${totalTrackable}`, tint: 'green' },
                  { label: 'Practice bank', value: '450 Qs', tint: 'blue' },
                  { label: 'Pass score', value: '700 / 1000', tint: 'violet' },
                  { label: 'Key corrections', value: '5 flagged', tint: 'yellow' },
                ].map((s) => (
                  <div key={s.label} className={`rounded-2xl px-4 py-3 tint-${s.tint}`}>
                    <div className="text-[0.8rem]" style={{ color: 'var(--text-secondary)' }}>
                      {s.label}
                    </div>
                    <div className="font-display text-[1.45rem] font-medium mt-0.5" style={{ color: 'var(--ink-strong)' }}>
                      {s.value}
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-2 mt-4">
                <button type="button" className="ui-btn ui-btn-primary rounded-full" onClick={() => onNavigate({ view: 'block', blockId: 'task-1-1' })}>
                  <BookOpen className="w-4 h-4" /> Start Task 1.1
                </button>
                <button type="button" className="ui-btn rounded-full" onClick={() => onNavigate({ view: 'quiz' })}>
                  <ClipboardCheck className="w-4 h-4" /> Practice quiz
                </button>
                <button type="button" className="ui-btn rounded-full" onClick={() => onNavigate({ view: 'bank', filter: 'all' })}>
                  <FileSearch className="w-4 h-4" /> Browse 450 questions
                </button>
                <button type="button" className="ui-btn rounded-full" onClick={() => onNavigate({ view: 'cheatsheet', tab: 'services' })}>
                  <GitCompare className="w-4 h-4" /> Services cheat sheet
                </button>
              </div>
            </div>
          )}

          {showToc && (
            <div className="xl:hidden mb-5 ui-card overflow-hidden">
              <button
                type="button"
                onClick={() => setTocOpenMobile((v) => !v)}
                className="w-full flex items-center justify-between px-4 py-2.5 text-sm font-medium"
                style={{ color: 'var(--text-secondary)' }}
                aria-expanded={tocOpenMobile}
              >
                <span className="inline-flex items-center gap-2">
                  <List className="w-4 h-4" />
                  On this page ({tocHeadings.length})
                </span>
                <span>{tocOpenMobile ? 'Hide' : 'Show'}</span>
              </button>
              {tocOpenMobile && (
                <div className="px-4 pb-3 pt-1 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
                  {tocLinks(() => setTocOpenMobile(false))}
                </div>
              )}
            </div>
          )}

          <div className="ui-card p-5 sm:p-8">
            <StudyMarkdownContent markdown={markdown} />

            {block.id === 'final-boss' && (
              <div className="mt-6 p-4 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 tint-pink">
                <div>
                  <div className="font-display text-lg font-medium" style={{ color: 'var(--ink-strong)' }}>
                    Ready to self-test?
                  </div>
                  <div className="text-sm mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                    Use the confusing-pairs table with “Hide right column” and the flashcard drill.
                  </div>
                </div>
                <button type="button" onClick={() => onNavigate({ view: 'cheatsheet', tab: 'pairs' })} className="ui-btn ui-btn-primary rounded-full shrink-0">
                  Open the drill →
                </button>
              </div>
            )}
          </div>

          <div className="mt-6 space-y-4">
            {endDomainQuiz && (
              <div className={`rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 tint-${tint}`}>
                <div>
                  <div className="text-[0.82rem]" style={{ color: 'var(--text-secondary)' }}>
                    End of Domain {endDomainQuiz.domainNumber} · {endDomainQuiz.weight} of exam
                    {domainBest ? ` · Best: ${domainBest.correct}/${domainBest.total}` : ''}
                  </div>
                  <div className="font-display text-[1.3rem] font-medium mt-0.5" style={{ color: 'var(--ink-strong)' }}>
                    {endDomainQuiz.sampleSize} random questions from a {endDomainQuiz.questionIds.length}-question pool
                  </div>
                  <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
                    Opens in focus mode at a {endDomainQuiz.targetMinutes}-minute pace, with shuffled options, instant grading and explanations.
                  </p>
                </div>
                <button type="button" onClick={() => onStartDomainQuiz(endDomainQuiz.domainId)} className="ui-btn ui-btn-primary rounded-full shrink-0">
                  <ClipboardCheck className="w-4 h-4" />
                  Start Domain {endDomainQuiz.domainNumber} quiz
                </button>
              </div>
            )}

            {block.isTrackable && <div className="flex justify-center">{completeButton}</div>}

            <div className="grid sm:grid-cols-2 gap-3">
              {prevBlock ? (
                <NavCard dir="prev" label="Previous" title={`${prevBlock.code} · ${prevBlock.shortTitle}`} onClick={() => onNavigate({ view: 'block', blockId: prevBlock.id })} />
              ) : (
                <div />
              )}
              {nextBlock ? (
                <NavCard dir="next" label="Next" title={`${nextBlock.code} · ${nextBlock.shortTitle}`} onClick={() => onNavigate({ view: 'block', blockId: nextBlock.id })} />
              ) : (
                <NavCard dir="next" label="Up next" title="Practice quiz" onClick={() => onNavigate({ view: 'quiz' })} />
              )}
            </div>
          </div>
        </article>

        {showToc && (
          <aside className="hidden xl:block w-56 shrink-0 sticky top-24 self-start pt-28" aria-label="On this page">
            <div className="ui-eyebrow mb-2">On this page</div>
            <div className="border-l pl-3" style={{ borderColor: 'var(--border-color)' }}>
              {tocLinks()}
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
