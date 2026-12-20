import { useMemo } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import type { Components } from 'react-markdown';
import { AlertTriangle, ArrowDown, BookOpen, Lightbulb, ListChecks, PenLine, Star } from 'lucide-react';
import type { Tint } from '../lib/palette';
import { DbmsDiagram } from './DbmsDiagrams';
import { SqlCodeBlock } from './SqlCodeBlock';

// Crisp textbook SVG glyphs for Left (⟕), Right (⟖), and Full (⟗) Outer Join
// so they render identically on every OS/browser without missing Unicode font glyphs.
function OuterJoinGlyph({ type }: { type: 'left' | 'right' | 'full' }) {
  const showLeft = type === 'left' || type === 'full';
  const showRight = type === 'right' || type === 'full';
  const vbWidth = showLeft && showRight ? 26 : 21;
  const shift = showLeft ? 5 : 0;
  return (
    <span
      className="inline-flex items-center align-middle mx-0.5 font-serif italic"
      style={{ color: 'inherit' }}
      aria-label={`${type} outer join`}
    >
      <span className="mr-1">R</span>
      <svg
        viewBox={`0 0 ${vbWidth} 12`}
        width={vbWidth * 0.92}
        height={11}
        className="inline-block shrink-0"
        aria-hidden="true"
      >
        <polygon
          points={`${shift + 1},1.5 ${shift + 14},10.5 ${shift + 14},1.5 ${shift + 1},10.5`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        {showLeft && (
          <>
            <line x1={1} y1={1.5} x2={shift + 1} y2={1.5} stroke="currentColor" strokeWidth="1.25" />
            <line x1={1} y1={10.5} x2={shift + 1} y2={10.5} stroke="currentColor" strokeWidth="1.25" />
          </>
        )}
        {showRight && (
          <>
            <line x1={shift + 14} y1={1.5} x2={shift + 19} y2={1.5} stroke="currentColor" strokeWidth="1.25" />
            <line x1={shift + 14} y1={10.5} x2={shift + 19} y2={10.5} stroke="currentColor" strokeWidth="1.25" />
          </>
        )}
      </svg>
      <span className="ml-1">S</span>
    </span>
  );
}

// Convert outer-join math formulas into inline marker tokens handled by React
// (avoids KaTeX Unicode glyph gaps and invalid MathML)
function replaceOuterJoinTokens(md: string): string {
  return md
    .replace(/\$R\s*\\mathrel\{\u27D5\}\s*S\$/g, '`__OJ_LEFT__`')
    .replace(/\$R\s*\\mathrel\{\u27D6\}\s*S\$/g, '`__OJ_RIGHT__`')
    .replace(/\$R\s*\\mathrel\{\u27D7\}\s*S\$/g, '`__OJ_FULL__`');
}

interface DbmsMarkdownContentProps {
  markdown: string;
  className?: string;
}

/* ------------------------------------------------------------------------- */
/* Revision-style blocks inside markdown                                     */
/*   > [!METHOD] Title      → "How to solve" box (also EXAM, DEF, TIP, TRAP)  */
/*   ```tiles  Term :: def {tint}                                            */
/*   ```steps  one step per line                                             */
/* ------------------------------------------------------------------------- */
type CalloutKind = 'METHOD' | 'EXAM' | 'DEF' | 'TIP' | 'TRAP' | 'PYQ';

const CALLOUTS: Record<CalloutKind, { label: string; tint: Tint; Icon: typeof ListChecks }> = {
  METHOD: { label: 'How to solve this type', tint: 'violet', Icon: ListChecks },
  EXAM: { label: 'Write it like this in the exam', tint: 'green', Icon: PenLine },
  DEF: { label: 'Definition — write this', tint: 'blue', Icon: BookOpen },
  TIP: { label: 'Memory hook', tint: 'yellow', Icon: Lightbulb },
  TRAP: { label: 'Common mistake', tint: 'pink', Icon: AlertTriangle },
  PYQ: { label: 'Asked in the last paper', tint: 'peach', Icon: Star },
};

type Segment =
  | { type: 'diagram'; id: string }
  | { type: 'markdown'; content: string }
  | { type: 'callout'; kind: CalloutKind; title: string; content: string };

function splitSegments(markdown: string): Segment[] {
  const out: Segment[] = [];
  const lines = markdown.split('\n');
  let buf: string[] = [];
  let inFence = false;
  const flush = () => {
    const text = replaceOuterJoinTokens(buf.join('\n'));
    if (text.trim()) out.push({ type: 'markdown', content: text });
    buf = [];
  };
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (/^\s*```/.test(line)) inFence = !inFence;
    if (!inFence) {
      const d = line.trim().match(/^\{\{DIAGRAM:([a-z0-9-]+)\}\}$/);
      if (d) {
        flush();
        out.push({ type: 'diagram', id: d[1] });
        continue;
      }
      const c = line.match(/^>\s*\[!(METHOD|EXAM|DEF|TIP|TRAP|PYQ)\]\s*(.*)$/);
      if (c) {
        flush();
        const body: string[] = [];
        let j = i + 1;
        while (j < lines.length && /^>/.test(lines[j])) {
          body.push(lines[j].replace(/^>\s?/, ''));
          j++;
        }
        out.push({ type: 'callout', kind: c[1] as CalloutKind, title: c[2].trim(), content: replaceOuterJoinTokens(body.join('\n')) });
        i = j - 1;
        continue;
      }
    }
    buf.push(line);
  }
  flush();
  return out;
}

const TINTS: Tint[] = ['green', 'violet', 'yellow', 'peach', 'pink', 'blue', 'orange'];

function InlineMd({ text }: { text: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm, remarkMath]}
      rehypePlugins={[[rehypeKatex, { strict: 'ignore', throwOnError: false }]]}
      components={{ p: ({ children }) => <>{children}</> }}
    >
      {text}
    </ReactMarkdown>
  );
}

/** ```tiles  — "Term :: definition {tint}" per line, optional first line "@cols 3" */
function MdTiles({ raw }: { raw: string }) {
  let cols = 2;
  const items = raw
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .filter((l) => {
      const m = l.match(/^@cols\s+(\d)/);
      if (m) cols = Number(m[1]);
      return !m;
    })
    .map((l) => {
      let tint: Tint | undefined;
      const tm = l.match(/\s*\{(\w+)\}\s*$/);
      if (tm && TINTS.includes(tm[1] as Tint)) {
        tint = tm[1] as Tint;
        l = l.slice(0, tm.index);
      }
      const [term, ...rest] = l.split('::');
      return { term: term.trim(), def: rest.join('::').trim(), tint };
    });
  const grid = cols >= 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : cols === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2';
  return (
    <div className={`not-prose my-4 grid grid-cols-1 gap-2 ${grid}`}>
      {items.map((t, i) => (
        <div key={i} className="rounded-xl px-3.5 py-2.5" style={{ backgroundColor: t.tint ? `var(--tint-${t.tint})` : 'var(--bg-surface-alt)' }}>
          <div className="font-semibold text-[0.92em]" style={{ color: 'var(--ink-strong)' }}>
            <InlineMd text={t.term} />
          </div>
          {t.def && (
            <div className="text-[0.86em] mt-0.5 leading-snug" style={{ color: 'var(--text-secondary)' }}>
              <InlineMd text={t.def} />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

/** ```steps — one step per line, optional first line "@tint violet" */
function MdSteps({ raw }: { raw: string }) {
  let tint: Tint = 'blue';
  const steps = raw
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .filter((l) => {
      const m = l.match(/^@tint\s+(\w+)/);
      if (m && TINTS.includes(m[1] as Tint)) tint = m[1] as Tint;
      return !m;
    });
  return (
    <ol className="not-prose my-4 flex flex-col items-start gap-1">
      {steps.map((s, i) => (
        <li key={i} className="flex flex-col items-start gap-1">
          <span className="inline-flex items-start gap-2 rounded-lg px-3 py-1.5 text-[0.92em]" style={{ backgroundColor: `var(--tint-${tint})`, color: 'var(--ink-strong)' }}>
            <span
              className="mt-[0.15em] inline-flex items-center justify-center w-[19px] h-[19px] shrink-0 rounded-full text-[0.72em] font-bold"
              style={{ backgroundColor: `var(--dot-${tint})`, color: 'var(--bg-surface)' }}
            >
              {i + 1}
            </span>
            <span>
              <InlineMd text={s} />
            </span>
          </span>
          {i < steps.length - 1 && <ArrowDown className="w-3.5 h-3.5 ml-3.5" style={{ color: 'var(--text-muted)' }} aria-hidden="true" />}
        </li>
      ))}
    </ol>
  );
}

export function DbmsMarkdownContent({ markdown, className = '' }: DbmsMarkdownContentProps) {
  const segments = useMemo(() => splitSegments(markdown), [markdown]);

  const components: Components = useMemo(
    () => ({
      table: ({ children }) => (
        <div
          className="my-4 rounded-xl border overflow-x-auto"
          style={{ borderColor: 'var(--border-color)' }}
        >
          <table className="w-full min-w-[440px] border-collapse text-[0.88em] text-left">
            {children}
          </table>
        </div>
      ),
      thead: ({ children }) => (
        <thead
          style={{
            backgroundColor: 'var(--bg-table-head)',
            color: 'var(--text-table-head)',
          }}
        >
          {children}
        </thead>
      ),
      th: ({ children }) => (
        <th
          className="px-3.5 py-2.5 font-semibold text-[0.76em] uppercase tracking-wide whitespace-nowrap border-b"
          style={{ borderColor: 'var(--border-color)' }}
        >
          {children}
        </th>
      ),
      tr: ({ children }) => (
        <tr
          className="border-b last:border-b-0 odd:bg-transparent even:bg-[var(--bg-table-stripe)]"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          {children}
        </tr>
      ),
      td: ({ children }) => (
        <td className="px-3.5 py-2.5 align-top leading-snug">{children}</td>
      ),
      pre: ({ children }) => {
        const child = Array.isArray(children) ? children[0] : children;
        if (child && typeof child === 'object' && 'props' in child) {
          const props = (child as { props: { className?: string; children?: React.ReactNode } }).props;
          const langMatch = /language-([a-zA-Z0-9]+)/.exec(props.className || '');
          const lang = langMatch ? langMatch[1].toLowerCase() : '';
          const rawCode = String(props.children ?? '');
          if (lang === 'tiles') return <MdTiles raw={rawCode} />;
          if (lang === 'steps') return <MdSteps raw={rawCode} />;
          if (lang === 'sql' || lang === 'plsql') {
            return (
              <SqlCodeBlock
                code={rawCode}
                label={/\bDECLARE\b|\bBEGIN\b|\bTRIGGER\b/i.test(rawCode) ? 'PL/SQL' : 'SQL'}
              />
            );
          }
          // Non-SQL blocks (algorithms, RA patterns, crash log traces)
          const label =
            rawCode.includes('<T1, start>')
              ? 'Transaction Log'
              : rawCode.includes('Algorithm to compute') || rawCode.includes('Canonical Cover')
              ? 'Algorithm'
              : rawCode.includes('π_')
              ? 'Relational Algebra Patterns'
              : 'Reference';
          return (
            <div
              className="my-4 rounded-xl border overflow-hidden not-prose"
              style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-surface-alt)' }}
            >
              <div
                className="px-3.5 py-1.5 border-b"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <span
                  className="text-[11px] font-mono font-semibold uppercase tracking-wider"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {label}
                </span>
              </div>
              <pre
                className="p-3.5 overflow-x-auto text-[12.5px] font-mono leading-relaxed m-0"
                style={{ color: 'var(--ink-strong)' }}
              >
                <code>{rawCode.replace(/\n$/, '')}</code>
              </pre>
            </div>
          );
        }
        return (
          <pre
            className="my-4 p-3.5 rounded-lg overflow-x-auto text-xs font-mono leading-relaxed"
            style={{ backgroundColor: 'var(--bg-code)', color: 'var(--code-fg)' }}
          >
            {children}
          </pre>
        );
      },
      code: ({ className: codeClass, children, ...props }) => {
        const txt = String(children ?? '').trim();
        if (txt === '__OJ_LEFT__') return <OuterJoinGlyph type="left" />;
        if (txt === '__OJ_RIGHT__') return <OuterJoinGlyph type="right" />;
        if (txt === '__OJ_FULL__') return <OuterJoinGlyph type="full" />;
        if (/language-/.test(codeClass || '')) {
          return (
            <code className={codeClass} {...props}>
              {children}
            </code>
          );
        }
        return <code {...props}>{children}</code>;
      },
      blockquote: ({ children }) => (
        <blockquote
          className="my-4 rounded-xl border px-4 py-3 text-[0.92em]"
          style={{
            backgroundColor: 'var(--callout-note-bg)',
            borderColor: 'color-mix(in srgb, var(--subject) 45%, transparent)',
          }}
        >
          {children}
        </blockquote>
      ),
    }),
    []
  );

  const renderMd = (content: string, key: string | number) => (
    <ReactMarkdown
      key={key}
      remarkPlugins={[remarkGfm, remarkMath]}
      rehypePlugins={[[rehypeKatex, { strict: 'ignore', throwOnError: false }]]}
      components={components}
    >
      {content}
    </ReactMarkdown>
  );

  return (
    <div className={`doc-prose dbms-prose ${className}`}>
      {segments.map((seg, idx) => {
        if (seg.type === 'diagram') return <DbmsDiagram key={`${seg.id}-${idx}`} id={seg.id} />;
        if (seg.type === 'markdown') return renderMd(seg.content, idx);
        const meta = CALLOUTS[seg.kind];
        const Icon = meta.Icon;
        return (
          <aside
            key={idx}
            className="dbms-callout my-5 rounded-2xl border px-4 sm:px-5 pt-3 pb-3.5"
            style={{
              backgroundColor: `var(--tint-${meta.tint})`,
              borderColor: `color-mix(in srgb, var(--dot-${meta.tint}) 30%, transparent)`,
            }}
          >
            <span
              className="inline-flex items-center gap-1.5 rounded-full pl-2 pr-2.5 py-0.5 mb-2 text-[0.7em] font-bold uppercase tracking-wider"
              style={{ backgroundColor: `var(--dot-${meta.tint})`, color: 'var(--bg-surface)' }}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              {meta.label}
            </span>
            {seg.title && (
              <div className="font-semibold mb-1.5" style={{ color: 'var(--ink-strong)' }}>
                <InlineMd text={seg.title} />
              </div>
            )}
            {seg.content.trim() && renderMd(seg.content, `c-${idx}`)}
          </aside>
        );
      })}
    </div>
  );
}
