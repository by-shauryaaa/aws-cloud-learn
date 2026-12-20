import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  GitCompare,
  Hash,
  Layers,
  RotateCw,
  Shuffle,
  Table as TableIcon,
} from 'lucide-react';
import type { ConfusingPair, KeyCorrection, ServiceCategory } from '../types';
import { ServicesCheatSheet } from './ServicesCheatSheet';
import type { ActiveRoute } from './Sidebar';

interface CheatSheetViewProps {
  tab: 'services' | 'pairs' | 'numbers' | 'corrections';
  pairs: ConfusingPair[];
  corrections: KeyCorrection[];
  serviceCategories: ServiceCategory[];
  totalServices: number;
  serviceQuery?: string;
  onChangeTab: (tab: 'services' | 'pairs' | 'numbers' | 'corrections') => void;
  onNavigate: (route: ActiveRoute) => void;
}

const KEY_NUMBERS: Array<{ category: string; metric: string; value: string; note: string }> = [
  { category: 'Exam Format', metric: 'Total questions (scored + unscored)', value: '65 (50 + 15)', note: 'Multiple choice & multiple response (Choose two+)' },
  { category: 'Exam Format', metric: 'Duration & pass mark', value: '90 min · 700 / 1,000', note: 'Scaled score; no negative marking' },
  { category: 'Domain Weights', metric: 'Domain 1 · Cloud Concepts', value: '24% (~16 Qs)', note: 'Tasks 1.1 – 1.4' },
  { category: 'Domain Weights', metric: 'Domain 2 · Security & Compliance', value: '30% (~19 Qs)', note: 'Tasks 2.1 – 2.4' },
  { category: 'Domain Weights', metric: 'Domain 3 · Cloud Tech & Services', value: '34% (~22 Qs)', note: 'Tasks 3.1 – 3.8' },
  { category: 'Domain Weights', metric: 'Domain 4 · Billing, Pricing & Support', value: '12% (~8 Qs)', note: 'Tasks 4.1 – 4.3' },
  { category: 'Frameworks', metric: 'Advantages of Cloud Computing', value: '6 advantages', note: 'Always fixed (CapEx) → variable (OpEx)' },
  { category: 'Frameworks', metric: 'Well-Architected Framework pillars', value: '6 pillars', note: 'O-S-R-P-C-S (no Availability/Elasticity/Scalability)' },
  { category: 'Frameworks', metric: 'CAF perspectives & phases', value: '6 perspectives · 4 phases', note: 'B-P-G-P-S-O · Envision → Align → Launch → Scale' },
  { category: 'Frameworks', metric: 'Migration strategies ("Rs")', value: '7 Rs', note: 'Rehost, Replatform, Refactor, Repurchase, Retire, Retain, Relocate' },
  { category: 'Compute', metric: 'AWS Lambda max runtime', value: '15 minutes', note: 'Event-driven, pay per request & duration' },
  { category: 'Pricing', metric: 'Spot Instances discount', value: 'Up to 90%', note: 'Interruptible, fault-tolerant / batch workloads' },
  { category: 'Pricing', metric: 'Savings Plans / Reserved Instances', value: 'Up to ~72%', note: '1-year or 3-year commitment for steady workloads' },
  { category: 'Pricing', metric: 'AWS Free Tier plan update', value: 'July 2025', note: 'Free/Paid account-plan credits & always-free offers' },
  { category: 'Storage', metric: 'Amazon S3 durability', value: '11 nines', note: '99.999999999% object durability' },
  { category: 'Storage', metric: 'S3 Glacier Flexible retrieval', value: '< 12 hours', note: 'Standard/Expedited/Bulk retrieval options' },
  { category: 'Storage', metric: 'S3 Glacier Deep Archive retrieval', value: '12 – 48 hours', note: 'Lowest-cost archival storage class' },
  { category: 'Transfer', metric: 'Snowball Edge free period', value: '10 days', note: 'Ingress transfer into S3 is free' },
  { category: 'Transfer', metric: 'Snowmobile capacity (exam bank)', value: '50 – 75 PB', note: 'Legacy / closed to new customers' },
  { category: 'Governance', metric: 'Trusted Advisor categories', value: '5 categories', note: 'Cost, Performance, Security, Fault Tolerance, Service Limits' },
];

