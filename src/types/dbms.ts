export type MasteryStatus = 'not_started' | 'shaky' | 'got_it';

export interface DbmsTopic {
  id: string; // e.g. "1.1"
  unitNumber: number;
  code: string; // "1.1"
  title: string;
  markdown: string;
  plainText: string;
}

export interface DbmsQuestion {
  id: string; // e.g. "u1-sa-1" | "u1-la-1"
  unitNumber: number;
  section: 'A' | 'B'; // Short Answer | Long Answer
  numberLabel: string; // e.g. "1", "4 & 5", "Q1"
  question: string; // Question prompt verbatim (without [Topic ...] tag)
  topicTag: string; // e.g. "Topic 1.3" or "Topic 1.4 / 1.7"
  answerMarkdown: string; // Complete answer markdown verbatim
  plainText: string;
}

export interface DbmsUnit {
  number: number; // 1..5
  id: string; // "unit-1"
  title: string;
  shortTitle: string;
  topics: DbmsTopic[];
  shortQuestions: DbmsQuestion[];
  longQuestions: DbmsQuestion[];
}

export interface DbmsPyqItem {
  id: string; // e.g. "pyq-q1-a"
  part: string; // e.g. "a)"
  markdown: string; // Full verbatim text with CO/BL/Marks/sub-bullets
  marks: string;
  co?: string;
  bl?: string;
  diagramId?: string;
  plainText: string;
}

export interface DbmsPyqGroup {
  id: string; // "q1" .. "q6"
  section: 1 | 2;
  label: string; // e.g. "Q1."
  instruction?: string; // e.g. "Answer any 2 Question(s)"
  hasOrChoice?: boolean; // Q5 has (OR) between a) and b)
  items: DbmsPyqItem[];
}

export interface DbmsPyqPaper {
  title: string;
  subtitle: string;
  courseLine: string;
  programme: string;
  semester: string;
  maxMarks: string;
  maxTime: string;
  paperId: string;
  instructions: string[];
  section1Title: string;
  section2Title: string;
  groups: DbmsPyqGroup[];
  rawMarkdown: string;
}

export interface DbmsData {
  subjectCode: string;
  subjectTitle: string;
  units: DbmsUnit[];
  pyq: DbmsPyqPaper;
  counts: {
    units: number;
    topics: number;
    shortQuestions: number;
    longQuestions: number;
    totalQuestions: number;
    pyqSubQuestions: number;
  };
}

export type DbmsProgressMap = Record<string, MasteryStatus>;
