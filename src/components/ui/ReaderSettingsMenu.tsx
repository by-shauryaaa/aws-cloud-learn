import { useEffect, useId, useRef, useState } from 'react';
import { Check, Minus, Plus, RotateCcw, Settings2, Type } from 'lucide-react';
import { FONTS, READER_MAX_SIZE, READER_MIN_SIZE, TONES, useReader } from '../../lib/reader';

interface ReaderSettingsMenuProps {
  /** 'icon' = compact "Aa" button for top bars; 'row' = full-width sidebar row */
  variant?: 'icon' | 'row';
  placement?: 'bottom-end' | 'top-start';
}

export function ReaderSettingsMenu({ variant = 'icon', placement = 'bottom-end' }: ReaderSettingsMenuProps) {
  const { settings, update, reset } = useReader();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey, true);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey, true);
    };
  }, [open]);

  const sizeLabel = `${Math.round(
    [86, 93, 100, 108, 116, 126, 138][settings.size - 1] ?? 100
  )}%`;

  const panelPos =
    placement === 'bottom-end'
      ? 'right-0 top-[calc(100%+8px)]'
      : 'left-0 bottom-[calc(100%+8px)]';

  return (
    <div ref={wrapRef} className={`relative ${variant === 'row' ? 'w-full' : ''}`}>
      {variant === 'icon' ? (
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="ui-btn ui-btn-ghost ui-btn-icon"
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls={panelId}
          aria-label="Reading settings: tone, font and text size"
          title="Reading settings"
        >
          <Type className="w-[18px] h-[18px]" />
        </button>
      ) : (
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[0.9rem] transition-colors hover:bg-[var(--bg-sidebar-hover)]"
          style={{ color: 'var(--text-secondary)' }}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls={panelId}
        >
          <Settings2 className="w-4 h-4" />
          Reading settings
        </button>
      )}

      {open && (
        <div
          id={panelId}
          role="dialog"
          aria-label="Reading settings"
          className={`animate-pop absolute z-[60] w-[292px] rounded-2xl border p-4 ${panelPos}`}
          style={{
            backgroundColor: 'var(--bg-raised)',
            borderColor: 'var(--border-color)',
            boxShadow: 'var(--shadow-pop)',
            color: 'var(--text-primary)',
          }}
        >
          {/* Tone */}
          <div className="ui-eyebrow mb-2.5">Tone</div>
          <div className="flex items-start justify-between gap-1" role="radiogroup" aria-label="Tone">
            {TONES.map((t) => {
              const active = settings.tone === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => update({ tone: t.id })}
                  className="flex flex-col items-center gap-1.5 w-[50px]"
                  title={t.label}
                >
                  <span
                    className="relative w-10 h-10 rounded-full flex items-center justify-center text-[13px] font-display font-semibold"
                    style={{
                      backgroundColor: t.bg,
                      color: t.fg,
                      boxShadow: active
                        ? '0 0 0 2px var(--bg-raised), 0 0 0 4px var(--ink-strong)'
                        : 'inset 0 0 0 1px rgba(127,127,127,0.35)',
                    }}
                  >
                    Aa
                    {active && (
                      <span
                        className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: 'var(--ink-strong)', color: 'var(--bg-raised)' }}
                      >
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </span>
                    )}
                  </span>
                  <span
                    className="text-xs"
                    style={{ color: active ? 'var(--ink-strong)' : 'var(--text-muted)', fontWeight: active ? 600 : 400 }}
                  >
                    {t.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Font */}
          <div className="ui-eyebrow mt-5 mb-2.5">Font</div>
          <div
            className="grid grid-cols-3 gap-1 p-1 rounded-xl"
            style={{ backgroundColor: 'var(--bg-surface-alt)' }}
            role="radiogroup"
            aria-label="Reading font"
          >
            {FONTS.map((f) => {
              const active = settings.font === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => update({ font: f.id })}
                  className="flex flex-col items-center py-2 rounded-lg transition-colors"
                  style={
                    active
                      ? { backgroundColor: 'var(--bg-raised)', boxShadow: 'var(--shadow-card)', color: 'var(--ink-strong)' }
                      : { color: 'var(--text-secondary)' }
                  }
                >
                  <span className="text-lg leading-none" style={{ fontFamily: f.family }}>
                    Aa
                  </span>
                  <span className="text-xs mt-1">{f.label}</span>
                </button>
              );
            })}
          </div>

          {/* Size */}
          <div className="flex items-center justify-between mt-5 mb-2.5">
            <span className="ui-eyebrow">Text size</span>
            <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
              {sizeLabel}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="ui-btn ui-btn-sm ui-btn-icon"
              onClick={() => update({ size: Math.max(READER_MIN_SIZE, settings.size - 1) })}
              disabled={settings.size <= READER_MIN_SIZE}
              aria-label="Smaller text"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <div className="flex-1 flex items-center justify-between px-1" aria-hidden="true">
              {Array.from({ length: READER_MAX_SIZE }, (_, i) => i + 1).map((step) => (
                <button
                  key={step}
                  type="button"
                  tabIndex={-1}
                  onClick={() => update({ size: step })}
                  className="w-6 h-6 flex items-center justify-center"
                >
                  <span
                    className="rounded-full transition-all"
                    style={{
                      width: step === settings.size ? 10 : 6,
                      height: step === settings.size ? 10 : 6,
                      backgroundColor:
                        step <= settings.size ? 'var(--ink-strong)' : 'var(--border-color)',
                    }}
                  />
                </button>
              ))}
            </div>
            <button
              type="button"
              className="ui-btn ui-btn-sm ui-btn-icon"
              onClick={() => update({ size: Math.min(READER_MAX_SIZE, settings.size + 1) })}
              disabled={settings.size >= READER_MAX_SIZE}
              aria-label="Larger text"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          <p
            className="mt-4 rounded-xl px-3 py-2.5 text-[calc(0.9rem*var(--reading-scale))] leading-relaxed"
            style={{ fontFamily: 'var(--reading-font)', backgroundColor: 'var(--bg-surface-alt)', color: 'var(--text-primary)' }}
          >
            A transaction is atomic: all of its operations happen, or none do.
          </p>

          <button
            type="button"
            onClick={reset}
            className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium hover:underline"
            style={{ color: 'var(--text-muted)' }}
          >
            <RotateCcw className="w-3 h-3" />
            Reset to defaults
          </button>
        </div>
      )}
    </div>
  );
}
