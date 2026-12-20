import { createContext, useContext, useLayoutEffect, type ReactNode } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

export type ReaderTone = 'paper' | 'white' | 'sepia' | 'dark' | 'black';
export type ReaderFont = 'serif' | 'sans' | 'mono';

export interface ReaderSettings {
  tone: ReaderTone;
  font: ReaderFont;
  /** 1..7, 3 = default */
  size: number;
}

export const READER_SCALES = [0.86, 0.93, 1, 1.08, 1.16, 1.26, 1.38];
export const READER_MIN_SIZE = 1;
export const READER_MAX_SIZE = READER_SCALES.length;

export const TONES: Array<{ id: ReaderTone; label: string; bg: string; fg: string }> = [
  { id: 'paper', label: 'Paper', bg: '#F3EEE5', fg: '#2A241D' },
  { id: 'white', label: 'White', bg: '#FFFFFF', fg: '#17171A' },
  { id: 'sepia', label: 'Sepia', bg: '#EADCC2', fg: '#3A2A16' },
  { id: 'dark', label: 'Dark', bg: '#25221E', fg: '#F4EEE4' },
  { id: 'black', label: 'Black', bg: '#000000', fg: '#F2F2F2' },
];

export const FONTS: Array<{ id: ReaderFont; label: string; family: string }> = [
  { id: 'serif', label: 'Serif', family: "'Literata', Georgia, serif" },
  { id: 'sans', label: 'Sans', family: "'Inter', system-ui, sans-serif" },
  { id: 'mono', label: 'Mono', family: "'JetBrains Mono', ui-monospace, monospace" },
];

function legacyDefault(): ReaderSettings {
  try {
    const legacy = JSON.parse(window.localStorage.getItem('clf-c02-theme') || '"light"');
    return { tone: legacy === 'dark' ? 'dark' : 'paper', font: 'serif', size: 3 };
  } catch {
    return { tone: 'paper', font: 'serif', size: 3 };
  }
}

export function isDarkTone(tone: ReaderTone) {
  return tone === 'dark' || tone === 'black';
}

interface ReaderContextValue {
  settings: ReaderSettings;
  isDark: boolean;
  update: (patch: Partial<ReaderSettings>) => void;
  reset: () => void;
}

const ReaderContext = createContext<ReaderContextValue | null>(null);

export function ReaderProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useLocalStorage<ReaderSettings>('reader-settings', legacyDefault());

  // Layout effect so attributes are applied before children's effects (Mermaid reads CSS vars)
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-tone', settings.tone);
    root.setAttribute('data-font', settings.font);
    const idx = Math.min(READER_MAX_SIZE, Math.max(READER_MIN_SIZE, settings.size)) - 1;
    root.style.setProperty('--reading-scale', String(READER_SCALES[idx]));
    root.classList.toggle('dark', isDarkTone(settings.tone));
  }, [settings]);

  const value: ReaderContextValue = {
    settings,
    isDark: isDarkTone(settings.tone),
    update: (patch) => setSettings((prev) => ({ ...prev, ...patch })),
    reset: () => setSettings({ tone: 'paper', font: 'serif', size: 3 }),
  };

  return <ReaderContext.Provider value={value}>{children}</ReaderContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useReader(): ReaderContextValue {
  const ctx = useContext(ReaderContext);
  if (!ctx) throw new Error('useReader must be used inside <ReaderProvider>');
  return ctx;
}
