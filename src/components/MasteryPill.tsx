import { CheckCircle2, Circle, AlertTriangle } from 'lucide-react';
import type { MasteryStatus } from '../types/dbms';

interface MasteryPillProps {
  status: MasteryStatus;
  onChange: (next: MasteryStatus) => void;
  compact?: boolean;
}

const OPTIONS: Array<{
  value: MasteryStatus;
  label: string;
  shortLabel: string;
  icon: typeof Circle;
}> = [
  { value: 'not_started', label: 'Not Started', shortLabel: 'New', icon: Circle },
  { value: 'shaky', label: 'Shaky', shortLabel: 'Shaky', icon: AlertTriangle },
  { value: 'got_it', label: 'Got It', shortLabel: 'Got It', icon: CheckCircle2 },
];

export function MasteryPill({ status, onChange, compact = false }: MasteryPillProps) {
  return (
    <div
      className="inline-flex items-center rounded-md border p-0.5 shrink-0"
      style={{
        backgroundColor: 'var(--bg-page)',
        borderColor: 'var(--border-color)',
      }}
      role="group"
      aria-label="Mastery status"
    >
      {OPTIONS.map((opt) => {
        const active = status === opt.value;
        const Icon = opt.icon;
        let activeBg = 'var(--bg-surface)';
        let activeColor = 'var(--ink-strong)';
        let activeBorder = 'var(--border-color)';

        if (active && opt.value === 'got_it') {
          activeBg = 'var(--success-bg)';
          activeColor = 'var(--aws-green)';
          activeBorder = 'var(--success-border)';
        } else if (active && opt.value === 'shaky') {
          activeBg = 'var(--callout-trap-bg)';
          activeColor = 'var(--callout-trap-title)';
          activeBorder = 'var(--callout-trap-border)';
        }

        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className={`inline-flex items-center gap-1 rounded-[4px] border text-[11px] font-semibold cursor-pointer transition-colors ${
              compact ? 'px-1.5 py-0.5' : 'px-2 py-1'
            }`}
            style={
              active
                ? {
                    backgroundColor: activeBg,
                    color: activeColor,
                    borderColor: activeBorder,
                  }
                : {
                    backgroundColor: 'transparent',
                    color: 'var(--text-muted)',
                    borderColor: 'transparent',
                  }
            }
            title={`Mark as ${opt.label}`}
          >
            <Icon className="w-3 h-3 shrink-0" />
            <span className={compact ? 'hidden sm:inline' : 'inline'}>
              {compact ? opt.shortLabel : opt.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export function MasteryBadge({ status }: { status: MasteryStatus }) {
  if (status === 'got_it') {
    return (
      <span
        className="inline-flex items-center gap-1 text-[10px] font-semibold font-mono px-1.5 py-0.5 rounded border"
        style={{
          backgroundColor: 'var(--success-bg)',
          borderColor: 'var(--success-border)',
          color: 'var(--aws-green)',
        }}
      >
        <CheckCircle2 className="w-3 h-3" />
        Got It
      </span>
    );
  }
  if (status === 'shaky') {
    return (
      <span
        className="inline-flex items-center gap-1 text-[10px] font-semibold font-mono px-1.5 py-0.5 rounded border"
        style={{
          backgroundColor: 'var(--callout-trap-bg)',
          borderColor: 'var(--callout-trap-border)',
          color: 'var(--callout-trap-title)',
        }}
      >
        <AlertTriangle className="w-3 h-3" />
        Shaky
      </span>
    );
  }
  return null;
}
