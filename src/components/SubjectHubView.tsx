import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Cloud,
  Database,
  FileText,
  Layers,
  Plus,
} from 'lucide-react';
import type { DbmsData, DbmsProgressMap } from '../types/dbms';

interface SubjectHubViewProps {
  awsCompleted: number;
  awsTotal: number;
  awsTotalServices: number;
  dbmsData: DbmsData;
  dbmsProgress: DbmsProgressMap;
  onOpenAws: (target?: 'overview' | 'quiz' | 'cheatsheet') => void;
  onOpenDbms: (target?: 'unit-1' | 'pyq' | 'shaky') => void;
}

export function SubjectHubView({
  awsCompleted,
  awsTotal,
  awsTotalServices,
  dbmsData,
  dbmsProgress,
  onOpenAws,
  onOpenDbms,
}: SubjectHubViewProps) {
  const awsPct = awsTotal > 0 ? Math.round((awsCompleted / awsTotal) * 100) : 0;

  const dbmsAllIds = [
    ...dbmsData.units.flatMap((u) => [
      ...u.topics.map((t) => t.id),
      ...u.shortQuestions.map((q) => q.id),
      ...u.longQuestions.map((q) => q.id),
    ]),
    ...dbmsData.pyq.groups.flatMap((g) => g.items.map((i) => i.id)),
  ];
  const dbmsGotIt = dbmsAllIds.filter((id) => dbmsProgress[id] === 'got_it').length;
  const dbmsShaky = dbmsAllIds.filter((id) => dbmsProgress[id] === 'shaky').length;
  const dbmsPct = dbmsAllIds.length > 0 ? Math.round((dbmsGotIt / dbmsAllIds.length) * 100) : 0;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-8 py-10 sm:py-14">
      {/* Hero */}
      <header className="mb-10">
        <span
          className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded border mb-4"
          style={{
            backgroundColor: 'var(--accent-soft)',
            borderColor: 'var(--accent)',
            color: 'var(--accent-text)',
          }}
        >
          <Layers className="w-3.5 h-3.5" />
          Endsem Prep Portal
        </span>
        <h1
          className="text-3xl sm:text-4xl font-bold tracking-tight"
          style={{ color: 'var(--ink-strong)' }}
        >
          Choose a subject to revise
        </h1>
        <p className="text-sm sm:text-base mt-2 max-w-2xl" style={{ color: 'var(--text-secondary)' }}>
          All notes, diagrams, question banks, and progress trackers stay isolated in your browser&apos;s local storage per subject.
        </p>
      </header>

      {/* Subject Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* DBMS IT301L Card */}
        <article
          className="rounded-xl border p-6 flex flex-col justify-between transition-colors hover:border-[var(--accent)]"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-color)',
          }}
        >
          <div>
            <div className="flex items-start justify-between gap-3 mb-4">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-fg)' }}
              >
                <Database className="w-5 h-5" />
              </div>
              <div className="flex items-center gap-1.5">
                {dbmsShaky > 0 && (
                  <span
                    className="inline-flex items-center gap-1 font-mono text-[10px] font-bold px-2 py-0.5 rounded border"
                    style={{
                      backgroundColor: 'var(--callout-trap-bg)',
                      borderColor: 'var(--callout-trap-border)',
                      color: 'var(--callout-trap-title)',
                    }}
                  >
                    <AlertTriangle className="w-3 h-3" />
                    {dbmsShaky} Shaky
                  </span>
                )}
                <span
                  className="font-mono text-[10px] font-bold px-2 py-0.5 rounded border uppercase"
                  style={{
                    backgroundColor: 'var(--badge-bg)',
                    borderColor: 'var(--border-color)',
                    color: 'var(--badge-text)',
                  }}
                >
                  Handwritten Mode
                </span>
              </div>
            </div>

            <div className="font-mono text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--accent-text)' }}>
              {dbmsData.subjectCode} · Theory + PYQ
            </div>
            <h2 className="text-xl font-bold tracking-tight mt-0.5" style={{ color: 'var(--ink-strong)' }}>
              {dbmsData.subjectTitle}
            </h2>
            <p className="text-sm mt-2 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Complete Units 1–5 theory notes (Lectures 1–28), 15 crisp SVG diagrams, KaTeX math, syntax-highlighted SQL/PL-SQL, {dbmsData.counts.totalQuestions} active-recall questions, and the verbatim 2025–26 PYQ paper.
            </p>

            {/* Stats */}
            <div className="mt-5">
              <div className="flex items-center justify-between text-[11px] font-mono mb-1.5">
                <span style={{ color: 'var(--text-muted)' }}>Mastery</span>
                <span className="font-semibold" style={{ color: 'var(--ink-strong)' }}>
                  {dbmsGotIt} / {dbmsAllIds.length} ({dbmsPct}%)
                </span>
              </div>
              <div
                className="w-full h-1.5 rounded-full overflow-hidden flex"
                style={{ backgroundColor: 'var(--border-subtle)' }}
              >
                <div
                  className="h-full"
                  style={{
                    width: `${(dbmsGotIt / Math.max(1, dbmsAllIds.length)) * 100}%`,
                    backgroundColor: 'var(--aws-green)',
                  }}
                />
                <div
                  className="h-full"
                  style={{
                    width: `${(dbmsShaky / Math.max(1, dbmsAllIds.length)) * 100}%`,
                    backgroundColor: 'var(--accent)',
                  }}
                />
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onOpenDbms('unit-1')}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-md text-xs font-bold cursor-pointer"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-fg)',
              }}
            >
              <BookOpen className="w-3.5 h-3.5" />
              Open Units 1–5
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onOpenDbms('pyq')}
              className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-md border text-xs font-semibold cursor-pointer hover:border-[var(--accent)]"
              style={{
                backgroundColor: 'var(--bg-page)',
                borderColor: 'var(--border-color)',
                color: 'var(--text-primary)',
              }}
            >
              <FileText className="w-3.5 h-3.5" />
              PYQ 2025–26
            </button>
          </div>
        </article>

        {/* AWS CLF-C02 Card */}
        <article
          className="rounded-xl border p-6 flex flex-col justify-between transition-colors hover:border-[var(--accent)]"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-color)',
          }}
        >
          <div>
            <div className="flex items-start justify-between gap-3 mb-4">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                style={{ backgroundColor: 'var(--bg-table-head)', color: 'var(--text-table-head)' }}
              >
                <Cloud className="w-5 h-5" />
              </div>
              <span
                className="font-mono text-[10px] font-bold px-2 py-0.5 rounded border uppercase"
                style={{
                  backgroundColor: 'var(--badge-bg)',
                  borderColor: 'var(--border-color)',
                  color: 'var(--badge-text)',
                }}
              >
                MCQ Exam Mode
              </span>
            </div>

            <div className="font-mono text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--accent-text)' }}>
              CLF-C02 · Certification
            </div>
            <h2 className="text-xl font-bold tracking-tight mt-0.5" style={{ color: 'var(--ink-strong)' }}>
              AWS Cloud Practitioner
            </h2>
            <p className="text-sm mt-2 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Official 2026 study guide, Focus Mode reading, 200-min study timer, {awsTotalServices}-service cheat sheet, 450 practice questions, and timed AWS-ratio quizzes.
            </p>

            {/* Stats */}
            <div className="mt-5">
              <div className="flex items-center justify-between text-[11px] font-mono mb-1.5">
                <span style={{ color: 'var(--text-muted)' }}>Study Blocks</span>
                <span className="font-semibold" style={{ color: 'var(--ink-strong)' }}>
                  {awsCompleted} / {awsTotal} ({awsPct}%)
                </span>
              </div>
              <div
                className="w-full h-1.5 rounded-full overflow-hidden"
                style={{ backgroundColor: 'var(--border-subtle)' }}
              >
                <div
                  className="h-full"
                  style={{
                    width: `${awsPct}%`,
                    backgroundColor: awsPct === 100 ? 'var(--aws-green)' : 'var(--accent)',
                  }}
                />
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onOpenAws('overview')}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-md text-xs font-bold cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-table-head)',
                color: 'var(--text-table-head)',
              }}
            >
              Open AWS Portal
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onOpenAws('quiz')}
              className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-md border text-xs font-semibold cursor-pointer hover:border-[var(--accent)]"
              style={{
                backgroundColor: 'var(--bg-page)',
                borderColor: 'var(--border-color)',
                color: 'var(--text-primary)',
              }}
            >
              Quiz Mode
            </button>
          </div>
        </article>
      </div>

      {/* Future Subjects Slot */}
      <div
        className="mt-5 rounded-xl border border-dashed p-5 flex items-center gap-4"
        style={{
          borderColor: 'var(--border-color)',
          backgroundColor: 'var(--bg-surface-alt)',
        }}
      >
        <div
          className="w-9 h-9 rounded-lg border flex items-center justify-center shrink-0"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-color)',
            color: 'var(--text-muted)',
          }}
        >
          <Plus className="w-4 h-4" />
        </div>
        <div>
          <div className="text-sm font-semibold" style={{ color: 'var(--ink-strong)' }}>
            Ready for more end-semester subjects
          </div>
          <div className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
            Drop in the next course&apos;s notes and PYQs anytime — the subject hub and switcher are built to scale.
          </div>
        </div>
      </div>
    </div>
  );
}
