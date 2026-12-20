import { AlertTriangle, CheckCircle2, Circle } from 'lucide-react';
import type { MasteryStatus } from '../types/dbms';

interface MasteryPillProps {
  status: MasteryStatus;
  onChange: (next: MasteryStatus) => void;
  /** Smaller buttons for dense lists */
  compact?: boolean;
}

/**
 * Two independent toggles: "Shaky" and "Got it".
 * Pressing the active one again clears it, so there is no separate
 * "Not started" choice to make.
 */
export function MasteryPill({ status, onChange, compact = false }: MasteryPillProps) {
  const size = compact ? 'h-7 px-2.5 text-xs' : 'h-8 px-3 text-[0.8rem]';
  const shaky = status === 'shaky';
  const got = status === 'got_it';
  return (
    <div className="inline-flex items-center gap-1.5 shrink-0" role="group" aria-label="Your confidence">
      <button
        type="button"
        onClick={() => onChange(shaky ? 'not_started' : 'shaky')}
        aria-pressed={shaky}
        title={shaky ? 'Marked shaky — click to clear' : 'Mark as shaky (review later)'}
        className={`inline-flex items-center gap-1.5 rounded-full border font-medium transition-colors ${size}`}
        style={
          shaky
            ? { backgroundColor: 'var(--warn-bg)', borderColor: 'var(--warn)', color: 'var(--warn)' }
            : { backgroundColor: 'transparent', borderColor: 'var(--border-color)', color: 'var(--text-secondary)' }
        }
      >
        <AlertTriangle className="w-3.5 h-3.5" />
        Shaky
      </button>
      <button
        type="button"
        onClick={() => onChange(got ? 'not_started' : 'got_it')}
        aria-pressed={got}
        title={got ? 'Marked got it — click to clear' : 'Mark as got it'}
        className={`inline-flex items-center gap-1.5 rounded-full border font-medium transition-colors ${size}`}
        style={
          got
            ? { backgroundColor: 'var(--ok-bg)', borderColor: 'var(--ok)', color: 'var(--ok)' }
            : { backgroundColor: 'transparent', borderColor: 'var(--border-color)', color: 'var(--text-secondary)' }
        }
      >
        <CheckCircle2 className="w-3.5 h-3.5" />
        Got it
      </button>
    </div>
  );
}

/** Read-only status chip. */
export function MasteryBadge({ status, showNew = false }: { status: MasteryStatus; showNew?: boolean }) {
  if (status === 'got_it') {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full" style={{ backgroundColor: 'var(--ok-bg)', color: 'var(--ok)' }}>
        <CheckCircle2 className="w-3.5 h-3.5" />
        Got it
      </span>
    );
  }
  if (status === 'shaky') {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full" style={{ backgroundColor: 'var(--warn-bg)', color: 'var(--warn)' }}>
        <AlertTriangle className="w-3.5 h-3.5" />
        Shaky
      </span>
    );
  }
  if (!showNew) return null;
  return (
    <span className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: 'var(--badge-bg)', color: 'var(--text-muted)' }}>
      <Circle className="w-3 h-3" />
      Not started
    </span>
  );
}
