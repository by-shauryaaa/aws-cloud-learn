import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Coffee,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import {
  STUDY_SCHEDULE,
  TOTAL_SCHEDULE_MINUTES,
  TOTAL_SCHEDULE_SECONDS,
  formatDuration,
  type ScheduleBlock,
  type ScheduleBlockId,
} from '../data/studySchedule';
import type { ActiveRoute } from './Sidebar';

interface StudyScheduleViewProps {
  elapsedByBlock: Record<string, number>;
  completedBlocks: string[]; // Study block IDs from completedIds
  manualDoneIds: string[]; // Manual completion overrides for schedule rows (e.g. Reset Break)
  activeScheduleId: ScheduleBlockId | null;
  trackerPaused: boolean;
  breakActive: boolean;
  domainBestScores: Record<string, { correct: number; total: number }>;
  onTogglePause: () => void;
  onToggleBreak: () => void;
  onToggleScheduleDone: (id: ScheduleBlockId) => void;
  onResetBlock: (id: ScheduleBlockId) => void;
  onResetAll: () => void;
  onNavigate: (route: ActiveRoute) => void;
  onStartDomainQuiz: (domainId: string) => void;
}

const THEORY_TASK_MAP: Record<string, string[]> = {
  'd1-theory': ['task-1-1', 'task-1-2', 'task-1-3', 'task-1-4'],
  'd2-theory': ['task-2-1', 'task-2-2', 'task-2-3', 'task-2-4'],
  'd3-theory': [
    'task-3-1',
    'task-3-2',
    'task-3-3',
    'task-3-4',
    'task-3-5',
    'task-3-6',
    'task-3-7',
    'task-3-8',
  ],
  'd4-theory': ['task-4-1', 'task-4-2', 'task-4-3'],
};

