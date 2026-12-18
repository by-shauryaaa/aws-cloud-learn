import { useEffect, useId, useState } from 'react';
import mermaid from 'mermaid';

interface MermaidDiagramProps {
  chart: string;
  darkMode: boolean;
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

export function MermaidDiagram({ chart, darkMode }: MermaidDiagramProps) {
  const reactId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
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
          themeVariables: darkMode
            ? {
                background: '#151518',
                primaryColor: '#26262E',
                primaryTextColor: '#FAFAFA',
                primaryBorderColor: '#6B6B7A',
                lineColor: '#FF9900',
                secondaryColor: '#291E0D',
                tertiaryColor: '#1C1C21',
                clusterBkg: '#1B1B20',
                clusterBorder: '#4F4F5C',
                edgeLabelBackground: '#151518',
                textColor: '#FAFAFA',
                nodeTextColor: '#FAFAFA',
              }
            : {
                background: '#FFFFFF',
                primaryColor: '#F4F4F6',
                primaryTextColor: '#18181B',
                primaryBorderColor: '#3F3F46',
                lineColor: '#D97706',
                secondaryColor: '#FFF7E8',
                tertiaryColor: '#F7F7F9',
                clusterBkg: '#F5F5F7',
                clusterBorder: '#A1A1AA',
                edgeLabelBackground: '#FFFFFF',
                textColor: '#18181B',
                nodeTextColor: '#18181B',
              },
          flowchart: {
            curve: 'basis',
            padding: 14,
          },
        });

        const uniqueId = `mermaid-${reactId}-${darkMode ? 'dark' : 'light'}`;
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
  }, [chart, darkMode, reactId]);

  return (
    <div
      className="my-5 rounded-lg border overflow-hidden"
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
            style={{ backgroundColor: 'var(--accent)' }}
          />
          Architecture Diagram
        </span>
        <button
          type="button"
          onClick={() => setShowSource((v) => !v)}
          className="hover:underline cursor-pointer"
          style={{ color: 'var(--text-secondary)' }}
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
            style={{ backgroundColor: 'var(--bg-code)', color: '#DCE4E1' }}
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
