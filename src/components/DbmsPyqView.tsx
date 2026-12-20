import { useEffect, useState } from 'react';
import { FileText } from 'lucide-react';
import type { DbmsProgressMap, DbmsPyqPaper, MasteryStatus } from '../types/dbms';
import { DbmsMarkdownContent } from './DbmsMarkdownContent';
import { DbmsDiagram } from './DbmsDiagrams';
import { MasteryPill } from './MasteryPill';

interface DbmsPyqViewProps {
  pyq: DbmsPyqPaper;
  progress: DbmsProgressMap;
  focusId?: string;
  onSetStatus: (id: string, status: MasteryStatus) => void;
}

export function DbmsPyqView({ pyq, progress, focusId, onSetStatus }: DbmsPyqViewProps) {
  const [filter, setFilter] = useState<'all' | MasteryStatus>('all');

  useEffect(() => {
    if (!focusId) return;
    const t = setTimeout(() => {
      document.getElementById(`dbms-pyq-${focusId}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 80);
    return () => clearTimeout(t);
  }, [focusId]);

  const getStatus = (id: string): MasteryStatus => progress[id] || 'not_started';

  const section1Groups = pyq.groups.filter((g) => g.section === 1);
  const section2Groups = pyq.groups.filter((g) => g.section === 2);

  const renderGroup = (group: (typeof pyq.groups)[number]) => {
    const visibleItems =
      filter === 'all' ? group.items : group.items.filter((i) => getStatus(i.id) === filter);
    if (visibleItems.length === 0) return null;

    return (
      <section
        key={group.id}
        className="rounded-xl border overflow-hidden"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-color)',
        }}
      >
        <div
          className="px-5 py-3 border-b flex flex-wrap items-center justify-between gap-2"
          style={{
            backgroundColor: 'var(--bg-surface-alt)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <div className="flex items-center gap-2.5">
            <span
              className="font-mono text-sm font-bold"
              style={{ color: 'var(--ink-strong)' }}
            >
              {group.label}
            </span>
            {group.instruction && (
              <span
                className="text-xs italic font-medium px-2 py-0.5 rounded border"
                style={{
                  backgroundColor: 'var(--accent-soft)',
                  borderColor: 'var(--accent)',
                  color: 'var(--accent-text)',
                }}
              >
                {group.instruction}
              </span>
            )}
            {group.hasOrChoice && (
              <span
                className="font-mono text-[11px] font-bold uppercase px-2 py-0.5 rounded border"
                style={{
                  backgroundColor: 'var(--badge-bg)',
                  borderColor: 'var(--border-color)',
                  color: 'var(--text-secondary)',
                }}
              >
                a) OR b)
              </span>
            )}
          </div>
        </div>

        <div className="divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
          {visibleItems.map((item, idx) => {
            const status = getStatus(item.id);
            const isFocused = focusId === item.id;
            return (
              <div key={item.id}>
                {group.hasOrChoice && idx === 1 && (
                  <div
                    className="py-2 text-center font-mono text-xs font-bold tracking-widest uppercase border-y"
                    style={{
                      backgroundColor: 'var(--bg-page)',
                      borderColor: 'var(--border-color)',
                      color: 'var(--accent-text)',
                    }}
                  >
                    — (OR) —
                  </div>
                )}
                <article
                  id={`dbms-pyq-${item.id}`}
                  className="p-5 scroll-mt-20"
                  style={
                    isFocused
                      ? { backgroundColor: 'var(--accent-soft)' }
                      : status === 'shaky'
                      ? { backgroundColor: 'rgba(255, 153, 0, 0.04)' }
                      : undefined
                  }
                >
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-2.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className="font-mono text-xs font-bold px-2 py-0.5 rounded"
                        style={{
                          backgroundColor: 'var(--bg-table-head)',
                          color: 'var(--text-table-head)',
                        }}
                      >
                        {group.label.replace('.', '')}({item.part.replace(')', '')})
                      </span>
                      {item.marks && (
                        <span
                          className="font-mono text-[11px] font-semibold px-2 py-0.5 rounded border"
                          style={{
                            backgroundColor: 'var(--accent-soft)',
                            borderColor: 'var(--accent)',
                            color: 'var(--accent-text)',
                          }}
                        >
                          {item.marks}
                        </span>
                      )}
                      {item.co && (
                        <span
                          className="font-mono text-[11px] font-semibold px-1.5 py-0.5 rounded border"
                          style={{
                            backgroundColor: 'var(--badge-bg)',
                            borderColor: 'var(--border-color)',
                            color: 'var(--badge-text)',
                          }}
                        >
                          {item.co}
                        </span>
                      )}
                      {item.bl && (
                        <span
                          className="font-mono text-[11px] font-semibold px-1.5 py-0.5 rounded border"
                          style={{
                            backgroundColor: 'var(--badge-bg)',
                            borderColor: 'var(--border-color)',
                            color: 'var(--badge-text)',
                          }}
                        >
                          {item.bl}
                        </span>
                      )}
                    </div>
                    <MasteryPill
                      status={status}
                      onChange={(next) => onSetStatus(item.id, next)}
                      compact
                    />
                  </div>

                  <DbmsMarkdownContent markdown={item.markdown} />

                  {item.diagramId && <DbmsDiagram id={item.diagramId} />}
                </article>
              </div>
            );
          })}
        </div>
      </section>
    );
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-8 py-6 sm:py-8">
      {/* Formal Exam Paper Header */}
      <header
        className="rounded-xl border p-6 sm:p-8 mb-6 text-center"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-color)',
        }}
      >
        <div
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border font-mono text-xs font-bold uppercase tracking-wider mb-3"
          style={{
            backgroundColor: 'var(--accent-soft)',
            borderColor: 'var(--accent)',
            color: 'var(--accent-text)',
          }}
        >
          <FileText className="w-3.5 h-3.5" />
          Previous Year Question Paper (Verbatim)
        </div>

        <h1
          className="font-display text-lg sm:text-xl font-medium tracking-tight"
          style={{ color: 'var(--ink-strong)' }}
        >
          {pyq.subtitle}
        </h1>
        <p
          className="text-base sm:text-lg font-bold mt-1 font-mono"
          style={{ color: 'var(--accent-text)' }}
        >
          {pyq.courseLine}
        </p>

        <div
          className="mt-5 pt-4 border-t grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs font-mono"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div>
            <div className="text-[11px] uppercase" style={{ color: 'var(--text-muted)' }}>
              Programme
            </div>
            <div className="font-semibold mt-0.5" style={{ color: 'var(--ink-strong)' }}>
              {pyq.programme}
            </div>
          </div>
          <div>
            <div className="text-[11px] uppercase" style={{ color: 'var(--text-muted)' }}>
              Semester
            </div>
            <div className="font-semibold mt-0.5" style={{ color: 'var(--ink-strong)' }}>
              {pyq.semester}
            </div>
          </div>
          <div>
            <div className="text-[11px] uppercase" style={{ color: 'var(--text-muted)' }}>
              Max. Marks
            </div>
            <div className="font-semibold mt-0.5" style={{ color: 'var(--ink-strong)' }}>
              {pyq.maxMarks}
            </div>
          </div>
          <div>
            <div className="text-[11px] uppercase" style={{ color: 'var(--text-muted)' }}>
              Max. Time
            </div>
            <div className="font-semibold mt-0.5" style={{ color: 'var(--ink-strong)' }}>
              {pyq.maxTime}
            </div>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <div className="text-[11px] uppercase" style={{ color: 'var(--text-muted)' }}>
              Paper ID
            </div>
            <div className="font-semibold mt-0.5" style={{ color: 'var(--ink-strong)' }}>
              {pyq.paperId}
            </div>
          </div>
        </div>

        {/* Instructions */}
        <div
          className="mt-5 pt-4 border-t text-left"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div
            className="text-xs font-bold uppercase tracking-wider mb-1.5"
            style={{ color: 'var(--text-muted)' }}
          >
            Instructions
          </div>
          <ul
            className="list-disc pl-5 text-xs sm:text-[13px] space-y-1"
            style={{ color: 'var(--text-secondary)' }}
          >
            {pyq.instructions.map((ins, i) => (
              <li key={i}>{ins}</li>
            ))}
          </ul>
        </div>
      </header>

      {/* Filter Bar */}
      <div className="mb-5 flex flex-wrap items-center gap-1.5">
        {([
          ['all', 'All PYQ Questions'],
          ['shaky', 'Shaky Only'],
          ['not_started', 'Not Started'],
          ['got_it', 'Got It'],
        ] as Array<['all' | MasteryStatus, string]>).map(([val, label]) => {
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

      {/* Section 1 */}
      <div className="space-y-4">
        <div
          className="px-4 py-2.5 rounded-xl border font-bold text-sm sm:text-base"
          style={{
            backgroundColor: 'var(--bg-table-head)',
            borderColor: 'var(--bg-table-head)',
            color: 'var(--text-table-head)',
          }}
        >
          <DbmsMarkdownContent markdown={`**${pyq.section1Title}**`} className="[&_*]:text-white [&_p]:mb-0" />
        </div>
        {section1Groups.map(renderGroup)}
      </div>

      {/* Section 2 (HOT) */}
      <div className="mt-8 space-y-4">
        <div
          className="px-4 py-2.5 rounded-xl border font-bold text-sm sm:text-base"
          style={{
            backgroundColor: 'var(--bg-table-head)',
            borderColor: 'var(--bg-table-head)',
            color: 'var(--text-table-head)',
          }}
        >
          <DbmsMarkdownContent markdown={`**${pyq.section2Title}**`} className="[&_*]:text-white [&_p]:mb-0" />
        </div>
        {section2Groups.map(renderGroup)}
      </div>
    </div>
  );
}
