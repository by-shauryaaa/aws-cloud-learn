import { useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  Bookmark,
  ClipboardCheck,
  Clock,
  FileSearch,
  GitCompare,
  Hash,
  AlertTriangle,
  Layers,
  X,
  Compass,
  Trophy,
} from 'lucide-react';
import type { StudyBlock, StudyDomain } from '../types';
import { SubjectSwitcher, type ActiveSubject } from './SubjectSwitcher';

export type ActiveRoute =
  | { view: 'block'; blockId: string }
  | { view: 'schedule' }
  | { view: 'quiz'; initialRange?: string }
  | { view: 'bank'; focusQuestionId?: number; filter?: 'all' | 'bookmarked' | 'corrected' }
  | { view: 'cheatsheet'; tab: 'services' | 'pairs' | 'numbers' | 'corrections'; serviceQuery?: string };

interface SidebarProps {
  domains: StudyDomain[];
  blocks: StudyBlock[];
  completedIds: string[];
  bookmarkedCount: number;
  totalServices: number;
  totalTimeLabel: string;
  route: ActiveRoute;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onNavigate: (route: ActiveRoute) => void;
  onToggleComplete: (blockId: string) => void;
  onSwitchSubject?: (subject: ActiveSubject) => void;
}

export function Sidebar({
  domains,
  blocks,
  completedIds,
  bookmarkedCount,
  totalServices,
  totalTimeLabel,
  route,
  mobileOpen,
  onCloseMobile,
  onNavigate,
  onToggleComplete,
  onSwitchSubject,
}: SidebarProps) {
  const [expandedDomains, setExpandedDomains] = useState<Record<string, boolean>>({
    'domain-1': true,
    'domain-2': true,
    'domain-3': true,
    'domain-4': true,
    'final-boss': true,
  });

  const trackableBlocks = blocks.filter((b) => b.isTrackable);
  const completedCount = trackableBlocks.filter((b) => completedIds.includes(b.id)).length;
  const totalCount = trackableBlocks.length;
  const progressPct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const blockMap = new Map(blocks.map((b) => [b.id, b]));

  const toggleDomain = (domainId: string) => {
    setExpandedDomains((prev) => ({ ...prev, [domainId]: !prev[domainId] }));
  };

  const handleNav = (next: ActiveRoute) => {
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
      {/* Brand header + Progress */}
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
            onClick={() => handleNav({ view: 'block', blockId: 'overview' })}
            className="text-left group cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <span
                className="inline-flex items-center justify-center w-7 h-7 rounded-md text-[11px] font-bold font-mono tracking-tight"
                style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-fg)' }}
              >
                AWS
              </span>
              <span
                className="text-sm font-bold tracking-tight transition-colors"
                style={{ color: 'var(--ink-strong)' }}
              >
                CLF-C02 Study Portal
              </span>
            </div>
            <p className="text-[11px] mt-1.5" style={{ color: 'var(--text-muted)' }}>
              Official 2026 Guide · 450 Questions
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

        {/* Subject Switcher */}
        {onSwitchSubject && (
          <div className="mt-3">
            <SubjectSwitcher
              active="aws"
              onSelect={(s) => {
                onSwitchSubject(s);
                onCloseMobile();
              }}
              compact
            />
          </div>
        )}

        {/* Live Progress Bar */}
        <div className="mt-4">
          <div className="flex items-center justify-between text-[11px] mb-1.5">
            <span className="font-medium" style={{ color: 'var(--text-secondary)' }}>
              Study Progress
            </span>
            <span className="font-mono font-semibold" style={{ color: 'var(--ink-strong)' }}>
              {completedCount} / {totalCount} ({progressPct}%)
            </span>
          </div>
          <div
            className="w-full h-1.5 rounded-full overflow-hidden"
            style={{ backgroundColor: 'var(--border-sidebar)' }}
          >
            <div
              className="h-full rounded-full transition-[width] duration-200"
              style={{
                width: `${progressPct}%`,
                backgroundColor: progressPct === 100 ? 'var(--aws-green)' : 'var(--accent)',
              }}
            />
          </div>
        </div>
      </div>

      {/* Scrollable nav */}
      <nav className="flex-1 overflow-y-auto sidebar-scroll px-3 py-3.5 space-y-5 text-[13px]">
        {/* Section 1: Study Blocks */}
        <div>
          <div
            className="px-2 mb-1.5 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5"
            style={{ color: 'var(--text-muted)' }}
          >
            <BookOpen className="w-3.5 h-3.5" />
            Study Blocks
          </div>

          {/* Overview link */}
          <button
            type="button"
            onClick={() => handleNav({ view: 'block', blockId: 'overview' })}
            className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md border text-left cursor-pointer transition-colors mb-1 hover:bg-[var(--bg-sidebar-hover)]"
            style={navItemStyle(route.view === 'block' && route.blockId === 'overview')}
          >
            <Compass className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
            <span className="truncate font-medium">Exam Overview &amp; Blueprint</span>
          </button>

          {/* Study Schedule & Live Time Tracker */}
          <button
            type="button"
            onClick={() => handleNav({ view: 'schedule' })}
            className="w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-md border text-left cursor-pointer transition-colors mb-1.5 hover:bg-[var(--bg-sidebar-hover)]"
            style={navItemStyle(route.view === 'schedule')}
          >
            <span className="flex items-center gap-2 min-w-0">
              <Clock className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
              <span className="truncate font-medium">Study Schedule</span>
            </span>
            <span
              className="font-mono text-[10px] px-1.5 py-0.5 rounded shrink-0"
              style={{ backgroundColor: 'var(--bg-sidebar-header)', color: 'var(--text-secondary)' }}
            >
              {totalTimeLabel}
            </span>
          </button>

          {/* Grouped Domains */}
          <div className="space-y-1">
            {domains.map((domain) => {
              const isFinalBoss = domain.id === 'final-boss';
              if (isFinalBoss) {
                const fbBlock = blockMap.get('final-boss');
                if (!fbBlock) return null;
                const isActive = route.view === 'block' && route.blockId === 'final-boss';
                const isDone = completedIds.includes('final-boss');
                return (
                  <div key={domain.id} className="pt-1.5">
                    <div
                      className="flex items-center gap-2 px-2.5 py-1.5 rounded-md border transition-colors hover:bg-[var(--bg-sidebar-hover)]"
                      style={navItemStyle(isActive)}
                    >
                      <button
                        type="button"
                        onClick={() => onToggleComplete('final-boss')}
                        className="w-4 h-4 rounded shrink-0 flex items-center justify-center border cursor-pointer transition-colors"
                        style={
                          isDone
                            ? {
                                backgroundColor: 'var(--aws-green)',
                                borderColor: 'var(--aws-green)',
                                color: '#FFFFFF',
                              }
                            : {
                                backgroundColor: 'var(--bg-surface)',
                                borderColor: 'var(--border-color)',
                              }
                        }
                        title={isDone ? 'Mark incomplete' : 'Mark complete'}
                      >
                        {isDone && <Check className="w-3 h-3 stroke-[3]" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleNav({ view: 'block', blockId: 'final-boss' })}
                        className="flex-1 flex items-center gap-1.5 text-left truncate cursor-pointer font-medium"
                      >
                        <Trophy className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                        <span className="truncate">Final Boss Review</span>
                      </button>
                    </div>
                  </div>
                );
              }

              const domainBlocks = domain.blockIds
                .map((id) => blockMap.get(id))
                .filter(Boolean) as StudyBlock[];
              const doneInDomain = domainBlocks.filter((b) => completedIds.includes(b.id)).length;
              const isOpen = !!expandedDomains[domain.id];

              return (
                <div key={domain.id} className="mt-1">
                  <button
                    type="button"
                    onClick={() => toggleDomain(domain.id)}
                    className="w-full flex items-center justify-between px-2 py-1.5 rounded-md text-left cursor-pointer transition-colors hover:bg-[var(--bg-sidebar-hover)]"
                    style={{ color: 'var(--ink-strong)' }}
                  >
                    <span className="flex items-center gap-1.5 min-w-0">
                      {isOpen ? (
                        <ChevronDown className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--text-muted)' }} />
                      ) : (
                        <ChevronRight className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--text-muted)' }} />
                      )}
                      <span className="font-semibold text-[12px] truncate">{domain.shortTitle}</span>
                    </span>
                    <span className="flex items-center gap-1.5 shrink-0 ml-1">
                      {domain.weight && (
                        <span className="text-[10px] font-mono" style={{ color: 'var(--text-muted)' }}>
                          {domain.weight}
                        </span>
                      )}
                      <span
                        className="text-[10px] font-mono px-1.5 py-0.5 rounded font-medium"
                        style={
                          doneInDomain === domainBlocks.length
                            ? { backgroundColor: 'var(--success-bg)', color: 'var(--aws-green)' }
                            : { backgroundColor: 'var(--bg-sidebar-header)', color: 'var(--text-secondary)' }
                        }
                      >
                        {doneInDomain}/{domainBlocks.length}
                      </span>
                    </span>
                  </button>

                  {isOpen && (
                    <ul
                      className="mt-0.5 ml-3 pl-2 border-l space-y-0.5"
                      style={{ borderColor: 'var(--border-sidebar)' }}
                    >
                      {domainBlocks.map((block) => {
                        const isActive = route.view === 'block' && route.blockId === block.id;
                        const isDone = completedIds.includes(block.id);
                        return (
                          <li key={block.id}>
                            <div
                              className="flex items-center gap-2 px-2 py-1 rounded-md border text-[12px] transition-colors hover:bg-[var(--bg-sidebar-hover)]"
                              style={navItemStyle(isActive)}
                            >
                              <button
                                type="button"
                                onClick={() => onToggleComplete(block.id)}
                                className="w-3.5 h-3.5 rounded-[4px] shrink-0 flex items-center justify-center border cursor-pointer transition-colors"
                                style={
                                  isDone
                                    ? {
                                        backgroundColor: 'var(--aws-green)',
                                        borderColor: 'var(--aws-green)',
                                        color: '#FFFFFF',
                                      }
                                    : {
                                        backgroundColor: 'var(--bg-surface)',
                                        borderColor: 'var(--border-color)',
                                      }
                                }
                                aria-label={`Toggle completion for ${block.code}`}
                              >
                                {isDone && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                              </button>
                              <button
                                type="button"
                                onClick={() => handleNav({ view: 'block', blockId: block.id })}
                                className="flex-1 flex items-baseline gap-1.5 text-left min-w-0 cursor-pointer"
                              >
                                <span
                                  className="font-mono text-[11px] font-semibold shrink-0"
                                  style={{ color: isActive ? 'var(--accent-text)' : 'var(--text-muted)' }}
                                >
                                  {block.code}
                                </span>
                                <span
                                  className={`truncate ${isActive ? 'font-medium' : ''}`}
                                  style={{ color: isDone && !isActive ? 'var(--text-muted)' : undefined }}
                                >
                                  {block.shortTitle}
                                </span>
                              </button>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Section 2: Question Bank */}
        <div className="pt-3 border-t" style={{ borderColor: 'var(--border-sidebar)' }}>
          <div
            className="px-2 mb-1.5 text-[10px] font-bold uppercase tracking-wider"
            style={{ color: 'var(--text-muted)' }}
          >
            Question Bank (450 Qs)
          </div>
          <div className="space-y-0.5">
            <button
              type="button"
              onClick={() => handleNav({ view: 'quiz' })}
              className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md border text-left cursor-pointer transition-colors hover:bg-[var(--bg-sidebar-hover)]"
              style={navItemStyle(route.view === 'quiz')}
            >
              <ClipboardCheck className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} />
              <span className={route.view === 'quiz' ? 'font-medium' : ''}>Interactive Quiz Mode</span>
            </button>
            <button
              type="button"
              onClick={() => handleNav({ view: 'bank', filter: 'all' })}
              className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md border text-left cursor-pointer transition-colors hover:bg-[var(--bg-sidebar-hover)]"
              style={navItemStyle(route.view === 'bank' && route.filter !== 'bookmarked')}
            >
              <FileSearch className="w-4 h-4 shrink-0" style={{ color: 'var(--text-muted)' }} />
              <span className={route.view === 'bank' && route.filter !== 'bookmarked' ? 'font-medium' : ''}>
                Full Searchable Bank
              </span>
            </button>
            <button
              type="button"
              onClick={() => handleNav({ view: 'bank', filter: 'bookmarked' })}
              className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-md border text-left cursor-pointer transition-colors hover:bg-[var(--bg-sidebar-hover)]"
              style={navItemStyle(route.view === 'bank' && route.filter === 'bookmarked')}
            >
              <span className="flex items-center gap-2">
                <Bookmark className="w-4 h-4 shrink-0" style={{ color: 'var(--text-muted)' }} />
                <span className={route.view === 'bank' && route.filter === 'bookmarked' ? 'font-medium' : ''}>
                  Bookmarked Review
                </span>
              </span>
              <span
                className="font-mono text-[10px] px-1.5 py-0.5 rounded font-medium"
                style={{ backgroundColor: 'var(--bg-sidebar-header)', color: 'var(--text-secondary)' }}
              >
                {bookmarkedCount}
              </span>
            </button>
          </div>
        </div>

        {/* Section 3: Cheat Sheet */}
        <div className="pt-3 border-t" style={{ borderColor: 'var(--border-sidebar)' }}>
          <div
            className="px-2 mb-1.5 text-[10px] font-bold uppercase tracking-wider"
            style={{ color: 'var(--text-muted)' }}
          >
            Cheat Sheet
          </div>
          <div className="space-y-0.5">
            <button
              type="button"
              onClick={() => handleNav({ view: 'cheatsheet', tab: 'services' })}
              className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-md border text-left cursor-pointer transition-colors hover:bg-[var(--bg-sidebar-hover)]"
              style={navItemStyle(route.view === 'cheatsheet' && route.tab === 'services')}
            >
              <span className="flex items-center gap-2">
                <Layers className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} />
                <span className={route.view === 'cheatsheet' && route.tab === 'services' ? 'font-medium' : ''}>
                  Services Cheat Sheet
                </span>
              </span>
              <span
                className="font-mono text-[10px] px-1.5 py-0.5 rounded font-medium"
                style={{ backgroundColor: 'var(--bg-sidebar-header)', color: 'var(--text-secondary)' }}
              >
                {totalServices}
              </span>
            </button>
            <button
              type="button"
              onClick={() => handleNav({ view: 'cheatsheet', tab: 'pairs' })}
              className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md border text-left cursor-pointer transition-colors hover:bg-[var(--bg-sidebar-hover)]"
              style={navItemStyle(route.view === 'cheatsheet' && route.tab === 'pairs')}
            >
              <GitCompare className="w-4 h-4 shrink-0" style={{ color: 'var(--text-muted)' }} />
              <span className={route.view === 'cheatsheet' && route.tab === 'pairs' ? 'font-medium' : ''}>
                Confusing Pairs &amp; Drill
              </span>
            </button>
            <button
              type="button"
              onClick={() => handleNav({ view: 'cheatsheet', tab: 'numbers' })}
              className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md border text-left cursor-pointer transition-colors hover:bg-[var(--bg-sidebar-hover)]"
              style={navItemStyle(route.view === 'cheatsheet' && route.tab === 'numbers')}
            >
              <Hash className="w-4 h-4 shrink-0" style={{ color: 'var(--text-muted)' }} />
              <span className={route.view === 'cheatsheet' && route.tab === 'numbers' ? 'font-medium' : ''}>
                Numbers to Memorize
              </span>
            </button>
            <button
              type="button"
              onClick={() => handleNav({ view: 'cheatsheet', tab: 'corrections' })}
              className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-md border text-left cursor-pointer transition-colors hover:bg-[var(--bg-sidebar-hover)]"
              style={navItemStyle(route.view === 'cheatsheet' && route.tab === 'corrections')}
            >
              <span className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" style={{ color: 'var(--callout-trap-border)' }} />
                <span className={route.view === 'cheatsheet' && route.tab === 'corrections' ? 'font-medium' : ''}>
                  Answer-Key Corrections
                </span>
              </span>
              <span
                className="font-mono text-[10px] px-1.5 py-0.5 rounded font-semibold"
                style={{
                  backgroundColor: 'var(--callout-trap-bg)',
                  color: 'var(--callout-trap-title)',
                }}
              >
                5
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
        Pass mark: 700/1000 · 65 Qs · 90m
      </div>
    </aside>
  );

  return (
    <>
      {/* Desktop persistent sidebar */}
      <div className="hidden lg:flex h-screen sticky top-0 shrink-0 z-20">{sidebarContent}</div>

      {/* Mobile slide-over drawer */}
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
