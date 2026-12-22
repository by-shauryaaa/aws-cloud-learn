export interface StudyHeading {
  id: string;
  level: number;
  text: string;
}

export interface StudyBlock {
  id: string;
  slug: string;
  code: string; // e.g. "Overview", "1.1", "2.3", "Final Boss"
  title: string;
  shortTitle: string;
  domainId: string; // "overview" | "domain-1" | "domain-2" | "domain-3" | "domain-4" | "final-boss"
  domainTitle: string;
  domainWeight?: string;
  markdown: string;
  headings: StudyHeading[];
  plainText: string;
  isTrackable: boolean;
}

export interface StudyDomain {
  id: string;
  title: string;
  shortTitle: string;
  weight?: string;
  blockIds: string[];
}

export interface ConfusingPair {
  id: number;
  pair: string;
  difference: string;
}

export interface KeyCorrection {
  questionId: number;
  summary: string;
  rawPdfKey: string;
  correctAnswer: string;
  gradedAnswers: string[];
  explanation: string;
}

export interface ServiceEntry {
  id: string;
  service: string;
  purpose: string;
  clueWords: string;
}

export interface ServiceCategory {
  id: string;
  number: number;
  title: string;
  shortTitle: string;
  services: ServiceEntry[];
}

export interface StudyGuideData {
  title: string;
  overviewMarkdown: string;
  domains: StudyDomain[];
  blocks: StudyBlock[];
  confusingPairs: ConfusingPair[];
  corrections: KeyCorrection[];
  serviceCategories: ServiceCategory[];
  totalServices: number;
}

export interface QuestionOption {
  label: string; // A..E
  text: string;
}

export interface PracticeQuestion {
  id: number; // 1..450 (CLF) or 1..415 (AIF)
  part: string; // e.g. "1–100" | "101–250" ... or "1–60" | "61–160" | "161–415"
  sourcePdf: string;
  domain?: string;
  explanation?: string;
  prompt: string;
  options: QuestionOption[];
  multiSelect: boolean;
  selectCount: number;
  rawAnswer: string[];
  correctAnswer: string[];
  pdfNote?: string;
  correction?: {
    rawPdfKey: string;
    officialLabel: string;
    explanation: string;
    optionTypo?: boolean;
  };
}
