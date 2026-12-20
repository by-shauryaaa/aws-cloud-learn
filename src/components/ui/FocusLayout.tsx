import { useEffect, useState, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, Minimize2 } from 'lucide-react';
import { ReaderSettingsMenu } from './ReaderSettingsMenu';

interface FocusLayoutProps {
  onExit: () => void;
  /** Small context line above the title, e.g. "Unit 1 · Topic 1.1" */
  context: ReactNode;
  title: ReactNode;
  meta?: ReactNode;
  progress?: { done: number; total: number; label: string };
  children: ReactNode;
  footer?: ReactNode;
  prev?: { label: string; onClick: () => void } | null;
  next?: { label: string; onClick: () => void; kicker?: string } | null;
  shortcuts?: string;
}

/**
 * Distraction-free reading page shared by AWS and DBMS focus modes.
 * A thin reading-progress line is the only fixed element.
 */
export function FocusLayout({
  onExit,
  context,
  title,
  meta,
  progress,
  children,
  footer,
  prev,
  next,
  shortcuts,
}: FocusLayoutProps) {
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="min-h-screen w-full" style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--text-primary)' }}>
      <div className="fixed top-0 left-0 right-0 h-[3px] z-40" aria-hidden="true">
        <div className="h-full transition-[width] duration-100" style={{ width: `${scrollPct * 100}%`, backgroundColor: 'var(--subject)' }} />
      </div>

      <div className="w-full max-w-[760px] mx-auto px-5 sm:px-8 pt-5 pb-20 sm:pt-8">
        <div className="flex items-center justify-between gap-3">
          <button type="button" onClick={onExit} className="ui-btn ui-btn-sm rounded-full" title="Exit focus mode (Esc)">
            <Minimize2 className="w-3.5 h-3.5" />
            Exit focus
            <span className="ui-kbd hidden sm:inline-flex">Esc</span>
          </button>
          <ReaderSettingsMenu />
        </div>

        <header className="mt-10 mb-10">
          <div className="text-[0.9rem] flex flex-wrap items-center gap-2" style={{ color: 'var(--text-muted)' }}>
            {context}
          </div>
          <h1 className="font-display text-[2.2rem] sm:text-[2.7rem] leading-[1.1] font-medium tracking-tight mt-3" style={{ color: 'var(--ink-strong)' }}>
            {title}
          </h1>
          {meta && (
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.85rem]" style={{ color: 'var(--text-muted)' }}>
              {meta}
            </div>
          )}
          {progress && (
            <div className="mt-5">
              <div className="flex items-center justify-between text-xs mb-1.5" style={{ color: 'var(--text-muted)' }}>
                <span>
                  {progress.done} of {progress.total} {progress.label}
                </span>
                <span className="tabular-nums">{Math.round((progress.done / Math.max(1, progress.total)) * 100)}%</span>
              </div>
              <div className="ui-progress">
                <span style={{ width: `${(progress.done / Math.max(1, progress.total)) * 100}%`, backgroundColor: 'var(--ok)' }} />
              </div>
            </div>
          )}
        </header>

        <article>{children}</article>

        <footer className="mt-14 pt-8 border-t space-y-6" style={{ borderColor: 'var(--border-subtle)' }}>
          {footer}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {prev ? (
              <button type="button" onClick={prev.onClick} className="ui-card flex items-center gap-3 p-4 text-left hover:border-[var(--text-muted)]">
                <ArrowLeft className="w-4 h-4 shrink-0" style={{ color: 'var(--text-muted)' }} />
                <div className="min-w-0">
                  <div className="text-xs" style={{ color: 'var(--text-muted)' }}>Previous</div>
                  <div className="font-display text-[1.02rem] font-medium truncate" style={{ color: 'var(--ink-strong)' }}>{prev.label}</div>
                </div>
              </button>
            ) : (
              <div />
            )}
            {next ? (
              <button type="button" onClick={next.onClick} className="ui-card flex items-center justify-end gap-3 p-4 text-right hover:border-[var(--text-muted)]">
                <div className="min-w-0">
                  <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{next.kicker ?? 'Next'}</div>
                  <div className="font-display text-[1.02rem] font-medium truncate" style={{ color: 'var(--ink-strong)' }}>{next.label}</div>
                </div>
                <ArrowRight className="w-4 h-4 shrink-0" style={{ color: 'var(--text-muted)' }} />
              </button>
            ) : (
              <div />
            )}
          </div>
          {shortcuts && (
            <p className="text-center text-xs" style={{ color: 'var(--text-muted)' }}>
              {shortcuts}
            </p>
          )}
        </footer>
      </div>
    </div>
  );
}
