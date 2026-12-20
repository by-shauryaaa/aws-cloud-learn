import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  FileText,
  HelpCircle,
  Search,
} from 'lucide-react';
import type {
  DbmsProgressMap,
  DbmsQuestion,
  DbmsUnit,
  MasteryStatus,
} from '../types/dbms';
import { DbmsMarkdownContent } from './DbmsMarkdownContent';
import { MasteryPill } from './MasteryPill';

export type DbmsUnitTab = 'theory' | 'qbank';
type FilterMode = 'all' | MasteryStatus;

interface DbmsUnitViewProps {
  unit: DbmsUnit;
  prevUnit: DbmsUnit | null;
  nextUnit: DbmsUnit | null;
  activeTab: DbmsUnitTab;
  focusId?: string;
  progress: DbmsProgressMap;
  onChangeTab: (tab: DbmsUnitTab) => void;
  onSetStatus: (id: string, status: MasteryStatus) => void;
  onNavigateUnit: (unitNumber: number, tab?: DbmsUnitTab) => void;
  onOpenPyq: () => void;
}

export function DbmsUnitView({
  unit,
  prevUnit,
  nextUnit,
  activeTab,
  focusId,
  progress,
  onChangeTab,
  onSetStatus,
  onNavigateUnit,
  onOpenPyq,
}: DbmsUnitViewProps) {
  const [filter, setFilter] = useState<FilterMode>('all');
  const [qSearch, setQSearch] = useState('');
  const [revealedIds, setRevealedIds] = useState<Set<string>>(() => new Set());

  // Reset filter/search cleanly when switching units; auto-reveal focused question
  useEffect(() => {
    setFilter('all');
    setQSearch('');
    setRevealedIds(focusId ? new Set([focusId]) : new Set());
  }, [unit.number, focusId]);

  // Scroll to focused topic or question if provided
  useEffect(() => {
    if (!focusId) return;
    const t = setTimeout(() => {
      const el = document.getElementById(`dbms-item-${focusId}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 80);
    return () => clearTimeout(t);
  }, [focusId, activeTab, unit.number]);

  const allQuestions = useMemo(
    () => [...unit.shortQuestions, ...unit.longQuestions],
    [unit.shortQuestions, unit.longQuestions]
  );

  const getStatus = (id: string): MasteryStatus => progress[id] || 'not_started';

  const unitStats = useMemo(() => {
    const items = [...unit.topics.map((t) => t.id), ...allQuestions.map((q) => q.id)];
    let gotIt = 0;
    let shaky = 0;
    for (const id of items) {
      const s = progress[id] || 'not_started';
      if (s === 'got_it') gotIt++;
      else if (s === 'shaky') shaky++;
    }
    return {
      total: items.length,
      gotIt,
      shaky,
      notStarted: items.length - gotIt - shaky,
      pct: items.length ? Math.round((gotIt / items.length) * 100) : 0,
    };
  }, [unit.topics, allQuestions, progress]);

  const filteredTopics = useMemo(() => {
    if (filter === 'all') return unit.topics;
    return unit.topics.filter((t) => (progress[t.id] || 'not_started') === filter);
  }, [unit.topics, filter, progress]);

  const filteredShort = useMemo(() => {
    const trimmed = qSearch.trim().toLowerCase();
    return unit.shortQuestions.filter((q) => {
      if (filter !== 'all' && (progress[q.id] || 'not_started') !== filter) return false;
      if (trimmed && !q.plainText.toLowerCase().includes(trimmed)) return false;
      return true;
    });
  }, [unit.shortQuestions, filter, qSearch, progress]);

  const filteredLong = useMemo(() => {
    const trimmed = qSearch.trim().toLowerCase();
    return unit.longQuestions.filter((q) => {
      if (filter !== 'all' && (progress[q.id] || 'not_started') !== filter) return false;
      if (trimmed && !q.plainText.toLowerCase().includes(trimmed)) return false;
      return true;
    });
  }, [unit.longQuestions, filter, qSearch, progress]);

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const revealAll = () => {
    setRevealedIds(new Set([...filteredShort, ...filteredLong].map((q) => q.id)));
  };

  const collapseAll = () => {
    setRevealedIds(new Set());
  };

  const renderQuestionCard = (q: DbmsQuestion) => {
    const isOpen = revealedIds.has(q.id);
    const status = getStatus(q.id);
    const isFocused = focusId === q.id;

    return (
      <article
        key={q.id}
        id={`dbms-item-${q.id}`}
        className="rounded-lg border overflow-hidden transition-colors"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: isFocused
            ? 'var(--accent)'
            : status === 'shaky'
            ? 'var(--callout-trap-border)'
            : 'var(--border-color)',
          boxShadow: isFocused ? '0 0 0 2px var(--accent-soft)' : undefined,
        }}
      >
        <div className="p-4 sm:p-5">
          {/* Top metadata row */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="font-mono text-[11px] font-bold px-2 py-0.5 rounded"
                style={{
                  backgroundColor: 'var(--bg-table-head)',
                  color: 'var(--text-table-head)',
                }}
              >
                {q.section === 'A' ? 'SA' : 'LA'} · {q.numberLabel}
              </span>
              {q.topicTag && (
                <span
                  className="font-mono text-[11px] font-semibold px-2 py-0.5 rounded border"
                  style={{
                    backgroundColor: 'var(--accent-soft)',
                    borderColor: 'var(--accent)',
                    color: 'var(--accent-text)',
                  }}
                >
                  {q.topicTag}
                </span>
              )}
            </div>
            <MasteryPill
              status={status}
              onChange={(next) => onSetStatus(q.id, next)}
              compact
            />
          </div>

          {/* Question prompt with KaTeX math support */}
          <div
            className="font-semibold text-[15px] leading-snug [&_.doc-prose]:text-[15px] [&_.doc-prose_p]:mb-0"
            style={{ color: 'var(--ink-strong)' }}
          >
            <DbmsMarkdownContent markdown={q.question} />
          </div>

          {/* Active Recall toggle */}
          <div className="mt-3.5 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => toggleReveal(q.id)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border text-xs font-semibold cursor-pointer transition-colors hover:border-[var(--accent)]"
              style={
                isOpen
                  ? {
                      backgroundColor: 'var(--bg-surface-alt)',
                      borderColor: 'var(--border-color)',
                      color: 'var(--ink-strong)',
                    }
                  : {
                      backgroundColor: 'var(--accent)',
                      borderColor: 'var(--accent)',
                      color: 'var(--accent-fg)',
                    }
              }
            >
              {isOpen ? (
                <>
                  <EyeOff className="w-3.5 h-3.5" />
                  Hide Answer
                  <ChevronUp className="w-3.5 h-3.5" />
                </>
              ) : (
                <>
                  <Eye className="w-3.5 h-3.5" />
                  Reveal Answer
                  <ChevronDown className="w-3.5 h-3.5" />
                </>
              )}
            </button>
            {!isOpen && (
              <span className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
                Think / scribble on paper first
              </span>
            )}
          </div>
        </div>

        {/* Revealed Answer Panel */}
        {isOpen && (
          <div
            className="px-4 sm:px-5 py-4 border-t"
            style={{
              backgroundColor: 'var(--bg-surface-alt)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <div
              className="text-[10px] font-mono font-bold uppercase tracking-wider mb-2"
              style={{ color: 'var(--accent-text)' }}
            >
              Model Answer
            </div>
            <DbmsMarkdownContent markdown={q.answerMarkdown} />
          </div>
        )}
      </article>
    );
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-8 py-6 sm:py-8">
      {/* Unit Header Card */}
      <header
        className="rounded-xl border p-5 sm:p-6 mb-6"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-color)',
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span
            className="font-mono text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded"
            style={{
              backgroundColor: 'var(--accent-soft)',
              color: 'var(--accent-text)',
            }}
          >
            IT301L · Unit {unit.number} of 5
          </span>
          <div className="flex items-center gap-2 text-[11px] font-mono">
            <span style={{ color: 'var(--aws-green)' }}>
              {unitStats.gotIt} Got It
            </span>
            <span style={{ color: 'var(--text-muted)' }}>·</span>
            <span style={{ color: 'var(--callout-trap-title)' }}>
              {unitStats.shaky} Shaky
            </span>
            <span style={{ color: 'var(--text-muted)' }}>·</span>
            <span style={{ color: 'var(--text-muted)' }}>
              {unitStats.notStarted} New
            </span>
          </div>
        </div>

        <h1
          className="text-2xl sm:text-[28px] font-bold tracking-tight"
          style={{ color: 'var(--ink-strong)' }}
        >
          Unit {unit.number}: {unit.title}
        </h1>

        {/* Progress Bar */}
        <div className="mt-4">
          <div
            className="w-full h-1.5 rounded-full overflow-hidden flex"
            style={{ backgroundColor: 'var(--border-subtle)' }}
          >
            <div
              className="h-full transition-[width] duration-200"
              style={{
                width: `${(unitStats.gotIt / Math.max(1, unitStats.total)) * 100}%`,
                backgroundColor: 'var(--aws-green)',
              }}
            />
            <div
              className="h-full transition-[width] duration-200"
              style={{
                width: `${(unitStats.shaky / Math.max(1, unitStats.total)) * 100}%`,
                backgroundColor: 'var(--accent)',
              }}
            />
          </div>
        </div>

        {/* Segmented Theory / Question Bank Switch */}
        <div
          className="mt-5 inline-flex flex-wrap rounded-lg border p-1 gap-1"
          style={{
            backgroundColor: 'var(--bg-page)',
            borderColor: 'var(--border-color)',
          }}
        >
          <button
            type="button"
            onClick={() => onChangeTab('theory')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs sm:text-[13px] font-semibold cursor-pointer transition-colors"
            style={
              activeTab === 'theory'
                ? {
                    backgroundColor: 'var(--bg-surface)',
                    color: 'var(--ink-strong)',
                    boxShadow: '0 1px 2px rgba(0,0,0,0.08)',
                  }
                : { color: 'var(--text-muted)' }
            }
          >
            <BookOpen className="w-4 h-4" style={activeTab === 'theory' ? { color: 'var(--accent)' } : undefined} />
            Theory Notes ({unit.topics.length})
          </button>
          <button
            type="button"
            onClick={() => onChangeTab('qbank')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs sm:text-[13px] font-semibold cursor-pointer transition-colors"
            style={
              activeTab === 'qbank'
                ? {
                    backgroundColor: 'var(--bg-surface)',
                    color: 'var(--ink-strong)',
                    boxShadow: '0 1px 2px rgba(0,0,0,0.08)',
                  }
                : { color: 'var(--text-muted)' }
            }
          >
            <HelpCircle className="w-4 h-4" style={activeTab === 'qbank' ? { color: 'var(--accent)' } : undefined} />
            Solved Question Bank ({allQuestions.length})
          </button>
        </div>
      </header>

      {/* Filter Toolbar */}
      <div className="mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {([
            ['all', 'All'],
            ['shaky', 'Shaky Only'],
            ['not_started', 'Not Started'],
            ['got_it', 'Got It'],
          ] as Array<[FilterMode, string]>).map(([val, label]) => {
            const active = filter === val;
            return (
              <button
                key={val}
                type="button"
                onClick={() => setFilter(val)}
                className="px-2.5 py-1.5 rounded-md border text-xs font-semibold cursor-pointer transition-colors hover:border-[var(--accent)]"
                style={
                  active
                    ? {
                        backgroundColor: val === 'shaky' ? 'var(--callout-trap-bg)' : 'var(--bg-table-head)',
                        borderColor: val === 'shaky' ? 'var(--callout-trap-border)' : 'var(--bg-table-head)',
                        color: val === 'shaky' ? 'var(--callout-trap-title)' : 'var(--text-table-head)',
                      }
                    : {
                        backgroundColor: 'var(--bg-surface)',
                        borderColor: 'var(--border-color)',
                        color: 'var(--text-secondary)',
                      }
                }
              >
                {label}
              </button>
            );
          })}
        </div>

        {activeTab === 'qbank' && (
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 sm:w-52">
              <Search
                className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2"
                style={{ color: 'var(--text-muted)' }}
              />
              <input
                type="text"
                value={qSearch}
                onChange={(e) => setQSearch(e.target.value)}
                placeholder="Filter questions..."
                className="w-full h-8 pl-8 pr-2.5 rounded-md border text-xs outline-none focus:border-[var(--accent)]"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-color)',
                  color: 'var(--text-primary)',
                }}
              />
            </div>
            <button
              type="button"
              onClick={revealAll}
              className="h-8 px-2.5 rounded-md border text-[11px] font-semibold cursor-pointer hover:border-[var(--accent)]"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-color)',
                color: 'var(--text-primary)',
              }}
            >
              Reveal All
            </button>
            <button
              type="button"
              onClick={collapseAll}
              className="h-8 px-2.5 rounded-md border text-[11px] font-semibold cursor-pointer hover:border-[var(--accent)]"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-color)',
                color: 'var(--text-secondary)',
              }}
            >
              Collapse All
            </button>
          </div>
        )}
      </div>

      {/* THEORY TAB */}
      {activeTab === 'theory' && (
        <div className="space-y-6">
          {/* Subtopic Jump Pills */}
          <div className="flex flex-wrap gap-1.5">
            {unit.topics.map((t) => {
              const s = getStatus(t.id);
              return (
                <a
                  key={t.id}
                  href={`#dbms-item-${t.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById(`dbms-item-${t.id}`)
                      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-medium hover:border-[var(--accent)] transition-colors"
                  style={{
                    backgroundColor:
                      s === 'shaky' ? 'var(--callout-trap-bg)' : s === 'got_it' ? 'var(--success-bg)' : 'var(--bg-surface)',
                    borderColor:
                      s === 'shaky' ? 'var(--callout-trap-border)' : s === 'got_it' ? 'var(--success-border)' : 'var(--border-color)',
                    color:
                      s === 'shaky' ? 'var(--callout-trap-title)' : s === 'got_it' ? 'var(--aws-green)' : 'var(--text-primary)',
                  }}
                >
                  <span className="font-mono font-bold">{t.code}</span>
                  <span className="truncate max-w-[170px]">{t.title}</span>
                </a>
              );
            })}
          </div>

          {filteredTopics.length === 0 ? (
            <div
              className="rounded-lg border p-10 text-center text-sm"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-color)',
                color: 'var(--text-muted)',
              }}
            >
              No topics match this filter in Unit {unit.number}.
            </div>
          ) : (
            filteredTopics.map((topic) => {
              const status = getStatus(topic.id);
              const isFocused = focusId === topic.id;
              return (
                <section
                  key={topic.id}
                  id={`dbms-item-${topic.id}`}
                  className="rounded-xl border p-5 sm:p-7 scroll-mt-20"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: isFocused
                      ? 'var(--accent)'
                      : status === 'shaky'
                      ? 'var(--callout-trap-border)'
                      : 'var(--border-color)',
                  }}
                >
                  <div
                    className="flex flex-wrap items-start justify-between gap-3 pb-4 mb-5 border-b"
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >
                    <div className="min-w-0 flex-1">
                      <span
                        className="font-mono text-[11px] font-bold uppercase tracking-wider"
                        style={{ color: 'var(--accent-text)' }}
                      >
                        Topic {topic.code}
                      </span>
                      <h2
                        className="text-xl font-bold tracking-tight mt-0.5"
                        style={{ color: 'var(--ink-strong)' }}
                      >
                        {topic.code} {topic.title}
                      </h2>
                    </div>
                    <MasteryPill
                      status={status}
                      onChange={(next) => onSetStatus(topic.id, next)}
                    />
                  </div>
                  <DbmsMarkdownContent markdown={topic.markdown} />
                </section>
              );
            })
          )}
        </div>
      )}

      {/* SOLVED QUESTION BANK TAB */}
      {activeTab === 'qbank' && (
        <div className="space-y-8">
          {filteredShort.length === 0 && filteredLong.length === 0 ? (
            <div
              className="rounded-lg border p-10 text-center text-sm"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-color)',
                color: 'var(--text-muted)',
              }}
            >
              No questions match your current filter in Unit {unit.number}.
            </div>
          ) : (
            <>
              {filteredShort.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h2
                      className="text-base font-bold tracking-tight flex items-center gap-2"
                      style={{ color: 'var(--ink-strong)' }}
                    >
                      Section A — Short Answer Questions
                      <span
                        className="font-mono text-[11px] px-1.5 py-0.5 rounded font-semibold"
                        style={{ backgroundColor: 'var(--badge-bg)', color: 'var(--text-secondary)' }}
                      >
                        {filteredShort.length}
                      </span>
                    </h2>
                  </div>
                  <div className="space-y-3">{filteredShort.map(renderQuestionCard)}</div>
                </div>
              )}

              {filteredLong.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h2
                      className="text-base font-bold tracking-tight flex items-center gap-2"
                      style={{ color: 'var(--ink-strong)' }}
                    >
                      Section B — Long Answer Questions
                      <span
                        className="font-mono text-[11px] px-1.5 py-0.5 rounded font-semibold"
                        style={{ backgroundColor: 'var(--badge-bg)', color: 'var(--text-secondary)' }}
                      >
                        {filteredLong.length}
                      </span>
                    </h2>
                  </div>
                  <div className="space-y-3">{filteredLong.map(renderQuestionCard)}</div>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* Bottom Unit Navigation */}
      <footer
        className="mt-10 pt-5 border-t flex flex-wrap items-center justify-between gap-3"
        style={{ borderColor: 'var(--border-color)' }}
      >
        {prevUnit ? (
          <button
            type="button"
            onClick={() => onNavigateUnit(prevUnit.number, activeTab)}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md border text-xs font-semibold cursor-pointer hover:border-[var(--accent)]"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-color)',
              color: 'var(--text-primary)',
            }}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Unit {prevUnit.number}: {prevUnit.shortTitle}
          </button>
        ) : (
          <div />
        )}

        <div className="flex items-center gap-2">
          {activeTab === 'theory' && (
            <button
              type="button"
              onClick={() => onChangeTab('qbank')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border text-xs font-semibold cursor-pointer"
              style={{
                backgroundColor: 'var(--accent)',
                borderColor: 'var(--accent)',
                color: 'var(--accent-fg)',
              }}
            >
              Practice Unit {unit.number} Q-Bank
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
          {nextUnit ? (
            <button
              type="button"
              onClick={() => onNavigateUnit(nextUnit.number, activeTab)}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md border text-xs font-semibold cursor-pointer hover:border-[var(--accent)]"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-color)',
                color: 'var(--text-primary)',
              }}
            >
              Unit {nextUnit.number}: {nextUnit.shortTitle}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenPyq}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md border text-xs font-semibold cursor-pointer hover:border-[var(--accent)]"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-color)',
                color: 'var(--text-primary)',
              }}
            >
              <FileText className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
              Open PYQ (2025–26)
            </button>
          )}
        </div>
      </footer>
    </div>
  );
}
