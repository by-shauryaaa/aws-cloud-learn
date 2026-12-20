import { useCallback, useEffect, useLayoutEffect, useMemo, useState, type ReactNode } from 'react';
import rawStudyGuide from './data/studyGuide.json';
import rawQuestions from './data/questions.json';
import rawDbmsData from './data/dbmsData.json';
import type { PracticeQuestion, StudyGuideData } from './types';
import type { DbmsData, DbmsProgressMap, MasteryStatus } from './types/dbms';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Sidebar, type ActiveRoute } from './components/Sidebar';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { StudyBlockView } from './components/StudyBlockView';
import { FocusModeView } from './components/FocusModeView';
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
import { SubjectHubView } from './components/SubjectHubView';
import { DbmsSidebar, type DbmsRoute } from './components/DbmsSidebar';
import { DbmsHomeView } from './components/DbmsHomeView';
import { DbmsUnitView } from './components/DbmsUnitView';
import { DbmsTopicView } from './components/DbmsTopicView';
import { DbmsPyqView } from './components/DbmsPyqView';
import { DbmsShakyView } from './components/DbmsShakyView';
import { DbmsRevisionView } from './components/revision/DbmsRevisionView';
import { DbmsSearchModal } from './components/DbmsSearchModal';
import { SidebarFrame, TopBar, type ActiveSubject, type Crumb } from './components/ui/Shell';
import { DOMAIN_TINTS, UNIT_TINTS } from './lib/palette';
import { allItemIds, countStatus, flattenTopics, questionsByTopic, splitTopicTitle } from './lib/dbms';

const studyGuide = rawStudyGuide as StudyGuideData;
const questions = rawQuestions as PracticeQuestion[];
const dbmsData = rawDbmsData as DbmsData;
const DBMS_TOPICS = flattenTopics(dbmsData);
const DBMS_TOPIC_INDEX = new Map(DBMS_TOPICS.map((t) => [t.topic.id, t]));
const DBMS_QUESTIONS_BY_TOPIC = questionsByTopic(dbmsData);

type AppLocation =
  | { subject: 'hub' }
  | { subject: 'aws'; aws: ActiveRoute }
  | { subject: 'dbms'; dbms: DbmsRoute };

