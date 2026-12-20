import { createContext, useContext, useMemo, type ReactNode } from 'react';
import katex from 'katex';
import { ArrowDown, ArrowRight } from 'lucide-react';
import type { Tint } from '../../lib/palette';

/* ------------------------------------------------------------------------- */
/* Context: lets any card link to its full topic page                        */
/* ------------------------------------------------------------------------- */
export const RevisionNav = createContext<(topicId: string) => void>(() => {});

/** When set to a topic id, only cards tagged with that topic render (topic-page recap). */
export const RevisionFilter = createContext<string | null>(null);

/* ------------------------------------------------------------------------- */
/* Inline math                                                               */
/* ------------------------------------------------------------------------- */
export function Tex({ children, block = false }: { children: string; block?: boolean }) {
  const html = useMemo(
    () => katex.renderToString(children, { throwOnError: false, displayMode: block, strict: 'ignore' }),
    [children, block]
  );
  return <span className={block ? 'block my-1 overflow-x-auto' : ''} dangerouslySetInnerHTML={{ __html: html }} />;
}

/** Inline code-ish token */
export function K({ children }: { children: ReactNode }) {
  return (
    <code className="font-mono text-[0.82em] px-1.5 py-0.5 rounded-md" style={{ backgroundColor: 'var(--badge-bg)', color: 'var(--badge-text)' }}>
      {children}
    </code>
  );
}

/** Emphasised keyword */
export function B({ children }: { children: ReactNode }) {
  return <strong style={{ color: 'var(--ink-strong)', fontWeight: 650 }}>{children}</strong>;
}

/* ------------------------------------------------------------------------- */
/* Card                                                                      */
/* ------------------------------------------------------------------------- */
interface RCardProps {
  title: string;
  /** Topic id(s) for "Read more" links, e.g. "1.2" */
  topics?: string[];
  wide?: boolean;
  tint?: Tint;
  children: ReactNode;
}

