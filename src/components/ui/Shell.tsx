import { useEffect, useRef, type ReactNode } from 'react';
import { ChevronRight, Clock, Home, Maximize2, Menu, Search, X } from 'lucide-react';
import { dotVar, type Tint } from '../../lib/palette';
import { ReaderSettingsMenu } from './ReaderSettingsMenu';

export type ActiveSubject = 'hub' | 'aws' | 'aif' | 'dbms';

/* ------------------------------------------------------------------------- */
/* Small building blocks                                                     */
/* ------------------------------------------------------------------------- */

export function Dot({ tint, size = 10, color }: { tint?: Tint; size?: number; color?: string }) {
  return (
    <span
      aria-hidden="true"
      className="inline-block rounded-full shrink-0"
      style={{ width: size, height: size, backgroundColor: color ?? (tint ? dotVar(tint) : 'var(--text-muted)') }}
    />
  );
}

export function NavHeading({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div className="flex items-center justify-between px-2.5 mt-5 mb-1.5">
      <span className="text-[0.95rem] font-medium" style={{ color: 'var(--ink-strong)' }}>
        {children}
      </span>
      {action}
    </div>
  );
}

interface NavItemProps {
  label: ReactNode;
  /** Full text for the native tooltip when the label is truncated */
  title?: string;
  active?: boolean;
  dot?: Tint;
  dotColor?: string;
  icon?: ReactNode;
  count?: ReactNode;
  depth?: 0 | 1;
  muted?: boolean;
  onClick: () => void;
  trailing?: ReactNode;
}

export function NavItem({
  label,
  title,
  active = false,
  dot,
  dotColor,
  icon,
  count,
  depth = 0,
  muted = false,
  onClick,
  trailing,
}: NavItemProps) {
  return (
    <div
      className="group flex items-center rounded-lg transition-colors hover:bg-[var(--bg-sidebar-hover)]"
      style={{
        backgroundColor: active ? 'var(--bg-sidebar-active)' : undefined,
        marginLeft: depth ? 18 : 0,
      }}
    >
      <button
        type="button"
        onClick={onClick}
        title={title}
        aria-current={active ? 'page' : undefined}
        className={`flex-1 min-w-0 flex items-center gap-2.5 text-left ${depth ? 'px-2.5 py-[5px]' : 'px-2.5 py-[7px]'}`}
      >
        {icon ?? ((dot || dotColor) && <Dot tint={dot} color={dotColor} size={depth ? 9 : 11} />)}
        <span
          className={`flex-1 min-w-0 truncate ${depth ? 'text-[0.875rem]' : 'text-[0.92rem]'}`}
          style={{
            color: active ? 'var(--ink-strong)' : muted ? 'var(--text-muted)' : 'var(--text-secondary)',
            fontWeight: active ? 600 : 400,
          }}
        >
          {label}
        </span>
        {count !== undefined && count !== null && (
          <span className="text-[0.82rem] tabular-nums shrink-0" style={{ color: 'var(--text-muted)' }}>
            {count}
          </span>
        )}
      </button>
      {trailing}
    </div>
  );
}

/* ------------------------------------------------------------------------- */
/* Sidebar frame (desktop sticky + mobile drawer)                            */
/* ------------------------------------------------------------------------- */

interface SidebarFrameProps {
  activeSubject: ActiveSubject;
  subjectCounts: { aws: string; aif: string; dbms: string };
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onSwitchSubject: (s: ActiveSubject) => void;
  children?: ReactNode;
}

