import { useEffect, useId, useState } from 'react';
import mermaid from 'mermaid';
import { useReader } from '../lib/reader';

interface MermaidDiagramProps {
  chart: string;
}

function normalizeChart(raw: string): string {
  return raw
    .trim()
    .replace(/\[([^\[\]]+)\]/g, (_match, inner: string) => {
      const cleaned = inner.replace(/\\n/g, '<br/>').trim();
      if (cleaned.startsWith('"') && cleaned.endsWith('"')) {
        return `[${cleaned}]`;
      }
      if (/[()&/:;,]/.test(cleaned)) {
        return `["${cleaned.replace(/"/g, "'")}"]`;
      }
      return `[${cleaned}]`;
    });
}

/** Resolve the current tone's CSS variables to concrete colours for Mermaid. */
function themeFromCss() {
  const cs = getComputedStyle(document.documentElement);
  const v = (name: string, fallback: string) => cs.getPropertyValue(name).trim() || fallback;
  const surface = v('--bg-surface', '#FFFFFF');
  const ink = v('--ink-strong', '#18181B');
  return {
    background: surface,
    primaryColor: v('--bg-surface-alt', '#F4F4F6'),
    primaryTextColor: ink,
    primaryBorderColor: v('--text-muted', '#3F3F46'),
    lineColor: v('--dot-orange', '#D97706'),
    secondaryColor: v('--tint-orange', '#FFF7E8'),
    tertiaryColor: v('--bg-table-stripe', '#F7F7F9'),
    clusterBkg: v('--bg-surface-alt', '#F5F5F7'),
    clusterBorder: v('--border-color', '#A1A1AA'),
    edgeLabelBackground: surface,
    textColor: ink,
    nodeTextColor: ink,
  };
}

export function MermaidDiagram({ chart }: MermaidDiagramProps) {
  const reactId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const { settings } = useReader();
  const tone = settings.tone;
  const [svg, setSvg] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [showSource, setShowSource] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function renderDiagram() {
      try {
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: 'loose',
          theme: 'base',
          fontFamily: "'Inter', system-ui, sans-serif",
          themeVariables: themeFromCss(),
          flowchart: {
            curve: 'basis',
            padding: 14,
          },
        });

        const uniqueId = `mermaid-${reactId}-${tone}`;
        const normalized = normalizeChart(chart);
        const { svg: renderedSvg } = await mermaid.render(uniqueId, normalized);
        if (!cancelled) {
          setSvg(renderedSvg);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Unable to render diagram');
        }
      }
    }

    renderDiagram();
    return () => {
      cancelled = true;
    };
  }, [chart, tone, reactId]);

  return (
    <div
      className="my-5 rounded-xl border overflow-hidden"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-color)',
      }}
    >
      <div
        className="flex items-center justify-between px-3.5 py-2 border-b text-xs font-medium"
        style={{
          backgroundColor: 'var(--bg-surface-alt)',
          borderColor: 'var(--border-color)',
          color: 'var(--text-secondary)',
        }}
      >
        <span className="inline-flex items-center gap-2 uppercase tracking-wider font-semibold">
          <span
            className="inline-block w-2 h-2 rounded-full"
            style={{ backgroundColor: 'var(--dot-orange)' }}
          />
          Architecture Diagram
        </span>
        <button
          type="button"
          onClick={() => setShowSource((v) => !v)}
          className="hover:underline cursor-pointer"
          style={{ color: 'var(--text-secondary)' }}
          aria-pressed={showSource}
        >
          {showSource ? 'View diagram' : 'View source'}
        </button>
      </div>

      {showSource || error ? (
        <div className="p-4">
          {error && (
            <p className="text-xs mb-2 font-medium" style={{ color: 'var(--aws-red)' }}>
              Diagram fallback: {error}
            </p>
          )}
          <pre
            className="p-3 rounded-md text-xs overflow-x-auto font-mono"
            style={{ backgroundColor: 'var(--bg-code)', color: 'var(--code-fg)' }}
          >
            {chart.trim()}
          </pre>
        </div>
      ) : (
        <div
          className="mermaid-container p-4 sm:p-5 overflow-x-auto"
          dangerouslySetInnerHTML={{ __html: svg }}
        />
      )}
    </div>
  );
}
