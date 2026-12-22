import { ArrowRight, BookOpen, BrainCircuit, ClipboardCheck, Cloud, Database, FileText, Layers } from 'lucide-react';
import type { DbmsData, DbmsProgressMap } from '../types/dbms';
import type { StudyBlock, StudyDomain } from '../types';
import { DOMAIN_TINTS, UNIT_TINTS } from '../lib/palette';
import { allItemIds, countStatus, unitItemIds } from '../lib/dbms';
import { MasteryBar, PageHeader, ProgressRing } from './ui/Shell';

interface SubjectHubViewProps {
  awsBlocks: StudyBlock[];
  awsDomains: StudyDomain[];
  awsCompletedIds: string[];
  awsTotalServices: number;
  aifBlocks: StudyBlock[];
  aifDomains: StudyDomain[];
  aifCompletedIds: string[];
  aifTotalServices: number;
  aifTotalQuestions: number;
  dbmsData: DbmsData;
  dbmsProgress: DbmsProgressMap;
  onOpenAws: (target: 'overview' | 'quiz' | 'cheatsheet' | { blockId: string }) => void;
  onOpenAif: (target: 'overview' | 'quiz' | 'cheatsheet' | { blockId: string }) => void;
  onOpenDbms: (target: 'home' | 'pyq' | { unit: number }) => void;
}

