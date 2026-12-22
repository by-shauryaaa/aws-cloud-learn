import { useEffect, useMemo, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Eye, EyeOff, Search, X } from 'lucide-react';
import type { ServiceCategory } from '../types';

interface ServicesCheatSheetProps {
  categories: ServiceCategory[];
  totalServices: number;
  initialQuery?: string;
}

function InlineRichText({ text, pillMode = false }: { text: string; pillMode?: boolean }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        p: ({ children }) => <>{children}</>,
        strong: ({ children }) => (
          <strong className="font-semibold" style={{ color: 'var(--ink-strong)' }}>
            {children}
          </strong>
        ),
        em: ({ children }) =>
          pillMode ? (
            <em
              className="not-italic inline-block text-[0.82em] font-medium px-1.5 py-0.5 my-0.5 mr-1 rounded border"
              style={{
                backgroundColor: 'var(--badge-bg)',
                borderColor: 'var(--border-color)',
                color: 'var(--badge-text)',
              }}
            >
              {children}
            </em>
          ) : (
            <em className="italic">{children}</em>
          ),
      }}
    >
      {text}
    </ReactMarkdown>
  );
}

export function ServicesCheatSheet({
  categories,
  totalServices,
  initialQuery = '',
}: ServicesCheatSheetProps) {
  const [query, setQuery] = useState(initialQuery);
  const [selectedCat, setSelectedCat] = useState<string>('all');
  const [hidePurpose, setHidePurpose] = useState(false);
  const [revealedIds, setRevealedIds] = useState<string[]>([]);

  useEffect(() => {
    if (initialQuery) {
      setQuery(initialQuery);
      setSelectedCat('all');
    }
  }, [initialQuery]);

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleHidePurpose = () => {
    setHidePurpose((v) => !v);
    setRevealedIds([]);
  };

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    return categories
      .filter((cat) => selectedCat === 'all' || cat.id === selectedCat)
      .map((cat) => ({
        ...cat,
        services: q
          ? cat.services.filter(
              (s) =>
                s.service.toLowerCase().includes(q) ||
                s.purpose.toLowerCase().includes(q) ||
                s.clueWords.toLowerCase().includes(q) ||
                cat.title.toLowerCase().includes(q)
            )
          : cat.services,
      }))
      .filter((cat) => cat.services.length > 0);
  }, [categories, selectedCat, query]);

  const visibleCount = useMemo(
    () => filteredCategories.reduce((sum, c) => sum + c.services.length, 0),
    [filteredCategories]
  );

  return (
    <div className="space-y-5">
      {/* Study instructions note */}
      <div
        className="rounded-xl border px-4 py-3 text-xs sm:text-sm"
        style={{
          backgroundColor: 'var(--callout-note-bg)',
          borderColor: 'color-mix(in srgb, var(--callout-note-border) 45%, transparent)',
          color: 'var(--text-primary)',
        }}
      >
        <strong>How to use:</strong> Scan by category, cover the{' '}
        <strong>One-Line Purpose</strong> column with the toggle below, and test yourself using
        the <strong>Exam Clue Words</strong>. Covers all {totalServices} services across {categories.length}{' '}
        categories.
      </div>

      {/* Controls bar */}
      <div
        className="rounded-xl border p-4 space-y-3"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-color)',
        }}
      >
        <div className="flex flex-col sm:flex-row gap-3">
          <div
            className="flex-1 flex items-center gap-2 px-3 h-9 rounded-md border"
            style={{
              backgroundColor: 'var(--bg-page)',
              borderColor: 'var(--border-color)',
            }}
          >
            <Search className="w-4 h-4 shrink-0" style={{ color: 'var(--text-muted)' }} />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter services by name, purpose, or clue word (e.g. DDoS, FIFO, KMS)..."
              className="flex-1 bg-transparent outline-none text-sm"
              style={{ color: 'var(--text-primary)' }}
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="p-0.5 rounded hover:bg-black/10 dark:hover:bg-white/10 cursor-pointer"
                style={{ color: 'var(--text-muted)' }}
                aria-label="Clear service search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={toggleHidePurpose}
            className="h-9 px-3.5 rounded-md border text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer shrink-0 transition-colors"
            style={
              hidePurpose
                ? {
                    backgroundColor: 'var(--accent)',
                    borderColor: 'var(--accent)',
                    color: 'var(--accent-fg)',
                  }
                : {
                    backgroundColor: 'var(--bg-surface-alt)',
                    borderColor: 'var(--border-color)',
                    color: 'var(--text-primary)',
                  }
            }
          >
            {hidePurpose ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            {hidePurpose ? 'Show Purpose Column' : 'Hide Purpose Column'}
          </button>
        </div>

        {/* Category pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedCat('all')}
            className="px-2.5 py-1 rounded-md border text-xs font-medium cursor-pointer transition-colors"
            style={
              selectedCat === 'all'
                ? {
                    backgroundColor: 'var(--bg-table-head)',
                    borderColor: 'var(--bg-table-head)',
                    color: 'var(--text-table-head)',
                  }
                : {
                    backgroundColor: 'var(--bg-page)',
                    borderColor: 'var(--border-color)',
                    color: 'var(--text-secondary)',
                  }
            }
          >
            All ({totalServices})
          </button>
          {categories.map((cat) => {
            const active = selectedCat === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCat(cat.id)}
                className="px-2.5 py-1 rounded-md border text-xs font-medium cursor-pointer transition-colors hover:border-[var(--accent)]"
                style={
                  active
                    ? {
                        backgroundColor: 'var(--bg-table-head)',
                        borderColor: 'var(--bg-table-head)',
                        color: 'var(--text-table-head)',
                      }
                    : {
                        backgroundColor: 'var(--bg-page)',
                        borderColor: 'var(--border-color)',
                        color: 'var(--text-secondary)',
                      }
                }
              >
                {cat.number}. {cat.shortTitle}
              </button>
            );
          })}
          <span
            className="ml-auto text-xs font-mono"
            style={{ color: 'var(--text-muted)' }}
          >
            Showing {visibleCount}
          </span>
        </div>
      </div>

      {/* Category tables */}
      {filteredCategories.length === 0 ? (
        <div
          className="rounded-xl border p-12 text-center text-sm"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-color)',
            color: 'var(--text-muted)',
          }}
        >
          No services match &ldquo;{query}&rdquo;.
        </div>
      ) : (
        <div className="space-y-6">
          {filteredCategories.map((cat) => (
            <section key={cat.id}>
              <div className="flex items-center justify-between mb-2">
                <h2
                  className="text-base font-bold tracking-tight flex items-center gap-2"
                  style={{ color: 'var(--ink-strong)' }}
                >
                  <span
                    className="font-mono text-xs font-bold px-1.5 py-0.5 rounded"
                    style={{
                      backgroundColor: 'var(--accent-soft)',
                      color: 'var(--accent-text)',
                    }}
                  >
                    {cat.number}
                  </span>
                  {cat.title}
                </h2>
                <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                  {cat.services.length} services
                </span>
              </div>

              <div
                className="rounded-xl border overflow-x-auto"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-color)',
                }}
              >
                <table className="w-full border-collapse text-[0.86rem]">
                  <thead
                    style={{
                      backgroundColor: 'var(--bg-table-head)',
                      color: 'var(--text-table-head)',
                    }}
                  >
                    <tr>
                      <th className="text-left px-3.5 py-2.5 text-xs uppercase tracking-wider font-semibold w-[24%]">
                        Service
                      </th>
                      <th className="text-left px-3.5 py-2.5 text-xs uppercase tracking-wider font-semibold w-[40%]">
                        One-Line Purpose
                      </th>
                      <th className="text-left px-3.5 py-2.5 text-xs uppercase tracking-wider font-semibold">
                        Exam Clue Words
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {cat.services.map((s) => {
                      const isHidden = hidePurpose && !revealedIds.includes(s.id);
                      return (
                        <tr
                          key={s.id}
                          className="border-b last:border-b-0 odd:bg-transparent even:bg-[var(--bg-table-stripe)]"
                          style={{ borderColor: 'var(--border-subtle)' }}
                        >
                          <td className="px-3.5 py-2.5 align-top leading-snug">
                            <InlineRichText text={s.service} />
                          </td>
                          <td className="px-3.5 py-2.5 align-top leading-snug">
                            {isHidden ? (
                              <button
                                type="button"
                                onClick={() => toggleReveal(s.id)}
                                className="w-full text-left px-2.5 py-1 rounded border border-dashed text-xs font-medium cursor-pointer hover:border-[var(--accent)] transition-colors"
                                style={{
                                  backgroundColor: 'var(--bg-page)',
                                  borderColor: 'var(--border-color)',
                                  color: 'var(--text-muted)',
                                }}
                              >
                                Click to reveal purpose
                              </button>
                            ) : (
                              <div
                                onClick={() => hidePurpose && toggleReveal(s.id)}
                                className={hidePurpose ? 'cursor-pointer' : undefined}
                              >
                                <InlineRichText text={s.purpose} />
                              </div>
                            )}
                          </td>
                          <td className="px-3.5 py-2.5 align-top leading-snug">
                            <InlineRichText text={s.clueWords} pillMode />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
