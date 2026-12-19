import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  ClipboardCheck,
  List,
  BookOpen,
  GitCompare,
  FileSearch,
  Maximize2,
} from 'lucide-react';
import type { StudyBlock } from '../types';
import { DOMAIN_QUIZ_BY_END_BLOCK } from '../data/domainQuizzes';
import { StudyMarkdownContent } from './StudyMarkdownContent';
import type { ActiveRoute } from './Sidebar';

interface StudyBlockViewProps {
  block: StudyBlock;
  prevBlock: StudyBlock | null;
  nextBlock: StudyBlock | null;
  isCompleted: boolean;
  darkMode: boolean;
  completedCount: number;
  totalTrackable: number;
  domainBestScores: Record<string, { correct: number; total: number }>;
  onToggleComplete: (blockId: string) => void;
  onEnterFocus: () => void;
  onStartDomainQuiz: (domainId: string) => void;
  onNavigate: (route: ActiveRoute) => void;
}

export function StudyBlockView({
  block,
  prevBlock,
  nextBlock,
  isCompleted,
  darkMode,
  completedCount,
  totalTrackable,
  domainBestScores,
  onToggleComplete,
  onEnterFocus,
  onStartDomainQuiz,
  onNavigate,
}: StudyBlockViewProps) {
  const [tocOpenMobile, setTocOpenMobile] = useState(false);
  const showToc = block.headings.length > 1;
  const endDomainQuiz = DOMAIN_QUIZ_BY_END_BLOCK[block.id];
  const domainBest = endDomainQuiz ? domainBestScores[endDomainQuiz.domainId] : undefined;

  return (
    <div className="w-full max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <div className="flex items-start gap-8">
        {/* Main centered reading canvas (max-width 900px) */}
        <article className="min-w-0 flex-1 max-w-[900px]">
          {/* Block header metadata */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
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
              <span className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
                {block.domainTitle}
                {block.domainWeight ? ` · ${block.domainWeight} of exam` : ''}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onEnterFocus}
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-md border cursor-pointer transition-colors hover:border-[var(--accent)]"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-color)',
                  color: 'var(--text-primary)',
                }}
                title="Open distraction-free Focus Mode (F)"
              >
                <Maximize2 className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
                Focus Mode
              </button>

              {block.isTrackable && (
                <button
                  type="button"
                  onClick={() => onToggleComplete(block.id)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-md border cursor-pointer transition-colors"
                  style={{
                    backgroundColor: isCompleted ? 'var(--success-bg)' : 'var(--bg-surface)',
                    borderColor: isCompleted ? 'var(--success-border)' : 'var(--border-color)',
                    color: isCompleted ? 'var(--aws-green)' : 'var(--text-secondary)',
                  }}
                >
                  {isCompleted ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Completed
                    </>
                  ) : (
                    <>
                      <Circle className="w-3.5 h-3.5" />
                      Mark complete
                    </>
                  )}
                </button>
              )}
            </div>
          </div>

          {/* Mobile/Tablet inline collapsible TOC */}
          {showToc && (
            <div
              className="xl:hidden mb-5 rounded-lg border overflow-hidden"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-color)',
              }}
            >
              <button
                type="button"
                onClick={() => setTocOpenMobile((v) => !v)}
                className="w-full flex items-center justify-between px-3.5 py-2 text-xs font-semibold cursor-pointer"
                style={{ color: 'var(--text-secondary)' }}
              >
                <span className="inline-flex items-center gap-1.5">
                  <List className="w-3.5 h-3.5" />
                  On this page ({block.headings.length})
                </span>
                <span>{tocOpenMobile ? 'Hide' : 'Show'}</span>
              </button>
              {tocOpenMobile && (
                <ul
                  className="px-3.5 pb-3 pt-1 space-y-1 text-xs border-t"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  {block.headings.map((h) => (
                    <li key={h.id} style={{ paddingLeft: `${(h.level - 2) * 12}px` }}>
                      <a
                        href={`#${h.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          document.getElementById(h.id)?.scrollIntoView({ behavior: 'smooth' });
                          setTocOpenMobile(false);
                        }}
                        className="hover:underline block py-0.5"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {/* Reading card surface */}
          <div
            className="rounded-lg border p-5 sm:p-8"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-color)',
            }}
          >
            {block.id === 'overview' && (
              <div className="mb-6 pb-6 border-b" style={{ borderColor: 'var(--border-color)' }}>
                <h1
                  className="text-2xl sm:text-3xl font-bold tracking-tight"
                  style={{ color: 'var(--ink-strong)' }}
                >
                  AWS Certified Cloud Practitioner (CLF-C02)
                </h1>
                <p className="text-sm mt-2" style={{ color: 'var(--text-secondary)' }}>
                  Serious, distraction-free study console combining the verified 2026 official exam
                  guide, interactive diagrams, 450 verbatim practice questions, and answer-key
                  corrections.
                </p>

                {/* Quick metrics strip */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5">
                  {[
                    { label: 'Study Progress', value: `${completedCount} / ${totalTrackable}` },
                    { label: 'Practice Bank', value: '450 Qs' },
                    { label: 'Pass Score', value: '700 / 1000' },
                    { label: 'PDF Corrections', value: '5 Flagged' },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-md border px-3 py-2.5"
                      style={{
                        backgroundColor: 'var(--bg-page)',
                        borderColor: 'var(--border-color)',
                      }}
                    >
                      <div className="text-[11px] font-medium" style={{ color: 'var(--text-muted)' }}>
                        {stat.label}
                      </div>
                      <div
                        className="text-base font-bold font-mono mt-0.5"
                        style={{ color: 'var(--ink-strong)' }}
                      >
                        {stat.value}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Quick action links */}
                <div className="grid sm:grid-cols-4 gap-2.5 mt-4">
                  <button
                    type="button"
                    onClick={() => onNavigate({ view: 'block', blockId: 'task-1-1' })}
                    className="flex items-center gap-2 px-3 py-2.5 rounded-md text-xs font-semibold cursor-pointer transition-colors"
                    style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-fg)' }}
                  >
                    <BookOpen className="w-4 h-4 shrink-0" />
                    <span>Start Task 1.1</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate({ view: 'quiz' })}
                    className="flex items-center gap-2 px-3 py-2.5 rounded-md border text-xs font-semibold cursor-pointer hover:border-[var(--accent)] transition-colors"
                    style={{
                      backgroundColor: 'var(--bg-page)',
                      borderColor: 'var(--border-color)',
                      color: 'var(--ink-strong)',
                    }}
                  >
                    <ClipboardCheck className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} />
                    <span>Launch Quiz</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate({ view: 'bank', filter: 'all' })}
                    className="flex items-center gap-2 px-3 py-2.5 rounded-md border text-xs font-semibold cursor-pointer hover:border-[var(--accent)] transition-colors"
                    style={{
                      backgroundColor: 'var(--bg-page)',
                      borderColor: 'var(--border-color)',
                      color: 'var(--ink-strong)',
                    }}
                  >
                    <FileSearch className="w-4 h-4 shrink-0" />
                    <span>Browse 450 Qs</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate({ view: 'cheatsheet', tab: 'services' })}
                    className="flex items-center gap-2 px-3 py-2.5 rounded-md border text-xs font-semibold cursor-pointer hover:border-[var(--accent)] transition-colors"
                    style={{
                      backgroundColor: 'var(--bg-page)',
                      borderColor: 'var(--border-color)',
                      color: 'var(--ink-strong)',
                    }}
                  >
                    <GitCompare className="w-4 h-4 shrink-0" />
                    <span>Services Sheet</span>
                  </button>
                </div>
              </div>
            )}

            <StudyMarkdownContent markdown={block.markdown} darkMode={darkMode} />

            {/* Final Boss quick link to interactive drill */}
            {block.id === 'final-boss' && (
              <div
                className="mt-6 p-4 rounded-lg border flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                style={{
                  backgroundColor: 'var(--callout-trap-bg)',
                  borderColor: 'var(--callout-trap-border)',
                }}
              >
                <div>
                  <div className="text-sm font-bold" style={{ color: 'var(--ink-strong)' }}>
                    Ready to self-test?
                  </div>
                  <div className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                    Use the interactive Confusing Pairs table with &ldquo;Hide Right Column&rdquo;
                    and Flashcard Quick-Drill.
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate({ view: 'cheatsheet', tab: 'pairs' })}
                  className="px-3.5 py-2 rounded-md text-xs font-bold shrink-0 cursor-pointer"
                  style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-fg)' }}
                >
                  Open Quick-Drill →
                </button>
              </div>
            )}
          </div>

          {/* Bottom Mark Complete + End-of-Domain Quiz CTA + Prev/Next Bar */}
          <div className="mt-6 space-y-4">
            {endDomainQuiz && (
              <div
                className="rounded-lg border p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--accent)',
                }}
              >
                <div>
                  <div
                    className="text-[11px] font-mono font-bold uppercase tracking-wider"
                    style={{ color: 'var(--accent-text)' }}
                  >
                    End of Domain {endDomainQuiz.domainNumber} · {endDomainQuiz.weight} of exam
                    {domainBest ? ` · Best: ${domainBest.correct}/${domainBest.total}` : ''}
                  </div>
                  <div className="text-base font-bold mt-0.5" style={{ color: 'var(--ink-strong)' }}>
                    {endDomainQuiz.sampleSize} random questions from a {endDomainQuiz.questionIds.length}-Q pool
                  </div>
                  <p className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>
                    Launches in Focus Mode ({endDomainQuiz.targetMinutes} min pace) with shuffled
                    options, instant grading, and explanations.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onStartDomainQuiz(endDomainQuiz.domainId)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md text-xs font-bold shrink-0 cursor-pointer transition-colors"
                  style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-fg)' }}
                >
                  <ClipboardCheck className="w-4 h-4" />
                  Start Domain {endDomainQuiz.domainNumber} Quiz Session
                </button>
              </div>
            )}

            {block.isTrackable && (
              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={() => onToggleComplete(block.id)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-semibold text-sm cursor-pointer transition-colors border"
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
                      Block Completed — Click to Unmark
                    </>
                  ) : (
                    <>
                      <Circle className="w-4 h-4" />
                      Mark Block Complete
                    </>
                  )}
                </button>
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-3">
              {prevBlock ? (
                <button
                  type="button"
                  onClick={() => onNavigate({ view: 'block', blockId: prevBlock.id })}
                  className="flex items-center gap-3 p-3.5 rounded-lg border text-left cursor-pointer hover:border-[var(--accent)] transition-colors"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-color)',
                  }}
                >
                  <ArrowLeft className="w-4 h-4 shrink-0" style={{ color: 'var(--text-muted)' }} />
                  <div className="min-w-0">
                    <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                      Previous
                    </div>
                    <div className="text-sm font-semibold truncate" style={{ color: 'var(--ink-strong)' }}>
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
                  onClick={() => onNavigate({ view: 'block', blockId: nextBlock.id })}
                  className="flex items-center justify-end gap-3 p-3.5 rounded-lg border text-right cursor-pointer hover:border-[var(--accent)] transition-colors"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-color)',
                  }}
                >
                  <div className="min-w-0">
                    <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                      Next
                    </div>
                    <div className="text-sm font-semibold truncate" style={{ color: 'var(--ink-strong)' }}>
                      {nextBlock.code} · {nextBlock.shortTitle}
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 shrink-0" style={{ color: 'var(--text-muted)' }} />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onNavigate({ view: 'quiz' })}
                  className="flex items-center justify-end gap-3 p-3.5 rounded-lg border text-right cursor-pointer hover:border-[var(--accent)] transition-colors"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-color)',
                  }}
                >
                  <div className="min-w-0">
                    <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                      Up Next
                    </div>
                    <div className="text-sm font-semibold" style={{ color: 'var(--ink-strong)' }}>
                      Start Interactive Quiz Mode
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} />
                </button>
              )}
            </div>
          </div>
        </article>

        {/* Sticky right-rail Table of Contents (xl+) */}
        {showToc && (
          <aside className="hidden xl:block w-56 shrink-0 sticky top-20 self-start">
            <div
              className="text-[11px] font-bold uppercase tracking-wider mb-2.5 px-2"
              style={{ color: 'var(--text-muted)' }}
            >
              On this page
            </div>
            <ul
              className="space-y-1 border-l pl-2 text-xs"
              style={{ borderColor: 'var(--border-color)' }}
            >
              {block.headings.map((h) => (
                <li key={h.id} style={{ paddingLeft: `${(h.level - 2) * 10}px` }}>
                  <a
                    href={`#${h.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById(h.id)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="block py-1 hover:text-[var(--accent)] transition-colors leading-snug"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {h.text}
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        )}
      </div>
    </div>
  );
}
