import { useMemo } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import type { Components } from 'react-markdown';
import { AlertTriangle, Info } from 'lucide-react';
import { MermaidDiagram } from './MermaidDiagram';

function slugifyHeading(node: React.ReactNode): string {
  const extract = (n: React.ReactNode): string => {
    if (typeof n === 'string' || typeof n === 'number') return String(n);
    if (Array.isArray(n)) return n.map(extract).join('');
    if (n && typeof n === 'object' && 'props' in n) {
      return extract((n as { props: { children?: React.ReactNode } }).props.children);
    }
    return '';
  };
  return extract(node)
    .toLowerCase()
    .replace(/[`*_~]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function extractText(node: React.ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(extractText).join('');
  if (node && typeof node === 'object' && 'props' in node) {
    return extractText((node as { props: { children?: React.ReactNode } }).props.children);
  }
  return '';
}

interface StudyMarkdownContentProps {
  markdown: string;
  darkMode: boolean;
  className?: string;
}

export function StudyMarkdownContent({
  markdown,
  darkMode,
  className = '',
}: StudyMarkdownContentProps) {
  const processedMarkdown = useMemo(() => {
    return markdown.replace(
      /^\*\*Golden rule:\*\*\s*(.+)$/gim,
      '> **Golden rule:** $1'
    );
  }, [markdown]);

  const components: Components = useMemo(() => {
    const usedIds = new Map<string, number>();
    const makeId = (children: React.ReactNode) => {
      const base = slugifyHeading(children);
      const count = usedIds.get(base) || 0;
      usedIds.set(base, count + 1);
      return count > 0 ? `${base}-${count}` : base;
    };

    return {
      h2: ({ children }) => <h2 id={makeId(children)}>{children}</h2>,
      h3: ({ children }) => <h3 id={makeId(children)}>{children}</h3>,
      h4: ({ children }) => <h4 id={makeId(children)}>{children}</h4>,
      blockquote: ({ children }) => {
        const text = extractText(children);
        const isTrap = /\btrap\b|wrong|warning|caution/i.test(text);
        return (
          <div
            className="my-5 rounded-r-md border-l-4 px-4 py-3.5 text-[0.93em] leading-relaxed"
            style={{
              backgroundColor: isTrap ? 'var(--callout-trap-bg)' : 'var(--callout-note-bg)',
              borderLeftColor: isTrap ? 'var(--callout-trap-border)' : 'var(--callout-note-border)',
            }}
          >
            <div className="flex items-start gap-2.5">
              {isTrap ? (
                <AlertTriangle
                  className="w-4 h-4 mt-0.5 shrink-0"
                  style={{ color: 'var(--callout-trap-border)' }}
                />
              ) : (
                <Info
                  className="w-4 h-4 mt-0.5 shrink-0"
                  style={{ color: 'var(--callout-note-border)' }}
                />
              )}
              <div className="min-w-0 flex-1 [&>p:last-child]:mb-0 [&>ul:last-child]:mb-0">
                {children}
              </div>
            </div>
          </div>
        );
      },
      table: ({ children }) => (
        <div
          className="my-5 rounded-lg border overflow-x-auto"
          style={{ borderColor: 'var(--border-color)' }}
        >
          <table className="w-full border-collapse text-[0.9em] text-left">{children}</table>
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
      em: ({ children }) => {
        const text = extractText(children);
        if (text.length > 0 && text.length <= 42 && !text.includes('.')) {
          return (
            <em
              className="not-italic inline-block text-[0.82em] font-medium px-1.5 py-0.5 my-0.5 rounded border"
              style={{
                backgroundColor: 'var(--badge-bg)',
                borderColor: 'var(--border-color)',
                color: 'var(--badge-text)',
              }}
            >
              {children}
            </em>
          );
        }
        return <em className="italic">{children}</em>;
      },
      pre: ({ children }) => {
        const child = Array.isArray(children) ? children[0] : children;
        if (
          child &&
          typeof child === 'object' &&
          'props' in child &&
          String((child as { props: { className?: string } }).props.className || '').includes(
            'language-mermaid'
          )
        ) {
          return <>{children}</>;
        }
        return (
          <pre
            className="my-5 p-4 rounded-lg overflow-x-auto text-xs font-mono leading-relaxed"
            style={{ backgroundColor: 'var(--bg-code)', color: '#E6EDEB' }}
          >
            {children}
          </pre>
        );
      },
      code: ({ className: codeClass, children, ...props }) => {
        const match = /language-(\w+)/.exec(codeClass || '');
        if (match && match[1] === 'mermaid') {
          return <MermaidDiagram chart={String(children)} darkMode={darkMode} />;
        }
        if (match) {
          return (
            <code className={codeClass} {...props}>
              {children}
            </code>
          );
        }
        return <code {...props}>{children}</code>;
      },
    };
  }, [darkMode]);

  return (
    <div className={`doc-prose ${className}`}>
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {processedMarkdown}
      </ReactMarkdown>
    </div>
  );
}
