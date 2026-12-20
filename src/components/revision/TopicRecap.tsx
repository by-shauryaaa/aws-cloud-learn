import { Zap } from 'lucide-react';
import { RevisionFilter, RevisionNav } from './Visuals';
import { Unit1Revision } from './Unit1';
import { Unit2Revision } from './Unit2';
import { Unit3Revision } from './Unit3';
import { Unit4Revision } from './Unit4';
import { Unit5Revision } from './Unit5';

/**
 * The 5-minute revision cards tagged with this topic, shown at the end of a topic page.
 * Every unit sheet is rendered through a filter, so a card tagged with a topic from another
 * unit still appears. The section hides itself (via :has) when no card matches.
 */
export function TopicRecap({ topicId, onOpenTopic }: { topicId: string; onOpenTopic: (id: string) => void }) {
  return (
    <section className="hidden has-[.recap-cards_section]:block mt-10" aria-labelledby={`recap-${topicId}`}>
      <div className="flex items-center gap-2 mb-3">
        <Zap className="w-5 h-5" style={{ color: 'var(--text-muted)' }} />
        <h2 id={`recap-${topicId}`} className="font-display text-[1.5rem] font-medium" style={{ color: 'var(--ink-strong)' }}>
          Quick recap
        </h2>
        <span className="text-sm" style={{ color: 'var(--text-muted)' }}>
          the topic at a glance
        </span>
      </div>
      <div className="recap-cards">
        <RevisionNav.Provider value={onOpenTopic}>
          <RevisionFilter.Provider value={topicId}>
            <Unit1Revision />
            <Unit2Revision />
            <Unit3Revision />
            <Unit4Revision />
            <Unit5Revision />
          </RevisionFilter.Provider>
        </RevisionNav.Provider>
      </div>
    </section>
  );
}