export function CheatSheetView({
  tab,
  pairs,
  corrections,
  serviceCategories,
  totalServices,
  serviceQuery,
  onChangeTab,
  onNavigate,
}: CheatSheetViewProps) {
  const [hideRight, setHideRight] = useState(false);
  const [revealedIds, setRevealedIds] = useState<number[]>([]);
  const [drillMode, setDrillMode] = useState<'table' | 'flashcards'>('table');

  // Flashcard state
  const [cardOrder, setCardOrder] = useState<number[]>(() => pairs.map((p) => p.id));
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [knownIds, setKnownIds] = useState<number[]>([]);

  const orderedPairs = cardOrder
    .map((id) => pairs.find((p) => p.id === id))
    .filter(Boolean) as ConfusingPair[];
  const currentCard = orderedPairs[cardIndex] || pairs[0];

  const toggleRowReveal = (id: number) => {
    setRevealedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleHideAll = () => {
    setHideRight((v) => !v);
    setRevealedIds([]);
  };

  const shuffleCards = () => {
    const arr = [...pairs.map((p) => p.id)];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    setCardOrder(arr);
    setCardIndex(0);
    setFlipped(false);
  };

  return (
    <div className="w-full max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <div className="mb-5">
        <h1 className="font-display text-[2rem] sm:text-[2.4rem] leading-tight font-medium tracking-tight">Exam Cheat Sheet &amp; Quick-Drill</h1>
        <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
          High-yield comparisons, verified numbers, and raw PDF answer-key corrections.
        </p>
      </div>

      {/* Tabs */}
      <div
        className="flex flex-wrap gap-1 border-b mb-6"
        style={{ borderColor: 'var(--border-color)' }}
      >
        {[
          { id: 'services' as const, label: `Services (${totalServices})`, icon: Layers },
          { id: 'pairs' as const, label: 'Confusing Pairs (14)', icon: GitCompare },
          { id: 'numbers' as const, label: 'Numbers to Memorize', icon: Hash },
          { id: 'corrections' as const, label: 'Answer-Key Corrections (5)', icon: AlertTriangle },
        ].map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => onChangeTab(t.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold border-b-2 -mb-px cursor-pointer transition-colors ${
                active ? 'border-[var(--accent)]' : 'border-transparent hover:border-[var(--border-color)]'
              }`}
              style={{ color: active ? 'var(--text-primary)' : 'var(--text-secondary)' }}
            >
              <Icon
                className="w-4 h-4"
                style={{ color: active ? 'var(--accent)' : t.id === 'corrections' ? 'var(--callout-trap-border)' : 'currentColor' }}
              />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* Tab 0: Complete Services Cheat Sheet */}
      {tab === 'services' && (
        <ServicesCheatSheet
          categories={serviceCategories}
          totalServices={totalServices}
          initialQuery={serviceQuery}
        />
      )}

      {/* Tab 1: Confusing Pairs */}
      {tab === 'pairs' && (
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div
              className="inline-flex rounded border p-0.5"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-color)',
              }}
            >
              <button
                type="button"
                onClick={() => setDrillMode('table')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-semibold cursor-pointer"
                style={
                  drillMode === 'table'
                    ? { backgroundColor: 'var(--bg-table-head)', color: 'var(--text-table-head)' }
                    : { color: 'var(--text-secondary)' }
                }
              >
                <TableIcon className="w-3.5 h-3.5" />
                Comparison Table
              </button>
              <button
                type="button"
                onClick={() => {
                  setDrillMode('flashcards');
                  setFlipped(false);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-semibold cursor-pointer"
                style={
                  drillMode === 'flashcards'
                    ? { backgroundColor: 'var(--bg-table-head)', color: 'var(--text-table-head)' }
                    : { color: 'var(--text-secondary)' }
                }
              >
                <Layers className="w-3.5 h-3.5" />
                Flashcard Drill
              </button>
            </div>

            {drillMode === 'table' ? (
              <button
                type="button"
                onClick={toggleHideAll}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded text-xs font-bold cursor-pointer border transition-colors"
                style={
                  hideRight
                    ? { backgroundColor: 'var(--accent)', borderColor: 'var(--accent)', color: 'var(--accent-fg)' }
                    : {
                        backgroundColor: 'var(--bg-surface)',
                        borderColor: 'var(--border-color)',
                        color: 'var(--text-primary)',
                      }
                }
              >
                {hideRight ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                {hideRight ? 'Show Right Column' : 'Hide Right Column'}
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono" style={{ color: 'var(--text-secondary)' }}>
                  Known: {knownIds.length} / {pairs.length}
                </span>
                <button
                  type="button"
                  onClick={shuffleCards}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border text-xs font-semibold cursor-pointer hover:border-[var(--accent)]"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-color)',
                  }}
                >
                  <Shuffle className="w-3.5 h-3.5" />
                  Shuffle
                </button>
              </div>
            )}
          </div>

          {drillMode === 'table' ? (
            <div
              className="rounded-md border overflow-hidden"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-color)',
              }}
            >
              {hideRight && (
                <div
                  className="px-4 py-2 text-xs border-b"
                  style={{
                    backgroundColor: 'var(--callout-trap-bg)',
                    borderColor: 'var(--border-color)',
                    color: 'var(--callout-trap-title)',
                  }}
                >
                  Self-test mode active — click any hidden row on the right to reveal its answer.
                </div>
              )}
              <table className="w-full border-collapse text-sm">
                <thead style={{ backgroundColor: 'var(--bg-table-head)', color: 'var(--text-table-head)' }}>
                  <tr>
                    <th className="text-left px-4 py-2.5 text-xs uppercase tracking-wider font-semibold w-[42%]">
                      Confusing Pair
                    </th>
                    <th className="text-left px-4 py-2.5 text-xs uppercase tracking-wider font-semibold">
                      Fast Exam Difference
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {pairs.map((p) => {
                    const hidden = hideRight && !revealedIds.includes(p.id);
                    return (
                      <tr
                        key={p.id}
                        className="border-b last:border-b-0 odd:bg-transparent even:bg-[var(--bg-table-stripe)]"
                        style={{ borderColor: 'var(--border-subtle)' }}
                      >
                        <td className="px-4 py-3 font-semibold align-top">{p.pair}</td>
                        <td className="px-4 py-3 align-top">
                          {hidden ? (
                            <button
                              type="button"
                              onClick={() => toggleRowReveal(p.id)}
                              className="w-full text-left px-3 py-1.5 rounded border border-dashed text-xs font-medium cursor-pointer hover:border-[var(--accent)] transition-colors"
                              style={{
                                backgroundColor: 'var(--bg-page)',
                                borderColor: 'var(--border-color)',
                                color: 'var(--text-muted)',
                              }}
                            >
                              Click to reveal answer
                            </button>
                          ) : (
                            <span
                              onClick={() => hideRight && toggleRowReveal(p.id)}
                              className={hideRight ? 'cursor-pointer' : undefined}
                            >
                              {p.difference}
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="space-y-4">
              <div
                onClick={() => setFlipped((f) => !f)}
                className="rounded-md border p-8 sm:p-12 min-h-[240px] flex flex-col items-center justify-center text-center cursor-pointer select-none transition-colors hover:border-[var(--accent)]"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: flipped ? 'var(--accent)' : 'var(--border-color)',
                }}
              >
                <span
                  className="text-xs font-mono uppercase tracking-wider mb-3 px-2 py-0.5 rounded"
                  style={{
                    backgroundColor: flipped ? 'var(--callout-trap-bg)' : 'var(--badge-bg)',
                    color: flipped ? 'var(--callout-trap-title)' : 'var(--text-secondary)',
                  }}
                >
                  Card {cardIndex + 1} of {orderedPairs.length} · {flipped ? 'Answer' : 'Prompt'}
                </span>

                <div className="text-lg sm:text-xl font-bold max-w-xl leading-snug">
                  {flipped ? currentCard.difference : currentCard.pair}
                </div>

                {flipped && (
                  <div className="text-xs mt-3 font-medium" style={{ color: 'var(--text-muted)' }}>
                    {currentCard.pair}
                  </div>
                )}

                <div
                  className="mt-6 inline-flex items-center gap-1.5 text-xs"
                  style={{ color: 'var(--text-muted)' }}
                >
                  <RotateCw className="w-3.5 h-3.5" />
                  Click card to flip
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setCardIndex((i) => (i - 1 + orderedPairs.length) % orderedPairs.length);
                    setFlipped(false);
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded border text-xs font-semibold cursor-pointer hover:border-[var(--accent)]"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-color)',
                  }}
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Previous
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setKnownIds((prev) =>
                      prev.includes(currentCard.id)
                        ? prev.filter((x) => x !== currentCard.id)
                        : [...prev, currentCard.id]
                    );
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded border text-xs font-semibold cursor-pointer"
                  style={
                    knownIds.includes(currentCard.id)
                      ? {
                          backgroundColor: 'var(--success-bg)',
                          borderColor: 'var(--success-border)',
                          color: 'var(--aws-green)',
                        }
                      : {
                          backgroundColor: 'var(--bg-surface)',
                          borderColor: 'var(--border-color)',
                        }
                  }
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {knownIds.includes(currentCard.id) ? 'Marked Known' : 'Mark as Known'}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setCardIndex((i) => (i + 1) % orderedPairs.length);
                    setFlipped(false);
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded text-xs font-bold cursor-pointer"
                  style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-fg)' }}
                >
                  Next
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Numbers to Memorize */}
      {tab === 'numbers' && (
        <div
          className="rounded-md border overflow-x-auto"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-color)',
          }}
        >
          <table className="w-full border-collapse text-sm">
            <thead style={{ backgroundColor: 'var(--bg-table-head)', color: 'var(--text-table-head)' }}>
              <tr>
                <th className="text-left px-4 py-2.5 text-xs uppercase tracking-wider font-semibold">
                  Category
                </th>
                <th className="text-left px-4 py-2.5 text-xs uppercase tracking-wider font-semibold">
                  Concept / Limit
                </th>
                <th className="text-left px-4 py-2.5 text-xs uppercase tracking-wider font-semibold whitespace-nowrap">
                  Value
                </th>
                <th className="text-left px-4 py-2.5 text-xs uppercase tracking-wider font-semibold">
                  Exam Note
                </th>
              </tr>
            </thead>
            <tbody>
              {KEY_NUMBERS.map((row, idx) => (
                <tr
                  key={idx}
                  className="border-b last:border-b-0 odd:bg-transparent even:bg-[var(--bg-table-stripe)]"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <td className="px-4 py-2.5 text-xs font-semibold whitespace-nowrap" style={{ color: 'var(--text-secondary)' }}>
                    {row.category}
                  </td>
                  <td className="px-4 py-2.5 font-medium">{row.metric}</td>
                  <td className="px-4 py-2.5 font-mono font-bold whitespace-nowrap" style={{ color: 'var(--accent-text)' }}>
                    {row.value}
                  </td>
                  <td className="px-4 py-2.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
                    {row.note}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Tab 3: Answer-Key Corrections */}
      {tab === 'corrections' && (
        <div className="space-y-4">
          <div
            className="rounded-xl border px-4 py-3 text-sm"
            style={{
              backgroundColor: 'var(--callout-trap-bg)',
              borderColor: 'color-mix(in srgb, var(--callout-trap-border) 45%, transparent)',
            }}
          >
            <strong>Trust Official AWS Documentation:</strong> The source PDF answer key contains
            5 known errors or omissions. The interactive Quiz Mode automatically grades against the
            corrected official answers (and flags Q202&apos;s missing option wording).
          </div>

          <div
            className="rounded-md border overflow-x-auto"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-color)',
            }}
          >
            <table className="w-full border-collapse text-sm">
              <thead style={{ backgroundColor: 'var(--bg-table-head)', color: 'var(--text-table-head)' }}>
                <tr>
                  <th className="text-left px-4 py-2.5 text-xs uppercase tracking-wider font-semibold">
                    Q#
                  </th>
                  <th className="text-left px-4 py-2.5 text-xs uppercase tracking-wider font-semibold">
                    Topic Summary
                  </th>
                  <th className="text-left px-4 py-2.5 text-xs uppercase tracking-wider font-semibold">
                    Raw PDF Key
                  </th>
                  <th className="text-left px-4 py-2.5 text-xs uppercase tracking-wider font-semibold">
                    Official Correct Answer
                  </th>
                  <th className="text-right px-4 py-2.5 text-xs uppercase tracking-wider font-semibold">
                    Inspect
                  </th>
                </tr>
              </thead>
              <tbody>
                {corrections.map((c) => (
                  <tr
                    key={c.questionId}
                    className="border-b last:border-b-0 odd:bg-transparent even:bg-[var(--bg-table-stripe)]"
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >
                    <td className="px-4 py-3 font-mono font-bold whitespace-nowrap">
                      Q{c.questionId}
                    </td>
                    <td className="px-4 py-3 align-top">
                      <div className="font-semibold">{c.summary}</div>
                      <div className="text-xs mt-1 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                        {c.explanation}
                      </div>
                    </td>
                    <td className="px-4 py-3 font-mono text-xs whitespace-nowrap align-top" style={{ color: 'var(--aws-red)' }}>
                      {c.rawPdfKey}
                    </td>
                    <td className="px-4 py-3 font-semibold align-top" style={{ color: 'var(--aws-green)' }}>
                      {c.correctAnswer}
                    </td>
                    <td className="px-4 py-3 text-right align-top whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate({
                            view: 'bank',
                            focusQuestionId: c.questionId,
                            filter: 'corrected',
                          })
                        }
                        className="text-xs font-semibold px-2.5 py-1 rounded border cursor-pointer hover:border-[var(--accent)]"
                        style={{
                          backgroundColor: 'var(--bg-page)',
                          borderColor: 'var(--border-color)',
                        }}
                      >
                        View Q{c.questionId} →
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => onNavigate({ view: 'quiz', initialRange: 'corrected' })}
              className="px-4 py-2 rounded text-xs font-bold cursor-pointer"
              style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-fg)' }}
            >
              Drill All 5 Corrected Questions →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
