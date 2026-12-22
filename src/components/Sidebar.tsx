import { useState } from 'react';
import {
  AlertTriangle,
  Bookmark,
  Check,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  Clock,
  Compass,
  FileSearch,
  GitCompare,
  Hash,
  Layers,
  Trophy,
} from 'lucide-react';
import type { StudyBlock } from '../types';
import type { AwsCourseConfig } from '../data/awsCourses';
import { DOMAIN_TINTS } from '../lib/palette';
import { MasteryBar, NavHeading, NavItem } from './ui/Shell';

export type ActiveRoute =
  | { view: 'block'; blockId: string }
  | { view: 'schedule' }
  | { view: 'quiz'; initialRange?: string }
  | { view: 'bank'; focusQuestionId?: number; filter?: 'all' | 'bookmarked' | 'corrected' }
  | { view: 'cheatsheet'; tab: 'services' | 'pairs' | 'numbers' | 'corrections'; serviceQuery?: string };

interface SidebarProps {
  course: AwsCourseConfig;
  completedIds: string[];
  bookmarkedCount: number;
  totalTimeLabel: string;
  route: ActiveRoute;
  onNavigate: (route: ActiveRoute) => void;
  onToggleComplete: (blockId: string) => void;
  onAfterNavigate?: () => void;
}

const iconStyle = { color: 'var(--text-muted)' };

function CheckToggle({ done, label, onClick }: { done: boolean; label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="mr-2 w-[18px] h-[18px] rounded-md shrink-0 flex items-center justify-center border transition-colors"
      style={
        done
          ? { backgroundColor: 'var(--ok)', borderColor: 'var(--ok)', color: 'var(--bg-surface)' }
          : { backgroundColor: 'transparent', borderColor: 'var(--border-color)' }
      }
      aria-label={done ? `Mark ${label} as not done` : `Mark ${label} as done`}
      aria-pressed={done}
      title={done ? 'Done — click to unmark' : 'Mark done'}
    >
      {done && <Check className="w-3 h-3 stroke-[3]" />}
    </button>
  );
}

