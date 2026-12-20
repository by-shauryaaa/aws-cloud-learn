import { Clock, Maximize2, Menu, Moon, Search, Sun } from 'lucide-react';
import { SubjectSwitcher, type ActiveSubject } from './SubjectSwitcher';

interface TopBarProps {
  sectionLabel: string;
  darkMode: boolean;
  activeSubject?: ActiveSubject;
  searchPlaceholder?: string;
  activeTimerLabel?: string;
  isTimerOver?: boolean;
  showFocusButton?: boolean;
  onSwitchSubject?: (subject: ActiveSubject) => void;
  onOpenSchedule?: () => void;
  onToggleTheme: () => void;
  onEnterFocus?: () => void;
  onOpenMobileSidebar?: () => void;
  onOpenSearch?: () => void;
}

export function TopBar({
  sectionLabel,
  darkMode,
  activeSubject,
  searchPlaceholder = 'Search notes & 450 questions...',
  activeTimerLabel,
  isTimerOver,
  showFocusButton = true,
  onSwitchSubject,
  onOpenSchedule,
  onToggleTheme,
  onEnterFocus,
  onOpenMobileSidebar,
  onOpenSearch,
}: TopBarProps) {
  return (
    <header
      className="sticky top-0 z-30 h-14 border-b flex items-center gap-2.5 sm:gap-3 px-4 sm:px-6"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-color)',
      }}
    >
      {onOpenMobileSidebar && (
        <button
          type="button"
          onClick={onOpenMobileSidebar}
          className="lg:hidden p-2 -ml-2 rounded-md hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
          style={{ color: 'var(--text-primary)' }}
          aria-label="Open navigation menu"
        >
          <Menu className="w-5 h-5" />
        </button>
      )}

      {/* Subject Switcher (visible on md+ for quick jumps) */}
      {activeSubject && onSwitchSubject && (
        <div className={activeSubject === 'hub' ? 'flex' : 'hidden sm:flex'}>
          <SubjectSwitcher active={activeSubject} onSelect={onSwitchSubject} compact />
        </div>
      )}

      {/* Current section breadcrumb */}
      <div className="hidden 2xl:flex items-center min-w-0 flex-1">
        <span
          className="text-xs font-medium truncate"
          style={{ color: 'var(--text-secondary)' }}
        >
          {sectionLabel}
        </span>
      </div>

      {/* Spacer when breadcrumb is hidden */}
      <div className={onOpenSearch ? 'hidden md:block 2xl:hidden flex-1 min-w-0' : 'flex-1 2xl:hidden'} />

      {/* Global Search trigger */}
      {onOpenSearch && (
        <button
          type="button"
          onClick={onOpenSearch}
          className="flex-1 md:flex-none md:w-52 lg:w-60 xl:w-64 flex items-center gap-2 h-9 px-3 rounded-md border text-left text-sm cursor-pointer transition-colors hover:border-[var(--accent)] min-w-0"
          style={{
            backgroundColor: 'var(--bg-page)',
            borderColor: 'var(--border-color)',
            color: 'var(--text-muted)',
          }}
        >
          <Search className="w-4 h-4 shrink-0" />
          <span className="flex-1 truncate text-xs sm:text-[13px]">
            {searchPlaceholder}
          </span>
          <kbd
            className="hidden xl:inline-flex items-center px-1.5 py-0.5 text-[10px] font-mono rounded border shrink-0"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-color)',
              color: 'var(--text-secondary)',
            }}
          >
            Ctrl+K
          </kbd>
        </button>
      )}

      {/* Live Schedule Timer pill */}
      {activeTimerLabel && onOpenSchedule && (
        <button
          type="button"
          onClick={onOpenSchedule}
          className="hidden sm:inline-flex items-center gap-1.5 h-9 px-2.5 rounded-md border font-mono text-[11px] font-semibold cursor-pointer shrink-0 transition-colors hover:border-[var(--accent)]"
          style={{
            backgroundColor: isTimerOver ? 'var(--error-bg)' : 'var(--bg-page)',
            borderColor: isTimerOver ? 'var(--error-border)' : 'var(--border-color)',
            color: isTimerOver ? 'var(--aws-red)' : 'var(--text-primary)',
          }}
          title="Open Study Schedule & Time Tracker"
        >
          <Clock
            className="w-3.5 h-3.5 shrink-0"
            style={{ color: isTimerOver ? 'var(--aws-red)' : 'var(--accent)' }}
          />
          <span className="whitespace-nowrap">{activeTimerLabel}</span>
        </button>
      )}

      {/* Focus Mode trigger */}
      {showFocusButton && onEnterFocus && (
        <button
          type="button"
          onClick={onEnterFocus}
          className="h-9 px-2.5 sm:px-3 rounded-md border inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer shrink-0 transition-colors hover:border-[var(--accent)]"
          style={{
            backgroundColor: 'var(--accent-soft)',
            borderColor: 'var(--accent)',
            color: 'var(--accent-text)',
          }}
          title="Enter distraction-free Focus Mode (F)"
          aria-label="Enter Focus Mode"
        >
          <Maximize2 className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Focus</span>
        </button>
      )}

      {/* Dark/Light toggle */}
      <button
        type="button"
        onClick={onToggleTheme}
        className="h-9 px-2.5 sm:px-3 rounded-md border inline-flex items-center gap-1.5 text-xs font-medium cursor-pointer shrink-0 transition-colors hover:border-[var(--accent)]"
        style={{
          backgroundColor: 'var(--bg-page)',
          borderColor: 'var(--border-color)',
          color: 'var(--text-primary)',
        }}
        title={darkMode ? 'Switch to light reading mode' : 'Switch to dark reading mode'}
        aria-label={darkMode ? 'Switch to light reading mode' : 'Switch to dark reading mode'}
      >
        {darkMode ? (
          <>
            <Sun className="w-4 h-4" style={{ color: 'var(--accent)' }} />
            <span className="hidden sm:inline">Light</span>
          </>
        ) : (
          <>
            <Moon className="w-4 h-4" style={{ color: 'var(--text-secondary)' }} />
            <span className="hidden sm:inline">Dark</span>
          </>
        )}
      </button>
    </header>
  );
}
