import { useCallback, useEffect, useMemo, useState } from 'react';
import rawStudyGuide from './data/studyGuide.json';
import rawQuestions from './data/questions.json';
import type { PracticeQuestion, StudyGuideData } from './types';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Sidebar, type ActiveRoute } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { StudyBlockView } from './components/StudyBlockView';
import { FocusModeView, type FocusTextSize } from './components/FocusModeView';
import { DomainQuizFocusView } from './components/DomainQuizFocusView';
import { DOMAIN_QUIZ_BY_ID } from './data/domainQuizzes';
import { StudyScheduleView } from './components/StudyScheduleView';
import {
  SCHEDULE_BY_ID,
  STUDY_SCHEDULE,
  formatDuration,
  resolveActiveScheduleBlock,
  type ScheduleBlockId,
} from './data/studySchedule';
import { QuizView } from './components/QuizView';
import { QuestionBankView } from './components/QuestionBankView';
import { CheatSheetView } from './components/CheatSheetView';

const studyGuide = rawStudyGuide as StudyGuideData;
const questions = rawQuestions as PracticeQuestion[];

function parseHashRoute(): ActiveRoute {
  const hash = window.location.hash.replace(/^#/, '');
  if (!hash) return { view: 'block', blockId: 'overview' };
  const [section, param] = hash.split('/');
  if (section === 'block' && param && studyGuide.blocks.some((b) => b.id === param)) {
    return { view: 'block', blockId: param };
  }
  if (section === 'schedule') {
    return { view: 'schedule' };
  }
  if (section === 'quiz') {
    return { view: 'quiz' };
  }
  if (section === 'bank') {
    if (param === 'bookmarked' || param === 'corrected') {
      return { view: 'bank', filter: param };
    }
    const qMatch = param?.match(/^q(\d+)$/);
    if (qMatch) {
      return { view: 'bank', focusQuestionId: parseInt(qMatch[1], 10), filter: 'all' };
    }
    return { view: 'bank', filter: 'all' };
  }
  if (section === 'cheatsheet') {
    if (param === 'services' || param === 'numbers' || param === 'corrections') {
      return { view: 'cheatsheet', tab: param };
    }
    return { view: 'cheatsheet', tab: 'pairs' };
  }
  return { view: 'block', blockId: 'overview' };
}

function routeToHash(route: ActiveRoute): string {
  if (route.view === 'block') return `#block/${route.blockId}`;
  if (route.view === 'schedule') return '#schedule';
  if (route.view === 'quiz') return '#quiz';
  if (route.view === 'bank') {
    if (route.focusQuestionId) return `#bank/q${route.focusQuestionId}`;
    if (route.filter && route.filter !== 'all') return `#bank/${route.filter}`;
    return '#bank';
  }
  return `#cheatsheet/${route.tab}`;
}

export function App() {
  const [theme, setTheme] = useLocalStorage<'light' | 'dark'>('clf-c02-theme', 'light');
  const [completedIds, setCompletedIds] = useLocalStorage<string[]>('clf-c02-completed-blocks', []);
  const [bookmarks, setBookmarks] = useLocalStorage<number[]>('clf-c02-bookmarks', []);
  const [focusMode, setFocusMode] = useLocalStorage<boolean>('clf-c02-focus-mode', false);
  const [focusTextSize, setFocusTextSize] = useLocalStorage<FocusTextSize>('clf-c02-focus-size', 'md');
  const [domainBestScores, setDomainBestScores] = useLocalStorage<
    Record<string, { correct: number; total: number }>
  >('clf-c02-domain-scores', {});
  const [elapsedByBlock, setElapsedByBlock] = useLocalStorage<Record<string, number>>(
    'clf-c02-time-tracker',
    {}
  );
  const [manualScheduleDone, setManualScheduleDone] = useLocalStorage<string[]>(
    'clf-c02-schedule-done',
    []
  );
  const [trackerPaused, setTrackerPaused] = useLocalStorage<boolean>(
    'clf-c02-tracker-paused',
    false
  );
  const [breakActive, setBreakActive] = useLocalStorage<boolean>(
    'clf-c02-break-active',
    false
  );
  const [activeDomainQuizId, setActiveDomainQuizId] = useState<string | null>(null);
  const [route, setRoute] = useState<ActiveRoute>(() => parseHashRoute());
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const darkMode = theme === 'dark';

  // Sync dark class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  // Listen to browser back/forward
  useEffect(() => {
    const onHashChange = () => setRoute(parseHashRoute());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((next: ActiveRoute) => {
    setRoute(next);
    const nextHash = routeToHash(next);
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const toggleComplete = useCallback(
    (blockId: string) => {
      setCompletedIds((prev) =>
        prev.includes(blockId) ? prev.filter((id) => id !== blockId) : [...prev, blockId]
      );
    },
    [setCompletedIds]
  );

  const toggleBookmark = useCallback(
    (qId: number) => {
      setBookmarks((prev) =>
        prev.includes(qId) ? prev.filter((id) => id !== qId) : [...prev, qId].sort((a, b) => a - b)
      );
    },
    [setBookmarks]
  );

  const activeBlockIndex =
    route.view === 'block'
      ? studyGuide.blocks.findIndex((b) => b.id === route.blockId)
      : -1;
  const activeBlock =
    activeBlockIndex >= 0 ? studyGuide.blocks[activeBlockIndex] : studyGuide.blocks[0];
  const prevBlock = activeBlockIndex > 0 ? studyGuide.blocks[activeBlockIndex - 1] : null;
  const nextBlock =
    activeBlockIndex >= 0 && activeBlockIndex < studyGuide.blocks.length - 1
      ? studyGuide.blocks[activeBlockIndex + 1]
      : null;

  // Global keyboard shortcuts (Ctrl+K / search, F focus toggle, Esc exit focus, M mark complete, [ / ] prev/next)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (activeDomainQuizId) return;

      const inInput =
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement;

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (!focusMode) setSearchOpen((v) => !v);
        return;
      }

      if (inInput) return;

      if (e.key === 'Escape' && focusMode) {
        e.preventDefault();
        setFocusMode(false);
        return;
      }

      if (e.key.toLowerCase() === 'f' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        if (route.view === 'block' || focusMode) {
          e.preventDefault();
          setFocusMode((v) => !v);
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
        return;
      }

      if (focusMode && !e.ctrlKey && !e.metaKey && !e.altKey) {
        if (e.key.toLowerCase() === 'm' && activeBlock.isTrackable) {
          e.preventDefault();
          toggleComplete(activeBlock.id);
        } else if (e.key === '[' && prevBlock) {
          e.preventDefault();
          navigate({ view: 'block', blockId: prevBlock.id });
        } else if (e.key === ']' && nextBlock) {
          e.preventDefault();
          navigate({ view: 'block', blockId: nextBlock.id });
        }
        return;
      }

      if (e.key === '/' && !focusMode) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeDomainQuizId, focusMode, setFocusMode, route.view, activeBlock, prevBlock, nextBlock, toggleComplete, navigate]);

  const enterFocusMode = () => {
    if (route.view !== 'block') {
      navigate({ view: 'block', blockId: activeBlock.id });
    }
    setSearchOpen(false);
    setMobileSidebarOpen(false);
    setFocusMode(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const trackableCount = useMemo(
    () => studyGuide.blocks.filter((b) => b.isTrackable).length,
    []
  );
  const completedCount = useMemo(
    () => studyGuide.blocks.filter((b) => b.isTrackable && completedIds.includes(b.id)).length,
    [completedIds]
  );

  const sectionLabel = useMemo(() => {
    if (route.view === 'block') {
      return `${activeBlock.domainTitle} / ${activeBlock.code === 'Guide' ? 'Overview' : activeBlock.code}`;
    }
    if (route.view === 'schedule') return 'Study Schedule & Time Tracker (3h 20m)';
    if (route.view === 'quiz') return 'Question Bank / Interactive Quiz Mode';
    if (route.view === 'bank') {
      return route.filter === 'bookmarked'
        ? 'Question Bank / Bookmarked Review'
        : 'Question Bank / Full Searchable Bank (450 Qs)';
    }
    if (route.tab === 'services') return `Cheat Sheet / Services Cheat Sheet (${studyGuide.totalServices})`;
    if (route.tab === 'pairs') return 'Cheat Sheet / Confusing Pairs & Flashcard Drill';
    if (route.tab === 'numbers') return 'Cheat Sheet / Numbers to Memorize';
    return 'Cheat Sheet / Answer-Key Corrections (5)';
  }, [route, activeBlock]);

  const saveDomainScore = useCallback(
    (domainId: string, correct: number, total: number) => {
      setDomainBestScores((prev) => {
        const existing = prev[domainId];
        if (!existing || correct >= existing.correct) {
          return { ...prev, [domainId]: { correct, total } };
        }
        return prev;
      });
    },
    [setDomainBestScores]
  );

  // Resolve which of the 10 schedule blocks is currently active for automatic time tracking
  const activeScheduleId = useMemo(
    () =>
      resolveActiveScheduleBlock(
        route.view,
        route.view === 'block' ? route.blockId : undefined,
        activeDomainQuizId,
        breakActive
      ),
    [route, activeDomainQuizId, breakActive]
  );

  // Tick elapsed time once per second only while tab is visible and tracker isn't paused
  useEffect(() => {
    if (!activeScheduleId || trackerPaused) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        setElapsedByBlock((prev) => ({
          ...prev,
          [activeScheduleId]: (prev[activeScheduleId] || 0) + 1,
        }));
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [activeScheduleId, trackerPaused, setElapsedByBlock]);

  const totalSpentSeconds = useMemo(
    () => STUDY_SCHEDULE.reduce((sum, b) => sum + (elapsedByBlock[b.id] || 0), 0),
    [elapsedByBlock]
  );

  const activeScheduleMeta = activeScheduleId ? SCHEDULE_BY_ID[activeScheduleId] : null;
  const activeElapsed = activeScheduleId ? elapsedByBlock[activeScheduleId] || 0 : 0;
  const activeTimerOver = activeScheduleMeta
    ? activeElapsed > activeScheduleMeta.targetSeconds
    : false;
  const activeTimerLabel = activeScheduleMeta
    ? `${formatDuration(activeElapsed)} / ${activeScheduleMeta.targetMinutes}:00`
    : undefined;
  const topBarTimerLabel = activeScheduleMeta
    ? `${activeScheduleMeta.label.replace('Domain ', 'D').replace(' Theory', ' Theory').replace(' Quiz', ' Quiz')} · ${formatDuration(activeElapsed)}/${activeScheduleMeta.targetMinutes}:00${trackerPaused ? ' (Paused)' : ''}`
    : undefined;

  const toggleScheduleDone = useCallback(
    (id: ScheduleBlockId) => {
      setManualScheduleDone((prev) =>
        prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
      );
    },
    [setManualScheduleDone]
  );

  const resetScheduleBlock = useCallback(
    (id: ScheduleBlockId) => {
      setElapsedByBlock((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
    },
    [setElapsedByBlock]
  );

  const resetAllScheduleTimes = useCallback(() => {
    setElapsedByBlock({});
    setManualScheduleDone([]);
    setBreakActive(false);
  }, [setElapsedByBlock, setManualScheduleDone]);

  const startDomainQuiz = useCallback((domainId: string) => {
    setSearchOpen(false);
    setMobileSidebarOpen(false);
    setBreakActive(false);
    setActiveDomainQuizId(domainId);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  // Distraction-free Focus Mode Domain Quiz Session
  const activeDomainQuiz = activeDomainQuizId ? DOMAIN_QUIZ_BY_ID[activeDomainQuizId] : null;
  if (activeDomainQuiz) {
    return (
      <DomainQuizFocusView
        quiz={activeDomainQuiz}
        questions={questions}
        bookmarks={bookmarks}
        quizTimerLabel={activeTimerLabel}
        quizTimerOver={activeTimerOver}
        darkMode={darkMode}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onToggleBookmark={toggleBookmark}
        onSaveScore={saveDomainScore}
        onExit={() => {
          setActiveDomainQuizId(null);
          window.scrollTo({ top: 0, behavior: 'auto' });
        }}
        onGoToNextDomain={(nextBlockId) => {
          setActiveDomainQuizId(null);
          navigate({ view: 'block', blockId: nextBlockId });
        }}
      />
    );
  }

  // Distraction-free Focus Mode (renders ONLY reading progress, content, and bottom actions — all scrollable)
  if (focusMode && route.view === 'block') {
    return (
      <FocusModeView
        block={activeBlock}
        prevBlock={prevBlock}
        nextBlock={nextBlock}
        blockPosition={activeBlockIndex >= 0 ? activeBlockIndex + 1 : 1}
        totalBlocks={studyGuide.blocks.length}
        isCompleted={completedIds.includes(activeBlock.id)}
        completedCount={completedCount}
        totalTrackable={trackableCount}
        blockTimerLabel={activeTimerLabel}
        blockTimerOver={activeTimerOver}
        domainBestScores={domainBestScores}
        darkMode={darkMode}
        textSize={focusTextSize}
        onChangeTextSize={setFocusTextSize}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onToggleComplete={toggleComplete}
        onStartDomainQuiz={startDomainQuiz}
        onExitFocus={() => {
          setFocusMode(false);
          window.scrollTo({ top: 0, behavior: 'auto' });
        }}
        onNavigate={navigate}
      />
    );
  }

  return (
    <div
      className="min-h-screen flex"
      style={{
        backgroundColor: 'var(--bg-page)',
        color: 'var(--text-primary)',
      }}
    >
      <Sidebar
        domains={studyGuide.domains}
        blocks={studyGuide.blocks}
        completedIds={completedIds}
        bookmarkedCount={bookmarks.length}
        totalServices={studyGuide.totalServices}
        totalTimeLabel={formatDuration(totalSpentSeconds)}
        route={route}
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
        onNavigate={navigate}
        onToggleComplete={toggleComplete}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        <TopBar
          sectionLabel={sectionLabel}
          darkMode={darkMode}
          activeTimerLabel={topBarTimerLabel}
          isTimerOver={activeTimerOver}
          onOpenSchedule={() => navigate({ view: 'schedule' })}
          onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
          onEnterFocus={enterFocusMode}
          onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
          onOpenSearch={() => setSearchOpen(true)}
        />

        <main className="flex-1">
          {route.view === 'block' && (
            <StudyBlockView
              block={activeBlock}
              prevBlock={prevBlock}
              nextBlock={nextBlock}
              isCompleted={completedIds.includes(activeBlock.id)}
              darkMode={darkMode}
              completedCount={completedCount}
              totalTrackable={trackableCount}
              domainBestScores={domainBestScores}
              onToggleComplete={toggleComplete}
              onEnterFocus={enterFocusMode}
              onStartDomainQuiz={startDomainQuiz}
              onNavigate={navigate}
            />
          )}

          {route.view === 'schedule' && (
            <StudyScheduleView
              elapsedByBlock={elapsedByBlock}
              completedBlocks={completedIds}
              manualDoneIds={manualScheduleDone}
              activeScheduleId={activeScheduleId}
              trackerPaused={trackerPaused}
              breakActive={breakActive}
              domainBestScores={domainBestScores}
              onTogglePause={() => setTrackerPaused((v) => !v)}
              onToggleBreak={() => {
                setTrackerPaused(false);
                setBreakActive((v) => !v);
              }}
              onToggleScheduleDone={toggleScheduleDone}
              onResetBlock={resetScheduleBlock}
              onResetAll={resetAllScheduleTimes}
              onNavigate={navigate}
              onStartDomainQuiz={startDomainQuiz}
            />
          )}

          {route.view === 'quiz' && (
            <QuizView
              questions={questions}
              bookmarks={bookmarks}
              initialRange={route.initialRange}
              onToggleBookmark={toggleBookmark}
            />
          )}

          {route.view === 'bank' && (
            <QuestionBankView
              questions={questions}
              bookmarks={bookmarks}
              initialFilter={route.filter}
              focusQuestionId={route.focusQuestionId}
              onToggleBookmark={toggleBookmark}
              onNavigate={navigate}
            />
          )}

          {route.view === 'cheatsheet' && (
            <CheatSheetView
              tab={route.tab}
              pairs={studyGuide.confusingPairs}
              corrections={studyGuide.corrections}
              serviceCategories={studyGuide.serviceCategories}
              totalServices={studyGuide.totalServices}
              serviceQuery={route.serviceQuery}
              onChangeTab={(tab) => navigate({ view: 'cheatsheet', tab })}
              onNavigate={navigate}
            />
          )}
        </main>
      </div>

      <GlobalSearchModal
        open={searchOpen}
        blocks={studyGuide.blocks}
        questions={questions}
        serviceCategories={studyGuide.serviceCategories}
        onClose={() => setSearchOpen(false)}
        onNavigate={navigate}
      />
    </div>
  );
}

export default App;