export function SidebarFrame({
  activeSubject,
  subjectCounts,
  mobileOpen,
  onCloseMobile,
  onSwitchSubject,
  children,
}: SidebarFrameProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!mobileOpen) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseMobile();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen, onCloseMobile]);

  const go = (s: ActiveSubject) => {
    onSwitchSubject(s);
    onCloseMobile();
  };

  const content = (isDrawer: boolean) => (
    <aside
      className="flex flex-col h-full w-[288px] shrink-0"
      style={{ backgroundColor: 'var(--bg-sidebar)', color: 'var(--text-primary)' }}
      aria-label="Site navigation"
    >
      <div className="flex items-center justify-between px-5 pt-5 pb-1">
        <button
          type="button"
          onClick={() => go('hub')}
          className="font-display text-[1.35rem] font-semibold tracking-tight"
          style={{ color: 'var(--ink-strong)' }}
        >
          Endsem Prep
        </button>
        {isDrawer && (
          <button
            ref={closeRef}
            type="button"
            onClick={onCloseMobile}
            className="ui-btn ui-btn-ghost ui-btn-icon ui-btn-sm"
            aria-label="Close navigation"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto px-3 pb-4" aria-label="Subjects and sections">
        <div className="mt-3 space-y-0.5">
          <NavItem
            label="Home"
            icon={<Home className="w-4 h-4 shrink-0" style={{ color: 'var(--text-muted)' }} />}
            active={activeSubject === 'hub'}
            onClick={() => go('hub')}
          />
        </div>

        <NavHeading>My subjects</NavHeading>
        <div className="space-y-0.5">
          <NavItem
            label="AWS Cloud Practitioner"
            dot="orange"
            count={subjectCounts.aws}
            active={activeSubject === 'aws' && !children}
            onClick={() => go('aws')}
          />
          <NavItem
            label="AWS AI Practitioner"
            dot="violet"
            count={subjectCounts.aif}
            active={activeSubject === 'aif' && !children}
            onClick={() => go('aif')}
          />
          <NavItem
            label="Database Systems"
            dot="blue"
            count={subjectCounts.dbms}
            active={activeSubject === 'dbms' && !children}
            onClick={() => go('dbms')}
          />
        </div>

        {children && (
          <div
            className="mt-4 pt-1 border-t"
            style={{ borderColor: 'var(--border-sidebar)' }}
          >
            {children}
          </div>
        )}
      </nav>

      <div className="px-3 py-3 border-t" style={{ borderColor: 'var(--border-sidebar)' }}>
        <ReaderSettingsMenu variant="row" placement="top-start" />
      </div>
    </aside>
  );

  return (
    <>
      <div
        className="hidden lg:flex h-screen sticky top-0 shrink-0 z-20 border-r"
        style={{ borderColor: 'var(--border-sidebar)' }}
      >
        {content(false)}
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex" role="dialog" aria-modal="true" aria-label="Navigation">
          <div className="fixed inset-0" style={{ backgroundColor: 'var(--overlay)' }} onClick={onCloseMobile} aria-hidden="true" />
          <div className="relative z-10 flex h-full animate-pop shadow-2xl">{content(true)}</div>
        </div>
      )}
    </>
  );
}

/* ------------------------------------------------------------------------- */
/* Top bar with breadcrumb                                                   */
/* ------------------------------------------------------------------------- */

export interface Crumb {
  label: string;
  dot?: Tint;
  onClick?: () => void;
}

interface TopBarProps {
  crumbs: Crumb[];
  searchLabel?: string;
  timerLabel?: string;
  timerOver?: boolean;
  onOpenTimer?: () => void;
  onEnterFocus?: () => void;
  onOpenMobileSidebar?: () => void;
  onOpenSearch?: () => void;
}