function parseHashLocation(): AppLocation {
  const hash = window.location.hash.replace(/^#/, '');
  if (!hash || hash === 'hub') return { subject: 'hub' };

  const [section, param, sub, extra] = hash.split('/');

  if (section === 'dbms') {
    if (!param) return { subject: 'dbms', dbms: { view: 'home' } };
    if (param === 'pyq') return { subject: 'dbms', dbms: { view: 'pyq', focusId: sub } };
    if (param === 'shaky') return { subject: 'dbms', dbms: { view: 'shaky' } };
    if (param === 'revise') {
      const n = parseInt(sub ?? '1', 10);
      return { subject: 'dbms', dbms: { view: 'revise', unitNumber: Number.isFinite(n) ? Math.min(5, Math.max(1, n)) : 1 } };
    }
    if (param === 'topic' && sub && DBMS_TOPIC_INDEX.has(sub)) {
      return { subject: 'dbms', dbms: { view: 'topic', topicId: sub } };
    }
    const unitMatch = param.match(/^unit-(\d+)$/);
    if (unitMatch) {
      const unitNumber = Math.min(5, Math.max(1, parseInt(unitMatch[1], 10)));
      if (sub === 'qbank') return { subject: 'dbms', dbms: { view: 'unit', unitNumber, tab: 'qbank', focusId: extra } };
      return { subject: 'dbms', dbms: { view: 'unit', unitNumber, tab: 'theory' } };
    }
    return { subject: 'dbms', dbms: { view: 'home' } };
  }

  if (section === 'block' && param && studyGuide.blocks.some((b) => b.id === param)) {
    return { subject: 'aws', aws: { view: 'block', blockId: param } };
  }
  if (section === 'schedule') return { subject: 'aws', aws: { view: 'schedule' } };
  if (section === 'quiz') return { subject: 'aws', aws: { view: 'quiz' } };
  if (section === 'bank') {
    if (param === 'bookmarked' || param === 'corrected') return { subject: 'aws', aws: { view: 'bank', filter: param } };
    const qMatch = param?.match(/^q(\d+)$/);
    if (qMatch) return { subject: 'aws', aws: { view: 'bank', focusQuestionId: parseInt(qMatch[1], 10), filter: 'all' } };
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
    if (r.view === 'home') return '#dbms';
    if (r.view === 'pyq') return r.focusId ? `#dbms/pyq/${r.focusId}` : '#dbms/pyq';
    if (r.view === 'shaky') return '#dbms/shaky';
    if (r.view === 'revise') return `#dbms/revise/${r.unitNumber}`;
    if (r.view === 'topic') return `#dbms/topic/${r.topicId}`;
    if (r.tab === 'qbank') return r.focusId ? `#dbms/unit-${r.unitNumber}/qbank/${r.focusId}` : `#dbms/unit-${r.unitNumber}/qbank`;
    return `#dbms/unit-${r.unitNumber}`;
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

const hasFocusTarget = (loc: AppLocation) =>
  (loc.subject === 'dbms' && 'focusId' in loc.dbms && !!loc.dbms.focusId) ||
  (loc.subject === 'aws' && loc.aws.view === 'bank' && !!loc.aws.focusQuestionId);

export function App() {
  const [completedIds, setCompletedIds] = useLocalStorage<string[]>('clf-c02-completed-blocks', []);
  const [bookmarks, setBookmarks] = useLocalStorage<number[]>('clf-c02-bookmarks', []);
  const [focusMode, setFocusMode] = useLocalStorage<boolean>('clf-c02-focus-mode', false);
  const [domainBestScores, setDomainBestScores] = useLocalStorage<Record<string, { correct: number; total: number }>>(
    'clf-c02-domain-scores',
    {}
  );
  const [elapsedByBlock, setElapsedByBlock] = useLocalStorage<Record<string, number>>('clf-c02-time-tracker', {});
  const [manualScheduleDone, setManualScheduleDone] = useLocalStorage<string[]>('clf-c02-schedule-done', []);
  const [trackerPaused, setTrackerPaused] = useLocalStorage<boolean>('clf-c02-tracker-paused', false);
  const [breakActive, setBreakActive] = useLocalStorage<boolean>('clf-c02-break-active', false);
  const [dbmsProgress, setDbmsProgress] = useLocalStorage<DbmsProgressMap>('dbms-it301l-progress', {});

  const [location, setLocation] = useState<AppLocation>(() => parseHashLocation());
  const [activeDomainQuizId, setActiveDomainQuizId] = useState<string | null>(null);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [dbmsSearchOpen, setDbmsSearchOpen] = useState(false);

  const hash = locationToHash(location);

  // Subject colour on <html>
  useEffect(() => {
    document.documentElement.setAttribute('data-subject', location.subject);
  }, [location.subject]);

  // Every route change starts at the top of the page (unless it targets a specific item)
  useLayoutEffect(() => {
    if (!hasFocusTarget(location)) window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hash, focusMode, activeDomainQuizId]);

  useEffect(() => {
    window.history.scrollRestoration = 'manual';
    const onHashChange = () => setLocation(parseHashLocation());
    window.addEventListener('hashchange', onHashChange);
    window.addEventListener('popstate', onHashChange);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      window.removeEventListener('popstate', onHashChange);
    };
  }, []);

  const pushLocation = useCallback((next: AppLocation) => {
    setLocation(next);
    const nextHash = locationToHash(next);
    if (window.location.hash !== nextHash) window.history.pushState(null, '', nextHash);
  }, []);

  const navigateAws = useCallback((next: ActiveRoute) => pushLocation({ subject: 'aws', aws: next }), [pushLocation]);
  const navigateDbms = useCallback((next: DbmsRoute) => pushLocation({ subject: 'dbms', dbms: next }), [pushLocation]);
  const openDbmsTopic = useCallback(
    (topicId: string) => {
      if (DBMS_TOPIC_INDEX.has(topicId)) navigateDbms({ view: 'topic', topicId });
    },
    [navigateDbms]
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
      else pushLocation({ subject: 'dbms', dbms: { view: 'home' } });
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
    (blockId: string) =>
      setCompletedIds((prev) => (prev.includes(blockId) ? prev.filter((id) => id !== blockId) : [...prev, blockId])),
    [setCompletedIds]
  );

  const toggleBookmark = useCallback(
    (qId: number) =>
      setBookmarks((prev) => (prev.includes(qId) ? prev.filter((id) => id !== qId) : [...prev, qId].sort((a, b) => a - b))),
    [setBookmarks]
  );

  const awsRoute: ActiveRoute = location.subject === 'aws' ? location.aws : { view: 'block', blockId: 'overview' };
  const dbmsRoute: DbmsRoute = location.subject === 'dbms' ? location.dbms : { view: 'home' };

  const activeBlockIndex = awsRoute.view === 'block' ? studyGuide.blocks.findIndex((b) => b.id === awsRoute.blockId) : -1;
  const activeBlock = activeBlockIndex >= 0 ? studyGuide.blocks[activeBlockIndex] : studyGuide.blocks[0];
  const prevBlock = activeBlockIndex > 0 ? studyGuide.blocks[activeBlockIndex - 1] : null;
  const nextBlock =
    activeBlockIndex >= 0 && activeBlockIndex < studyGuide.blocks.length - 1 ? studyGuide.blocks[activeBlockIndex + 1] : null;

  const activeTopic = dbmsRoute.view === 'topic' ? DBMS_TOPIC_INDEX.get(dbmsRoute.topicId) ?? null : null;
  const prevTopic = activeTopic && activeTopic.index > 0 ? DBMS_TOPICS[activeTopic.index - 1] : null;
  const nextTopic = activeTopic && activeTopic.index < DBMS_TOPICS.length - 1 ? DBMS_TOPICS[activeTopic.index + 1] : null;

  const focusAvailable =
    (location.subject === 'aws' && awsRoute.view === 'block') || (location.subject === 'dbms' && !!activeTopic);
  const inFocus = focusMode && focusAvailable;

  // Page titles
  useEffect(() => {
    if (location.subject === 'dbms') {
      document.title = activeTopic
        ? `${activeTopic.topic.code} ${splitTopicTitle(activeTopic.topic.title).title} — DBMS`
        : 'Database Systems (IT301L) — Endsem Prep';
    } else if (location.subject === 'aws') {
      document.title = awsRoute.view === 'block' ? `${activeBlock.code} ${activeBlock.shortTitle} — AWS CLF-C02` : 'AWS CLF-C02 — Endsem Prep';
    } else {
      document.title = 'Endsem Prep — AWS CLF-C02 & DBMS (IT301L)';
    }
  }, [location.subject, activeTopic, awsRoute.view, activeBlock]);

  // Global keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (activeDomainQuizId) return;
      const t = e.target as HTMLElement | null;
      const inInput = !!t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable);
      const plain = !e.ctrlKey && !e.metaKey && !e.altKey;

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (location.subject === 'dbms' && !inFocus) setDbmsSearchOpen((v) => !v);
        else if (location.subject === 'aws' && !inFocus) setSearchOpen((v) => !v);
        return;
      }
      if (inInput || searchOpen || dbmsSearchOpen || document.querySelector('[role="dialog"]')) return;

      if (e.key === 'Escape' && inFocus) {
        e.preventDefault();
        setFocusMode(false);
        return;
      }
      if (plain && e.key.toLowerCase() === 'f' && focusAvailable) {
        e.preventDefault();
        setFocusMode((v) => !v);
        return;
      }
      if (inFocus && plain) {
        if (location.subject === 'aws') {
          if (e.key.toLowerCase() === 'm' && activeBlock.isTrackable) toggleComplete(activeBlock.id);
          else if (e.key === '[' && prevBlock) navigateAws({ view: 'block', blockId: prevBlock.id });
          else if (e.key === ']' && nextBlock) navigateAws({ view: 'block', blockId: nextBlock.id });
          else return;
        } else if (activeTopic) {
          const cur = dbmsProgress[activeTopic.topic.id];
          if (e.key.toLowerCase() === 'g') setDbmsStatus(activeTopic.topic.id, cur === 'got_it' ? 'not_started' : 'got_it');
          else if (e.key.toLowerCase() === 's') setDbmsStatus(activeTopic.topic.id, cur === 'shaky' ? 'not_started' : 'shaky');
          else if (e.key === '[' && prevTopic) openDbmsTopic(prevTopic.topic.id);
          else if (e.key === ']' && nextTopic) openDbmsTopic(nextTopic.topic.id);
          else return;
        }
        e.preventDefault();
        return;
      }
      if (e.key === '/' && plain && !inFocus) {
        e.preventDefault();
        if (location.subject === 'dbms') setDbmsSearchOpen(true);
        else if (location.subject === 'aws') setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    activeDomainQuizId,
    location.subject,
    inFocus,
    focusAvailable,
    searchOpen,
    dbmsSearchOpen,
    setFocusMode,
    activeBlock,
    prevBlock,
    nextBlock,
    activeTopic,
    prevTopic,
    nextTopic,
    dbmsProgress,
    toggleComplete,
    navigateAws,
    openDbmsTopic,
    setDbmsStatus,
  ]);

  const enterFocusMode = () => {
    setSearchOpen(false);
    setDbmsSearchOpen(false);
    setMobileSidebarOpen(false);
    if (location.subject === 'aws' && awsRoute.view !== 'block') navigateAws({ view: 'block', blockId: activeBlock.id });
    setFocusMode(true);
  };

  const trackableCount = useMemo(() => studyGuide.blocks.filter((b) => b.isTrackable).length, []);
  const completedCount = useMemo(
    () => studyGuide.blocks.filter((b) => b.isTrackable && completedIds.includes(b.id)).length,
    [completedIds]
  );
  const dbmsTotals = useMemo(() => countStatus(allItemIds(dbmsData), dbmsProgress), [dbmsProgress]);
  const topicsDone = DBMS_TOPICS.filter((t) => dbmsProgress[t.topic.id] === 'got_it').length;

  const saveDomainScore = useCallback(
    (domainId: string, correct: number, total: number) =>
      setDomainBestScores((prev) => {
        const existing = prev[domainId];
        return !existing || correct >= existing.correct ? { ...prev, [domainId]: { correct, total } } : prev;
      }),
    [setDomainBestScores]
  );

  // AWS schedule timer ticks only while inside AWS
  const activeScheduleId = useMemo(
    () =>
      location.subject === 'aws'
        ? resolveActiveScheduleBlock(awsRoute.view, awsRoute.view === 'block' ? awsRoute.blockId : undefined, activeDomainQuizId, breakActive)
        : null,
    [location.subject, awsRoute, activeDomainQuizId, breakActive]
  );

  useEffect(() => {
    if (!activeScheduleId || trackerPaused) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        setElapsedByBlock((prev) => ({ ...prev, [activeScheduleId]: (prev[activeScheduleId] || 0) + 1 }));
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [activeScheduleId, trackerPaused, setElapsedByBlock]);

  const totalSpentSeconds = useMemo(() => STUDY_SCHEDULE.reduce((sum, b) => sum + (elapsedByBlock[b.id] || 0), 0), [elapsedByBlock]);

  const activeScheduleMeta = activeScheduleId ? SCHEDULE_BY_ID[activeScheduleId] : null;
  const activeElapsed = activeScheduleId ? elapsedByBlock[activeScheduleId] || 0 : 0;
  const activeTimerOver = activeScheduleMeta ? activeElapsed > activeScheduleMeta.targetSeconds : false;
  const activeTimerLabel = activeScheduleMeta ? `${formatDuration(activeElapsed)} / ${activeScheduleMeta.targetMinutes}:00` : undefined;
  const topBarTimerLabel = activeScheduleMeta
    ? `${formatDuration(activeElapsed)} / ${activeScheduleMeta.targetMinutes}:00${trackerPaused ? ' · paused' : ''}`
    : undefined;

  const toggleScheduleDone = useCallback(
    (id: ScheduleBlockId) => setManualScheduleDone((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id])),
    [setManualScheduleDone]
  );
  const resetScheduleBlock = useCallback(
    (id: ScheduleBlockId) =>
      setElapsedByBlock((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      }),
    [setElapsedByBlock]
  );
  const resetAllScheduleTimes = useCallback(() => {
    setElapsedByBlock({});
    setManualScheduleDone([]);
    setBreakActive(false);
  }, [setElapsedByBlock, setManualScheduleDone, setBreakActive]);

  const startDomainQuiz = useCallback(
    (domainId: string) => {
      setSearchOpen(false);
      setMobileSidebarOpen(false);
      setBreakActive(false);
      setActiveDomainQuizId(domainId);
    },
    [setBreakActive]
  );

  /* ---------------------------------------------------------------------- */
  /* Breadcrumbs                                                            */
  /* ---------------------------------------------------------------------- */
  const home: Crumb = { label: 'Home', onClick: () => switchSubject('hub') };
  const crumbs: Crumb[] = (() => {
    if (location.subject === 'hub') return [{ label: 'Home' }];
    if (location.subject === 'dbms') {
      const root: Crumb = { label: 'Database Systems', dot: 'blue', onClick: () => navigateDbms({ view: 'home' }) };
      const r = dbmsRoute;
      if (r.view === 'home') return [home, { label: 'Database Systems', dot: 'blue' }];
      if (r.view === 'pyq') return [home, root, { label: 'PYQ paper 2025–26' }];
      if (r.view === 'shaky') return [home, root, { label: 'Shaky review' }];
      if (r.view === 'revise') return [home, root, { label: `5-min revision · Unit ${r.unitNumber}` }];
      if (r.view === 'topic' && activeTopic) {
        const u = activeTopic.unit;
        return [
          home,
          root,
          { label: `Unit ${u.number}`, dot: UNIT_TINTS[u.number], onClick: () => navigateDbms({ view: 'unit', unitNumber: u.number, tab: 'theory' }) },
          { label: `${activeTopic.topic.code} ${splitTopicTitle(activeTopic.topic.title).title}` },
        ];
      }
      if (r.view === 'unit') {
        const unitCrumb: Crumb = {
          label: `Unit ${r.unitNumber}`,
          dot: UNIT_TINTS[r.unitNumber],
          onClick: () => navigateDbms({ view: 'unit', unitNumber: r.unitNumber, tab: 'theory' }),
        };
        return r.tab === 'qbank' ? [home, root, unitCrumb, { label: 'Question bank' }] : [home, root, { ...unitCrumb, onClick: undefined }];
      }
      return [home, root];
    }
    const root: Crumb = { label: 'AWS Cloud Practitioner', dot: 'orange', onClick: () => navigateAws({ view: 'block', blockId: 'overview' }) };
    if (awsRoute.view === 'block') {
      if (activeBlock.id === 'overview') return [home, { label: 'AWS Cloud Practitioner', dot: 'orange' }];
      return [home, root, { label: activeBlock.domainTitle.replace(/^Domain (\d).*/, 'Domain $1'), dot: DOMAIN_TINTS[activeBlock.domainId] }, { label: `${activeBlock.code} ${activeBlock.shortTitle}` }];
    }
    if (awsRoute.view === 'schedule') return [home, root, { label: 'Study schedule' }];
    if (awsRoute.view === 'quiz') return [home, root, { label: 'Practice quiz' }];
    if (awsRoute.view === 'bank') return [home, root, { label: awsRoute.filter === 'bookmarked' ? 'Bookmarked questions' : 'All 450 questions' }];
    const tabLabel = { services: 'Services cheat sheet', pairs: 'Confusing pairs', numbers: 'Numbers to memorize', corrections: 'Answer-key corrections' }[awsRoute.tab];
    return [home, root, { label: tabLabel }];
  })();

  const subjectCounts = { aws: `${completedCount}/${trackableCount}`, dbms: `${dbmsTotals.got}/${dbmsTotals.total}` };

  const shell = (sidebar: ReactNode, main: ReactNode, opts: { searchLabel?: string; onSearch?: () => void; timer?: boolean; focus?: boolean }) => (
    <div className="min-h-screen flex">
      <SidebarFrame
        activeSubject={location.subject}
        subjectCounts={subjectCounts}
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
        onSwitchSubject={switchSubject}
      >
        {sidebar}
      </SidebarFrame>
      <div className="flex-1 min-w-0 flex flex-col">
        <TopBar
          crumbs={crumbs}
          searchLabel={opts.searchLabel}
          onOpenSearch={opts.onSearch}
          timerLabel={opts.timer ? topBarTimerLabel : undefined}
          timerOver={activeTimerOver}
          onOpenTimer={() => navigateAws({ view: 'schedule' })}
          onEnterFocus={opts.focus ? enterFocusMode : undefined}
          onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
        />
        <main id="main" className="flex-1">
          {main}
        </main>
      </div>
    </div>
  );

  /* ===== HUB ===== */
  if (location.subject === 'hub') {
    return shell(
      null,
      <SubjectHubView
        awsBlocks={studyGuide.blocks}
        awsDomains={studyGuide.domains}
        awsCompletedIds={completedIds}
        awsTotalServices={studyGuide.totalServices}
        dbmsData={dbmsData}
        dbmsProgress={dbmsProgress}
        onOpenAws={(target) => {
          if (target === 'quiz') navigateAws({ view: 'quiz' });
          else if (target === 'cheatsheet') navigateAws({ view: 'cheatsheet', tab: 'services' });
          else if (typeof target === 'object') navigateAws({ view: 'block', blockId: target.blockId });
          else navigateAws({ view: 'block', blockId: 'overview' });
        }}
        onOpenDbms={(target) => {
          if (target === 'pyq') navigateDbms({ view: 'pyq' });
          else if (typeof target === 'object') navigateDbms({ view: 'unit', unitNumber: target.unit, tab: 'theory' });
          else navigateDbms({ view: 'home' });
        }}
      />,
      {}
    );
  }

  /* ===== DBMS ===== */
  if (location.subject === 'dbms') {
    const unitIdx = dbmsRoute.view === 'unit' ? dbmsData.units.findIndex((u) => u.number === dbmsRoute.unitNumber) : 0;
    const activeUnit = dbmsData.units[Math.max(0, unitIdx)];
    const prevUnit = unitIdx > 0 ? dbmsData.units[unitIdx - 1] : null;
    const nextUnit = unitIdx >= 0 && unitIdx < dbmsData.units.length - 1 ? dbmsData.units[unitIdx + 1] : null;

    const topicView = activeTopic && (
      <DbmsTopicView
        current={activeTopic}
        prev={prevTopic}
        next={nextTopic}
        totalTopics={DBMS_TOPICS.length}
        topicsDone={topicsDone}
        questions={DBMS_QUESTIONS_BY_TOPIC.get(activeTopic.topic.code) ?? []}
        progress={dbmsProgress}
        focus={inFocus}
        onSetStatus={setDbmsStatus}
        onOpenTopic={openDbmsTopic}
        onOpenUnit={(n) => navigateDbms({ view: 'unit', unitNumber: n, tab: 'theory' })}
        onOpenQbank={(n) => navigateDbms({ view: 'unit', unitNumber: n, tab: 'qbank' })}
        onEnterFocus={enterFocusMode}
        onExitFocus={() => setFocusMode(false)}
      />
    );

    if (inFocus && topicView) return topicView;

    return (
      <>
        {shell(
          <DbmsSidebar
            data={dbmsData}
            progress={dbmsProgress}
            route={dbmsRoute}
            onNavigate={navigateDbms}
            onAfterNavigate={() => setMobileSidebarOpen(false)}
          />,
          <>
            {dbmsRoute.view === 'home' && <DbmsHomeView data={dbmsData} progress={dbmsProgress} onNavigate={navigateDbms} />}
            {dbmsRoute.view === 'topic' && topicView}
            {dbmsRoute.view === 'unit' && (
              <DbmsUnitView
                unit={activeUnit}
                prevUnit={prevUnit}
                nextUnit={nextUnit}
                activeTab={dbmsRoute.tab}
                focusId={dbmsRoute.focusId}
                progress={dbmsProgress}
                questionsByTopic={DBMS_QUESTIONS_BY_TOPIC}
                onChangeTab={(tab) => navigateDbms({ view: 'unit', unitNumber: activeUnit.number, tab })}
                onSetStatus={setDbmsStatus}
                onNavigateUnit={(unitNumber, tab = 'theory') => navigateDbms({ view: 'unit', unitNumber, tab })}
                onOpenTopic={openDbmsTopic}
                onOpenPyq={() => navigateDbms({ view: 'pyq' })}
                onOpenRevision={() => navigateDbms({ view: 'revise', unitNumber: activeUnit.number })}
              />
            )}
            {dbmsRoute.view === 'pyq' && (
              <DbmsPyqView pyq={dbmsData.pyq} progress={dbmsProgress} focusId={dbmsRoute.focusId} onSetStatus={setDbmsStatus} />
            )}
            {dbmsRoute.view === 'revise' && (
              <DbmsRevisionView
                units={dbmsData.units}
                unitNumber={dbmsRoute.unitNumber}
                onChangeUnit={(n) => navigateDbms({ view: 'revise', unitNumber: n })}
                onOpenTopic={openDbmsTopic}
                onOpenUnit={(n) => navigateDbms({ view: 'unit', unitNumber: n, tab: 'theory' })}
              />
            )}
            {dbmsRoute.view === 'shaky' && (
              <DbmsShakyView
                data={dbmsData}
                progress={dbmsProgress}
                onSetStatus={setDbmsStatus}
                onOpenTopic={(_unitNumber, topicId) => openDbmsTopic(topicId)}
                onOpenQuestion={(unitNumber, questionId) => navigateDbms({ view: 'unit', unitNumber, tab: 'qbank', focusId: questionId })}
                onOpenPyq={(itemId) => navigateDbms({ view: 'pyq', focusId: itemId })}
              />
            )}
          </>,
          { searchLabel: 'Search DBMS…', onSearch: () => setDbmsSearchOpen(true), focus: !!activeTopic }
        )}
        <DbmsSearchModal open={dbmsSearchOpen} data={dbmsData} onClose={() => setDbmsSearchOpen(false)} onNavigate={navigateDbms} />
      </>
    );
  }

  /* ===== AWS ===== */
  const activeDomainQuiz = activeDomainQuizId ? DOMAIN_QUIZ_BY_ID[activeDomainQuizId] : null;
  if (activeDomainQuiz) {
    return (
      <DomainQuizFocusView
        quiz={activeDomainQuiz}
        questions={questions}
        bookmarks={bookmarks}
        quizTimerLabel={activeTimerLabel}
        quizTimerOver={activeTimerOver}
        onToggleBookmark={toggleBookmark}
        onSaveScore={saveDomainScore}
        onExit={() => setActiveDomainQuizId(null)}
        onGoToNextDomain={(nextBlockId) => {
          setActiveDomainQuizId(null);
          navigateAws({ view: 'block', blockId: nextBlockId });
        }}
      />
    );
  }

  if (inFocus) {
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
        onToggleComplete={toggleComplete}
        onStartDomainQuiz={startDomainQuiz}
        onExitFocus={() => setFocusMode(false)}
        onNavigate={navigateAws}
      />
    );
  }

  return (
    <>
      {shell(
        <Sidebar
          domains={studyGuide.domains}
          blocks={studyGuide.blocks}
          completedIds={completedIds}
          bookmarkedCount={bookmarks.length}
          totalServices={studyGuide.totalServices}
          totalTimeLabel={formatDuration(totalSpentSeconds)}
          route={awsRoute}
          onNavigate={navigateAws}
          onToggleComplete={toggleComplete}
          onAfterNavigate={() => setMobileSidebarOpen(false)}
        />,
        <>
          {awsRoute.view === 'block' && (
            <StudyBlockView
              block={activeBlock}
              prevBlock={prevBlock}
              nextBlock={nextBlock}
              isCompleted={completedIds.includes(activeBlock.id)}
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
            <QuizView questions={questions} bookmarks={bookmarks} initialRange={awsRoute.initialRange} onToggleBookmark={toggleBookmark} />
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
        </>,
        { searchLabel: 'Search notes & 450 questions…', onSearch: () => setSearchOpen(true), timer: true, focus: awsRoute.view === 'block' }
      )}
      <GlobalSearchModal
        open={searchOpen}
        blocks={studyGuide.blocks}
        questions={questions}
        serviceCategories={studyGuide.serviceCategories}
        onClose={() => setSearchOpen(false)}
        onNavigate={navigateAws}
      />
    </>
  );
}

export default App;
