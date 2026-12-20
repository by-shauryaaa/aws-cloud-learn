import { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, ArrowRight, CheckCircle2, Clock, HelpCircle, Maximize2, RotateCcw } from 'lucide-react';
import type { DbmsProgressMap, DbmsQuestion, MasteryStatus } from '../types/dbms';
import { UNIT_TINTS } from '../lib/palette';
import { splitTopicTitle, type FlatTopic } from '../lib/dbms';
import { DbmsMarkdownContent } from './DbmsMarkdownContent';
import { DbmsQuestionCard } from './DbmsQuestionCard';
import { TopicRecap } from './revision/TopicRecap';
import { MasteryBadge } from './MasteryPill';
import { NavCard } from './DbmsUnitView';
import { Dot, PageHeader } from './ui/Shell';
import { FocusLayout } from './ui/FocusLayout';

interface DbmsTopicViewProps {
  current: FlatTopic;
  prev: FlatTopic | null;
  next: FlatTopic | null;
  totalTopics: number;
  topicsDone: number;
  questions: DbmsQuestion[];
  progress: DbmsProgressMap;
  focus: boolean;
  onSetStatus: (id: string, status: MasteryStatus) => void;
  onOpenTopic: (topicId: string) => void;
  onOpenUnit: (unitNumber: number) => void;
  onOpenQbank: (unitNumber: number) => void;
  onEnterFocus: () => void;
  onExitFocus: () => void;
}

