import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, AlertTriangle, FileText, HelpCircle, MessageSquareText, Search, Zap } from 'lucide-react';
import type { DbmsProgressMap, DbmsQuestion, DbmsUnit, MasteryStatus } from '../types/dbms';
import { UNIT_TINTS } from '../lib/palette';
import { countStatus, splitTopicTitle, unitItemIds } from '../lib/dbms';
import { DbmsQuestionCard } from './DbmsQuestionCard';
import { Dot, MasteryBar, PageHeader } from './ui/Shell';
import type { DbmsUnitTab } from './DbmsSidebar';

export type { DbmsUnitTab };
type FilterMode = 'all' | MasteryStatus;

interface DbmsUnitViewProps {
  unit: DbmsUnit;
  prevUnit: DbmsUnit | null;
  nextUnit: DbmsUnit | null;
  activeTab: DbmsUnitTab;
  focusId?: string;
  progress: DbmsProgressMap;
  questionsByTopic: Map<string, DbmsQuestion[]>;
  onChangeTab: (tab: DbmsUnitTab) => void;
  onSetStatus: (id: string, status: MasteryStatus) => void;
  onNavigateUnit: (unitNumber: number, tab?: DbmsUnitTab) => void;
  onOpenTopic: (topicId: string) => void;
  onOpenPyq: () => void;
  onOpenRevision?: () => void;
}

const FILTERS: Array<[FilterMode, string]> = [
  ['all', 'All'],
  ['not_started', 'Not started'],
  ['shaky', 'Shaky'],
  ['got_it', 'Got it'],
];

