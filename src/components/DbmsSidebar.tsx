import {
  AlertTriangle,
  BookOpen,
  Database,
  FileText,
  HelpCircle,
  X,
} from 'lucide-react';
import type { DbmsData, DbmsProgressMap } from '../types/dbms';
import type { DbmsUnitTab } from './DbmsUnitView';
import { SubjectSwitcher, type ActiveSubject } from './SubjectSwitcher';

export type DbmsRoute =
  | { view: 'unit'; unitNumber: number; tab: DbmsUnitTab; focusId?: string }
  | { view: 'pyq'; focusId?: string }
  | { view: 'shaky' };

interface DbmsSidebarProps {
  data: DbmsData;
  progress: DbmsProgressMap;
  route: DbmsRoute;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onNavigate: (next: DbmsRoute) => void;
  onSwitchSubject: (subject: ActiveSubject) => void;
}

export function DbmsSidebar({
  data,
  progress,
  route,
  mobileOpen,
  onCloseMobile,
  onNavigate,
  onSwitchSubject,
}: DbmsSidebarProps) {
  const allIds = [
    ...data.units.flatMap((u) => [
      ...u.topics.map((t) => t.id),
      ...u.shortQuestions.map((q) => q.id),
      ...u.longQuestions.map((q) => q.id),
    ]),
    ...data.pyq.groups.flatMap((g) => g.items.map((i) => i.id)),
  ];

  const gotItCount = allIds.filter((id) => progress[id] === 'got_it').length;
  const shakyCount = allIds.filter((id) => progress[id] === 'shaky').length;
  const totalCount = allIds.length;
  const pct = totalCount > 0 ? Math.round((gotItCount / totalCount) * 100) : 0;

  const handleNav = (next: DbmsRoute) => {
    onNavigate(next);
    onCloseMobile();
  };

  const navItemStyle = (active: boolean): React.CSSProperties =>
    active
      ? {
          backgroundColor: 'var(--bg-sidebar-active)',
          color: 'var(--ink-strong)',
          borderColor: 'var(--border-sidebar)',
          boxShadow: '0 1px 2px rgba(30, 43, 41, 0.06)',
        }
      : {
          backgroundColor: 'transparent',
          color: 'var(--text-secondary)',
          borderColor: 'transparent',
        };

  const sidebarContent = (
    <aside
      className="flex flex-col h-full w-72 shrink-0 border-r"
      style={{
        backgroundColor: 'var(--bg-sidebar)',
        borderColor: 'var(--border-sidebar)',
        color: 'var(--text-primary)',
      }}
    >
      {/* Brand header + Subject Switcher + Progress */}
      <div
        className="p-4 border-b"
        style={{
          backgroundColor: 'var(--bg-sidebar-header)',
          borderColor: 'var(--border-sidebar)',
        }}
      >
        <div className="flex items-start justify-between gap-2">
          <button
            type="button"
            onClick={() => handleNav({ view: 'unit', unitNumber: 1, tab: 'theory' })}
            className="text-left group cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <span
                className="inline-flex items-center justify-center w-7 h-7 rounded-md text-[10px] font-bold font-mono tracking-tight"
                style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-fg)' }}
              >
                <Database className="w-4 h-4" />
              </span>
              <span
                className="text-sm font-bold tracking-tight"
                style={{ color: 'var(--ink-strong)' }}
              >
                Database Systems
              </span>
            </div>
            <p className="text-[11px] mt-1.5" style={{ color: 'var(--text-muted)' }}>
              {data.subjectCode} · {data.counts.topics} Topics · {data.counts.totalQuestions} Qs + PYQ
            </p>
          </button>
          <button
            type="button"
            onClick={onCloseMobile}
            className="lg:hidden p-1 rounded cursor-pointer hover:bg-black/5 dark:hover:bg-white/10"
            style={{ color: 'var(--text-secondary)' }}
            aria-label="Close sidebar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-3">
          <SubjectSwitcher active="dbms" onSelect={onSwitchSubject} compact />
        </div>

        {/* Live Mastery Progress Bar */}
        <div className="mt-4">
          <div className="flex items-center justify-between text-[11px] mb-1.5">
            <span className="font-medium" style={{ color: 'var(--text-secondary)' }}>
              Mastery Progress
            </span>
            <span className="font-mono font-semibold" style={{ color: 'var(--ink-strong)' }}>
              {gotItCount} / {totalCount} ({pct}%)
            </span>
          </div>
          <div
            className="w-full h-1.5 rounded-full overflow-hidden flex"
            style={{ backgroundColor: 'var(--border-sidebar)' }}
          >
            <div
              className="h-full transition-[width] duration-200"
              style={{
                width: `${(gotItCount / Math.max(1, totalCount)) * 100}%`,
                backgroundColor: 'var(--aws-green)',
              }}
            />
            <div
              className="h-full transition-[width] duration-200"
              style={{
                width: `${(shakyCount / Math.max(1, totalCount)) * 100}%`,
                backgroundColor: 'var(--accent)',
              }}
            />
          </div>
        </div>
      </div>

      {/* Scrollable navigation */}
      <nav className="flex-1 overflow-y-auto sidebar-scroll px-3 py-3.5 space-y-5 text-[13px]">
        {/* Units 1-5 */}
        <div>
          <div
            className="px-2 mb-1.5 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5"
            style={{ color: 'var(--text-muted)' }}
          >
            <BookOpen className="w-3.5 h-3.5" />
            Syllabus Units (1–5)
          </div>

          <div className="space-y-1.5">
            {data.units.map((u) => {
              const isCurrent = route.view === 'unit' && route.unitNumber === u.number;
              const uIds = [
                ...u.topics.map((t) => t.id),
                ...u.shortQuestions.map((q) => q.id),
                ...u.longQuestions.map((q) => q.id),
              ];
              const uGot = uIds.filter((id) => progress[id] === 'got_it').length;
              const uShaky = uIds.filter((id) => progress[id] === 'shaky').length;
              const qCount = u.shortQuestions.length + u.longQuestions.length;

              return (
                <div key={u.id} className="space-y-0.5">
                  <button
                    type="button"
                    onClick={() => handleNav({ view: 'unit', unitNumber: u.number, tab: 'theory' })}
                    className="w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-md border text-left cursor-pointer transition-colors hover:bg-[var(--bg-sidebar-hover)]"
                    style={navItemStyle(isCurrent && route.tab === 'theory')}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <span
                        className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded shrink-0"
                        style={{
                          backgroundColor: isCurrent ? 'var(--accent)' : 'var(--bg-sidebar-header)',
                          color: isCurrent ? 'var(--accent-fg)' : 'var(--text-secondary)',
                        }}
                      >
                        U{u.number}
                      </span>
                      <span className={`truncate text-[12.5px] ${isCurrent ? 'font-semibold' : 'font-medium'}`}>
                        {u.shortTitle}
                      </span>
                    </span>
                    <span className="flex items-center gap-1 shrink-0 font-mono text-[10px]">
                      {uShaky > 0 && (
                        <span
                          className="px-1 rounded font-bold"
                          style={{
                            backgroundColor: 'var(--callout-trap-bg)',
                            color: 'var(--callout-trap-title)',
                          }}
                          title={`${uShaky} shaky`}
                        >
                          {uShaky}
                        </span>
                      )}
                      <span style={{ color: 'var(--text-muted)' }}>
                        {uGot}/{uIds.length}
                      </span>
                    </span>
                  </button>

                  {/* Sub-links for Theory / Q-Bank */}
                  <div
                    className="ml-4 pl-2 border-l flex items-center gap-1"
                    style={{ borderColor: 'var(--border-sidebar)' }}
                  >
                    <button
                      type="button"
                      onClick={() => handleNav({ view: 'unit', unitNumber: u.number, tab: 'theory' })}
                      className="flex-1 inline-flex items-center justify-center gap-1 py-1 px-1.5 rounded text-[11px] font-medium cursor-pointer transition-colors hover:bg-[var(--bg-sidebar-hover)]"
                      style={{
                        color:
                          isCurrent && route.tab === 'theory'
                            ? 'var(--accent-text)'
                            : 'var(--text-muted)',
                        fontWeight: isCurrent && route.tab === 'theory' ? 700 : 500,
                      }}
                    >
                      <BookOpen className="w-3 h-3" />
                      Theory ({u.topics.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNav({ view: 'unit', unitNumber: u.number, tab: 'qbank' })}
                      className="flex-1 inline-flex items-center justify-center gap-1 py-1 px-1.5 rounded text-[11px] font-medium cursor-pointer transition-colors hover:bg-[var(--bg-sidebar-hover)]"
                      style={{
                        color:
                          isCurrent && route.tab === 'qbank'
                            ? 'var(--accent-text)'
                            : 'var(--text-muted)',
                        fontWeight: isCurrent && route.tab === 'qbank' ? 700 : 500,
                      }}
                    >
                      <HelpCircle className="w-3 h-3" />
                      Q-Bank ({qCount})
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Exam Prep & Review */}
        <div className="pt-3 border-t" style={{ borderColor: 'var(--border-sidebar)' }}>
          <div
            className="px-2 mb-1.5 text-[10px] font-bold uppercase tracking-wider"
            style={{ color: 'var(--text-muted)' }}
          >
            Exam &amp; Revision
          </div>
          <div className="space-y-1">
            <button
              type="button"
              onClick={() => handleNav({ view: 'pyq' })}
              className="w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-md border text-left cursor-pointer transition-colors hover:bg-[var(--bg-sidebar-hover)]"
              style={navItemStyle(route.view === 'pyq')}
            >
              <span className="flex items-center gap-2 min-w-0">
                <FileText className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} />
                <span className={route.view === 'pyq' ? 'font-semibold' : 'font-medium'}>
                  PYQ (2025–26)
                </span>
              </span>
              <span
                className="font-mono text-[10px] px-1.5 py-0.5 rounded font-medium"
                style={{ backgroundColor: 'var(--bg-sidebar-header)', color: 'var(--text-secondary)' }}
              >
                75M
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleNav({ view: 'shaky' })}
              className="w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-md border text-left cursor-pointer transition-colors hover:bg-[var(--bg-sidebar-hover)]"
              style={navItemStyle(route.view === 'shaky')}
            >
              <span className="flex items-center gap-2 min-w-0">
                <AlertTriangle className="w-4 h-4 shrink-0" style={{ color: 'var(--callout-trap-border)' }} />
                <span className={route.view === 'shaky' ? 'font-semibold' : 'font-medium'}>
                  Shaky Review
                </span>
              </span>
              <span
                className="font-mono text-[10px] px-1.5 py-0.5 rounded font-bold"
                style={
                  shakyCount > 0
                    ? {
                        backgroundColor: 'var(--callout-trap-bg)',
                        color: 'var(--callout-trap-title)',
                      }
                    : {
                        backgroundColor: 'var(--bg-sidebar-header)',
                        color: 'var(--text-muted)',
                      }
                }
              >
                {shakyCount}
              </span>
            </button>
          </div>
        </div>
      </nav>

      {/* Footer note */}
      <div
        className="px-4 py-2.5 text-[10px] border-t font-mono"
        style={{
          borderColor: 'var(--border-sidebar)',
          backgroundColor: 'var(--bg-sidebar-header)',
          color: 'var(--text-muted)',
        }}
      >
        IT301L · Max 75 Marks · 3 hrs
      </div>
    </aside>
  );

  return (
    <>
      <div className="hidden lg:flex h-screen sticky top-0 shrink-0 z-20">{sidebarContent}</div>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10 flex h-full">{sidebarContent}</div>
        </div>
      )}
    </>
  );
}
