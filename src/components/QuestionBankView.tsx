import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Bookmark,
  CheckCircle2,
  Eye,
  EyeOff,
  Search,
  Play,
  Info,
} from 'lucide-react';
import type { AwsCourseConfig } from '../data/awsCourses';
import type { ActiveRoute } from './Sidebar';

interface QuestionBankViewProps {
  course: AwsCourseConfig;
  bookmarks: number[];
  initialFilter?: 'all' | 'bookmarked' | 'corrected';
  focusQuestionId?: number;
  onToggleBookmark: (id: number) => void;
  onNavigate: (route: ActiveRoute) => void;
}

const PAGE_SIZE = 25;

export function QuestionBankView({
  course,
  bookmarks,
  initialFilter = 'all',
  focusQuestionId,
  onToggleBookmark,
  onNavigate,
}: QuestionBankViewProps) {
  const { questions, explanations, partRanges, searchPlaceholder, cautionsBadgeLabel, multiSelectLabel, cautionsPillLabel } = course;
  const [search, setSearch] = useState(focusQuestionId ? `Q${focusQuestionId}` : '');
  const [range, setRange] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<'all' | 'single' | 'multi' | 'bookmarked' | 'corrected'>(
    initialFilter
  );
  const [showAllAnswers, setShowAllAnswers] = useState(false);
  const [revealedMap, setRevealedMap] = useState<Record<number, boolean>>(
    focusQuestionId ? { [focusQuestionId]: true } : {}
  );
  const [page, setPage] = useState(1);

  useEffect(() => {
    setTypeFilter(initialFilter);
    setPage(1);
  }, [initialFilter]);

  useEffect(() => {
    if (focusQuestionId) {
      setSearch(`Q${focusQuestionId}`);
      setRange('all');
      setRevealedMap((prev) => ({ ...prev, [focusQuestionId]: true }));
      setPage(1);
    }
  }, [focusQuestionId]);

  const bookmarkSet = useMemo(() => new Set(bookmarks), [bookmarks]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const exactMatch = q.match(/^q#?(\d{1,3})$/) || q.match(/^(\d{1,3})$/);
    const exactId = exactMatch ? parseInt(exactMatch[1], 10) : null;

    return questions.filter((item) => {
      if (range !== 'all' && item.part !== range) return false;
      if (typeFilter === 'single' && item.multiSelect) return false;
      if (typeFilter === 'multi' && !item.multiSelect) return false;
      if (typeFilter === 'bookmarked' && !bookmarkSet.has(item.id)) return false;
      if (typeFilter === 'corrected' && !item.correction) return false;

      if (!q) return true;
      if (exactId !== null && item.id === exactId) return true;
      if (item.prompt.toLowerCase().includes(q)) return true;
      if (item.options.some((o) => o.text.toLowerCase().includes(q))) return true;
      if (item.correction?.explanation.toLowerCase().includes(q)) return true;
      if (item.pdfNote?.toLowerCase().includes(q)) return true;
      if (explanations[item.id]?.toLowerCase().includes(q)) return true;
      return false;
    });
  }, [questions, explanations, range, typeFilter, search, bookmarkSet]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const toggleReveal = (id: number) => {
    setRevealedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="w-full max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
        <div>
          <h1 className="font-display text-[2rem] sm:text-[2.4rem] leading-tight font-medium tracking-tight">
            {typeFilter === 'bookmarked'
              ? 'Bookmarked Questions'
              : `Full Searchable Question Bank (${questions.length} Qs)`}
          </h1>
          <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
            All {questions.length} practice items for {course.code} with instant explanations
            {course.studyGuide.corrections.length > 0
              ? ` and ${course.studyGuide.corrections.length} flagged notes.`
              : '.'}
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            onNavigate({
              view: 'quiz',
              initialRange:
                typeFilter === 'bookmarked'
                  ? 'bookmarked'
                  : typeFilter === 'corrected'
                    ? 'corrected'
                    : range,
            })
          }
          className="inline-flex items-center gap-2 px-4 py-2 rounded text-xs font-bold cursor-pointer shrink-0"
          style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-fg)' }}
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          Quiz This Filter
        </button>
      </div>

      {/* Filter Bar */}
      <div
        className="rounded-md border p-4 mb-5 space-y-3"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-color)',
        }}
      >
        <div className="flex flex-col sm:flex-row gap-3">
          <div
            className="flex-1 flex items-center gap-2 px-3 h-9 rounded border"
            style={{
              backgroundColor: 'var(--bg-page)',
              borderColor: 'var(--border-color)',
            }}
          >
            <Search className="w-4 h-4 shrink-0" style={{ color: 'var(--text-muted)' }} />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder={searchPlaceholder}
              className="flex-1 bg-transparent outline-none text-sm"
              style={{ color: 'var(--text-primary)' }}
            />
            {search && (
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setPage(1);
                }}
                className="text-xs hover:underline cursor-pointer"
                style={{ color: 'var(--text-muted)' }}
              >
                Clear
              </button>
            )}
          </div>

          <select
            value={range}
            onChange={(e) => {
              setRange(e.target.value);
              setPage(1);
            }}
            className="h-9 px-3 rounded border text-xs font-medium cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-page)',
              borderColor: 'var(--border-color)',
              color: 'var(--text-primary)',
            }}
            aria-label="Filter by question range"
          >
            <option value="all">All Ranges (1–{questions.length})</option>
            {partRanges.map((r) => (
              <option key={r.value} value={r.value}>
                {r.label}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => setShowAllAnswers((v) => !v)}
            className="h-9 px-3 rounded border text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer hover:border-[var(--accent)] shrink-0"
            style={{
              backgroundColor: showAllAnswers ? 'var(--bg-table-head)' : 'var(--bg-page)',
              borderColor: showAllAnswers ? 'var(--bg-table-head)' : 'var(--border-color)',
              color: showAllAnswers ? 'var(--text-table-head)' : 'var(--text-primary)',
            }}
          >
            {showAllAnswers ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            {showAllAnswers ? 'Hide All Answers' : 'Reveal All Answers'}
          </button>
        </div>

        {/* Filter pills */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'all' as const, label: `All (${questions.length})` },
              { id: 'single' as const, label: 'Single Choice' },
              { id: 'multi' as const, label: multiSelectLabel },
              { id: 'bookmarked' as const, label: `Bookmarked (${bookmarks.length})` },
              { id: 'corrected' as const, label: cautionsPillLabel },
            ].map((pill) => {
              const active = typeFilter === pill.id;
              return (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => {
                    setTypeFilter(pill.id);
                    setPage(1);
                  }}
                  className="px-2.5 py-1 rounded text-xs font-medium border cursor-pointer transition-colors"
                  style={
                    active
                      ? { backgroundColor: 'var(--bg-table-head)', borderColor: 'var(--bg-table-head)', color: 'var(--text-table-head)' }
                      : {
                          backgroundColor: 'var(--bg-page)',
                          borderColor: 'var(--border-color)',
                          color: 'var(--text-secondary)',
                        }
                  }
                >
                  {pill.label}
                </button>
              );
            })}
          </div>
          <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
            {filtered.length} result{filtered.length === 1 ? '' : 's'}
          </span>
        </div>
      </div>

      {/* Question List */}
      {pageItems.length === 0 ? (
        <div
          className="rounded-md border p-12 text-center"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-color)',
          }}
        >
          <p className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
            {typeFilter === 'bookmarked' && bookmarks.length === 0
              ? 'No bookmarked questions yet. Click the bookmark icon on any question in Quiz Mode or the Question Bank to save it for review.'
              : 'No questions match your current filters.'}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {pageItems.map((q) => {
            const isRevealed = showAllAnswers || !!revealedMap[q.id];
            const isBookmarked = bookmarkSet.has(q.id);
            return (
              <div
                key={q.id}
                className="rounded-xl border p-4 sm:p-5"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: q.correction ? 'var(--callout-trap-border)' : 'var(--border-color)',
                }}
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-3 mb-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="font-mono text-xs font-bold px-2 py-0.5 rounded"
                      style={{ backgroundColor: 'var(--bg-table-head)', color: 'var(--text-table-head)' }}
                    >
                      Q{q.id}
                    </span>
                    <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                      {q.part} · {q.sourcePdf}
                    </span>
                    {q.multiSelect && (
                      <span
                        className="text-xs font-semibold px-2 py-0.5 rounded"
                        style={{
                          backgroundColor: 'var(--callout-note-bg)',
                          color: 'var(--callout-note-title)',
                        }}
                      >
                        Choose {q.selectCount}
                      </span>
                    )}
                    {q.correction && (
                      <span
                        className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded"
                        style={{
                          backgroundColor: 'var(--callout-trap-bg)',
                          color: 'var(--callout-trap-title)',
                        }}
                      >
                        <AlertTriangle className="w-3 h-3" />
                        {cautionsBadgeLabel}
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleBookmark(q.id)}
                    className="p-1.5 rounded border cursor-pointer shrink-0 transition-colors"
                    style={{
                      backgroundColor: isBookmarked ? 'var(--callout-trap-bg)' : 'var(--bg-page)',
                      borderColor: isBookmarked ? 'var(--accent)' : 'var(--border-color)',
                      color: isBookmarked ? 'var(--accent)' : 'var(--text-muted)',
                    }}
                    title={isBookmarked ? 'Remove bookmark' : 'Bookmark for review'}
                    aria-label={isBookmarked ? `Remove bookmark for Q${q.id}` : `Bookmark Q${q.id}`}
                  >
                    <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
                  </button>
                </div>

                {/* Prompt */}
                <p className="text-[0.95rem] font-medium leading-relaxed mb-3">{q.prompt}</p>

                {/* Options */}
                <ul className="space-y-1.5 mb-3">
                  {q.options.map((opt) => {
                    const isCorrect = isRevealed && q.correctAnswer.includes(opt.label);
                    return (
                      <li
                        key={opt.label}
                        className="flex items-start gap-2.5 px-3 py-2 rounded border text-sm"
                        style={{
                          backgroundColor: isCorrect ? 'var(--success-bg)' : 'var(--bg-page)',
                          borderColor: isCorrect ? 'var(--success-border)' : 'var(--border-subtle)',
                        }}
                      >
                        <span
                          className="font-mono font-bold text-xs mt-0.5 w-5 h-5 rounded inline-flex items-center justify-center shrink-0"
                          style={{
                            backgroundColor: isCorrect ? 'var(--aws-green)' : 'var(--badge-bg)',
                            color: isCorrect ? '#FFFFFF' : 'var(--badge-text)',
                          }}
                        >
                          {opt.label}
                        </span>
                        <span className="flex-1 leading-snug">{opt.text}</span>
                        {isCorrect && (
                          <CheckCircle2
                            className="w-4 h-4 shrink-0 mt-0.5"
                            style={{ color: 'var(--aws-green)' }}
                          />
                        )}
                      </li>
                    );
                  })}
                </ul>

                {/* Answer toggle */}
                <div className="flex items-center justify-between gap-2 pt-2 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
                  <button
                    type="button"
                    onClick={() => toggleReveal(q.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer hover:underline"
                    style={{ color: isRevealed ? 'var(--text-secondary)' : 'var(--accent-text)' }}
                  >
                    {isRevealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    {isRevealed ? 'Hide answer' : 'Show answer'}
                  </button>
                  {isRevealed && (
                    <span className="text-xs font-mono font-bold" style={{ color: 'var(--aws-green)' }}>
                      Answer: {q.correctAnswer.join(', ')}
                      {q.correction && (
                        <span className="ml-2 font-normal" style={{ color: 'var(--text-muted)' }}>
                          (PDF raw: {q.correction.rawPdfKey})
                        </span>
                      )}
                    </span>
                  )}
                </div>

                {/* Correction / Note box */}
                {isRevealed && q.correction && (
                  <div
                    className="mt-3 rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed"
                    style={{
                      backgroundColor: 'var(--callout-trap-bg)',
                      borderColor: 'color-mix(in srgb, var(--callout-trap-border) 45%, transparent)',
                    }}
                  >
                    <div className="font-bold mb-0.5" style={{ color: 'var(--callout-trap-title)' }}>
                      {cautionsBadgeLabel} — {q.correction.officialLabel}
                    </div>
                    <div>{q.correction.explanation}</div>
                  </div>
                )}

                {isRevealed && explanations[q.id] && (
                  <div
                    className="mt-3 rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line"
                    style={{
                      backgroundColor: 'var(--callout-note-bg)',
                      borderColor: 'color-mix(in srgb, var(--callout-note-border) 45%, transparent)',
                    }}
                  >
                    <strong style={{ color: 'var(--callout-note-title)' }}>Explanation:</strong>{' '}
                    {explanations[q.id]}
                  </div>
                )}

                {isRevealed && q.pdfNote && (
                  <div
                    className="mt-3 rounded-xl border px-3.5 py-2.5 text-xs flex items-start gap-2"
                    style={{
                      backgroundColor: 'var(--callout-note-bg)',
                      borderColor: 'color-mix(in srgb, var(--callout-note-border) 45%, transparent)',
                    }}
                  >
                    <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    <span>{q.pdfNote}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-6 flex items-center justify-between gap-3 text-xs">
          <button
            type="button"
            disabled={safePage === 1}
            onClick={() => {
              setPage((p) => Math.max(1, p - 1));
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="px-3.5 py-2 rounded border font-semibold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-color)',
            }}
          >
            ← Previous Page
          </button>
          <span className="font-mono" style={{ color: 'var(--text-secondary)' }}>
            Page {safePage} of {totalPages}
          </span>
          <button
            type="button"
            disabled={safePage === totalPages}
            onClick={() => {
              setPage((p) => Math.min(totalPages, p + 1));
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="px-3.5 py-2 rounded border font-semibold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-color)',
            }}
          >
            Next Page →
          </button>
        </div>
      )}
    </div>
  );
}
