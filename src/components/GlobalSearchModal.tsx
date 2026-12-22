import { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, BookOpen, FileQuestion, Layers } from 'lucide-react';
import type { PracticeQuestion, ServiceCategory, StudyBlock } from '../types';
import type { ActiveRoute } from './Sidebar';
import { Dialog } from './ui/Dialog';
import { Highlight, ResultButton, ResultGroup, SearchFooter, SearchInput, SearchTabs, getSnippet } from './ui/SearchParts';

interface GlobalSearchModalProps {
  open: boolean;
  blocks: StudyBlock[];
  questions: PracticeQuestion[];
  serviceCategories: ServiceCategory[];
  searchPlaceholder?: string;
  dialogLabel?: string;
  onClose: () => void;
  onNavigate: (route: ActiveRoute) => void;
}

type Tab = 'all' | 'guide' | 'questions' | 'services';

export function GlobalSearchModal({
  open,
  blocks,
  questions,
  serviceCategories,
  searchPlaceholder = 'Search services, concepts, or a question number like Q29',
  dialogLabel = 'Search AWS notes, questions and services',
  onClose,
  onNavigate,
}: GlobalSearchModalProps) {
  const [query, setQuery] = useState('');
  const [tab, setTab] = useState<Tab>('all');

  useEffect(() => {
    if (!open) {
      setQuery('');
      setTab('all');
    }
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return { serviceHits: [], blockHits: [], questionHits: [] as PracticeQuestion[] };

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
      .map((s) => ({
        s,
        // Name matches rank above matches that only appear in the description
        rank: s.cleanName.toLowerCase().includes(q) ? 0 : s.cleanClues.toLowerCase().includes(q) ? 1 : s.cleanPurpose.toLowerCase().includes(q) ? 2 : 3,
      }))
      .filter((x) => x.rank < 3)
      .sort((a, b) => a.rank - b.rank)
      .map((x) => x.s);

    const blockHits = blocks
      .map((b) => ({ b, rank: b.title.toLowerCase().includes(q) || b.code.toLowerCase().includes(q) ? 0 : b.plainText.toLowerCase().includes(q) ? 1 : 2 }))
      .filter((x) => x.rank < 2)
      .sort((a, b) => a.rank - b.rank)
      .map((x) => x.b);

    const questionHits = questions
      .map((item) => {
        if (exactQNum !== null && item.id === exactQNum) return { item, rank: 0 };
        if (item.prompt.toLowerCase().includes(q)) return { item, rank: 1 };
        if (item.options.some((o) => o.text.toLowerCase().includes(q))) return { item, rank: 2 };
        if (item.correction?.explanation.toLowerCase().includes(q)) return { item, rank: 3 };
        if (item.explanation?.toLowerCase().includes(q)) return { item, rank: 4 };
        return null;
      })
      .filter(Boolean)
      .sort((a, b) => a!.rank - b!.rank)
      .map((x) => x!.item);

    return { serviceHits, blockHits, questionHits };
  }, [query, blocks, questions, serviceCategories]);

  const trimmed = query.trim();
  const limit = (n: number) => (tab === 'all' ? n : 60);
  const go = (r: ActiveRoute) => {
    onNavigate(r);
    onClose();
  };
  const total = results.blockHits.length + results.questionHits.length + results.serviceHits.length;

  return (
    <Dialog open={open} label={dialogLabel} onClose={onClose}>
      <SearchInput
        open={open}
        value={query}
        onChange={setQuery}
        placeholder={searchPlaceholder}
        onClose={onClose}
      />
      {trimmed && (
        <SearchTabs
          active={tab}
          onChange={(id) => setTab(id as Tab)}
          tabs={[
            { id: 'all', label: 'All', count: total },
            { id: 'guide', label: 'Study guide', count: results.blockHits.length },
            { id: 'questions', label: 'Questions', count: results.questionHits.length },
            { id: 'services', label: 'Services', count: results.serviceHits.length },
          ]}
        />
      )}

      <div className="flex-1 overflow-y-auto p-3 space-y-5" aria-live="polite">
        {!trimmed ? (
          <div className="py-8 text-center">
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
              Search all 21 study sections, 450 practice questions and the services cheat sheet.
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {['GuardDuty', 'Shared Responsibility', 'Snowball', 'Q29', 'Q170', 'Reserved Instances'].map((s) => (
                <button key={s} type="button" onClick={() => setQuery(s)} className="ui-chip">
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : total === 0 ? (
          <div className="py-10 text-center text-sm" style={{ color: 'var(--text-muted)' }}>
            No matches for “{trimmed}”.
          </div>
        ) : (
          <>
            {(tab === 'all' || tab === 'guide') && results.blockHits.length > 0 && (
              <ResultGroup icon={<BookOpen className="w-3.5 h-3.5" />} title={`Study guide · ${results.blockHits.length}`}>
                {results.blockHits.slice(0, limit(5)).map((b) => (
                  <ResultButton key={b.id} label={`Open ${b.code} ${b.title}`} onClick={() => go({ view: 'block', blockId: b.id })}>
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="ui-tile-tag font-mono text-xs" style={{ background: 'var(--badge-bg)' }}>{b.code}</span>
                      <span className="text-sm font-semibold" style={{ color: 'var(--ink-strong)' }}>
                        <Highlight text={b.title} query={trimmed} />
                      </span>
                    </div>
                    <p className="text-[0.82rem] line-clamp-2" style={{ color: 'var(--text-secondary)' }}>
                      <Highlight text={getSnippet(b.plainText, trimmed)} query={trimmed} />
                    </p>
                  </ResultButton>
                ))}
              </ResultGroup>
            )}

            {(tab === 'all' || tab === 'questions') && results.questionHits.length > 0 && (
              <ResultGroup
                icon={<FileQuestion className="w-3.5 h-3.5" />}
                title={`Practice questions · ${results.questionHits.length}${tab === 'all' && results.questionHits.length > 6 ? ' (showing 6)' : ''}`}
              >
                {results.questionHits.slice(0, limit(6)).map((item) => (
                  <ResultButton key={item.id} label={`Open question ${item.id}`} onClick={() => go({ view: 'bank', focusQuestionId: item.id, filter: 'all' })}>
                    <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                      <span className="ui-tile-tag font-mono text-xs" style={{ background: 'var(--badge-bg)' }}>Q{item.id}</span>
                      {item.multiSelect && (
                        <span className="text-xs" style={{ color: 'var(--text-muted)' }}>Choose {item.selectCount}</span>
                      )}
                      {item.correction && (
                        <span className="inline-flex items-center gap-1 text-xs font-medium" style={{ color: 'var(--warn)' }}>
                          <AlertTriangle className="w-3 h-3" /> Corrected key
                        </span>
                      )}
                    </div>
                    <p className="text-[0.85rem] line-clamp-2" style={{ color: 'var(--text-primary)' }}>
                      <Highlight text={item.prompt} query={trimmed} />
                    </p>
                  </ResultButton>
                ))}
                {tab === 'all' && results.questionHits.length > 6 && (
                  <button type="button" className="ui-btn ui-btn-ghost ui-btn-sm ml-1" onClick={() => setTab('questions')}>
                    Show all {results.questionHits.length} questions
                  </button>
                )}
              </ResultGroup>
            )}

            {(tab === 'all' || tab === 'services') && results.serviceHits.length > 0 && (
              <ResultGroup icon={<Layers className="w-3.5 h-3.5" />} title={`Services cheat sheet · ${results.serviceHits.length}`}>
                {results.serviceHits.slice(0, limit(4)).map((s) => (
                  <ResultButton key={s.id} label={`Open ${s.cleanName} in the services cheat sheet`} onClick={() => go({ view: 'cheatsheet', tab: 'services', serviceQuery: trimmed })}>
                    <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                      <span className="text-sm font-semibold" style={{ color: 'var(--ink-strong)' }}>
                        <Highlight text={s.cleanName} query={trimmed} />
                      </span>
                      <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{s.catTitle}</span>
                    </div>
                    <p className="text-[0.82rem] line-clamp-1" style={{ color: 'var(--text-secondary)' }}>
                      <Highlight text={s.cleanPurpose} query={trimmed} />
                    </p>
                  </ResultButton>
                ))}
                {tab === 'all' && results.serviceHits.length > 4 && (
                  <button type="button" className="ui-btn ui-btn-ghost ui-btn-sm ml-1" onClick={() => setTab('services')}>
                    Show all {results.serviceHits.length} services
                  </button>
                )}
              </ResultGroup>
            )}
          </>
        )}
      </div>
      <SearchFooter />
    </Dialog>
  );
}
