import { useEffect, useMemo, useState } from 'react';
import { BookOpen, FileText, HelpCircle } from 'lucide-react';
import type { DbmsData } from '../types/dbms';
import type { DbmsRoute } from './DbmsSidebar';
import { splitTopicTitle } from '../lib/dbms';
import { Dialog } from './ui/Dialog';
import { Highlight, ResultButton, ResultGroup, SearchFooter, SearchInput, SearchTabs, getSnippet } from './ui/SearchParts';

interface DbmsSearchModalProps {
  open: boolean;
  data: DbmsData;
  onClose: () => void;
  onNavigate: (route: DbmsRoute) => void;
}

type Tab = 'all' | 'topics' | 'questions' | 'pyq';

export function DbmsSearchModal({ open, data, onClose, onNavigate }: DbmsSearchModalProps) {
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
    if (!q) return { topics: [], questions: [], pyqItems: [] };

    const topics = data.units
      .flatMap((u) => u.topics.map((t) => ({ unit: u, topic: t })))
      .map((x) => ({ x, rank: x.topic.title.toLowerCase().includes(q) ? 0 : x.topic.plainText.toLowerCase().includes(q) ? 1 : 2 }))
      .filter((r) => r.rank < 2)
      .sort((a, b) => a.rank - b.rank)
      .map((r) => r.x);

    const questions = data.units
      .flatMap((u) => [...u.shortQuestions, ...u.longQuestions].map((item) => ({ unit: u, item })))
      .map((x) => ({ x, rank: x.item.question.toLowerCase().includes(q) ? 0 : x.item.plainText.toLowerCase().includes(q) ? 1 : 2 }))
      .filter((r) => r.rank < 2)
      .sort((a, b) => a.rank - b.rank)
      .map((r) => r.x);

    const pyqItems = data.pyq.groups
      .flatMap((g) => g.items.map((item) => ({ group: g, item })))
      .filter(({ item }) => item.plainText.toLowerCase().includes(q));

    return { topics, questions, pyqItems };
  }, [query, data]);

  const trimmed = query.trim();
  const total = results.topics.length + results.questions.length + results.pyqItems.length;
  const limit = (n: number) => (tab === 'all' ? n : 60);
  const go = (r: DbmsRoute) => {
    onNavigate(r);
    onClose();
  };

  return (
    <Dialog open={open} label="Search Database Systems notes and questions" onClose={onClose}>
      <SearchInput open={open} value={query} onChange={setQuery} placeholder="Search topics, BCNF, 2PL, ARIES, triggers, PYQ…" onClose={onClose} />
      {trimmed && (
        <SearchTabs
          active={tab}
          onChange={(id) => setTab(id as Tab)}
          tabs={[
            { id: 'all', label: 'All', count: total },
            { id: 'topics', label: 'Topics', count: results.topics.length },
            { id: 'questions', label: 'Questions', count: results.questions.length },
            { id: 'pyq', label: 'PYQ', count: results.pyqItems.length },
          ]}
        />
      )}

      <div className="flex-1 overflow-y-auto p-3 space-y-5" aria-live="polite">
        {!trimmed ? (
          <div className="py-8 text-center">
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
              Search {data.counts.topics} topics, {data.counts.totalQuestions} solved questions and the PYQ paper.
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {['BCNF', 'Armstrong', '2PL', 'ARIES', 'Trigger', 'Serializability'].map((s) => (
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
            {(tab === 'all' || tab === 'topics') && results.topics.length > 0 && (
              <ResultGroup icon={<BookOpen className="w-3.5 h-3.5" />} title={`Topics · ${results.topics.length}`}>
                {results.topics.slice(0, limit(6)).map(({ unit, topic }) => (
                  <ResultButton key={topic.id} label={`Open topic ${topic.code}`} onClick={() => go({ view: 'topic', topicId: topic.id })}>
                    <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                      <span className="ui-tile-tag font-mono text-xs" style={{ background: 'var(--badge-bg)' }}>{topic.code}</span>
                      <span className="text-sm font-semibold" style={{ color: 'var(--ink-strong)' }}>
                        <Highlight text={splitTopicTitle(topic.title).title} query={trimmed} />
                      </span>
                      <span className="text-xs" style={{ color: 'var(--text-muted)' }}>Unit {unit.number}</span>
                    </div>
                    <p className="text-[0.82rem] line-clamp-2" style={{ color: 'var(--text-secondary)' }}>
                      <Highlight text={getSnippet(topic.plainText, trimmed)} query={trimmed} />
                    </p>
                  </ResultButton>
                ))}
              </ResultGroup>
            )}

            {(tab === 'all' || tab === 'questions') && results.questions.length > 0 && (
              <ResultGroup icon={<HelpCircle className="w-3.5 h-3.5" />} title={`Solved questions · ${results.questions.length}`}>
                {results.questions.slice(0, limit(6)).map(({ unit, item }) => (
                  <ResultButton
                    key={item.id}
                    label={`Open question ${item.numberLabel} in unit ${unit.number}`}
                    onClick={() => go({ view: 'unit', unitNumber: unit.number, tab: 'qbank', focusId: item.id })}
                  >
                    <div className="flex items-center gap-2 mb-0.5 flex-wrap text-xs" style={{ color: 'var(--text-muted)' }}>
                      <span className="ui-tile-tag font-mono" style={{ background: 'var(--badge-bg)' }}>
                        U{unit.number} · {item.section === 'A' ? 'Short' : 'Long'} {item.numberLabel}
                      </span>
                      {item.topicTag}
                    </div>
                    <p className="text-[0.85rem] line-clamp-2" style={{ color: 'var(--text-primary)' }}>
                      <Highlight text={getSnippet(item.plainText, trimmed)} query={trimmed} />
                    </p>
                  </ResultButton>
                ))}
                {tab === 'all' && results.questions.length > 6 && (
                  <button type="button" className="ui-btn ui-btn-ghost ui-btn-sm ml-1" onClick={() => setTab('questions')}>
                    Show all {results.questions.length} questions
                  </button>
                )}
              </ResultGroup>
            )}

            {(tab === 'all' || tab === 'pyq') && results.pyqItems.length > 0 && (
              <ResultGroup icon={<FileText className="w-3.5 h-3.5" />} title={`PYQ 2025–26 · ${results.pyqItems.length}`}>
                {results.pyqItems.slice(0, limit(4)).map(({ group, item }) => (
                  <ResultButton key={item.id} label={`Open PYQ ${group.label} ${item.part}`} onClick={() => go({ view: 'pyq', focusId: item.id })}>
                    <div className="flex items-center gap-2 mb-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
                      <span className="ui-tile-tag font-mono" style={{ background: 'var(--badge-bg)' }}>
                        {group.label} {item.part}
                      </span>
                      {item.marks}
                    </div>
                    <p className="text-[0.85rem] line-clamp-2" style={{ color: 'var(--text-primary)' }}>
                      <Highlight text={getSnippet(item.plainText, trimmed)} query={trimmed} />
                    </p>
                  </ResultButton>
                ))}
              </ResultGroup>
            )}
          </>
        )}
      </div>
      <SearchFooter />
    </Dialog>
  );
}
