import type { ReactNode } from 'react';
import { Brain, Sparkles } from 'lucide-react';
import type { Tint } from '../../lib/palette';
import { Tex } from '../revision/Visuals';

/* ------------------------------------------------------------------------- */
/* MemoryCard: a one-glance overview at the end of a topic                   */
/*   headline — the one sentence to remember                                 */
/*   children — ONE compact visual                                           */
/*   mnemonic — one short hook                                               */
/* ------------------------------------------------------------------------- */
export function MemoryCard({
  code,
  title,
  headline,
  tint,
  mnemonic,
  children,
}: {
  code: string;
  title: string;
  headline: ReactNode;
  tint: Tint;
  mnemonic?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section
      className="@container rounded-2xl border overflow-hidden"
      style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', boxShadow: 'var(--shadow-card)' }}
      aria-label={`Memory card for topic ${code}`}
    >
      <header className="px-4 sm:px-5 pt-3.5 pb-3" style={{ backgroundColor: `var(--tint-${tint})` }}>
        <div className="flex items-center gap-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.08em]" style={{ color: 'var(--text-secondary)' }}>
          <Brain className="w-3.5 h-3.5" />
          At a glance · {code}
        </div>
        <h3 className="font-display text-[1.2rem] leading-snug font-medium mt-0.5" style={{ color: 'var(--ink-strong)' }}>
          {title}
        </h3>
        <p className="mt-1 text-[0.93rem] leading-snug" style={{ color: 'var(--ink-strong)' }}>
          {headline}
        </p>
      </header>
      <div className="px-4 sm:px-5 py-4 text-[0.88rem] leading-relaxed space-y-3" style={{ color: 'var(--text-primary)' }}>
        {children}
        {mnemonic && <Mnemonic>{mnemonic}</Mnemonic>}
      </div>
    </section>
  );
}

/** One-line memory hook */
export function Mnemonic({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-lg px-3 py-1.5 flex gap-2 items-start text-[0.85rem]" style={{ backgroundColor: 'var(--warn-bg)', color: 'var(--ink-strong)' }}>
      <Sparkles className="w-3.5 h-3.5 mt-[0.3em] shrink-0" style={{ color: 'var(--warn)' }} />
      <span>{children}</span>
    </div>
  );
}

/* ------------------------------------------------------------------------- */
/* Acronym: each letter a big coloured block                                 */
/* ------------------------------------------------------------------------- */
export function Acronym({ letters }: { letters: Array<{ l: string; word: ReactNode; note?: ReactNode; tint: Tint }> }) {
  return (
    <div className={`grid gap-2 ${letters.length >= 5 ? 'grid-cols-2 @2xl:grid-cols-3' : letters.length === 4 ? 'grid-cols-1 @md:grid-cols-2' : 'grid-cols-1 @md:grid-cols-3'}`}>
      {letters.map((x, i) => (
        <div key={i} className="rounded-lg p-2 pr-2.5 flex gap-2.5 items-center" style={{ backgroundColor: `var(--tint-${x.tint})` }}>
          <span
            className="shrink-0 w-9 h-9 rounded-md flex items-center justify-center font-display text-[1.3rem] font-semibold"
            style={{ backgroundColor: `var(--dot-${x.tint})`, color: 'var(--bg-surface)' }}
          >
            {x.l}
          </span>
          <span className="min-w-0">
            <span className="block font-semibold text-[0.9rem] leading-tight" style={{ color: 'var(--ink-strong)' }}>
              {x.word}
            </span>
            {x.note && (
              <span className="block text-[0.8rem] leading-snug mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                {x.note}
              </span>
            )}
          </span>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------------- */
/* Formula: the one expression to write in the exam                          */
/* ------------------------------------------------------------------------- */
export function Formula({ tex, caption, tint = 'violet' }: { tex: string; caption?: ReactNode; tint?: Tint }) {
  return (
    <div className="rounded-lg px-3 py-2 text-center" style={{ backgroundColor: `var(--tint-${tint})` }}>
      <div className="text-[1rem]" style={{ color: 'var(--ink-strong)' }}>
        <Tex block>{tex}</Tex>
      </div>
      {caption && (
        <div className="text-[0.8rem] mt-0.5" style={{ color: 'var(--text-secondary)' }}>
          {caption}
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------------- */
/* Spectrum: a scale from one extreme to the other                           */
/* ------------------------------------------------------------------------- */
export function Spectrum({ left, right, stops }: { left: ReactNode; right: ReactNode; stops: Array<{ label: ReactNode; tint: Tint }> }) {
  return (
    <div>
      <div className="flex rounded-xl overflow-hidden">
        {stops.map((s, i) => (
          <div key={i} className="flex-1 px-1.5 py-2 text-center text-[0.8rem] font-semibold leading-tight" style={{ backgroundColor: `var(--tint-${s.tint})`, color: 'var(--ink-strong)' }}>
            {s.label}
          </div>
        ))}
      </div>
      <div className="flex justify-between text-[0.75rem] mt-1" style={{ color: 'var(--text-muted)' }}>
        <span>← {left}</span>
        <span>{right} →</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------------- */
/* Pairs: "X  ⟶  Y" memory rows (symbol → meaning, cause → effect)           */
/* ------------------------------------------------------------------------- */
export function Pairs({ rows, tint = 'blue' }: { rows: Array<[ReactNode, ReactNode]>; tint?: Tint }) {
  return (
    <div className="space-y-1">
      {rows.map(([a, b], i) => (
        <div key={i} className="flex items-stretch gap-2">
          <span
            className="shrink-0 min-w-[5.5rem] max-w-[45%] rounded-md px-2.5 py-1 font-semibold text-[0.84rem] flex items-center"
            style={{ backgroundColor: `var(--tint-${tint})`, color: 'var(--ink-strong)' }}
          >
            {a}
          </span>
          <span className="self-center text-[0.9rem]" style={{ color: 'var(--text-muted)' }} aria-hidden="true">
            →
          </span>
          <span className="flex-1 rounded-md px-2.5 py-1 text-[0.84rem] flex items-center" style={{ backgroundColor: 'var(--bg-surface-alt)', color: 'var(--text-primary)' }}>
            {b}
          </span>
        </div>
      ))}
    </div>
  );
}

/** Two-column grid wrapper for visuals that sit side by side on wide cards */
export function Duo({ children }: { children: ReactNode }) {
  return <div className="grid gap-3 @2xl:grid-cols-2">{children}</div>;
}
