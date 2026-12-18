import { useEffect, useMemo, useRef, useState } from 'react';
import { AlertTriangle, BookOpen, FileQuestion, Layers, Search, X } from 'lucide-react';
import type { PracticeQuestion, ServiceCategory, StudyBlock } from '../types';
import type { ActiveRoute } from './Sidebar';

interface GlobalSearchModalProps {
  open: boolean;
  blocks: StudyBlock[];
  questions: PracticeQuestion[];
  serviceCategories: ServiceCategory[];
  onClose: () => void;
  onNavigate: (route: ActiveRoute) => void;
}

function getSnippet(text: string, query: string, maxLen = 130): string {
  const lower = text.toLowerCase();
  const qLower = query.toLowerCase();
  const idx = lower.indexOf(qLower);
  if (idx === -1) return text.slice(0, maxLen) + (text.length > maxLen ? '...' : '');
  const start = Math.max(0, idx - 40);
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
            style={{ backgroundColor: 'rgba(42, 111, 104, 0.22)', color: 'inherit' }}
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

export function GlobalSearchModal({
  open,
  blocks,
  questions,
  serviceCategories,
  onClose,
  onNavigate,
}: GlobalSearchModalProps) {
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
    if (!q) return { serviceHits: [], blockHits: [], questionHits: [], totalQuestions: 0 };

    // Support direct Q# search like "q29" or "29"
    const qNumMatch = q.match(/^q?#?(\d{1,3})$/);
    const exactQNum = qNumMatch ? parseInt(qNumMatch[1], 10) : null;

    const serviceHits = serviceCategories
      .flatMap((cat) =>
        cat.services.map((s) => ({
          ...s,
          catTitle: `${cat.number}. ${cat.shortTitle}`,
          cleanName: s.service.replace(/[*_`]/g, ''),
          cleanPurpose: s.purpose.replace(/[*_`]/g, ''),
          cleanClues: s.clueWords.replace(/[*_`]/g, ''),
        }))
      )
      .filter(
        (s) =>
          s.cleanName.toLowerCase().includes(q) ||
          s.cleanPurpose.toLowerCase().includes(q) ||
          s.cleanClues.toLowerCase().includes(q)
      )
      .slice(0, 8);

    const blockHits = blocks
      .filter(
        (b) =>
          b.title.toLowerCase().includes(q) ||
          b.code.toLowerCase().includes(q) ||
          b.plainText.toLowerCase().includes(q)
      )
      .slice(0, 8);

    const matchedQuestions = questions.filter((item) => {
      if (exactQNum !== null && item.id === exactQNum) return true;
      if (`q${item.id}` === q) return true;
      if (item.prompt.toLowerCase().includes(q)) return true;
      if (item.options.some((o) => o.text.toLowerCase().includes(q))) return true;
      if (item.correction?.explanation.toLowerCase().includes(q)) return true;
      return false;
    });

    return {
      serviceHits,
      blockHits,
      questionHits: matchedQuestions.slice(0, 15),
      totalQuestions: matchedQuestions.length,
    };
  }, [query, blocks, questions, serviceCategories]);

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
        {/* Search Input */}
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
            placeholder="Search services (GuardDuty, S3, KMS), concepts, or Q# (e.g. Q29, Q170)..."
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

        {/* Results */}
        <div className="flex-1 overflow-y-auto p-3 space-y-4">
          {!trimmed ? (
            <div className="py-8 text-center">
              <p className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                Instant search across all 21 study sections and 450 practice questions
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {['GuardDuty', 'Shared Responsibility', 'Snowball', 'Q29', 'Q170', 'Reserved Instances'].map(
                  (suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => setQuery(suggestion)}
                      className="text-xs font-mono px-2.5 py-1 rounded border cursor-pointer hover:border-[var(--accent)]"
                      style={{
                        backgroundColor: 'var(--bg-page)',
                        borderColor: 'var(--border-color)',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {suggestion}
                    </button>
                  )
                )}
              </div>
            </div>
          ) : results.serviceHits.length === 0 && results.blockHits.length === 0 && results.questionHits.length === 0 ? (
            <div className="py-10 text-center text-sm" style={{ color: 'var(--text-muted)' }}>
              No matches found for &ldquo;{trimmed}&rdquo;.
            </div>
          ) : (
            <>
              {results.serviceHits.length > 0 && (
                <div>
                  <div
                    className="px-2 mb-1.5 text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    <Layers className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
                    Services Cheat Sheet ({results.serviceHits.length})
                  </div>
                  <div className="space-y-1">
                    {results.serviceHits.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => {
                          onNavigate({
                            view: 'cheatsheet',
                            tab: 'services',
                            serviceQuery: trimmed,
                          });
                          onClose();
                        }}
                        className="w-full text-left px-3 py-2 rounded border border-transparent hover:border-[var(--accent)] cursor-pointer transition-colors"
                        style={{ backgroundColor: 'var(--bg-page)' }}
                      >
                        <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                          <span className="text-sm font-semibold" style={{ color: 'var(--ink-strong)' }}>
                            <Highlight text={s.cleanName} query={trimmed} />
                          </span>
                          <span
                            className="font-mono text-[10px] px-1.5 py-0.5 rounded"
                            style={{ backgroundColor: 'var(--badge-bg)', color: 'var(--text-secondary)' }}
                          >
                            {s.catTitle}
                          </span>
                        </div>
                        <p className="text-xs line-clamp-1" style={{ color: 'var(--text-secondary)' }}>
                          <Highlight text={s.cleanPurpose} query={trimmed} />
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.blockHits.length > 0 && (
                <div>
                  <div
                    className="px-2 mb-1.5 text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    Study Guide ({results.blockHits.length})
                  </div>
                  <div className="space-y-1">
                    {results.blockHits.map((b) => (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => {
                          onNavigate({ view: 'block', blockId: b.id });
                          onClose();
                        }}
                        className="w-full text-left px-3 py-2.5 rounded border border-transparent hover:border-[var(--accent)] cursor-pointer transition-colors"
                        style={{ backgroundColor: 'var(--bg-page)' }}
                      >
                        <div className="flex items-center gap-2 mb-0.5">
                          <span
                            className="font-mono text-[11px] font-semibold px-1.5 py-0.5 rounded"
                            style={{ backgroundColor: 'var(--bg-table-head)', color: 'var(--text-table-head)' }}
                          >
                            {b.code}
                          </span>
                          <span className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                            <Highlight text={b.title} query={trimmed} />
                          </span>
                        </div>
                        <p className="text-xs line-clamp-2" style={{ color: 'var(--text-secondary)' }}>
                          <Highlight text={getSnippet(b.plainText, trimmed)} query={trimmed} />
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.questionHits.length > 0 && (
                <div>
                  <div
                    className="px-2 mb-1.5 text-[11px] font-bold uppercase tracking-wider flex items-center justify-between"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    <span className="flex items-center gap-1.5">
                      <FileQuestion className="w-3.5 h-3.5" />
                      Practice Questions (showing {results.questionHits.length} of {results.totalQuestions})
                    </span>
                  </div>
                  <div className="space-y-1">
                    {results.questionHits.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          onNavigate({ view: 'bank', focusQuestionId: item.id, filter: 'all' });
                          onClose();
                        }}
                        className="w-full text-left px-3 py-2.5 rounded border border-transparent hover:border-[var(--accent)] cursor-pointer transition-colors"
                        style={{ backgroundColor: 'var(--bg-page)' }}
                      >
                        <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                          <span
                            className="font-mono text-[11px] font-semibold px-1.5 py-0.5 rounded"
                            style={{ backgroundColor: 'var(--badge-bg)', color: 'var(--badge-text)' }}
                          >
                            Q{item.id}
                          </span>
                          <span className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
                            Range {item.part}
                          </span>
                          {item.multiSelect && (
                            <span
                              className="text-[10px] font-semibold px-1.5 py-0.5 rounded"
                              style={{ backgroundColor: 'var(--callout-note-bg)', color: 'var(--callout-note-title)' }}
                            >
                              Choose {item.selectCount}
                            </span>
                          )}
                          {item.correction && (
                            <span
                              className="inline-flex items-center gap-1 text-[10px] font-semibold px-1.5 py-0.5 rounded"
                              style={{ backgroundColor: 'var(--callout-trap-bg)', color: 'var(--callout-trap-title)' }}
                            >
                              <AlertTriangle className="w-3 h-3" />
                              Corrected Key
                            </span>
                          )}
                        </div>
                        <p className="text-xs line-clamp-2" style={{ color: 'var(--text-primary)' }}>
                          <Highlight text={item.prompt} query={trimmed} />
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
