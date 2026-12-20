import { useMemo, useState } from 'react';
import { AlertTriangle, ArrowRight, CheckCircle2, Eye, EyeOff } from 'lucide-react';
import type { DbmsData, DbmsProgressMap, MasteryStatus } from '../types/dbms';
import { DbmsMarkdownContent } from './DbmsMarkdownContent';
import { MasteryPill } from './MasteryPill';

interface DbmsShakyViewProps {
  data: DbmsData;
  progress: DbmsProgressMap;
  onSetStatus: (id: string, status: MasteryStatus) => void;
  onOpenTopic: (unitNumber: number, topicId: string) => void;
  onOpenQuestion: (unitNumber: number, questionId: string) => void;
  onOpenPyq: (itemId: string) => void;
}

export function DbmsShakyView({
  data,
  progress,
  onSetStatus,
  onOpenTopic,
  onOpenQuestion,
  onOpenPyq,
}: DbmsShakyViewProps) {
  const [revealedIds, setRevealedIds] = useState<Set<string>>(() => new Set());

  const shakyTopics = useMemo(
    () =>
      data.units.flatMap((u) =>
        u.topics.filter((t) => progress[t.id] === 'shaky').map((t) => ({ unit: u, topic: t }))
      ),
    [data.units, progress]
  );

  const shakyQuestions = useMemo(
    () =>
      data.units.flatMap((u) =>
        [...u.shortQuestions, ...u.longQuestions]
          .filter((q) => progress[q.id] === 'shaky')
          .map((q) => ({ unit: u, q }))
      ),
    [data.units, progress]
  );

  const shakyPyq = useMemo(
    () =>
      data.pyq.groups.flatMap((g) =>
        g.items.filter((i) => progress[i.id] === 'shaky').map((i) => ({ group: g, item: i }))
      ),
    [data.pyq.groups, progress]
  );

  const total = shakyTopics.length + shakyQuestions.length + shakyPyq.length;

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-8 py-6 sm:py-8">
      <header
        className="rounded-xl border p-5 sm:p-6 mb-6"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-color)',
        }}
      >
        <div className="flex items-center gap-2 mb-2">
          <span
            className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded border"
            style={{
              backgroundColor: 'var(--callout-trap-bg)',
              borderColor: 'var(--callout-trap-border)',
              color: 'var(--callout-trap-title)',
            }}
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            Last-Minute Revision Queue
          </span>
        </div>
        <h1 className="font-display text-[2rem] sm:text-[2.4rem] leading-tight font-medium tracking-tight" style={{ color: 'var(--ink-strong)' }}>
          Shaky Items ({total})
        </h1>
        <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
          Everything across Units 1–5 and PYQ (2025–26) marked as <strong style={{ color: 'var(--callout-trap-title)' }}>Shaky</strong>. Mark items <strong style={{ color: 'var(--aws-green)' }}>Got It</strong> to clear them from your queue.
        </p>
      </header>

      {total === 0 ? (
        <div
          className="rounded-xl border p-12 text-center"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-color)',
          }}
        >
          <CheckCircle2 className="w-10 h-10 mx-auto mb-3" style={{ color: 'var(--aws-green)' }} />
          <h2 className="text-lg font-bold" style={{ color: 'var(--ink-strong)' }}>
            Zero shaky items right now
          </h2>
          <p className="text-sm mt-1.5 max-w-md mx-auto" style={{ color: 'var(--text-muted)' }}>
            As you revise Units 1–5 or the PYQ paper, mark any tricky topic or question as{' '}
            <strong>Shaky</strong> and it will collect here for fast last-minute review.
          </p>
        </div>
      ) : (
        <div className="space-y-8">
          {shakyTopics.length > 0 && (
            <section>
              <h2 className="text-sm font-bold uppercase tracking-wider font-mono mb-3" style={{ color: 'var(--text-muted)' }}>
                Theory Topics ({shakyTopics.length})
              </h2>
              <div className="space-y-2.5">
                {shakyTopics.map(({ unit, topic }) => (
                  <div
                    key={topic.id}
                    className="rounded-xl border p-4 flex flex-wrap items-center justify-between gap-3"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      borderColor: 'var(--callout-trap-border)',
                    }}
                  >
                    <div className="min-w-0 flex-1">
                      <span className="font-mono text-xs font-bold" style={{ color: 'var(--accent-text)' }}>
                        Unit {unit.number} · Topic {topic.code}
                      </span>
                      <div className="font-semibold text-sm mt-0.5" style={{ color: 'var(--ink-strong)' }}>
                        {topic.title}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <MasteryPill status="shaky" onChange={(next) => onSetStatus(topic.id, next)} compact />
                      <button
                        type="button"
                        onClick={() => onOpenTopic(unit.number, topic.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border text-xs font-semibold cursor-pointer hover:border-[var(--accent)]"
                        style={{
                          backgroundColor: 'var(--bg-page)',
                          borderColor: 'var(--border-color)',
                          color: 'var(--text-primary)',
                        }}
                      >
                        Open <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {shakyQuestions.length > 0 && (
            <section>
              <h2 className="text-sm font-bold uppercase tracking-wider font-mono mb-3" style={{ color: 'var(--text-muted)' }}>
                Solved Question Bank ({shakyQuestions.length})
              </h2>
              <div className="space-y-3">
                {shakyQuestions.map(({ unit, q }) => {
                  const isOpen = revealedIds.has(q.id);
                  return (
                    <article
                      key={q.id}
                      className="rounded-xl border overflow-hidden"
                      style={{
                        backgroundColor: 'var(--bg-surface)',
                        borderColor: 'var(--callout-trap-border)',
                      }}
                    >
                      <div className="p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                          <div className="flex items-center gap-2">
                            <span
                              className="font-mono text-xs font-bold px-2 py-0.5 rounded"
                              style={{ backgroundColor: 'var(--bg-table-head)', color: 'var(--text-table-head)' }}
                            >
                              U{unit.number} · {q.section === 'A' ? 'SA' : 'LA'} {q.numberLabel}
                            </span>
                            {q.topicTag && (
                              <span className="font-mono text-[11px] font-semibold" style={{ color: 'var(--accent-text)' }}>
                                {q.topicTag}
                              </span>
                            )}
                          </div>
                          <MasteryPill status="shaky" onChange={(next) => onSetStatus(q.id, next)} compact />
                        </div>
                        <div className="font-semibold text-sm [&_.doc-prose_p]:mb-0" style={{ color: 'var(--ink-strong)' }}>
                          <DbmsMarkdownContent markdown={q.question} />
                        </div>
                        <div className="mt-3 flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => toggleReveal(q.id)}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border text-xs font-semibold cursor-pointer"
                            style={{
                              backgroundColor: 'var(--accent)',
                              borderColor: 'var(--accent)',
                              color: 'var(--accent-fg)',
                            }}
                          >
                            {isOpen ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                            {isOpen ? 'Hide Answer' : 'Reveal Answer'}
                          </button>
                          <button
                            type="button"
                            onClick={() => onOpenQuestion(unit.number, q.id)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border text-xs font-medium cursor-pointer hover:border-[var(--accent)]"
                            style={{
                              backgroundColor: 'var(--bg-page)',
                              borderColor: 'var(--border-color)',
                              color: 'var(--text-secondary)',
                            }}
                          >
                            Jump to Unit {unit.number} <ArrowRight className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                      {isOpen && (
                        <div
                          className="px-4 py-3.5 border-t"
                          style={{ backgroundColor: 'var(--bg-surface-alt)', borderColor: 'var(--border-subtle)' }}
                        >
                          <DbmsMarkdownContent markdown={q.answerMarkdown} />
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {shakyPyq.length > 0 && (
            <section>
              <h2 className="text-sm font-bold uppercase tracking-wider font-mono mb-3" style={{ color: 'var(--text-muted)' }}>
                PYQ (2025–26) ({shakyPyq.length})
              </h2>
              <div className="space-y-2.5">
                {shakyPyq.map(({ group, item }) => (
                  <div
                    key={item.id}
                    className="rounded-xl border p-4 flex flex-wrap items-center justify-between gap-3"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      borderColor: 'var(--callout-trap-border)',
                    }}
                  >
                    <div className="min-w-0 flex-1">
                      <span className="font-mono text-xs font-bold" style={{ color: 'var(--accent-text)' }}>
                        {group.label.replace('.', '')}({item.part.replace(')', '')}) · {item.marks}
                      </span>
                      <p className="text-xs line-clamp-2 mt-0.5" style={{ color: 'var(--text-primary)' }}>
                        {item.plainText}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <MasteryPill status="shaky" onChange={(next) => onSetStatus(item.id, next)} compact />
                      <button
                        type="button"
                        onClick={() => onOpenPyq(item.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border text-xs font-semibold cursor-pointer hover:border-[var(--accent)]"
                        style={{
                          backgroundColor: 'var(--bg-page)',
                          borderColor: 'var(--border-color)',
                          color: 'var(--text-primary)',
                        }}
                      >
                        Open PYQ <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