export function DbmsTopicView({
  current,
  prev,
  next,
  totalTopics,
  topicsDone,
  questions,
  progress,
  focus,
  onSetStatus,
  onOpenTopic,
  onOpenUnit,
  onOpenQbank,
  onEnterFocus,
  onExitFocus,
}: DbmsTopicViewProps) {
  const { topic, unit } = current;
  const { title, lecture } = splitTopicTitle(topic.title);
  const tint = UNIT_TINTS[unit.number];
  const status: MasteryStatus = progress[topic.id] || 'not_started';
  const [revealed, setRevealed] = useState<Set<string>>(() => new Set());

  useEffect(() => setRevealed(new Set()), [topic.id]);

  const readingMinutes = useMemo(() => {
    const words = topic.plainText.trim().split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.round(words / 190));
  }, [topic.plainText]);

  const toggle = (id: string) =>
    setRevealed((p) => {
      const n = new Set(p);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });

  const nextTopicLabel = next ? `${next.topic.code}` : null;
  const rateAndAdvance = (s: MasteryStatus) => {
    onSetStatus(topic.id, s);
    if (next) onOpenTopic(next.topic.id);
  };

  // End-of-topic self-check: one decision that rates the topic and moves on
  const markRow = (
    <section
      className="rounded-2xl p-5 sm:p-6 text-center"
      style={{ backgroundColor: 'var(--bg-surface-alt)' }}
      aria-labelledby={`selfcheck-${topic.id}`}
    >
      {status === 'not_started' ? (
        <>
          <h2 id={`selfcheck-${topic.id}`} className="font-display text-[1.35rem] font-medium" style={{ color: 'var(--ink-strong)' }}>
            Finished topic {topic.code}?
          </h2>
          <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
            Rate it so you know what to revisit before the exam.
            {next ? ` Either choice takes you to ${nextTopicLabel}.` : ''}
          </p>
          <div className="mt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => rateAndAdvance('shaky')}
              className="ui-btn rounded-full h-11 px-5"
              style={{ borderColor: 'var(--warn)', color: 'var(--warn)', backgroundColor: 'var(--warn-bg)' }}
            >
              <AlertTriangle className="w-4 h-4" />
              Still shaky
              {next && <ArrowRight className="w-4 h-4" />}
            </button>
            <button type="button" onClick={() => rateAndAdvance('got_it')} className="ui-btn ui-btn-primary rounded-full h-11 px-6">
              <CheckCircle2 className="w-4 h-4" />
              Got it
              {next && <ArrowRight className="w-4 h-4" />}
            </button>
          </div>
          <p className="text-xs mt-3" style={{ color: 'var(--text-muted)' }}>
            Shaky topics are collected in Shaky review{focus ? ' · keys: G got it, S shaky' : ''}.
          </p>
        </>
      ) : (
        <>
          <h2 id={`selfcheck-${topic.id}`} className="sr-only">
            Your rating for topic {topic.code}
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
            You rated this topic <MasteryBadge status={status} />
            <button
              type="button"
              onClick={() => onSetStatus(topic.id, status === 'got_it' ? 'shaky' : 'got_it')}
              className="underline underline-offset-2 hover:no-underline"
            >
              Change to {status === 'got_it' ? 'shaky' : 'got it'}
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onSetStatus(topic.id, 'not_started')}
              className="inline-flex items-center gap-1 underline underline-offset-2 hover:no-underline"
            >
              <RotateCcw className="w-3 h-3" /> Clear
            </button>
          </div>
        </>
      )}
    </section>
  );

  const questionSection =
    questions.length > 0 ? (
      <section className="mt-10" aria-labelledby={`qs-${topic.id}`}>
        <div className="flex flex-wrap items-end justify-between gap-2 mb-3">
          <h2 id={`qs-${topic.id}`} className="font-display text-[1.5rem] font-medium" style={{ color: 'var(--ink-strong)' }}>
            Practice questions
            <span className="ml-2 text-base font-sans" style={{ color: 'var(--text-muted)' }}>
              {questions.length}
            </span>
          </h2>
          {!focus && (
            <button type="button" className="ui-btn ui-btn-sm" onClick={() => onOpenQbank(unit.number)}>
              <HelpCircle className="w-3.5 h-3.5" />
              Unit {unit.number} question bank
            </button>
          )}
        </div>
        <div className="space-y-3">
          {questions.map((q) => (
            <DbmsQuestionCard
              key={q.id}
              q={q}
              status={progress[q.id] || 'not_started'}
              open={revealed.has(q.id)}
              onToggle={() => toggle(q.id)}
              onSetStatus={(s) => onSetStatus(q.id, s)}
              onOpenTopic={(code) => code !== topic.code && onOpenTopic(code)}
            />
          ))}
        </div>
      </section>
    ) : null;

  const recapSection = <TopicRecap topicId={topic.code} onOpenTopic={onOpenTopic} />;

  const prevLabel = prev ? `${prev.topic.code} ${splitTopicTitle(prev.topic.title).title}` : '';
  const nextLabel = next ? `${next.topic.code} ${splitTopicTitle(next.topic.title).title}` : '';

  if (focus) {
    return (
      <FocusLayout
        onExit={onExitFocus}
        context={
          <>
            <Dot tint={tint} />
            <span>
              Unit {unit.number} · {unit.shortTitle}
            </span>
            <span aria-hidden="true">·</span>
            <span>Topic {topic.code}</span>
          </>
        }
        title={title}
        meta={
          <>
            {lecture && <span>{lecture}</span>}
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />~{readingMinutes} min read
            </span>
            <span>
              Topic {current.index + 1} of {totalTopics}
            </span>
          </>
        }
        progress={{ done: topicsDone, total: totalTopics, label: 'topics marked “Got it”' }}
        footer={markRow}
        prev={prev ? { label: prevLabel, onClick: () => onOpenTopic(prev.topic.id) } : null}
        next={next ? { label: nextLabel, onClick: () => onOpenTopic(next.topic.id), kicker: next.unit.number !== unit.number ? `Next · Unit ${next.unit.number}` : undefined } : null}
        shortcuts="Esc exit · G got it · S shaky · [ previous · ] next"
      >
        <DbmsMarkdownContent markdown={topic.markdown} className="focus-prose" />
        {recapSection}
        {questionSection}
      </FocusLayout>
    );
  }

  return (
    <div className="max-w-[880px] mx-auto px-4 sm:px-8 py-8 sm:py-10">
      <PageHeader
        eyebrow={
          <>
            <button type="button" onClick={() => onOpenUnit(unit.number)} className="inline-flex items-center gap-1.5 hover:underline">
              <Dot tint={tint} />
              Unit {unit.number} · {unit.shortTitle}
            </button>
            <span aria-hidden="true">·</span>
            <span className="font-mono">Topic {topic.code}</span>
            {lecture && (
              <>
                <span aria-hidden="true">·</span>
                <span>{lecture}</span>
              </>
            )}
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />~{readingMinutes} min
            </span>
          </>
        }
        title={title}
        actions={
          <>
            <button type="button" className="ui-btn rounded-full" onClick={onEnterFocus} title="Focus mode (F)">
              <Maximize2 className="w-3.5 h-3.5" />
              Focus mode
            </button>
          </>
        }
        meta={<MasteryBadge status={status} showNew />}
      />

      <div className="ui-card p-5 sm:p-8">
        <DbmsMarkdownContent markdown={topic.markdown} />
      </div>

      {recapSection}

      {questionSection}

      <div className="mt-10">{markRow}</div>

      <footer className="mt-6 grid sm:grid-cols-2 gap-3">
        {prev ? <NavCard dir="prev" label="Previous topic" title={prevLabel} onClick={() => onOpenTopic(prev.topic.id)} /> : <div />}
        {next ? (
          <NavCard
            dir="next"
            label={next.unit.number !== unit.number ? `Next · Unit ${next.unit.number}` : 'Next topic'}
            title={nextLabel}
            onClick={() => onOpenTopic(next.topic.id)}
          />
        ) : (
          <NavCard dir="next" label="All topics read" title={`Unit ${unit.number} question bank`} onClick={() => onOpenQbank(unit.number)} />
        )}
      </footer>
    </div>
  );
}
