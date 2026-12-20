import { useEffect, useRef, useState, type ComponentType } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Pause, Play, RotateCcw, Timer } from 'lucide-react';
import type { DbmsUnit } from '../../types/dbms';
import { UNIT_TINTS } from '../../lib/palette';
import { PageHeader } from '../ui/Shell';
import { RevisionNav } from './Visuals';
import { Unit1Revision } from './Unit1';
import { Unit2Revision } from './Unit2';
import { Unit3Revision } from './Unit3';
import { Unit4Revision } from './Unit4';
import { Unit5Revision } from './Unit5';

const UNIT_CONTENT: Record<number, ComponentType> = {
  1: Unit1Revision,
  2: Unit2Revision,
  3: Unit3Revision,
  4: Unit4Revision,
  5: Unit5Revision,
};

const LIMIT = 5 * 60;

/** A 5-minute countdown. The parent remounts it (via key) when the unit changes. */
function useCountdown() {
  const [left, setLeft] = useState(LIMIT);
  const [running, setRunning] = useState(false);
  const tick = useRef<number | null>(null);

  useEffect(() => {
    if (!running) return;
    tick.current = window.setInterval(() => {
      setLeft((s) => {
        if (s <= 1) setRunning(false);
        return Math.max(0, s - 1);
      });
    }, 1000);
    return () => {
      if (tick.current) window.clearInterval(tick.current);
    };
  }, [running]);

  return {
    left,
    running,
    toggle: () => {
      if (left === 0) setLeft(LIMIT);
      setRunning((r) => !r);
    },
    reset: () => {
      setRunning(false);
      setLeft(LIMIT);
    },
  };
}

function TimerPill() {
  const { left, running, toggle, reset } = useCountdown();
  const mm = Math.floor(left / 60);
  const ss = String(left % 60).padStart(2, '0');
  const done = left === 0;
  const pct = ((LIMIT - left) / LIMIT) * 100;
  return (
    <div
      className="inline-flex items-center gap-1 rounded-full border pl-3 pr-1 h-10 relative overflow-hidden"
      style={{ borderColor: done ? 'var(--warn)' : 'var(--border-color)', backgroundColor: 'var(--bg-surface)' }}
    >
      <span
        className="absolute inset-y-0 left-0 pointer-events-none transition-[width] duration-1000 ease-linear"
        style={{ width: `${pct}%`, backgroundColor: 'var(--subject-soft)' }}
        aria-hidden="true"
      />
      <Timer className="w-4 h-4 relative" style={{ color: done ? 'var(--warn)' : 'var(--text-secondary)' }} />
      <span className="relative font-mono text-sm tabular-nums w-[3.2rem] text-center" style={{ color: 'var(--ink-strong)' }} role="timer" aria-live="off">
        {done ? 'Time!' : `${mm}:${ss}`}
      </span>
      <button type="button" onClick={toggle} className="ui-btn ui-btn-primary ui-btn-sm rounded-full relative" aria-label={running ? 'Pause timer' : 'Start 5-minute timer'}>
        {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
        {running ? 'Pause' : left === LIMIT || done ? 'Start' : 'Resume'}
      </button>
      {left !== LIMIT && (
        <button type="button" onClick={reset} className="ui-btn ui-btn-ghost ui-btn-icon relative" aria-label="Reset timer" title="Reset">
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
}

interface DbmsRevisionViewProps {
  units: DbmsUnit[];
  unitNumber: number;
  onChangeUnit: (n: number) => void;
  onOpenTopic: (topicId: string) => void;
  onOpenUnit: (n: number) => void;
}

export function DbmsRevisionView({ units, unitNumber, onChangeUnit, onOpenTopic, onOpenUnit }: DbmsRevisionViewProps) {
  const unit = units.find((u) => u.number === unitNumber) ?? units[0];
  const Content = UNIT_CONTENT[unit.number];
  const tint = UNIT_TINTS[unit.number];
  const idx = units.findIndex((u) => u.number === unit.number);
  const prev = idx > 0 ? units[idx - 1] : null;
  const next = idx < units.length - 1 ? units[idx + 1] : null;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8 sm:py-10">
      <PageHeader
        eyebrow={
          <>
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: `var(--dot-${tint})` }} />
            <span>5-minute revision</span>
            <span aria-hidden="true">·</span>
            <span>Unit {unit.number}</span>
          </>
        }
        title={unit.title}
        description="Every key idea of the unit on one page. Skim the visuals, then open a topic (the 1.2 → buttons) only for what you can't explain from the picture."
        actions={<TimerPill key={unit.number} />}
        meta={
          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Choose unit">
            {units.map((u) => (
              <button
                key={u.number}
                type="button"
                role="tab"
                aria-selected={u.number === unit.number}
                onClick={() => onChangeUnit(u.number)}
                className="ui-chip"
                data-active={u.number === unit.number ? 'true' : undefined}
              >
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: `var(--dot-${UNIT_TINTS[u.number]})` }} />
                Unit {u.number}
              </button>
            ))}
            <button type="button" onClick={() => onOpenUnit(unit.number)} className="ui-btn ui-btn-ghost ui-btn-sm ml-auto">
              <BookOpen className="w-3.5 h-3.5" />
              Full notes for Unit {unit.number}
            </button>
          </div>
        }
      />

      <RevisionNav.Provider value={onOpenTopic}>
        {Content ? (
          <div className="xl:columns-2 gap-4">
            <Content />
          </div>
        ) : (
          <p style={{ color: 'var(--text-secondary)' }}>No revision sheet for this unit yet.</p>
        )}
      </RevisionNav.Provider>

      <nav className="mt-10 grid sm:grid-cols-2 gap-3" aria-label="Revision units">
        {prev ? (
          <button type="button" onClick={() => onChangeUnit(prev.number)} className="ui-card p-4 text-left flex items-center gap-3 hover:shadow-[var(--shadow-pop)] transition-shadow">
            <ArrowLeft className="w-4 h-4 shrink-0" style={{ color: 'var(--text-muted)' }} />
            <span className="min-w-0">
              <span className="block text-xs" style={{ color: 'var(--text-muted)' }}>Previous unit</span>
              <span className="block font-display text-[1.05rem] truncate" style={{ color: 'var(--ink-strong)' }}>
                {prev.number}. {prev.title}
              </span>
            </span>
          </button>
        ) : (
          <span />
        )}
        {next && (
          <button type="button" onClick={() => onChangeUnit(next.number)} className="ui-card p-4 text-right flex items-center justify-end gap-3 hover:shadow-[var(--shadow-pop)] transition-shadow">
            <span className="min-w-0">
              <span className="block text-xs" style={{ color: 'var(--text-muted)' }}>Next unit</span>
              <span className="block font-display text-[1.05rem] truncate" style={{ color: 'var(--ink-strong)' }}>
                {next.number}. {next.title}
              </span>
            </span>
            <ArrowRight className="w-4 h-4 shrink-0" style={{ color: 'var(--text-muted)' }} />
          </button>
        )}
      </nav>
    </div>
  );
}
