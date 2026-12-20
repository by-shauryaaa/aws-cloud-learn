import { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, FileText, HelpCircle, Search, X } from 'lucide-react';
import type { DbmsData } from '../types/dbms';
import type { DbmsRoute } from './DbmsSidebar';

interface DbmsSearchModalProps {
  open: boolean;
  data: DbmsData;
  onClose: () => void;
  onNavigate: (route: DbmsRoute) => void;
}

function getSnippet(text: string, query: string, maxLen = 125): string {
  const lower = text.toLowerCase();
  const idx = lower.indexOf(query.toLowerCase());
  if (idx === -1) return text.slice(0, maxLen) + (text.length > maxLen ? '…' : '');
  const start = Math.max(0, idx - 35);
  const end = Math.min(text.length, idx + query.length + 75);
  return (start > 0 ? '…' : '') + text.slice(start, end) + (end < text.length ? '…' : '');
}

function Highlight({ text, query }: { text: string; query: string }) {
  if (!query.trim()) return <>{text}</>;
  const escaped = query.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = text.split(new RegExp(`(${escaped})`, 'gi'));
  return (
    <>
      {parts.map((part, i) =>
        part.toLowerCase() === query.trim().toLowerCase() ? (
          <mark
            key={i}
            className="rounded px-0.5 font-semibold"
            style={{ backgroundColor: 'rgba(255, 153, 0, 0.25)', color: 'inherit' }}
          >
            {part}
          </mark>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
}

export function DbmsSearchModal({ open, data, onClose, onNavigate }: DbmsSearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 10);
    } else {
      setQuery('');
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return { topics: [], questions: [], pyqItems: [] };

    const topics = data.units
      .flatMap((u) => u.topics.map((t) => ({ unit: u, topic: t })))
      .filter(({ topic }) => topic.plainText.toLowerCase().includes(q))
      .slice(0, 10);

    const questions = data.units
      .flatMap((u) =>
        [...u.shortQuestions, ...u.longQuestions].map((item) => ({ unit: u, item }))
      )
      .filter(({ item }) => item.plainText.toLowerCase().includes(q))
      .slice(0, 14);

    const pyqItems = data.pyq.groups
      .flatMap((g) => g.items.map((item) => ({ group: g, item })))
      .filter(({ item }) => item.plainText.toLowerCase().includes(q))
      .slice(0, 8);

    return { topics, questions, pyqItems };
  }, [query, data]);

  if (!open) return null;
  const trimmed = query.trim();

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[8vh] px-4">
      <div className="fixed inset-0 bg-black/55" onClick={onClose} aria-hidden="true" />
      <div
        className="relative z-10 w-full max-w-2xl rounded-md border shadow-2xl overflow-hidden flex flex-col max-h-[78vh]"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-color)',
        }}
      >
        <div
          className="flex items-center gap-3 px-4 py-3 border-b"
          style={{ borderColor: 'var(--border-color)' }}
        >
          <Search className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search DBMS topics, BCNF, 2PL, ARIES, triggers, or PYQ..."
            className="flex-1 bg-transparent outline-none text-sm"
            style={{ color: 'var(--text-primary)' }}
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-xs px-1.5 py-0.5 rounded hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
              style={{ color: 'var(--text-muted)' }}
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
            style={{ color: 'var(--text-muted)' }}
            aria-label="Close search"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-4">
          {!trimmed ? (
            <div className="py-8 text-center">
              <p className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                Search across {data.counts.topics} DBMS topics, {data.counts.totalQuestions} solved questions, and the 2025–26 PYQ
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {['BCNF', 'Canonical Cover', '2PL', 'ARIES', 'Trigger', 'Heath', 'Lossless'].map(
                  (s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setQuery(s)}
                      className="text-xs font-mono px-2.5 py-1 rounded border cursor-pointer hover:border-[var(--accent)]"
                      style={{
                        backgroundColor: 'var(--bg-page)',
                        borderColor: 'var(--border-color)',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {s}
                    </button>
                  )
                )}
              </div>
            </div>
          ) : results.topics.length === 0 &&
            results.questions.length === 0 &&
            results.pyqItems.length === 0 ? (
            <div className="py-10 text-center text-sm" style={{ color: 'var(--text-muted)' }}>
              No DBMS matches found for &ldquo;{trimmed}&rdquo;.
            </div>
          ) : (
            <>
              {results.topics.length > 0 && (
                <div>
                  <div
                    className="px-2 mb-1.5 text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    <BookOpen className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
                    Theory Topics ({results.topics.length})
                  </div>
                  <div className="space-y-1">
                    {results.topics.map(({ unit, topic }) => (
                      <button
                        key={topic.id}
                        type="button"
                        onClick={() => {
                          onNavigate({
                            view: 'unit',
                            unitNumber: unit.number,
                            tab: 'theory',
                            focusId: topic.id,
                          });
                          onClose();
                        }}
                        className="w-full text-left px-3 py-2 rounded border border-transparent hover:border-[var(--accent)] cursor-pointer transition-colors"
                        style={{ backgroundColor: 'var(--bg-page)' }}
                      >
                        <div className="flex items-center gap-2 mb-0.5">
                          <span
                            className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded"
                            style={{ backgroundColor: 'var(--bg-table-head)', color: 'var(--text-table-head)' }}
                          >
                            {topic.code}
                          </span>
                          <span className="text-sm font-semibold" style={{ color: 'var(--ink-strong)' }}>
                            <Highlight text={topic.title} query={trimmed} />
                          </span>
                        </div>
                        <p className="text-xs line-clamp-2" style={{ color: 'var(--text-secondary)' }}>
                          <Highlight text={getSnippet(topic.plainText, trimmed)} query={trimmed} />
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.questions.length > 0 && (
                <div>
                  <div
                    className="px-2 mb-1.5 text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    Solved Question Bank ({results.questions.length})
                  </div>
                  <div className="space-y-1">
                    {results.questions.map(({ unit, item }) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          onNavigate({
                            view: 'unit',
                            unitNumber: unit.number,
                            tab: 'qbank',
                            focusId: item.id,
                          });
                          onClose();
                        }}
                        className="w-full text-left px-3 py-2 rounded border border-transparent hover:border-[var(--accent)] cursor-pointer transition-colors"
                        style={{ backgroundColor: 'var(--bg-page)' }}
                      >
                        <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                          <span
                            className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded"
                            style={{ backgroundColor: 'var(--badge-bg)', color: 'var(--badge-text)' }}
                          >
                            U{unit.number} · {item.section === 'A' ? 'SA' : 'LA'} {item.numberLabel}
                          </span>
                          {item.topicTag && (
                            <span className="font-mono text-[10px]" style={{ color: 'var(--accent-text)' }}>
                              {item.topicTag}
                            </span>
                          )}
                        </div>
                        <p className="text-xs line-clamp-2" style={{ color: 'var(--text-primary)' }}>
                          <Highlight text={getSnippet(item.plainText, trimmed)} query={trimmed} />
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.pyqItems.length > 0 && (
                <div>
                  <div
                    className="px-2 mb-1.5 text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    <FileText className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
                    PYQ 2025–26 ({results.pyqItems.length})
                  </div>
                  <div className="space-y-1">
                    {results.pyqItems.map(({ group, item }) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          onNavigate({ view: 'pyq', focusId: item.id });
                          onClose();
                        }}
                        className="w-full text-left px-3 py-2 rounded border border-transparent hover:border-[var(--accent)] cursor-pointer transition-colors"
                        style={{ backgroundColor: 'var(--bg-page)' }}
                      >
                        <div className="flex items-center gap-2 mb-0.5">
                          <span
                            className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded"
                            style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent-text)' }}
                          >
                            {group.label.replace('.', '')}({item.part.replace(')', '')})
                          </span>
                          <span className="font-mono text-[10px]" style={{ color: 'var(--text-muted)' }}>
                            {item.marks}
                          </span>
                        </div>
                        <p className="text-xs line-clamp-2" style={{ color: 'var(--text-primary)' }}>
                          <Highlight text={getSnippet(item.plainText, trimmed)} query={trimmed} />
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        <div
          className="px-4 py-2 border-t text-[11px] flex items-center justify-between"
          style={{
            backgroundColor: 'var(--bg-surface-alt)',
            borderColor: 'var(--border-color)',
            color: 'var(--text-muted)',
          }}
        >
          <span>Press Esc to close</span>
          <span className="font-mono">Ctrl+K or /</span>
        </div>
      </div>
    </div>
  );
}