export function TopBar({
  crumbs,
  searchLabel = 'Search',
  timerLabel,
  timerOver,
  onOpenTimer,
  onEnterFocus,
  onOpenMobileSidebar,
  onOpenSearch,
}: TopBarProps) {
  return (
    <header
      className="sticky top-0 z-30 h-14 flex items-center gap-2 px-3 sm:px-6 backdrop-blur-md"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--bg-page) 86%, transparent)',
        borderBottom: '1px solid var(--border-subtle)',
      }}
    >
      {onOpenMobileSidebar && (
        <button
          type="button"
          onClick={onOpenMobileSidebar}
          className="lg:hidden ui-btn ui-btn-ghost ui-btn-icon"
          aria-label="Open navigation"
        >
          <Menu className="w-5 h-5" />
        </button>
      )}

      <nav aria-label="Breadcrumb" className="min-w-0 flex-1 flex items-center">
        <ol className="flex items-center gap-1 min-w-0 text-[0.92rem]">
          {crumbs.map((c, i) => {
            const last = i === crumbs.length - 1;
            const hideOnMobile = !last && i < crumbs.length - 2;
            return (
              <li
                key={`${c.label}-${i}`}
                className={`flex items-center gap-1 min-w-0 ${hideOnMobile ? 'hidden md:flex' : ''} ${last ? '' : 'shrink-0'}`}
              >
                {c.onClick && !last ? (
                  <button
                    type="button"
                    onClick={c.onClick}
                    className="inline-flex items-center gap-1.5 px-1.5 py-1 rounded-md hover:bg-[var(--bg-sidebar-hover)] max-w-[200px]"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {c.dot && <Dot tint={c.dot} size={9} />}
                    <span className="truncate">{c.label}</span>
                  </button>
                ) : (
                  <span
                    className="inline-flex items-center gap-1.5 px-1.5 py-1 min-w-0"
                    style={{ color: last ? 'var(--ink-strong)' : 'var(--text-secondary)', fontWeight: last ? 500 : 400 }}
                    aria-current={last ? 'page' : undefined}
                    title={c.label}
                  >
                    {c.dot && <Dot tint={c.dot} size={9} />}
                    <span className="truncate">{c.label}</span>
                  </span>
                )}
                {!last && (
                  <ChevronRight className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--text-muted)' }} aria-hidden="true" />
                )}
              </li>
            );
          })}
        </ol>
      </nav>

      {onOpenSearch && (
        <button
          type="button"
          onClick={onOpenSearch}
          className="hidden sm:flex items-center gap-2 h-9 pl-3 pr-2 rounded-full border text-left text-[0.85rem] transition-colors hover:border-[var(--text-muted)] w-44 md:w-56 lg:w-64 shrink-0"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-color)', color: 'var(--text-muted)' }}
          aria-label={`${searchLabel} (Ctrl+K)`}
        >
          <Search className="w-4 h-4 shrink-0" />
          <span className="flex-1 truncate">{searchLabel}</span>
          <span className="ui-kbd hidden lg:inline-flex">Ctrl K</span>
        </button>
      )}
      {onOpenSearch && (
        <button
          type="button"
          onClick={onOpenSearch}
          className="sm:hidden ui-btn ui-btn-ghost ui-btn-icon"
          aria-label={searchLabel}
        >
          <Search className="w-[18px] h-[18px]" />
        </button>
      )}

      {timerLabel && onOpenTimer && (
        <button
          type="button"
          onClick={onOpenTimer}
          className="hidden md:inline-flex items-center gap-1.5 h-9 px-3 rounded-full border font-mono text-xs shrink-0"
          style={{
            backgroundColor: timerOver ? 'var(--bad-bg)' : 'var(--bg-surface)',
            borderColor: timerOver ? 'var(--bad)' : 'var(--border-color)',
            color: timerOver ? 'var(--bad)' : 'var(--text-primary)',
          }}
          title="Open study schedule & time tracker"
        >
          <Clock className="w-3.5 h-3.5 shrink-0" />
          <span className="whitespace-nowrap">{timerLabel}</span>
        </button>
      )}

      {onEnterFocus && (
        <button
          type="button"
          onClick={onEnterFocus}
          className="ui-btn shrink-0 rounded-full"
          title="Focus mode (F)"
          aria-label="Enter focus mode"
        >
          <Maximize2 className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Focus</span>
        </button>
      )}

      <ReaderSettingsMenu />
    </header>
  );
}

/* ------------------------------------------------------------------------- */
/* Page header (serif title + description, like the reference)              */
/* ------------------------------------------------------------------------- */

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
  meta,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  meta?: ReactNode;
}) {
  return (
    <header className="mb-7">
      {eyebrow && <div className="mb-2 flex flex-wrap items-center gap-2 text-[0.85rem]" style={{ color: 'var(--text-muted)' }}>{eyebrow}</div>}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <h1
          className="font-display text-[2.1rem] sm:text-[2.75rem] leading-[1.08] font-medium tracking-tight min-w-0"
          style={{ color: 'var(--ink-strong)' }}
        >
          {title}
        </h1>
        {actions && <div className="flex flex-wrap items-center gap-2 pt-1 sm:pt-3">{actions}</div>}
      </div>
      {description && (
        <p className="mt-3 max-w-[62ch] text-[1.02rem] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          {description}
        </p>
      )}
      {meta && <div className="mt-4">{meta}</div>}
    </header>
  );
}

/** Two-segment progress bar (got-it green + shaky amber). */
export function MasteryBar({ got, shaky = 0, total }: { got: number; shaky?: number; total: number }) {
  const t = Math.max(1, total);
  return (
    <div
      className="ui-progress"
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={got}
      aria-label={`${got} of ${total} mastered${shaky ? `, ${shaky} shaky` : ''}`}
    >
      <span style={{ width: `${(got / t) * 100}%`, backgroundColor: 'var(--ok)' }} />
      <span style={{ width: `${(shaky / t) * 100}%`, backgroundColor: 'var(--warn)' }} />
    </div>
  );
}

/** Small progress ring like the reference card corner. */
export function ProgressRing({ value, size = 22 }: { value: number; size?: number }) {
  const r = (size - 4) / 2;
  const c = 2 * Math.PI * r;
  const v = Math.max(0, Math.min(1, value));
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="currentColor" strokeOpacity={0.18} strokeWidth={3} />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="currentColor"
        strokeWidth={3}
        strokeLinecap="round"
        strokeDasharray={`${c * v} ${c}`}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
    </svg>
  );
}
