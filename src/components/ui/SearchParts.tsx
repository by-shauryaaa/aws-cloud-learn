import { useEffect, useRef, type ReactNode } from 'react';
import { Search, X } from 'lucide-react';

export function getSnippet(text: string, query: string, maxLen = 130): string {
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return text.slice(0, maxLen) + (text.length > maxLen ? '…' : '');
  const start = Math.max(0, idx - 40);
  const end = Math.min(text.length, idx + query.length + 80);
  return (start > 0 ? '…' : '') + text.slice(start, end) + (end < text.length ? '…' : '');
}

export function Highlight({ text, query }: { text: string; query: string }) {
  const q = query.trim();
  if (!q) return <>{text}</>;
  const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = text.split(new RegExp(`(${escaped})`, 'gi'));
  return (
    <>
      {parts.map((part, i) =>
        part.toLowerCase() === q.toLowerCase() ? (
          <mark key={i} className="rounded px-0.5" style={{ backgroundColor: 'var(--mark-bg)', color: 'inherit' }}>
            {part}
          </mark>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
}

export function SearchInput({
  open,
  value,
  onChange,
  placeholder,
  onClose,
}: {
  open: boolean;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  onClose: () => void;
}) {
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (open) setTimeout(() => ref.current?.focus(), 10);
  }, [open]);
  return (
    <div className="flex items-center gap-3 px-4 py-3.5 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
      <Search className="w-[18px] h-[18px] shrink-0" style={{ color: 'var(--text-muted)' }} />
      <input
        ref={ref}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="flex-1 bg-transparent outline-none text-[1rem] min-w-0"
        style={{ color: 'var(--text-primary)' }}
      />
      {value && (
        <button type="button" onClick={() => onChange('')} className="ui-btn ui-btn-ghost ui-btn-sm">
          Clear
        </button>
      )}
      <button type="button" onClick={onClose} className="ui-btn ui-btn-ghost ui-btn-icon ui-btn-sm" aria-label="Close search">
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}

export interface SearchTab {
  id: string;
  label: string;
  count: number;
}

export function SearchTabs({ tabs, active, onChange }: { tabs: SearchTab[]; active: string; onChange: (id: string) => void }) {
  return (
    <div className="flex flex-wrap gap-1.5 px-4 py-2.5 border-b" style={{ borderColor: 'var(--border-subtle)' }} role="tablist" aria-label="Result type">
      {tabs.map((t) => (
        <button
          key={t.id}
          type="button"
          role="tab"
          aria-selected={active === t.id}
          data-active={active === t.id}
          className="ui-chip text-xs py-1"
          onClick={() => onChange(t.id)}
          disabled={t.id !== 'all' && t.count === 0}
          style={t.id !== 'all' && t.count === 0 ? { opacity: 0.45 } : undefined}
        >
          {t.label}
          <span className="ui-chip-count">{t.count}</span>
        </button>
      ))}
    </div>
  );
}

export function ResultGroup({ icon, title, children }: { icon: ReactNode; title: ReactNode; children: ReactNode }) {
  return (
    <section>
      <h3 className="px-2 mb-1.5 ui-eyebrow flex items-center gap-1.5">
        {icon}
        {title}
      </h3>
      <div className="space-y-1">{children}</div>
    </section>
  );
}

export function ResultButton({ onClick, label, children }: { onClick: () => void; label: string; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="w-full text-left px-3 py-2.5 rounded-xl border border-transparent transition-colors hover:border-[var(--border-color)] hover:bg-[var(--bg-surface)]"
      style={{ backgroundColor: 'var(--bg-surface-alt)' }}
    >
      {children}
    </button>
  );
}

export function SearchFooter() {
  return (
    <div className="px-4 py-2 border-t text-xs flex items-center justify-between" style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}>
      <span>
        <span className="ui-kbd">Esc</span> to close
      </span>
      <span>
        <span className="ui-kbd">Ctrl K</span> or <span className="ui-kbd">/</span> to open
      </span>
    </div>
  );
}
