import { AlertTriangle, BookOpen, FileText, HelpCircle, Zap } from 'lucide-react';
import type { DbmsData, DbmsProgressMap } from '../types/dbms';
import { UNIT_TINTS } from '../lib/palette';
import { allItemIds, countStatus, unitItemIds } from '../lib/dbms';
import { MasteryBar, PageHeader, ProgressRing } from './ui/Shell';
import type { DbmsRoute } from './DbmsSidebar';

interface DbmsHomeViewProps {
  data: DbmsData;
  progress: DbmsProgressMap;
  onNavigate: (r: DbmsRoute) => void;
}

export function DbmsHomeView({ data, progress, onNavigate }: DbmsHomeViewProps) {
  const all = countStatus(allItemIds(data), progress);
  const firstUnread = data.units.flatMap((u) => u.topics).find((t) => progress[t.id] !== 'got_it');

  return (
    <div className="max-w-[1120px] mx-auto px-4 sm:px-8 lg:px-10 py-8 sm:py-10">
      <PageHeader
        eyebrow={<span>IT301L · End-semester theory paper · 75 marks · 3 hours</span>}
        title="Database Systems"
        description={`Theory notes for Units 1–5 (Lectures 1–28), split into ${data.counts.topics} topic pages, with ${data.counts.totalQuestions} solved questions and the 2025–26 PYQ paper. Mark each topic and question as “Got it” or “Shaky” to track what still needs work.`}
        actions={
          <>
            <button type="button" className="ui-btn rounded-full" onClick={() => onNavigate({ view: 'revise', unitNumber: 1 })}>
              <Zap className="w-4 h-4" style={{ color: 'var(--dot-orange)' }} />
              5-min revision
            </button>
            {firstUnread && (
              <button type="button" className="ui-btn ui-btn-primary rounded-full" onClick={() => onNavigate({ view: 'topic', topicId: firstUnread.id })}>
                <BookOpen className="w-4 h-4" />
                {all.got === 0 ? 'Start reading' : `Continue · ${firstUnread.code}`}
              </button>
            )}
          </>
        }
        meta={
          <div className="max-w-md">
            <div className="flex items-center justify-between text-[0.85rem] mb-1.5" style={{ color: 'var(--text-muted)' }}>
              <span>
                {all.got} got it · {all.shaky} shaky · {all.fresh} not started
              </span>
              <span className="tabular-nums">{Math.round((all.got / Math.max(1, all.total)) * 100)}%</span>
            </div>
            <MasteryBar got={all.got} shaky={all.shaky} total={all.total} />
          </div>
        }
      />

      <h2 className="ui-eyebrow mb-3">Units</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {data.units.map((u) => {
          const s = countStatus(unitItemIds(u), progress);
          const qCount = u.shortQuestions.length + u.longQuestions.length;
          return (
            <button
              key={u.id}
              type="button"
              onClick={() => onNavigate({ view: 'unit', unitNumber: u.number, tab: 'theory' })}
              className={`ui-tile tint-${UNIT_TINTS[u.number]} min-h-[200px]`}
            >
              <div className="flex items-center gap-2 text-[0.82rem]" style={{ color: 'var(--text-secondary)' }}>
                <span className="ui-tile-tag">Unit {u.number}</span>
                <span>{u.topics.length} topics</span>
              </div>
              <h3 className="font-display text-[1.4rem] leading-snug font-medium mt-2.5" style={{ color: 'var(--ink-strong)' }}>
                {u.title}
              </h3>
              <p className="text-[0.85rem] mt-1.5 line-clamp-2" style={{ color: 'var(--text-secondary)' }}>
                {u.topics.map((t) => t.code).join(' · ')}
              </p>
              <div className="mt-auto pt-4 flex items-center justify-between text-[0.85rem]" style={{ color: 'var(--text-secondary)' }}>
                <span className="inline-flex items-center gap-1.5">
                  <HelpCircle className="w-4 h-4" />
                  {qCount} questions
                </span>
                <span className="inline-flex items-center gap-1.5" title={`${s.got} of ${s.total} items got it`}>
                  <span className="tabular-nums">
                    {s.got}/{s.total}
                  </span>
                  <ProgressRing value={s.got / Math.max(1, s.total)} />
                </span>
              </div>
            </button>
          );
        })}
      </div>

      <h2 className="ui-eyebrow mt-10 mb-3">Exam &amp; revision</h2>
      <div className="ui-card p-5 mb-4 flex flex-col sm:flex-row sm:items-center gap-4">
        <span className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 tint-orange">
          <Zap className="w-5 h-5" style={{ color: 'var(--dot-orange)' }} />
        </span>
        <span className="flex-1 min-w-0">
          <span className="block font-display text-[1.25rem] font-medium" style={{ color: 'var(--ink-strong)' }}>
            5-minute revision
          </span>
          <span className="block text-sm mt-0.5" style={{ color: 'var(--text-secondary)' }}>
            One visual page per unit — diagrams, comparisons and tables — with a 5-minute timer. Made for the night before.
          </span>
        </span>
        <span className="flex flex-wrap gap-1.5">
          {data.units.map((u) => (
            <button
              key={u.number}
              type="button"
              onClick={() => onNavigate({ view: 'revise', unitNumber: u.number })}
              className="ui-chip"
              aria-label={`5-minute revision for Unit ${u.number}: ${u.title}`}
            >
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: `var(--dot-${UNIT_TINTS[u.number]})` }} />
              Unit {u.number}
            </button>
          ))}
        </span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <button type="button" onClick={() => onNavigate({ view: 'pyq' })} className="ui-card p-5 text-left flex items-start gap-4 hover:border-[var(--text-muted)]">
          <span className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 tint-blue">
            <FileText className="w-5 h-5" style={{ color: 'var(--dot-blue)' }} />
          </span>
          <span>
            <span className="block font-display text-[1.25rem] font-medium" style={{ color: 'var(--ink-strong)' }}>
              PYQ paper 2025–26
            </span>
            <span className="block text-sm mt-0.5" style={{ color: 'var(--text-secondary)' }}>
              The full previous-year paper ({data.counts.pyqSubQuestions} parts, 75 marks) with diagrams.
            </span>
          </span>
        </button>
        <button type="button" onClick={() => onNavigate({ view: 'shaky' })} className="ui-card p-5 text-left flex items-start gap-4 hover:border-[var(--text-muted)]">
          <span className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: 'var(--warn-bg)' }}>
            <AlertTriangle className="w-5 h-5" style={{ color: 'var(--warn)' }} />
          </span>
          <span>
            <span className="block font-display text-[1.25rem] font-medium" style={{ color: 'var(--ink-strong)' }}>
              Shaky review
            </span>
            <span className="block text-sm mt-0.5" style={{ color: 'var(--text-secondary)' }}>
              {all.shaky > 0 ? `${all.shaky} items you marked shaky, gathered in one place.` : 'Anything you mark “Shaky” shows up here for a final pass.'}
            </span>
          </span>
        </button>
      </div>
    </div>
  );
}