export function RCard({ title, topics = [], wide = false, tint, children }: RCardProps) {
  const open = useContext(RevisionNav);
  const filter = useContext(RevisionFilter);
  if (filter && !topics.includes(filter)) return null;
  const links = filter ? topics.filter((t) => t !== filter) : topics;
  return (
    <section
      className={`@container rounded-2xl border p-4 sm:p-5 flex flex-col min-w-0 mb-4 break-inside-avoid ${wide ? 'xl:[column-span:all]' : ''}`}
      style={{
        backgroundColor: tint ? `var(--tint-${tint})` : 'var(--bg-surface)',
        borderColor: tint ? 'transparent' : 'var(--border-subtle)',
        boxShadow: tint ? undefined : 'var(--shadow-card)',
      }}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <h3 className="font-display text-[1.22rem] leading-snug font-medium" style={{ color: 'var(--ink-strong)' }}>
          {title}
        </h3>
        {links.length > 0 && (
          <div className="flex gap-1 shrink-0">
            {links.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => open(t)}
                className="text-xs font-mono px-2 py-0.5 rounded-full border hover:bg-[var(--bg-sidebar-hover)]"
                style={{ borderColor: 'var(--border-color)', color: 'var(--text-secondary)' }}
                title={`Open the full notes for topic ${t}`}
              >
                {t} →
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="text-[0.9rem] leading-relaxed flex-1" style={{ color: 'var(--text-primary)' }}>
        {children}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------------- */
/* Flow: A → B → C                                                           */
/* ------------------------------------------------------------------------- */
export function Flow({
  steps,
  numbered = false,
  tint = 'blue',
  vertical = false,
}: {
  steps: ReactNode[];
  numbered?: boolean;
  tint?: Tint;
  vertical?: boolean;
}) {
  return (
    <ol className={`flex ${vertical ? 'flex-col items-start' : 'flex-wrap items-center'} gap-1.5`}>
      {steps.map((s, i) => (
        <li key={i} className={`flex ${vertical ? 'flex-col items-start' : 'items-center'} gap-1.5`}>
          <span
            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[0.84rem] font-medium"
            style={{ backgroundColor: `var(--tint-${tint})`, color: 'var(--ink-strong)' }}
          >
            {numbered && (
              <span
                className="inline-flex items-center justify-center w-[18px] h-[18px] rounded-full text-[0.7rem] font-bold"
                style={{ backgroundColor: `var(--dot-${tint})`, color: 'var(--bg-surface)' }}
              >
                {i + 1}
              </span>
            )}
            {s}
          </span>
          {i < steps.length - 1 &&
            (vertical ? (
              <ArrowDown className="w-3.5 h-3.5 ml-3" style={{ color: 'var(--text-muted)' }} aria-hidden="true" />
            ) : (
              <ArrowRight className="w-3.5 h-3.5" style={{ color: 'var(--text-muted)' }} aria-hidden="true" />
            ))}
        </li>
      ))}
    </ol>
  );
}

/* ------------------------------------------------------------------------- */
/* Compare: side-by-side columns                                             */
/* ------------------------------------------------------------------------- */
export interface CompareCol {
  title: ReactNode;
  tint: Tint;
  points: ReactNode[];
  tag?: ReactNode;
}

export function Compare({ cols }: { cols: CompareCol[] }) {
  return (
    <div className={`grid gap-2.5 ${cols.length === 3 ? '@lg:grid-cols-3' : '@xs:grid-cols-2'}`}>
      {cols.map((c, i) => (
        <div key={i} className="rounded-xl p-3" style={{ backgroundColor: `var(--tint-${c.tint})` }}>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="font-semibold text-[0.92rem]" style={{ color: 'var(--ink-strong)' }}>
              {c.title}
            </span>
            {c.tag && (
              <span className="text-[0.7rem] px-1.5 py-0.5 rounded-md font-medium" style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--text-secondary)' }}>
                {c.tag}
              </span>
            )}
          </div>
          <ul className="space-y-1 text-[0.85rem]" style={{ color: 'var(--text-primary)' }}>
            {c.points.map((p, j) => (
              <li key={j} className="flex gap-1.5">
                <span className="mt-[0.55em] w-1 h-1 rounded-full shrink-0" style={{ backgroundColor: `var(--dot-${c.tint})` }} />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------------- */
/* Tiles: grid of term + short definition                                    */
/* ------------------------------------------------------------------------- */
export interface Tile {
  term: ReactNode;
  def?: ReactNode;
  tint?: Tint;
  badge?: ReactNode;
}

export function Tiles({ items, cols = 2 }: { items: Tile[]; cols?: 2 | 3 | 4 }) {
  const grid = cols === 4 ? 'grid-cols-2 @2xl:grid-cols-4' : cols === 3 ? 'grid-cols-1 @md:grid-cols-3' : 'grid-cols-1 @xs:grid-cols-2';
  return (
    <div className={`grid gap-2 ${grid}`}>
      {items.map((t, i) => (
        <div
          key={i}
          className="rounded-xl px-3 py-2.5"
          style={{ backgroundColor: t.tint ? `var(--tint-${t.tint})` : 'var(--bg-surface-alt)' }}
        >
          <div className="flex items-center gap-2">
            {t.badge && (
              <span
                className="inline-flex items-center justify-center min-w-[22px] h-[22px] px-1 rounded-md text-[0.75rem] font-bold"
                style={{ backgroundColor: t.tint ? `var(--dot-${t.tint})` : 'var(--ink-strong)', color: 'var(--bg-surface)' }}
              >
                {t.badge}
              </span>
            )}
            <span className="font-semibold text-[0.88rem]" style={{ color: 'var(--ink-strong)' }}>
              {t.term}
            </span>
          </div>
          {t.def && (
            <div className="text-[0.83rem] mt-0.5 leading-snug" style={{ color: 'var(--text-secondary)' }}>
              {t.def}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------------- */
/* Nested: concentric boxes for "A ⊂ B ⊂ C" hierarchies (outermost first)    */
/* ------------------------------------------------------------------------- */
export function Nested({ layers }: { layers: Array<{ label: ReactNode; note?: ReactNode; tint: Tint }> }) {
  const render = (i: number): ReactNode => {
    const l = layers[i];
    return (
      <div className="rounded-xl p-2 sm:p-2.5" style={{ backgroundColor: `var(--tint-${l.tint})`, border: `1.5px solid var(--dot-${l.tint})` }}>
        <div className="flex flex-wrap items-baseline gap-x-2 px-1 pb-1.5">
          <span className="font-semibold text-[0.88rem]" style={{ color: 'var(--ink-strong)' }}>
            {l.label}
          </span>
          {l.note && (
            <span className="text-[0.8rem]" style={{ color: 'var(--text-secondary)' }}>
              {l.note}
            </span>
          )}
        </div>
        {i < layers.length - 1 && render(i + 1)}
      </div>
    );
  };
  return <div>{render(0)}</div>;
}

/* ------------------------------------------------------------------------- */
/* Ladder: each step adds one rule on top of the previous                    */
/* ------------------------------------------------------------------------- */
export function Ladder({ steps }: { steps: Array<{ label: string; rule: ReactNode; tint: Tint }> }) {
  return (
    <ol className="space-y-1.5">
      {steps.map((s, i) => (
        <li key={i} className="flex items-stretch gap-2" style={{ paddingLeft: `${i * 10}px` }}>
          <span
            className="shrink-0 w-14 rounded-lg flex items-center justify-center font-mono text-[0.8rem] font-bold"
            style={{ backgroundColor: `var(--dot-${s.tint})`, color: 'var(--bg-surface)' }}
          >
            {s.label}
          </span>
          <span className="flex-1 rounded-lg px-2.5 py-1.5 text-[0.85rem]" style={{ backgroundColor: `var(--tint-${s.tint})`, color: 'var(--ink-strong)' }}>
            {s.rule}
          </span>
        </li>
      ))}
    </ol>
  );
}

/* ------------------------------------------------------------------------- */
/* Mini table                                                                */
/* ------------------------------------------------------------------------- */
export function MiniTable({ head, rows, firstColBold = true }: { head: ReactNode[]; rows: ReactNode[][]; firstColBold?: boolean }) {
  return (
    <div className="overflow-x-auto rounded-xl border" style={{ borderColor: 'var(--border-subtle)' }}>
      <table className="w-full text-[0.84rem] border-collapse">
        <thead>
          <tr style={{ backgroundColor: 'var(--bg-surface-alt)' }}>
            {head.map((h, i) => (
              <th key={i} className="text-left font-semibold px-3 py-2 whitespace-nowrap" style={{ color: 'var(--ink-strong)' }}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-t" style={{ borderColor: 'var(--border-subtle)' }}>
              {r.map((c, j) => (
                <td
                  key={j}
                  className="px-3 py-1.5 align-top"
                  style={{ color: j === 0 && firstColBold ? 'var(--ink-strong)' : 'var(--text-primary)', fontWeight: j === 0 && firstColBold ? 600 : 400 }}
                >
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ------------------------------------------------------------------------- */
/* Callout: memory hook                                                      */
/* ------------------------------------------------------------------------- */
export function Hook({ children }: { children: ReactNode }) {
  return (
    <div className="mt-3 rounded-xl px-3 py-2 text-[0.84rem] flex gap-2" style={{ backgroundColor: 'var(--warn-bg)', color: 'var(--ink-strong)' }}>
      <span aria-hidden="true">💡</span>
      <span>{children}</span>
    </div>
  );
}

export function Chips({ items, tint }: { items: ReactNode[]; tint?: Tint }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((c, i) => (
        <span
          key={i}
          className="rounded-full px-2.5 py-0.5 text-[0.82rem]"
          style={{ backgroundColor: tint ? `var(--tint-${tint})` : 'var(--bg-surface-alt)', color: 'var(--ink-strong)' }}
        >
          {c}
        </span>
      ))}
    </div>
  );
}

export function Label({ children }: { children: ReactNode }) {
  return (
    <div className="ui-eyebrow mt-3 mb-1.5 first:mt-0" style={{ fontSize: '0.7rem' }}>
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------------- */
/* SVG helpers (theme-aware via CSS variables)                               */
/* ------------------------------------------------------------------------- */
export const svgText = { fill: 'var(--ink-strong)', fontFamily: 'Inter, system-ui, sans-serif' } as const;
export const svgMuted = { fill: 'var(--text-secondary)', fontFamily: 'Inter, system-ui, sans-serif' } as const;

export function Svg({ w, h, label, children, maxW }: { w: number; h: number; label: string; children: ReactNode; maxW?: number }) {
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" style={{ maxWidth: maxW ?? w }} role="img" aria-label={label}>
      <defs>
        <marker id="rv-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 1 L10 5 L0 9 z" fill="var(--text-secondary)" />
        </marker>
      </defs>
      {children}
    </svg>
  );
}

export function Box({
  x,
  y,
  w,
  h,
  tint,
  label,
  sub,
  rx = 8,
  dashed = false,
  size = 12,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  tint: Tint;
  label: string;
  sub?: string;
  rx?: number;
  dashed?: boolean;
  size?: number;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={rx}
        fill={`var(--tint-${tint})`}
        stroke={`var(--dot-${tint})`}
        strokeWidth={1.5}
        strokeDasharray={dashed ? '5 4' : undefined}
      />
      <text x={x + w / 2} y={y + h / 2 + (sub ? -3 : 4)} textAnchor="middle" fontSize={size} fontWeight={600} style={svgText}>
        {label}
      </text>
      {sub && (
        <text x={x + w / 2} y={y + h / 2 + 12} textAnchor="middle" fontSize={size - 2} style={svgMuted}>
          {sub}
        </text>
      )}
    </g>
  );
}

export function Arrow({ x1, y1, x2, y2, label, dashed = false }: { x1: number; y1: number; x2: number; y2: number; label?: string; dashed?: boolean }) {
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--text-secondary)" strokeWidth={1.4} markerEnd="url(#rv-arrow)" strokeDasharray={dashed ? '4 3' : undefined} />
      {label && (
        <text x={(x1 + x2) / 2 + 6} y={(y1 + y2) / 2 + 4} fontSize={10.5} style={svgMuted}>
          {label}
        </text>
      )}
    </g>
  );
}
