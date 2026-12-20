import { Cloud, Database, LayoutGrid } from 'lucide-react';

export type ActiveSubject = 'hub' | 'aws' | 'dbms';

interface SubjectSwitcherProps {
  active: ActiveSubject;
  onSelect: (subject: ActiveSubject) => void;
  compact?: boolean;
}

export function SubjectSwitcher({ active, onSelect, compact = false }: SubjectSwitcherProps) {
  const items: Array<{ id: ActiveSubject; label: string; shortLabel: string; icon: typeof Cloud }> = [
    { id: 'hub', label: 'All Subjects', shortLabel: 'Hub', icon: LayoutGrid },
    { id: 'aws', label: 'AWS CLF-C02', shortLabel: 'AWS', icon: Cloud },
    { id: 'dbms', label: 'DBMS IT301L', shortLabel: 'DBMS', icon: Database },
  ];

  return (
    <div
      className="inline-flex items-center rounded-md border p-0.5 shrink-0"
      style={{
        backgroundColor: 'var(--bg-page)',
        borderColor: 'var(--border-color)',
      }}
      role="navigation"
      aria-label="Subject switcher"
    >
      {items.map((item) => {
        const isActive = active === item.id;
        const Icon = item.icon;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(item.id)}
            className={`inline-flex items-center gap-1.5 rounded-[4px] border text-[11px] font-semibold cursor-pointer transition-colors ${
              compact ? 'px-2 py-1' : 'px-2.5 py-1'
            }`}
            style={
              isActive
                ? {
                    backgroundColor: 'var(--accent)',
                    borderColor: 'var(--accent)',
                    color: 'var(--accent-fg)',
                  }
                : {
                    backgroundColor: 'transparent',
                    borderColor: 'transparent',
                    color: 'var(--text-secondary)',
                  }
            }
            title={`Switch to ${item.label}`}
          >
            <Icon className="w-3 h-3 shrink-0" />
            <span>{compact ? item.shortLabel : item.label}</span>
          </button>
        );
      })}
    </div>
  );
}