export function StudyScheduleView({
  elapsedByBlock,
  completedBlocks,
  manualDoneIds,
  activeScheduleId,
  trackerPaused,
  breakActive,
  domainBestScores,
  onTogglePause,
  onToggleBreak,
  onToggleScheduleDone,
  onResetBlock,
  onResetAll,
  onNavigate,
  onStartDomainQuiz,
}: StudyScheduleViewProps) {
  const [confirmResetAll, setConfirmResetAll] = useState(false);

  const totalSpent = STUDY_SCHEDULE.reduce((sum, b) => sum + (elapsedByBlock[b.id] || 0), 0);
  const overallPct = Math.min(100, Math.round((totalSpent / TOTAL_SCHEDULE_SECONDS) * 100));
  const totalRemaining = Math.max(0, TOTAL_SCHEDULE_SECONDS - totalSpent);

  const isBlockComplete = (block: ScheduleBlock): boolean => {
    if (manualDoneIds.includes(block.id)) return true;
    const tasks = THEORY_TASK_MAP[block.id];
    if (tasks) return tasks.every((id) => completedBlocks.includes(id));
    if (block.quizDomainId) return !!domainBestScores[block.quizDomainId];
    if (block.id === 'final-sweep') return completedBlocks.includes('final-boss');
    return false;
  };

  const completedCount = STUDY_SCHEDULE.filter(isBlockComplete).length;

  const handleOpenBlock = (block: ScheduleBlock) => {
    if (block.kind === 'quiz' && block.quizDomainId) {
      onStartDomainQuiz(block.quizDomainId);
    } else if (block.kind === 'break') {
      onToggleBreak();
    } else if (block.targetBlockId) {
      onNavigate({ view: 'block', blockId: block.targetBlockId });
    }
  };

  return (
    <div className="w-full max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1
            className="text-2xl font-bold tracking-tight flex items-center gap-2.5"
            style={{ color: 'var(--ink-strong)' }}
          >
            <Clock className="w-6 h-6" style={{ color: 'var(--accent)' }} />
            Study Schedule &amp; Time Tracker
          </h1>
          <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
            Live active time is tracked automatically while you read each domain, take Focus Mode
            quizzes, or run your Reset Break (pauses automatically when this tab is hidden).
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onTogglePause}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border text-xs font-semibold cursor-pointer transition-colors hover:border-[var(--accent)]"
            style={
              trackerPaused
                ? {
                    backgroundColor: 'var(--accent)',
                    borderColor: 'var(--accent)',
                    color: 'var(--accent-fg)',
                  }
                : {
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-color)',
                    color: 'var(--text-primary)',
                  }
            }
          >
            {trackerPaused ? (
              <>
                <Play className="w-3.5 h-3.5 fill-current" />
                Resume Tracking
              </>
            ) : (
              <>
                <Pause className="w-3.5 h-3.5" />
                Pause Tracking
              </>
            )}
          </button>

          {!confirmResetAll ? (
            <button
              type="button"
              onClick={() => setConfirmResetAll(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border text-xs font-medium cursor-pointer hover:border-[var(--aws-red)]"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-color)',
                color: 'var(--text-secondary)',
              }}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset All
            </button>
          ) : (
            <div className="inline-flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  onResetAll();
                  setConfirmResetAll(false);
                }}
                className="px-3 py-2 rounded-md text-xs font-bold cursor-pointer"
                style={{ backgroundColor: 'var(--aws-red)', color: '#FFFFFF' }}
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmResetAll(false)}
                className="px-2.5 py-2 rounded-md border text-xs cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-color)',
                  color: 'var(--text-secondary)',
                }}
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Summary metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div
          className="rounded-lg border px-4 py-3"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-color)' }}
        >
          <div className="text-[11px] font-medium" style={{ color: 'var(--text-muted)' }}>
            Time Spent
          </div>
          <div
            className="text-xl font-bold font-mono mt-0.5"
            style={{ color: 'var(--ink-strong)' }}
          >
            {formatDuration(totalSpent)}
          </div>
        </div>

        <div
          className="rounded-lg border px-4 py-3"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-color)' }}
        >
          <div className="text-[11px] font-medium" style={{ color: 'var(--text-muted)' }}>
            Total Plan
          </div>
          <div
            className="text-xl font-bold font-mono mt-0.5"
            style={{ color: 'var(--ink-strong)' }}
          >
            {TOTAL_SCHEDULE_MINUTES} min
          </div>
        </div>

        <div
          className="rounded-lg border px-4 py-3"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-color)' }}
        >
          <div className="text-[11px] font-medium" style={{ color: 'var(--text-muted)' }}>
            Target Left
          </div>
          <div
            className="text-xl font-bold font-mono mt-0.5"
            style={{ color: totalSpent > TOTAL_SCHEDULE_SECONDS ? 'var(--aws-red)' : 'var(--accent-text)' }}
          >
            {totalSpent > TOTAL_SCHEDULE_SECONDS
              ? `+${formatDuration(totalSpent - TOTAL_SCHEDULE_SECONDS)}`
              : formatDuration(totalRemaining)}
          </div>
        </div>

        <div
          className="rounded-lg border px-4 py-3"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-color)' }}
        >
          <div className="text-[11px] font-medium" style={{ color: 'var(--text-muted)' }}>
            Blocks Done
          </div>
          <div
            className="text-xl font-bold font-mono mt-0.5"
            style={{ color: completedCount === STUDY_SCHEDULE.length ? 'var(--aws-green)' : 'var(--ink-strong)' }}
          >
            {completedCount} / {STUDY_SCHEDULE.length}
          </div>
        </div>
      </div>

      {/* Overall timeline progress bar */}
      <div
        className="rounded-lg border px-4 py-3.5"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-color)' }}
      >
        <div className="flex items-center justify-between text-xs mb-2">
          <span className="font-semibold" style={{ color: 'var(--ink-strong)' }}>
            Session Pacing ({overallPct}% of {Math.floor(TOTAL_SCHEDULE_MINUTES / 60)}h{' '}
            {TOTAL_SCHEDULE_MINUTES % 60}m target)
          </span>
          <span className="font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
            {trackerPaused ? 'Tracker paused' : breakActive ? 'Break timer running' : 'Auto-tracking active'}
          </span>
        </div>
        <div
          className="w-full h-2.5 rounded-full overflow-hidden"
          style={{ backgroundColor: 'var(--bg-surface-alt)' }}
        >
          <div
            className="h-full rounded-full transition-[width] duration-300"
            style={{
              width: `${overallPct}%`,
              backgroundColor:
                totalSpent > TOTAL_SCHEDULE_SECONDS ? 'var(--aws-red)' : 'var(--accent)',
            }}
          />
        </div>
      </div>

      {/* Exact 10-block table */}
      <div
        className="rounded-lg border overflow-x-auto"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-color)',
        }}
      >
        <table className="w-full border-collapse text-sm">
          <thead
            style={{
              backgroundColor: 'var(--bg-table-head)',
              color: 'var(--text-table-head)',
            }}
          >
            <tr>
              <th className="text-left px-4 py-2.5 text-[11px] uppercase tracking-wider font-semibold">
                Block
              </th>
              <th className="text-left px-3.5 py-2.5 text-[11px] uppercase tracking-wider font-semibold whitespace-nowrap">
                Duration
              </th>
              <th className="text-left px-3.5 py-2.5 text-[11px] uppercase tracking-wider font-semibold whitespace-nowrap">
                Time Spent
              </th>
              <th className="text-left px-3.5 py-2.5 text-[11px] uppercase tracking-wider font-semibold min-w-[140px]">
                Pace
              </th>
              <th className="text-right px-4 py-2.5 text-[11px] uppercase tracking-wider font-semibold whitespace-nowrap">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {STUDY_SCHEDULE.map((block) => {
              const spent = elapsedByBlock[block.id] || 0;
              const pct = Math.min(100, Math.round((spent / block.targetSeconds) * 100));
              const isOver = spent > block.targetSeconds;
              const isLive = activeScheduleId === block.id && !trackerPaused;
              const isDone = isBlockComplete(block);
              const bestScore = block.quizDomainId ? domainBestScores[block.quizDomainId] : undefined;
              const taskIds = THEORY_TASK_MAP[block.id];
              const tasksDone = taskIds
                ? taskIds.filter((id) => completedBlocks.includes(id)).length
                : 0;

              return (
                <tr
                  key={block.id}
                  className="border-b last:border-b-0 odd:bg-transparent even:bg-[var(--bg-table-stripe)]"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  {/* Block name + status */}
                  <td className="px-4 py-3 align-middle">
                    <div className="flex items-start gap-2.5">
                      <button
                        type="button"
                        onClick={() => onToggleScheduleDone(block.id)}
                        className="mt-0.5 shrink-0 cursor-pointer"
                        title={isDone ? 'Mark not done' : 'Mark block done'}
                        aria-label={`Toggle completion for ${block.label}`}
                      >
                        <CheckCircle2
                          className="w-4 h-4"
                          style={{
                            color: isDone ? 'var(--aws-green)' : 'var(--border-color)',
                          }}
                        />
                      </button>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span
                            className="font-semibold"
                            style={{ color: 'var(--ink-strong)' }}
                          >
                            {block.label}
                          </span>
                          {isLive && (
                            <span
                              className="inline-flex items-center gap-1 text-[10px] font-mono font-bold px-1.5 py-0.5 rounded uppercase"
                              style={{
                                backgroundColor: 'var(--accent-soft)',
                                color: 'var(--accent-text)',
                              }}
                            >
                              <span
                                className="w-1.5 h-1.5 rounded-full"
                                style={{ backgroundColor: 'var(--accent)' }}
                              />
                              Live
                            </span>
                          )}
                        </div>
                        <div
                          className="text-xs italic flex items-center gap-2 flex-wrap"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          {block.subtitle && <span>({block.subtitle})</span>}
                          {taskIds && (
                            <span className="not-italic font-mono text-[11px]">
                              {tasksDone}/{taskIds.length} sections done
                            </span>
                          )}
                          {bestScore && (
                            <span
                              className="not-italic font-mono text-[11px] font-semibold"
                              style={{ color: 'var(--aws-green)' }}
                            >
                              Best {bestScore.correct}/{bestScore.total}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* Target Duration */}
                  <td
                    className="px-3.5 py-3 font-mono text-xs font-medium whitespace-nowrap align-middle"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {block.targetMinutes} min
                  </td>

                  {/* Actual Spent */}
                  <td className="px-3.5 py-3 font-mono text-xs font-bold whitespace-nowrap align-middle">
                    <div className="flex items-center gap-1.5">
                      <span
                        style={{
                          color: isOver
                            ? 'var(--aws-red)'
                            : spent > 0
                              ? 'var(--ink-strong)'
                              : 'var(--text-muted)',
                        }}
                      >
                        {formatDuration(spent)}
                      </span>
                      {spent > 0 && (
                        <button
                          type="button"
                          onClick={() => onResetBlock(block.id)}
                          className="p-0.5 rounded cursor-pointer hover:text-[var(--aws-red)]"
                          style={{ color: 'var(--text-muted)' }}
                          title={`Reset time for ${block.label}`}
                          aria-label={`Reset time for ${block.label}`}
                        >
                          <RotateCcw className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                    {isOver && (
                      <div className="text-[10px] font-medium" style={{ color: 'var(--aws-red)' }}>
                        +{formatDuration(spent - block.targetSeconds)} over
                      </div>
                    )}
                  </td>

                  {/* Pace bar */}
                  <td className="px-3.5 py-3 align-middle">
                    <div className="flex items-center gap-2">
                      <div
                        className="flex-1 h-2 rounded-full overflow-hidden min-w-[72px]"
                        style={{ backgroundColor: 'var(--bg-surface-alt)' }}
                      >
                        <div
                          className="h-full rounded-full transition-[width] duration-300"
                          style={{
                            width: `${pct}%`,
                            backgroundColor: isOver
                              ? 'var(--aws-red)'
                              : isDone
                                ? 'var(--aws-green)'
                                : 'var(--accent)',
                          }}
                        />
                      </div>
                      <span
                        className="font-mono text-[11px] w-9 text-right"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {pct}%
                      </span>
                    </div>
                  </td>

                  {/* Action button */}
                  <td className="px-4 py-3 text-right whitespace-nowrap align-middle">
                    <button
                      type="button"
                      onClick={() => handleOpenBlock(block)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border text-xs font-semibold cursor-pointer transition-colors hover:border-[var(--accent)]"
                      style={
                        block.kind === 'break' && breakActive
                          ? {
                              backgroundColor: 'var(--accent)',
                              borderColor: 'var(--accent)',
                              color: 'var(--accent-fg)',
                            }
                          : {
                              backgroundColor: 'var(--bg-page)',
                              borderColor: 'var(--border-color)',
                              color: 'var(--ink-strong)',
                            }
                      }
                    >
                      {block.kind === 'break' ? (
                        breakActive ? (
                          <>
                            <Pause className="w-3.5 h-3.5" />
                            Stop Break
                          </>
                        ) : (
                          <>
                            <Coffee className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
                            Start Break
                          </>
                        )
                      ) : block.kind === 'quiz' ? (
                        <>
                          Start Quiz
                          <ArrowRight className="w-3.5 h-3.5" />
                        </>
                      ) : (
                        <>
                          Open
                          <ArrowRight className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