export function SubjectHubView({
  awsBlocks,
  awsDomains,
  awsCompletedIds,
  awsTotalServices,
  aifBlocks,
  aifDomains,
  aifCompletedIds,
  aifTotalServices,
  aifTotalQuestions,
  dbmsData,
  dbmsProgress,
  onOpenAws,
  onOpenAif,
  onOpenDbms,
}: SubjectHubViewProps) {
  const trackable = awsBlocks.filter((b) => b.isTrackable);
  const awsDone = trackable.filter((b) => awsCompletedIds.includes(b.id)).length;
  const aifTrackable = aifBlocks.filter((b) => b.isTrackable);
  const aifDone = aifTrackable.filter((b) => aifCompletedIds.includes(b.id)).length;
  const dbms = countStatus(allItemIds(dbmsData), dbmsProgress);
  const studyDomains = awsDomains.filter((d) => d.id.startsWith('domain-'));
  const aifStudyDomains = aifDomains.filter((d) => d.id.startsWith('domain-'));

  return (
    <div className="max-w-[1120px] mx-auto px-4 sm:px-8 lg:px-10 py-10 sm:py-14">
      <PageHeader
        eyebrow={<span>End-semester revision</span>}
        title="Your subjects"
        description="Notes, diagrams, question banks and progress for each subject. Everything is saved in this browser, separately for each subject."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {/* DBMS */}
        <article className="ui-tile tint-blue p-6 hover:transform-none">
          <div className="flex items-start justify-between gap-3">
            <span className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ backgroundColor: 'var(--bg-surface)' }}>
              <Database className="w-5 h-5" style={{ color: 'var(--dot-blue)' }} />
            </span>
            <span className="ui-tile-tag">Theory paper · IT301L</span>
          </div>
          <h2 className="font-display text-[1.9rem] font-medium mt-4 leading-tight">{dbmsData.subjectTitle}</h2>
          <p className="text-[0.95rem] mt-2 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {dbmsData.counts.topics} topic pages from Lectures 1–28, {dbmsData.counts.totalQuestions} solved questions with model answers, and the 2025–26 PYQ paper.
          </p>
          <div className="mt-5">
            <div className="flex items-center justify-between text-[0.85rem] mb-1.5" style={{ color: 'var(--text-secondary)' }}>
              <span>Mastery</span>
              <span className="tabular-nums">
                {dbms.got} / {dbms.total} · {Math.round((dbms.got / Math.max(1, dbms.total)) * 100)}%
              </span>
            </div>
            <MasteryBar got={dbms.got} shaky={dbms.shaky} total={dbms.total} />
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            <button type="button" className="ui-btn ui-btn-primary rounded-full" onClick={() => onOpenDbms('home')}>
              <BookOpen className="w-4 h-4" /> Open Database Systems <ArrowRight className="w-4 h-4" />
            </button>
            <button type="button" className="ui-btn rounded-full" onClick={() => onOpenDbms('pyq')}>
              <FileText className="w-4 h-4" /> PYQ 2025–26
            </button>
          </div>
        </article>

        {/* AWS Cloud Practitioner */}
        <article className="ui-tile tint-orange p-6 hover:transform-none">
          <div className="flex items-start justify-between gap-3">
            <span className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ backgroundColor: 'var(--bg-surface)' }}>
              <Cloud className="w-5 h-5" style={{ color: 'var(--dot-orange)' }} />
            </span>
            <span className="ui-tile-tag">Multiple choice · CLF-C02</span>
          </div>
          <h2 className="font-display text-[1.9rem] font-medium mt-4 leading-tight">AWS Cloud Practitioner</h2>
          <p className="text-[0.95rem] mt-2 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            The 2026 official study guide, a timed study plan, a {awsTotalServices}-service cheat sheet, and 450 practice questions with timed quizzes.
          </p>
          <div className="mt-5">
            <div className="flex items-center justify-between text-[0.85rem] mb-1.5" style={{ color: 'var(--text-secondary)' }}>
              <span>Study blocks</span>
              <span className="tabular-nums">
                {awsDone} / {trackable.length} · {Math.round((awsDone / Math.max(1, trackable.length)) * 100)}%
              </span>
            </div>
            <MasteryBar got={awsDone} total={trackable.length} />
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            <button type="button" className="ui-btn ui-btn-primary rounded-full" onClick={() => onOpenAws('overview')}>
              <BookOpen className="w-4 h-4" /> Open Cloud Practitioner <ArrowRight className="w-4 h-4" />
            </button>
            <button type="button" className="ui-btn rounded-full" onClick={() => onOpenAws('quiz')}>
              <ClipboardCheck className="w-4 h-4" /> Practice quiz
            </button>
            <button type="button" className="ui-btn rounded-full" onClick={() => onOpenAws('cheatsheet')}>
              <Layers className="w-4 h-4" /> Cheat sheet
            </button>
          </div>
        </article>

        {/* AWS AI Practitioner */}
        <article className="ui-tile tint-violet p-6 hover:transform-none">
          <div className="flex items-start justify-between gap-3">
            <span className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ backgroundColor: 'var(--bg-surface)' }}>
              <BrainCircuit className="w-5 h-5" style={{ color: 'var(--dot-violet)' }} />
            </span>
            <span className="ui-tile-tag">Multiple choice · AIF-C01</span>
          </div>
          <h2 className="font-display text-[1.9rem] font-medium mt-4 leading-tight">AWS AI Practitioner</h2>
          <p className="text-[0.95rem] mt-2 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Complete 5-domain exam notes, a timed study plan, a {aifTotalServices}-service AI cheat sheet, and 368 explained questions ({aifTotalQuestions} quiz items).
          </p>
          <div className="mt-5">
            <div className="flex items-center justify-between text-[0.85rem] mb-1.5" style={{ color: 'var(--text-secondary)' }}>
              <span>Study blocks</span>
              <span className="tabular-nums">
                {aifDone} / {aifTrackable.length} · {Math.round((aifDone / Math.max(1, aifTrackable.length)) * 100)}%
              </span>
            </div>
            <MasteryBar got={aifDone} total={aifTrackable.length} />
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            <button type="button" className="ui-btn ui-btn-primary rounded-full" onClick={() => onOpenAif('overview')}>
              <BookOpen className="w-4 h-4" /> Open AI Practitioner <ArrowRight className="w-4 h-4" />
            </button>
            <button type="button" className="ui-btn rounded-full" onClick={() => onOpenAif('quiz')}>
              <ClipboardCheck className="w-4 h-4" /> Practice quiz
            </button>
            <button type="button" className="ui-btn rounded-full" onClick={() => onOpenAif('cheatsheet')}>
              <Layers className="w-4 h-4" /> Cheat sheet
            </button>
          </div>
        </article>
      </div>

      {/* Quick jump grids */}
      <h2 className="ui-eyebrow mt-12 mb-3">Database Systems · units</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {dbmsData.units.map((u) => {
          const s = countStatus(unitItemIds(u), dbmsProgress);
          return (
            <button key={u.id} type="button" onClick={() => onOpenDbms({ unit: u.number })} className={`ui-tile tint-${UNIT_TINTS[u.number]} min-h-[132px]`}>
              <span className="ui-tile-tag self-start">Unit {u.number}</span>
              <span className="font-display text-[1.1rem] leading-snug font-medium mt-2">{u.shortTitle}</span>
              <span className="mt-auto pt-3 flex items-center justify-between text-xs" style={{ color: 'var(--text-secondary)' }}>
                {u.topics.length} topics
                <ProgressRing value={s.got / Math.max(1, s.total)} size={20} />
              </span>
            </button>
          );
        })}
      </div>

      <h2 className="ui-eyebrow mt-8 mb-3">AWS Cloud Practitioner · domains</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {studyDomains.map((d) => {
          const ids = d.blockIds;
          const done = ids.filter((id) => awsCompletedIds.includes(id)).length;
          return (
            <button key={d.id} type="button" onClick={() => onOpenAws({ blockId: ids[0] })} className={`ui-tile tint-${DOMAIN_TINTS[d.id]} min-h-[132px]`}>
              <span className="ui-tile-tag self-start">{d.weight ? `${d.weight} of exam` : 'Domain'}</span>
              <span className="font-display text-[1.1rem] leading-snug font-medium mt-2">{d.shortTitle}</span>
              <span className="mt-auto pt-3 flex items-center justify-between text-xs" style={{ color: 'var(--text-secondary)' }}>
                {done}/{ids.length} done
                <ProgressRing value={done / Math.max(1, ids.length)} size={20} />
              </span>
            </button>
          );
        })}
      </div>

      <h2 className="ui-eyebrow mt-8 mb-3">AWS AI Practitioner · domains</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {aifStudyDomains.map((d) => {
          const ids = d.blockIds;
          const done = ids.filter((id) => aifCompletedIds.includes(id)).length;
          return (
            <button key={d.id} type="button" onClick={() => onOpenAif({ blockId: ids[0] })} className={`ui-tile tint-${DOMAIN_TINTS[d.id]} min-h-[132px]`}>
              <span className="ui-tile-tag self-start">{d.weight ? `${d.weight} of exam` : 'Domain'}</span>
              <span className="font-display text-[1.1rem] leading-snug font-medium mt-2">{d.shortTitle}</span>
              <span className="mt-auto pt-3 flex items-center justify-between text-xs" style={{ color: 'var(--text-secondary)' }}>
                {done}/{ids.length} done
                <ProgressRing value={done / Math.max(1, ids.length)} size={20} />
              </span>
            </button>
          );
        })}
      </div>

      <p className="mt-12 text-sm" style={{ color: 'var(--text-muted)' }}>
        More subjects can be added later: each one gets its own notes, question bank and progress.
      </p>
    </div>
  );
}
