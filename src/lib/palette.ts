/** Pastel tint names (see .tint-* and --dot-* in index.css). */
export type Tint = 'green' | 'violet' | 'yellow' | 'peach' | 'pink' | 'blue' | 'orange';

export const UNIT_TINTS: Record<number, Tint> = {
  1: 'green',
  2: 'violet',
  3: 'yellow',
  4: 'peach',
  5: 'pink',
};

export const DOMAIN_TINTS: Record<string, Tint> = {
  overview: 'orange',
  'domain-1': 'blue',
  'domain-2': 'green',
  'domain-3': 'violet',
  'domain-4': 'yellow',
  'domain-5': 'peach',
  'final-boss': 'pink',
};

export const SUBJECT_TINTS = {
  hub: 'peach',
  aws: 'orange',
  aif: 'violet',
  dbms: 'blue',
} as const;

export const dotVar = (tint: Tint) => `var(--dot-${tint})`;
export const tintVar = (tint: Tint) => `var(--tint-${tint})`;
