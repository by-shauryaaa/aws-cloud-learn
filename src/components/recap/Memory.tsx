import { useState, type ReactNode } from 'react';
import { Brain, Eye, EyeOff, Sparkles } from 'lucide-react';
import type { Tint } from '../../lib/palette';
import { Tex } from '../revision/Visuals';

/* ------------------------------------------------------------------------- */
/* MemoryCard: the end-of-topic recap                                        */
/*   headline  — the one sentence to remember                                */
/*   children  — the visuals                                                 */
/*   mnemonic  — the hook that makes it stick                                */
/*   recall    — close-your-eyes flashcards                                  */
/* ------------------------------------------------------------------------- */
export function MemoryCard({
  code,
  title,
  headline,
  tint,
  mnemonic,
  recall,
  children,
}: {
  code: string;
  title: string;
  headline: ReactNode;
  tint: Tint;
  mnemonic?: ReactNode;
  recall?: Array<{ q: ReactNode; a: ReactNode }>;
  children: ReactNode;
}) {
  return (
    <section
      className="@container rounded-2xl border overflow-hidden"
      style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', boxShadow: 'var(--shadow-card)' }}
      aria-label={`Memory card for topic ${code}`}
    >
      <header className="px-4 sm:px-6 pt-4 sm:pt-5 pb-4" style={{ backgroundColor: `var(--tint-${tint})` }}>
        <div className="flex items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.08em]" style={{ color: 'var(--text-secondary)' }}>
          <Brain className="w-3.5 h-3.5" />
          Memory card · {code}
        </div>
        <h3 className="font-display text-[1.3rem] leading-snug font-medium mt-1" style={{ color: 'var(--ink-strong)' }}>
          {title}
        </h3>
        <p className="mt-2 text-[0.98rem] leading-snug font-medium flex gap-2" style={{ color: 'var(--ink-strong)' }}>
          <span className="w-1 rounded-full shrink-0" style={{ backgroundColor: `var(--dot-${tint})` }} aria-hidden="true" />
          <span>{headline}</span>
        </p>
      </header>
      <div className="px-4 sm:px-6 py-4 sm:py-5 text-[0.9rem] leading-relaxed space-y-3" style={{ color: 'var(--text-primary)' }}>
        {children}
        {mnemonic && <Mnemonic>{mnemonic}</Mnemonic>}
        {recall && recall.length > 0 && <Recall items={recall} />}
      </div>
    </section>
  );
}

/** Big mnemonic strip */
export function Mnemonic({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-xl px-3.5 py-2.5 flex gap-2.5 items-start" style={{ backgroundColor: 'var(--warn-bg)', color: 'var(--ink-strong)' }}>
      <Sparkles className="w-4 h-4 mt-0.5 shrink-0" style={{ color: 'var(--warn)' }} />
      <div className="text-[0.9rem]">
        <span className="font-semibold">Remember it: </span>
        {children}
      </div>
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
        <div key={i} className="rounded-xl p-2.5 flex gap-2.5 items-start" style={{ backgroundColor: `var(--tint-${x.tint})` }}>
          <span
            className="shrink-0 w-10 h-10 rounded-lg flex items-center justify-center font-display text-[1.5rem] font-semibold"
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
    <div className="rounded-xl px-3 py-2.5 text-center" style={{ backgroundColor: `var(--tint-${tint})`, border: `1.5px dashed var(--dot-${tint})` }}>
      <div className="text-[1.08rem]" style={{ color: 'var(--ink-strong)' }}>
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
    <div className="space-y-1.5">
      {rows.map(([a, b], i) => (
        <div key={i} className="flex items-stretch gap-2">
          <span
            className="shrink-0 min-w-[5.5rem] max-w-[45%] rounded-lg px-2.5 py-1.5 font-semibold text-[0.85rem] flex items-center"
            style={{ backgroundColor: `var(--tint-${tint})`, color: 'var(--ink-strong)' }}
          >
            {a}
          </span>
          <span className="self-center text-[0.9rem]" style={{ color: 'var(--text-muted)' }} aria-hidden="true">
            →
          </span>
          <span className="flex-1 rounded-lg px-2.5 py-1.5 text-[0.85rem] flex items-center" style={{ backgroundColor: 'var(--bg-surface-alt)', color: 'var(--text-primary)' }}>
            {b}
          </span>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------------- */
/* Recall: flashcards — try to answer, then tap to check                     */
/* ------------------------------------------------------------------------- */
export function Recall({ items }: { items: Array<{ q: ReactNode; a: ReactNode }> }) {
  const [open, setOpen] = useState<Set<number>>(new Set());
  const all = open.size === items.length;
  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  return (
    <div className="pt-1">
      <div className="flex items-center justify-between gap-2 mb-1.5">
        <div className="ui-eyebrow" style={{ fontSize: '0.7rem' }}>
          Cover &amp; recall — answer in your head, then tap
        </div>
        <button
          type="button"
          className="text-[0.75rem] underline underline-offset-2 hover:no-underline"
          style={{ color: 'var(--text-secondary)' }}
          onClick={() => setOpen(all ? new Set() : new Set(items.map((_, i) => i)))}
        >
          {all ? 'Hide all' : 'Show all'}
        </button>
      </div>
      <div className="grid gap-2 @xl:grid-cols-2">
        {items.map((it, i) => {
          const shown = open.has(i);
          return (
            <button
              key={i}
              type="button"
              onClick={() => toggle(i)}
              aria-expanded={shown}
              className="text-left rounded-xl border px-3 py-2 transition-colors hover:bg-[var(--bg-sidebar-hover)]"
              style={{ borderColor: 'var(--border-color)', backgroundColor: shown ? 'var(--bg-surface-alt)' : 'var(--bg-surface)' }}
            >
              <span className="flex items-start gap-2 text-[0.86rem] font-medium" style={{ color: 'var(--ink-strong)' }}>
                {shown ? <EyeOff className="w-3.5 h-3.5 mt-1 shrink-0" /> : <Eye className="w-3.5 h-3.5 mt-1 shrink-0" />}
                <span>{it.q}</span>
              </span>
              {shown && (
                <span className="block mt-1 pl-5 text-[0.85rem]" style={{ color: 'var(--text-primary)' }}>
                  {it.a}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** Two-column grid wrapper for visuals that sit side by side on wide cards */
export function Duo({ children }: { children: ReactNode }) {
  return <div className="grid gap-3 @2xl:grid-cols-2">{children}</div>;
}