export function Sidebar({
  course,
  completedIds,
  bookmarkedCount,
  totalTimeLabel,
  route,
  onNavigate,
  onToggleComplete,
  onAfterNavigate,
}: SidebarProps) {
  const { studyGuide, questions } = course;
  const { domains, blocks, totalServices, corrections } = studyGuide;
  const activeBlockId = route.view === 'block' ? route.blockId : null;
  const activeDomain = activeBlockId ? blocks.find((b) => b.id === activeBlockId)?.domainId : null;
  const [manualOpen, setManualOpen] = useState<Record<string, boolean>>({});
  const isOpen = (id: string) => manualOpen[id] ?? (id === activeDomain || !activeDomain);

  const trackable = blocks.filter((b) => b.isTrackable);
  const done = trackable.filter((b) => completedIds.includes(b.id)).length;
  const blockMap = new Map(blocks.map((b) => [b.id, b]));

  const go = (next: ActiveRoute) => {
    onNavigate(next);
    onAfterNavigate?.();
  };
  const is = (pred: boolean) => pred;

  return (
    <div>
      <NavHeading
        action={
          <span className="text-[0.8rem] tabular-nums" style={{ color: 'var(--text-muted)' }}>
            {done}/{trackable.length}
          </span>
        }
      >
        {course.title}
      </NavHeading>
      <div className="px-2.5 mb-2">
        <MasteryBar got={done} total={trackable.length} />
      </div>

      <div className="space-y-0.5">
        <NavItem
          label="Exam overview"
          icon={<Compass className="w-4 h-4 shrink-0" style={iconStyle} />}
          active={activeBlockId === 'overview'}
          onClick={() => go({ view: 'block', blockId: 'overview' })}
        />
        <NavItem
          label="Study schedule"
          icon={<Clock className="w-4 h-4 shrink-0" style={iconStyle} />}
          count={totalTimeLabel}
          active={route.view === 'schedule'}
          onClick={() => go({ view: 'schedule' })}
        />

        {domains.map((domain) => {
          if (domain.id === 'final-boss') {
            const fb = blockMap.get('final-boss');
            if (!fb) return null;
            return (
              <NavItem
                key={domain.id}
                label="Final boss review"
                icon={<Trophy className="w-4 h-4 shrink-0" style={{ color: 'var(--dot-pink)' }} />}
                active={activeBlockId === 'final-boss'}
                onClick={() => go({ view: 'block', blockId: 'final-boss' })}
                trailing={<CheckToggle done={completedIds.includes('final-boss')} label="final boss review" onClick={() => onToggleComplete('final-boss')} />}
              />
            );
          }
          const dBlocks = domain.blockIds.map((id) => blockMap.get(id)).filter(Boolean) as StudyBlock[];
          const dDone = dBlocks.filter((b) => completedIds.includes(b.id)).length;
          const open = isOpen(domain.id);
          return (
            <div key={domain.id}>
              <NavItem
                label={domain.shortTitle}
                title={`${domain.title}${domain.weight ? ` · ${domain.weight} of exam` : ''}`}
                dot={DOMAIN_TINTS[domain.id]}
                count={`${dDone}/${dBlocks.length}`}
                onClick={() => setManualOpen((m) => ({ ...m, [domain.id]: !open }))}
                trailing={
                  <span className="p-1.5 mr-1 opacity-60" aria-hidden="true">
                    {open ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
                  </span>
                }
              />
              {open && (
                <div className="mt-0.5 mb-1.5 space-y-0.5 border-l ml-[17px]" style={{ borderColor: 'var(--border-sidebar)' }}>
                  {dBlocks.map((b) => {
                    const isDone = completedIds.includes(b.id);
                    return (
                      <NavItem
                        key={b.id}
                        depth={1}
                        label={
                          <>
                            <span className="tabular-nums" style={{ color: 'var(--text-muted)' }}>
                              {b.code}
                            </span>{' '}
                            {b.shortTitle}
                          </>
                        }
                        title={`${b.code} ${b.title}`}
                        muted={isDone && activeBlockId !== b.id}
                        active={activeBlockId === b.id}
                        onClick={() => go({ view: 'block', blockId: b.id })}
                        trailing={<CheckToggle done={isDone} label={b.code} onClick={() => onToggleComplete(b.id)} />}
                      />
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <NavHeading>Question bank</NavHeading>
      <div className="space-y-0.5">
        <NavItem
          label="Practice quiz"
          icon={<ClipboardCheck className="w-4 h-4 shrink-0" style={iconStyle} />}
          active={route.view === 'quiz'}
          onClick={() => go({ view: 'quiz' })}
        />
        <NavItem
          label={`All ${questions.length} questions`}
          icon={<FileSearch className="w-4 h-4 shrink-0" style={iconStyle} />}
          active={is(route.view === 'bank' && route.filter !== 'bookmarked')}
          onClick={() => go({ view: 'bank', filter: 'all' })}
        />
        <NavItem
          label="Bookmarked"
          icon={<Bookmark className="w-4 h-4 shrink-0" style={iconStyle} />}
          count={bookmarkedCount}
          active={is(route.view === 'bank' && route.filter === 'bookmarked')}
          onClick={() => go({ view: 'bank', filter: 'bookmarked' })}
        />
      </div>

      <NavHeading>Cheat sheet</NavHeading>
      <div className="space-y-0.5">
        <NavItem
          label="Services"
          icon={<Layers className="w-4 h-4 shrink-0" style={iconStyle} />}
          count={totalServices}
          active={is(route.view === 'cheatsheet' && route.tab === 'services')}
          onClick={() => go({ view: 'cheatsheet', tab: 'services' })}
        />
        <NavItem
          label="Confusing pairs & drill"
          icon={<GitCompare className="w-4 h-4 shrink-0" style={iconStyle} />}
          active={is(route.view === 'cheatsheet' && route.tab === 'pairs')}
          onClick={() => go({ view: 'cheatsheet', tab: 'pairs' })}
        />
        <NavItem
          label="Numbers to memorize"
          icon={<Hash className="w-4 h-4 shrink-0" style={iconStyle} />}
          active={is(route.view === 'cheatsheet' && route.tab === 'numbers')}
          onClick={() => go({ view: 'cheatsheet', tab: 'numbers' })}
        />
        <NavItem
          label={course.cautionsTabLabel}
          icon={<AlertTriangle className="w-4 h-4 shrink-0" style={{ color: 'var(--warn)' }} />}
          count={corrections.length}
          active={is(route.view === 'cheatsheet' && route.tab === 'corrections')}
          onClick={() => go({ view: 'cheatsheet', tab: 'corrections' })}
        />
      </div>

      <p className="px-2.5 mt-5 text-xs" style={{ color: 'var(--text-muted)' }}>
        {course.sidebarFooter}
      </p>
    </div>
  );
}