export function DbmsUnitView({
  unit,
  prevUnit,
  nextUnit,
  activeTab,
  focusId,
  progress,
  questionsByTopic,
  onChangeTab,
  onSetStatus,
  onNavigateUnit,
  onOpenTopic,
  onOpenPyq,
  onOpenRevision,
}: DbmsUnitViewProps) {
  const [filter, setFilter] = useState<FilterMode>('all');
  const [qSearch, setQSearch] = useState('');
  const [revealedIds, setRevealedIds] = useState<Set<string>>(() => new Set());
  const tint = UNIT_TINTS[unit.number];

  useEffect(() => {
    setFilter('all');
    setQSearch('');
    setRevealedIds(focusId ? new Set([focusId]) : new Set());
  }, [unit.number, focusId]);

  useEffect(() => {
    if (!focusId) return;
    const t = setTimeout(() => {
      document.getElementById(`dbms-item-${focusId}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 80);
    return () => clearTimeout(t);
  }, [focusId, activeTab, unit.number]);

  const statusOf = (id: string): MasteryStatus => progress[id] || 'not_started';
  const allQuestions = useMemo(() => [...unit.shortQuestions, ...unit.longQuestions], [unit]);
  const stats = countStatus(unitItemIds(unit), progress);

  const filteredTopics = unit.topics.filter((t) => filter === 'all' || statusOf(t.id) === filter);
  const matchQ = (q: DbmsQuestion) => {
    if (filter !== 'all' && statusOf(q.id) !== filter) return false;
    const s = qSearch.trim().toLowerCase();
    return !s || q.plainText.toLowerCase().includes(s);
  };
  const filteredShort = unit.shortQuestions.filter(matchQ);
  const filteredLong = unit.longQuestions.filter(matchQ);

  const filterCounts = (ids: string[]) => ({
    all: ids.length,
    not_started: ids.filter((id) => statusOf(id) === 'not_started').length,
    shaky: ids.filter((id) => statusOf(id) === 'shaky').length,
    got_it: ids.filter((id) => statusOf(id) === 'got_it').length,
  });
  const counts = filterCounts(
    activeTab === 'theory' ? unit.topics.map((t) => t.id) : allQuestions.map((q) => q.id)
  );

  const toggleReveal = (id: string) =>
    setRevealedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <div className="max-w-[1120px] mx-auto px-4 sm:px-8 lg:px-10 py-8 sm:py-10">
      <PageHeader
        eyebrow={
          <>
            <Dot tint={tint} />
            <span>IT301L · Unit {unit.number} of 5</span>
          </>
        }
        title={`Unit ${unit.number}: ${unit.title}`}
        description={`${unit.topics.length} theory topics and ${allQuestions.length} solved questions. Open a topic to read it as its own page, or switch to focus mode for distraction-free reading.`}
        actions={
          onOpenRevision && (
            <button type="button" className="ui-btn rounded-full" onClick={onOpenRevision}>
              <Zap className="w-4 h-4" style={{ color: 'var(--dot-orange)' }} />
              Revise in 5 min
            </button>
          )
        }
        meta={
          <div className="max-w-md">
            <div className="flex items-center justify-between text-[0.85rem] mb-1.5" style={{ color: 'var(--text-muted)' }}>
              <span>
                {stats.got} got it · {stats.shaky} shaky · {stats.fresh} not started
              </span>
              <span className="tabular-nums">{Math.round((stats.got / Math.max(1, stats.total)) * 100)}%</span>
            </div>
            <MasteryBar got={stats.got} shaky={stats.shaky} total={stats.total} />
          </div>
        }
      />

      {/* Folder tabs */}
      <div className="ui-tabs" role="tablist" aria-label="Unit sections">
        <button type="button" role="tab" className="ui-tab" aria-selected={activeTab === 'theory'} onClick={() => onChangeTab('theory')}>
          <BookOpen className="w-4 h-4" />
          Topics <span className="ui-chip-count">{unit.topics.length}</span>
        </button>
        <button type="button" role="tab" className="ui-tab" aria-selected={activeTab === 'qbank'} onClick={() => onChangeTab('qbank')}>
          <HelpCircle className="w-4 h-4" />
          Solved question bank <span className="ui-chip-count">{allQuestions.length}</span>
        </button>
      </div>

      <div
        className="rounded-b-2xl border border-t-0 px-4 sm:px-6 pt-5 pb-6"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-color)' }}
      >
        {/* Filter row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by status">
            {FILTERS.map(([val, label]) => (
              <button key={val} type="button" className="ui-chip" aria-pressed={filter === val} onClick={() => setFilter(val)}>
                {label}
                <span className="ui-chip-count">{counts[val]}</span>
              </button>
            ))}
          </div>

          {activeTab === 'qbank' && (
            <div className="flex flex-wrap items-center gap-2">
              <label className="relative flex-1 sm:w-56">
                <span className="sr-only">Filter questions</span>
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
                <input
                  type="text"
                  value={qSearch}
                  onChange={(e) => setQSearch(e.target.value)}
                  placeholder="Filter questions…"
                  className="w-full h-9 pl-8 pr-3 rounded-full border text-sm outline-none focus:border-[var(--text-muted)]"
                  style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                />
              </label>
              <button
                type="button"
                className="ui-btn ui-btn-sm"
                onClick={() => setRevealedIds(new Set([...filteredShort, ...filteredLong].map((q) => q.id)))}
              >
                Reveal all
              </button>
              <button type="button" className="ui-btn ui-btn-sm" onClick={() => setRevealedIds(new Set())}>
                Collapse all
              </button>
            </div>
          )}
        </div>

        {/* TOPICS GRID */}
        {activeTab === 'theory' &&
          (filteredTopics.length === 0 ? (
            <EmptyState text={`No topics in Unit ${unit.number} match this filter.`} />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {filteredTopics.map((t) => {
                const { title, lecture } = splitTopicTitle(t.title);
                const s = statusOf(t.id);
                const qn = questionsByTopic.get(t.code)?.length ?? 0;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => onOpenTopic(t.id)}
                    className={`ui-tile tint-${tint} min-h-[190px]`}
                    title={`${t.code} ${t.title}`}
                  >
                    <div className="flex items-center gap-2 text-[0.82rem]" style={{ color: 'var(--text-secondary)' }}>
                      <span className="ui-tile-tag font-mono">{t.code}</span>
                      {lecture && <span>{lecture}</span>}
                    </div>
                    <h3 className="font-display text-[1.28rem] leading-snug font-medium mt-2.5 mb-3" style={{ color: 'var(--ink-strong)' }}>
                      {title}
                    </h3>
                    <div className="mt-auto flex items-center justify-between text-[0.85rem]" style={{ color: 'var(--text-secondary)' }}>
                      <span className="inline-flex items-center gap-1.5" title={`${qn} solved questions tagged to this topic`}>
                        <MessageSquareText className="w-4 h-4" />
                        {qn}
                      </span>
                      <StatusBadge status={s} />
                    </div>
                  </button>
                );
              })}
            </div>
          ))}

        {/* QUESTION BANK */}
        {activeTab === 'qbank' &&
          (filteredShort.length === 0 && filteredLong.length === 0 ? (
            <EmptyState text={`No questions in Unit ${unit.number} match this filter.`} />
          ) : (
            <div className="space-y-8">
              {[
                ['Section A — Short answer', filteredShort],
                ['Section B — Long answer', filteredLong],
              ].map(([label, list]) =>
                (list as DbmsQuestion[]).length > 0 ? (
                  <section key={label as string}>
                    <h2 className="font-display text-xl font-medium mb-3 flex items-center gap-2" style={{ color: 'var(--ink-strong)' }}>
                      {label as string}
                      <span className="ui-chip-count text-xs rounded-full px-2 py-0.5" style={{ backgroundColor: 'var(--badge-bg)' }}>
                        {(list as DbmsQuestion[]).length}
                      </span>
                    </h2>
                    <div className="space-y-3">
                      {(list as DbmsQuestion[]).map((q) => (
                        <DbmsQuestionCard
                          key={q.id}
                          q={q}
                          status={statusOf(q.id)}
                          open={revealedIds.has(q.id)}
                          focused={focusId === q.id}
                          onToggle={() => toggleReveal(q.id)}
                          onSetStatus={(next) => onSetStatus(q.id, next)}
                          onOpenTopic={(code) => {
                            if (unit.topics.some((t) => t.code === code) || /^\d\.\d$/.test(code)) onOpenTopic(code);
                          }}
                        />
                      ))}
                    </div>
                  </section>
                ) : null
              )}
            </div>
          ))}
      </div>

      {/* Unit navigation */}
      <footer className="mt-8 grid sm:grid-cols-2 gap-3">
        {prevUnit ? (
          <NavCard dir="prev" label="Previous unit" title={`Unit ${prevUnit.number}: ${prevUnit.shortTitle}`} onClick={() => onNavigateUnit(prevUnit.number, activeTab)} />
        ) : (
          <div />
        )}
        {nextUnit ? (
          <NavCard dir="next" label="Next unit" title={`Unit ${nextUnit.number}: ${nextUnit.shortTitle}`} onClick={() => onNavigateUnit(nextUnit.number, activeTab)} />
        ) : (
          <NavCard dir="next" label="Exam practice" title="Open the 2025–26 PYQ paper" icon={<FileText className="w-4 h-4" />} onClick={onOpenPyq} />
        )}
      </footer>
    </div>
  );
}

export function StatusBadge({ status }: { status: MasteryStatus }) {
  if (status === 'got_it')
    return (
      <span className="inline-flex items-center gap-1 font-medium" style={{ color: 'var(--ok)' }}>
        <CheckCircle2 className="w-4 h-4" /> Got it
      </span>
    );
  if (status === 'shaky')
    return (
      <span className="inline-flex items-center gap-1 font-medium" style={{ color: 'var(--warn)' }}>
        <AlertTriangle className="w-4 h-4" /> Shaky
      </span>
    );
  return <span style={{ color: 'var(--text-muted)' }}>Not started</span>;
}

export function EmptyState({ text }: { text: string }) {
  return (
    <div className="rounded-2xl border border-dashed p-10 text-center text-sm" style={{ borderColor: 'var(--border-color)', color: 'var(--text-muted)' }}>
      {text}
    </div>
  );
}

export function NavCard({
  dir,
  label,
  title,
  icon,
  onClick,
}: {
  dir: 'prev' | 'next';
  label: string;
  title: string;
  icon?: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`ui-card flex items-center gap-3 p-4 transition-colors hover:border-[var(--text-muted)] ${dir === 'next' ? 'justify-end text-right' : 'text-left'}`}
    >
      {dir === 'prev' && <ArrowLeft className="w-4 h-4 shrink-0" style={{ color: 'var(--text-muted)' }} />}
      <div className="min-w-0">
        <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
          {label}
        </div>
        <div className="font-display text-[1.05rem] font-medium truncate" style={{ color: 'var(--ink-strong)' }}>
          {title}
        </div>
      </div>
      {dir === 'next' && (icon ?? <ArrowRight className="w-4 h-4 shrink-0" style={{ color: 'var(--text-muted)' }} />)}
    </button>
  );
}
