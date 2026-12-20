import { ChevronDown, ChevronUp, Eye, EyeOff } from 'lucide-react';
import type { DbmsQuestion, MasteryStatus } from '../types/dbms';
import { DbmsMarkdownContent } from './DbmsMarkdownContent';
import { MasteryBadge, MasteryPill } from './MasteryPill';

interface DbmsQuestionCardProps {
  q: DbmsQuestion;
  status: MasteryStatus;
  open: boolean;
  focused?: boolean;
  onToggle: () => void;
  onSetStatus: (status: MasteryStatus) => void;
  onOpenTopic?: (code: string) => void;
}

export function DbmsQuestionCard({
  q,
  status,
  open,
  focused = false,
  onToggle,
  onSetStatus,
  onOpenTopic,
}: DbmsQuestionCardProps) {
  const codes = q.topicTag.match(/\d+\.\d+/g) ?? [];
  return (
    <article
      id={`dbms-item-${q.id}`}
      className="ui-card overflow-hidden scroll-mt-24"
      style={{
        borderColor: focused ? 'var(--subject)' : status === 'shaky' ? 'var(--warn)' : undefined,
        boxShadow: focused ? '0 0 0 3px var(--subject-soft)' : undefined,
      }}
    >
      <div className="p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="ui-tile-tag font-mono text-xs" style={{ background: 'var(--badge-bg)' }}>
              {q.section === 'A' ? 'Short answer' : 'Long answer'} · {q.numberLabel}
            </span>
            {codes.map((code) =>
              onOpenTopic ? (
                <button
                  key={code}
                  type="button"
                  onClick={() => onOpenTopic(code)}
                  className="ui-tile-tag text-xs hover:underline"
                  style={{ background: 'var(--subject-soft)' }}
                  title={`Open topic ${code}`}
                >
                  Topic {code}
                </button>
              ) : (
                <span key={code} className="ui-tile-tag text-xs" style={{ background: 'var(--subject-soft)' }}>
                  Topic {code}
                </span>
              )
            )}
          </div>
          <MasteryBadge status={status} />
        </div>

        <div
          className="font-semibold [&_.doc-prose]:text-[calc(1.02rem*var(--reading-scale))] [&_.doc-prose_p]:mb-0"
          style={{ color: 'var(--ink-strong)' }}
        >
          <DbmsMarkdownContent markdown={q.question} />
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onToggle}
            className={`ui-btn ui-btn-sm ${open ? '' : 'ui-btn-primary'}`}
            aria-expanded={open}
            aria-controls={`dbms-ans-${q.id}`}
          >
            {open ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            {open ? 'Hide answer' : 'Reveal answer'}
            {open ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
          {!open && (
            <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
              Try answering on paper first
            </span>
          )}
        </div>
      </div>

      {open && (
        <div
          id={`dbms-ans-${q.id}`}
          className="px-4 sm:px-5 py-4 border-t"
          style={{ backgroundColor: 'var(--bg-surface-alt)', borderColor: 'var(--border-subtle)' }}
        >
          <div className="ui-eyebrow mb-2">Model answer</div>
          <DbmsMarkdownContent markdown={q.answerMarkdown} />
          <div
            className="mt-4 pt-4 border-t flex flex-wrap items-center justify-between gap-3"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
              How close was your answer?
            </span>
            <MasteryPill status={status} onChange={onSetStatus} compact />
          </div>
        </div>
      )}
    </article>
  );
}
