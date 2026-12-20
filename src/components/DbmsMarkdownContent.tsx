import { useMemo } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import type { Components } from 'react-markdown';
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

export function DbmsMarkdownContent({ markdown, className = '' }: DbmsMarkdownContentProps) {
  // Split around {{DIAGRAM:<id>}} markers so SVGs mount cleanly outside <p> tags
  const segments = useMemo(() => {
    const raw = markdown.split(/(\{\{DIAGRAM:[a-z0-9-]+\}\})/g);
    return raw
      .map((s) => {
        const m = s.match(/^\{\{DIAGRAM:([a-z0-9-]+)\}\}$/);
        if (m) return { type: 'diagram' as const, id: m[1] };
        const prepared = replaceOuterJoinTokens(s);
        return prepared.trim() ? { type: 'markdown' as const, content: prepared } : null;
      })
      .filter(Boolean) as Array<
      { type: 'diagram'; id: string } | { type: 'markdown'; content: string }
    >;
  }, [markdown]);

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
          className="my-4 rounded-r-md border-l-4 px-4 py-3 text-[0.92em]"
          style={{
            backgroundColor: 'var(--callout-note-bg)',
            borderLeftColor: 'var(--subject)',
          }}
        >
          {children}
        </blockquote>
      ),
    }),
    []
  );

  return (
    <div className={`doc-prose dbms-prose ${className}`}>
      {segments.map((seg, idx) =>
        seg.type === 'diagram' ? (
          <DbmsDiagram key={`${seg.id}-${idx}`} id={seg.id} />
        ) : (
          <ReactMarkdown
            key={idx}
            remarkPlugins={[remarkGfm, remarkMath]}
            rehypePlugins={[[rehypeKatex, { strict: 'ignore', throwOnError: false }]]}
            components={components}
          >
            {seg.content}
          </ReactMarkdown>
        )
      )}
    </div>
  );
}
