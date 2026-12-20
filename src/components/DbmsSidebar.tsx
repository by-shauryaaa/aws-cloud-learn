import { useState } from 'react';
import { AlertTriangle, ChevronDown, ChevronRight, FileText, HelpCircle, LayoutGrid, Zap } from 'lucide-react';
import type { DbmsData, DbmsProgressMap } from '../types/dbms';
import { UNIT_TINTS } from '../lib/palette';
import { allItemIds, countStatus, splitTopicTitle, unitItemIds } from '../lib/dbms';
import { MasteryBar, NavHeading, NavItem } from './ui/Shell';

export type DbmsUnitTab = 'theory' | 'qbank';

export type DbmsRoute =
  | { view: 'home' }
  | { view: 'unit'; unitNumber: number; tab: DbmsUnitTab; focusId?: string }
  | { view: 'topic'; topicId: string }
  | { view: 'pyq'; focusId?: string }
  | { view: 'shaky' }
  | { view: 'revise'; unitNumber: number };

interface DbmsSidebarProps {
  data: DbmsData;
  progress: DbmsProgressMap;
  route: DbmsRoute;
  onNavigate: (next: DbmsRoute) => void;
  onAfterNavigate?: () => void;
}

const statusColor = (s: string | undefined) =>
  s === 'got_it' ? 'var(--ok)' : s === 'shaky' ? 'var(--warn)' : 'var(--border-color)';

export function DbmsSidebar({ data, progress, route, onNavigate, onAfterNavigate }: DbmsSidebarProps) {
  const currentUnit =
    route.view === 'unit'
      ? route.unitNumber
      : route.view === 'topic'
      ? Number(route.topicId.split('.')[0])
      : null;

  const [manualOpen, setManualOpen] = useState<Record<number, boolean>>({});
  const isOpen = (n: number) => manualOpen[n] ?? n === currentUnit;

  const go = (next: DbmsRoute) => {
    onNavigate(next);
    onAfterNavigate?.();
  };

  const all = countStatus(allItemIds(data), progress);

  return (
    <div>
      <NavHeading
        action={
          <span className="text-[0.8rem] tabular-nums" style={{ color: 'var(--text-muted)' }}>
            {all.got}/{all.total}
          </span>
        }
      >
        Database Systems
      </NavHeading>
      <div className="px-2.5 mb-2">
        <MasteryBar got={all.got} shaky={all.shaky} total={all.total} />
      </div>

      <div className="space-y-0.5">
        <NavItem
          label="Overview"
          icon={<LayoutGrid className="w-4 h-4 shrink-0" style={{ color: 'var(--text-muted)' }} />}
          active={route.view === 'home'}
          onClick={() => go({ view: 'home' })}
        />

        {data.units.map((u) => {
          const open = isOpen(u.number);
          const stats = countStatus(unitItemIds(u), progress);
          const qCount = u.shortQuestions.length + u.longQuestions.length;
          return (
            <div key={u.id}>
              <NavItem
                label={`Unit ${u.number} · ${u.shortTitle}`}
                title={`Unit ${u.number}: ${u.title}`}
                dot={UNIT_TINTS[u.number]}
                count={`${stats.got}/${stats.total}`}
                active={route.view === 'unit' && route.unitNumber === u.number && route.tab === 'theory'}
                onClick={() => {
                  setManualOpen((m) => ({ ...m, [u.number]: true }));
                  go({ view: 'unit', unitNumber: u.number, tab: 'theory' });
                }}
                trailing={
                  <button
                    type="button"
                    onClick={() => setManualOpen((m) => ({ ...m, [u.number]: !open }))}
                    className="p-1.5 mr-1 rounded-md opacity-60 hover:opacity-100"
                    aria-label={open ? `Collapse unit ${u.number}` : `Expand unit ${u.number}`}
                    aria-expanded={open}
                  >
                    {open ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
                  </button>
                }
              />
              {open && (
                <div className="mt-0.5 mb-1.5 space-y-0.5 border-l ml-[17px]" style={{ borderColor: 'var(--border-sidebar)' }}>
                  {u.topics.map((t) => {
                    const { title } = splitTopicTitle(t.title);
                    return (
                      <NavItem
                        key={t.id}
                        depth={1}
                        label={
                          <>
                            <span className="tabular-nums" style={{ color: 'var(--text-muted)' }}>
                              {t.code}
                            </span>{' '}
                            {title}
                          </>
                        }
                        title={`${t.code} ${t.title}`}
                        dotColor={statusColor(progress[t.id])}
                        active={route.view === 'topic' && route.topicId === t.id}
                        onClick={() => go({ view: 'topic', topicId: t.id })}
                      />
                    );
                  })}
                  <NavItem
                    depth={1}
                    label="Solved question bank"
                    icon={<HelpCircle className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--text-muted)' }} />}
                    count={qCount}
                    active={route.view === 'unit' && route.unitNumber === u.number && route.tab === 'qbank'}
                    onClick={() => go({ view: 'unit', unitNumber: u.number, tab: 'qbank' })}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>

      <NavHeading>Exam &amp; revision</NavHeading>
      <div className="space-y-0.5">
        <NavItem
          label="5-minute revision"
          icon={<Zap className="w-4 h-4 shrink-0" style={{ color: 'var(--dot-orange)' }} />}
          count="5 units"
          active={route.view === 'revise'}
          onClick={() => go({ view: 'revise', unitNumber: route.view === 'revise' ? route.unitNumber : currentUnit ?? 1 })}
        />
        <NavItem
          label="PYQ paper 2025–26"
          icon={<FileText className="w-4 h-4 shrink-0" style={{ color: 'var(--text-muted)' }} />}
          count="75 marks"
          active={route.view === 'pyq'}
          onClick={() => go({ view: 'pyq' })}
        />
        <NavItem
          label="Shaky review"
          icon={<AlertTriangle className="w-4 h-4 shrink-0" style={{ color: 'var(--warn)' }} />}
          count={all.shaky}
          active={route.view === 'shaky'}
          onClick={() => go({ view: 'shaky' })}
        />
      </div>
    </div>
  );
}
