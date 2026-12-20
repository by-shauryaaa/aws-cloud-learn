import { useCallback, useEffect, useMemo, useState } from 'react';
import rawStudyGuide from './data/studyGuide.json';
import rawQuestions from './data/questions.json';
import rawDbmsData from './data/dbmsData.json';
import type { PracticeQuestion, StudyGuideData } from './types';
import type { DbmsData, DbmsProgressMap, MasteryStatus } from './types/dbms';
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
import type { ActiveSubject } from './components/SubjectSwitcher';
import { SubjectHubView } from './components/SubjectHubView';
import { DbmsSidebar, type DbmsRoute } from './components/DbmsSidebar';
import { DbmsUnitView } from './components/DbmsUnitView';
import { DbmsPyqView } from './components/DbmsPyqView';
import { DbmsShakyView } from './components/DbmsShakyView';
import { DbmsSearchModal } from './components/DbmsSearchModal';

const studyGuide = rawStudyGuide as StudyGuideData;
const questions = rawQuestions as PracticeQuestion[];
const dbmsData = rawDbmsData as DbmsData;

type AppLocation =
  | { subject: 'hub' }
  | { subject: 'aws'; aws: ActiveRoute }
  | { subject: 'dbms'; dbms: DbmsRoute };

function parseHashLocation(): AppLocation {
  const hash = window.location.hash.replace(/^#/, '');
  if (!hash || hash === 'hub') return { subject: 'hub' };

  const [section, param, sub] = hash.split('/');

  // DBMS routes
  if (section === 'dbms') {
    if (param === 'pyq') return { subject: 'dbms', dbms: { view: 'pyq', focusId: sub } };
    if (param === 'shaky') return { subject: 'dbms', dbms: { view: 'shaky' } };
    const unitMatch = param?.match(/^unit-(\d+)$/);
    if (unitMatch) {
      const unitNum = Math.min(5, Math.max(1, parseInt(unitMatch[1], 10)));
      const tab = sub === 'qbank' ? 'qbank' : 'theory';
      return { subject: 'dbms', dbms: { view: 'unit', unitNumber: unitNum, tab } };
    }
    return { subject: 'dbms', dbms: { view: 'unit', unitNumber: 1, tab: 'theory' } };
  }

  // Existing AWS routes (100% preserved)
  if (section === 'block' && param && studyGuide.blocks.some((b) => b.id === param)) {
    return { subject: 'aws', aws: { view: 'block', blockId: param } };
  }
  if (section === 'schedule') {
    return { subject: 'aws', aws: { view: 'schedule' } };
  }
  if (section === 'quiz') {
    return { subject: 'aws', aws: { view: 'quiz' } };
  }
  if (section === 'bank') {
    if (param === 'bookmarked' || param === 'corrected') {
      return { subject: 'aws', aws: { view: 'bank', filter: param } };
    }
    const qMatch = param?.match(/^q(\d+)$/);
    if (qMatch) {
      return {
        subject: 'aws',
        aws: { view: 'bank', focusQuestionId: parseInt(qMatch[1], 10), filter: 'all' },
      };
    }
    return { subject: 'aws', aws: { view: 'bank', filter: 'all' } };
  }
  if (section === 'cheatsheet') {
    if (param === 'services' || param === 'numbers' || param === 'corrections') {
      return { subject: 'aws', aws: { view: 'cheatsheet', tab: param } };
    }
    return { subject: 'aws', aws: { view: 'cheatsheet', tab: 'pairs' } };
  }

  return { subject: 'hub' };
}

function locationToHash(loc: AppLocation): string {
  if (loc.subject === 'hub') return '#hub';
  if (loc.subject === 'dbms') {
    const r = loc.dbms;
    if (r.view === 'pyq') return r.focusId ? `#dbms/pyq/${r.focusId}` : '#dbms/pyq';
    if (r.view === 'shaky') return '#dbms/shaky';
    return r.tab === 'qbank' ? `#dbms/unit-${r.unitNumber}/qbank` : `#dbms/unit-${r.unitNumber}`;
  }
  const route = loc.aws;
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
  // Existing AWS localStorage keys (completely preserved)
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

  // Separate DBMS localStorage key
  const [dbmsProgress, setDbmsProgress] = useLocalStorage<DbmsProgressMap>(
    'dbms-it301l-progress',
    {}
  );

  const [location, setLocation] = useState<AppLocation>(() => parseHashLocation());
  const [activeDomainQuizId, setActiveDomainQuizId] = useState<string | null>(null);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [dbmsSearchOpen, setDbmsSearchOpen] = useState(false);

  const darkMode = theme === 'dark';

  // Sync dark class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  // Update browser tab title dynamically
  useEffect(() => {
    if (location.subject === 'dbms') {
      document.title = 'DBMS (IT301L) — Endsem Prep Portal';
    } else if (location.subject === 'aws') {
      document.title = 'AWS CLF-C02 — Endsem Prep Portal';
    } else {
      document.title = 'Endsem Prep Portal — AWS CLF-C02 & DBMS (IT301L)';
    }
  }, [location.subject]);

  // Listen to browser back/forward
  useEffect(() => {
    const onHashChange = () => setLocation(parseHashLocation());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const pushLocation = useCallback((next: AppLocation) => {
    setLocation(next);
    const nextHash = locationToHash(next);
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const navigateAws = useCallback(
    (next: ActiveRoute) => pushLocation({ subject: 'aws', aws: next }),
    [pushLocation]
  );

  const navigateDbms = useCallback(
    (next: DbmsRoute) => pushLocation({ subject: 'dbms', dbms: next }),
    [pushLocation]
  );

  const switchSubject = useCallback(
    (target: ActiveSubject) => {
      setFocusMode(false);
      setActiveDomainQuizId(null);
      setSearchOpen(false);
      setDbmsSearchOpen(false);
      setMobileSidebarOpen(false);
      if (target === 'hub') pushLocation({ subject: 'hub' });
      else if (target === 'aws') pushLocation({ subject: 'aws', aws: { view: 'block', blockId: 'overview' } });
      else pushLocation({ subject: 'dbms', dbms: { view: 'unit', unitNumber: 1, tab: 'theory' } });
    },
    [pushLocation, setFocusMode]
  );

  const setDbmsStatus = useCallback(
    (id: string, status: MasteryStatus) => {
      setDbmsProgress((prev) => {
        if (status === 'not_started') {
          const next = { ...prev };
          delete next[id];
          return next;
        }
        return { ...prev, [id]: status };
      });
    },
    [setDbmsProgress]
  );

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

  const awsRoute: ActiveRoute =
    location.subject === 'aws' ? location.aws : { view: 'block', blockId: 'overview' };
  const dbmsRoute: DbmsRoute =
    location.subject === 'dbms'
      ? location.dbms
      : { view: 'unit', unitNumber: 1, tab: 'theory' };

  const activeBlockIndex =
    awsRoute.view === 'block'
      ? studyGuide.blocks.findIndex((b) => b.id === awsRoute.blockId)
      : -1;
  const activeBlock =
    activeBlockIndex >= 0 ? studyGuide.blocks[activeBlockIndex] : studyGuide.blocks[0];
  const prevBlock = activeBlockIndex > 0 ? studyGuide.blocks[activeBlockIndex - 1] : null;
  const nextBlock =
    activeBlockIndex >= 0 && activeBlockIndex < studyGuide.blocks.length - 1
      ? studyGuide.blocks[activeBlockIndex + 1]
      : null;

  // Global keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (activeDomainQuizId) return;

      const inInput =
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement;

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (location.subject === 'dbms') setDbmsSearchOpen((v) => !v);
        else if (location.subject === 'aws' && !focusMode) setSearchOpen((v) => !v);
        return;
      }

      if (inInput) return;

      if (location.subject === 'dbms') {
        if (e.key === '/') {
          e.preventDefault();
          setDbmsSearchOpen(true);
        }
        return;
      }

      if (location.subject !== 'aws') return;

      if (e.key === 'Escape' && focusMode) {
        e.preventDefault();
        setFocusMode(false);
        return;
      }

      if (e.key.toLowerCase() === 'f' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        if (awsRoute.view === 'block' || focusMode) {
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
          navigateAws({ view: 'block', blockId: prevBlock.id });
        } else if (e.key === ']' && nextBlock) {
          e.preventDefault();
          navigateAws({ view: 'block', blockId: nextBlock.id });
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
  }, [
    activeDomainQuizId,
    location.subject,
    focusMode,
    setFocusMode,
    awsRoute.view,
    activeBlock,
    prevBlock,
    nextBlock,
    toggleComplete,
    navigateAws,
  ]);

  const enterFocusMode = () => {
    if (awsRoute.view !== 'block') {
      navigateAws({ view: 'block', blockId: activeBlock.id });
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
    if (location.subject === 'hub') return 'Endsem Prep Portal';
    if (location.subject === 'dbms') {
      if (dbmsRoute.view === 'pyq') return 'DBMS (IT301L) / PYQ (2025–26)';
      if (dbmsRoute.view === 'shaky') return 'DBMS (IT301L) / Shaky Review Queue';
      const u = dbmsData.units.find((x) => x.number === dbmsRoute.unitNumber);
      return `DBMS (IT301L) / Unit ${dbmsRoute.unitNumber}: ${u?.shortTitle ?? ''} · ${
        dbmsRoute.tab === 'qbank' ? 'Solved Q-Bank' : 'Theory'
      }`;
    }
    if (awsRoute.view === 'block') {
      return `${activeBlock.domainTitle} / ${activeBlock.code === 'Guide' ? 'Overview' : activeBlock.code}`;
    }
    if (awsRoute.view === 'schedule') return 'Study Schedule & Time Tracker (3h 20m)';
    if (awsRoute.view === 'quiz') return 'Question Bank / Interactive Quiz Mode';
    if (awsRoute.view === 'bank') {
      return awsRoute.filter === 'bookmarked'
        ? 'Question Bank / Bookmarked Review'
        : 'Question Bank / Full Searchable Bank (450 Qs)';
    }
    if (awsRoute.tab === 'services') return `Cheat Sheet / Services Cheat Sheet (${studyGuide.totalServices})`;
    if (awsRoute.tab === 'pairs') return 'Cheat Sheet / Confusing Pairs & Flashcard Drill';
    if (awsRoute.tab === 'numbers') return 'Cheat Sheet / Numbers to Memorize';
    return 'Cheat Sheet / Answer-Key Corrections (5)';
  }, [location.subject, dbmsRoute, awsRoute, activeBlock]);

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

  // AWS Schedule timer ticks only while actively inside AWS
  const activeScheduleId = useMemo(
    () =>
      location.subject === 'aws'
        ? resolveActiveScheduleBlock(
            awsRoute.view,
            awsRoute.view === 'block' ? awsRoute.blockId : undefined,
            activeDomainQuizId,
            breakActive
          )
        : null,
    [location.subject, awsRoute, activeDomainQuizId, breakActive]
  );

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
  }, [setElapsedByBlock, setManualScheduleDone, setBreakActive]);

  const startDomainQuiz = useCallback((domainId: string) => {
    setSearchOpen(false);
    setMobileSidebarOpen(false);
    setBreakActive(false);
    setActiveDomainQuizId(domainId);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [setBreakActive]);

  // ===== SUBJECT HUB VIEW =====
  if (location.subject === 'hub') {
    return (
      <div
        className="min-h-screen flex flex-col"
        style={{ backgroundColor: 'var(--bg-page)', color: 'var(--text-primary)' }}
      >
        <TopBar
          sectionLabel="Endsem Prep Portal"
          darkMode={darkMode}
          activeSubject="hub"
          showFocusButton={false}
          onSwitchSubject={switchSubject}
          onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        />
        <main className="flex-1">
          <SubjectHubView
            awsCompleted={completedCount}
            awsTotal={trackableCount}
            awsTotalServices={studyGuide.totalServices}
            dbmsData={dbmsData}
            dbmsProgress={dbmsProgress}
            onOpenAws={(target) => {
              if (target === 'quiz') navigateAws({ view: 'quiz' });
              else if (target === 'cheatsheet') navigateAws({ view: 'cheatsheet', tab: 'services' });
              else navigateAws({ view: 'block', blockId: 'overview' });
            }}
            onOpenDbms={(target) => {
              if (target === 'pyq') navigateDbms({ view: 'pyq' });
              else if (target === 'shaky') navigateDbms({ view: 'shaky' });
              else navigateDbms({ view: 'unit', unitNumber: 1, tab: 'theory' });
            }}
          />
        </main>
      </div>
    );
  }

  // ===== DBMS (IT301L) PORTAL =====
  if (location.subject === 'dbms') {
    const unitIdx =
      dbmsRoute.view === 'unit'
        ? dbmsData.units.findIndex((u) => u.number === dbmsRoute.unitNumber)
        : 0;
    const activeUnit = dbmsData.units[Math.max(0, unitIdx)];
    const prevUnit = unitIdx > 0 ? dbmsData.units[unitIdx - 1] : null;
    const nextUnit =
      unitIdx >= 0 && unitIdx < dbmsData.units.length - 1 ? dbmsData.units[unitIdx + 1] : null;

    return (
      <div
        className="min-h-screen flex"
        style={{ backgroundColor: 'var(--bg-page)', color: 'var(--text-primary)' }}
      >
        <DbmsSidebar
          data={dbmsData}
          progress={dbmsProgress}
          route={dbmsRoute}
          mobileOpen={mobileSidebarOpen}
          onCloseMobile={() => setMobileSidebarOpen(false)}
          onNavigate={navigateDbms}
          onSwitchSubject={switchSubject}
        />

        <div className="flex-1 min-w-0 flex flex-col">
          <TopBar
            sectionLabel={sectionLabel}
            darkMode={darkMode}
            activeSubject="dbms"
            searchPlaceholder="Search DBMS notes, topics & PYQ..."
            showFocusButton={false}
            onSwitchSubject={switchSubject}
            onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
            onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
            onOpenSearch={() => setDbmsSearchOpen(true)}
          />

          <main className="flex-1">
            {dbmsRoute.view === 'unit' && (
              <DbmsUnitView
                unit={activeUnit}
                prevUnit={prevUnit}
                nextUnit={nextUnit}
                activeTab={dbmsRoute.tab}
                focusId={dbmsRoute.focusId}
                progress={dbmsProgress}
                onChangeTab={(tab) =>
                  navigateDbms({ view: 'unit', unitNumber: activeUnit.number, tab })
                }
                onSetStatus={setDbmsStatus}
                onNavigateUnit={(unitNumber, tab = 'theory') =>
                  navigateDbms({ view: 'unit', unitNumber, tab })
                }
                onOpenPyq={() => navigateDbms({ view: 'pyq' })}
              />
            )}

            {dbmsRoute.view === 'pyq' && (
              <DbmsPyqView
                pyq={dbmsData.pyq}
                progress={dbmsProgress}
                focusId={dbmsRoute.focusId}
                onSetStatus={setDbmsStatus}
              />
            )}

            {dbmsRoute.view === 'shaky' && (
              <DbmsShakyView
                data={dbmsData}
                progress={dbmsProgress}
                onSetStatus={setDbmsStatus}
                onOpenTopic={(unitNumber, topicId) =>
                  navigateDbms({ view: 'unit', unitNumber, tab: 'theory', focusId: topicId })
                }
                onOpenQuestion={(unitNumber, questionId) =>
                  navigateDbms({ view: 'unit', unitNumber, tab: 'qbank', focusId: questionId })
                }
                onOpenPyq={(itemId) => navigateDbms({ view: 'pyq', focusId: itemId })}
              />
            )}
          </main>
        </div>

        <DbmsSearchModal
          open={dbmsSearchOpen}
          data={dbmsData}
          onClose={() => setDbmsSearchOpen(false)}
          onNavigate={navigateDbms}
        />
      </div>
    );
  }

  // ===== AWS CLF-C02 PORTAL (UNTOUCHED BEHAVIOR) =====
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
          navigateAws({ view: 'block', blockId: nextBlockId });
        }}
      />
    );
  }

  if (focusMode && awsRoute.view === 'block') {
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
        onNavigate={navigateAws}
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
        route={awsRoute}
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
        onNavigate={navigateAws}
        onToggleComplete={toggleComplete}
        onSwitchSubject={switchSubject}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        <TopBar
          sectionLabel={sectionLabel}
          darkMode={darkMode}
          activeSubject="aws"
          activeTimerLabel={topBarTimerLabel}
          isTimerOver={activeTimerOver}
          onSwitchSubject={switchSubject}
          onOpenSchedule={() => navigateAws({ view: 'schedule' })}
          onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
          onEnterFocus={enterFocusMode}
          onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
          onOpenSearch={() => setSearchOpen(true)}
        />

        <main className="flex-1">
          {awsRoute.view === 'block' && (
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
              onNavigate={navigateAws}
            />
          )}

          {awsRoute.view === 'schedule' && (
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
              onNavigate={navigateAws}
              onStartDomainQuiz={startDomainQuiz}
            />
          )}

          {awsRoute.view === 'quiz' && (
            <QuizView
              questions={questions}
              bookmarks={bookmarks}
              initialRange={awsRoute.initialRange}
              onToggleBookmark={toggleBookmark}
            />
          )}

          {awsRoute.view === 'bank' && (
            <QuestionBankView
              questions={questions}
              bookmarks={bookmarks}
              initialFilter={awsRoute.filter}
              focusQuestionId={awsRoute.focusQuestionId}
              onToggleBookmark={toggleBookmark}
              onNavigate={navigateAws}
            />
          )}

          {awsRoute.view === 'cheatsheet' && (
            <CheatSheetView
              tab={awsRoute.tab}
              pairs={studyGuide.confusingPairs}
              corrections={studyGuide.corrections}
              serviceCategories={studyGuide.serviceCategories}
              totalServices={studyGuide.totalServices}
              serviceQuery={awsRoute.serviceQuery}
              onChangeTab={(tab) => navigateAws({ view: 'cheatsheet', tab })}
              onNavigate={navigateAws}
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
        onNavigate={navigateAws}
      />
    </div>
  );
}

export default App;
