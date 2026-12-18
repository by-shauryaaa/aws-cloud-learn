import { EXPLANATIONS_D1_D2 } from './explanationsD1D2';
import { EXPLANATIONS_D3 } from './explanationsD3';
import { EXPLANATIONS_D4 } from './explanationsD4';

export interface DomainQuizSection {
  title: string;
  questionIds: number[];
}

export interface DomainQuizConfig {
  domainId: string; // "domain-1" | "domain-2" | "domain-3" | "domain-4"
  domainNumber: number;
  title: string;
  weight: string;
  endBlockId: string; // "task-1-4" | "task-2-4" | "task-3-8" | "task-4-3"
  nextBlockId: string | null;
  nextLabel: string;
  sections: DomainQuizSection[];
  questionIds: number[];
  topicByQuestion: Record<number, string>;
}

const RAW_DOMAINS: Array<Omit<DomainQuizConfig, 'questionIds' | 'topicByQuestion'>> = [
  {
    domainId: 'domain-1',
    domainNumber: 1,
    title: 'Domain 1 — Cloud Concepts',
    weight: '24%',
    endBlockId: 'task-1-4',
    nextBlockId: 'task-2-1',
    nextLabel: 'Continue to Domain 2',
    sections: [
      {
        title: 'Cloud Concepts',
        questionIds: [
          6, 11, 23, 25, 30, 34, 45, 50, 76, 77, 89, 93, 102, 133, 148, 164, 185, 286, 309, 337,
          375, 390, 412, 431, 450,
        ],
      },
    ],
  },
  {
    domainId: 'domain-2',
    domainNumber: 2,
    title: 'Domain 2 — Security & Compliance',
    weight: '30%',
    endBlockId: 'task-2-4',
    nextBlockId: 'task-3-1',
    nextLabel: 'Continue to Domain 3',
    sections: [
      {
        title: 'Security & Compliance',
        questionIds: [
          4, 5, 8, 26, 29, 35, 36, 37, 41, 42, 52, 53, 56, 58, 60, 72, 74, 94, 95, 98, 115, 117,
          120, 122, 130, 132, 155, 156, 160, 170, 173, 174, 184, 197, 200, 202, 211, 214, 220, 221,
          223, 225, 229, 232, 233, 241, 249, 251, 252, 290, 299, 324, 335, 342, 344, 345, 364, 369,
          374, 384, 386, 388, 419, 441,
        ],
      },
    ],
  },
  {
    domainId: 'domain-3',
    domainNumber: 3,
    title: 'Domain 3 — Cloud Technology & Services',
    weight: '34%',
    endBlockId: 'task-3-8',
    nextBlockId: 'task-4-1',
    nextLabel: 'Continue to Domain 4',
    sections: [
      {
        title: 'Cloud Technology & Services',
        questionIds: [
          1, 3, 7, 12, 14, 17, 18, 19, 21, 24, 31, 43, 47, 49, 51, 55, 61, 62, 63, 64, 66, 69, 70,
          75, 80, 81, 85, 86, 87, 92, 96, 103, 109, 110, 113, 116, 118, 119, 125, 140, 143, 147,
          150, 151, 152, 157, 161, 166, 181, 188, 191, 193, 194, 196, 199, 201, 207, 212, 227, 240,
          242, 248, 254, 255, 256, 259, 260, 262, 263, 269, 271, 272, 275, 278, 279, 280, 283, 284,
          289, 292, 300, 303, 308, 311, 312, 314, 318, 327, 348, 351, 353, 362, 372, 381, 391, 392,
          393, 394, 395, 397, 401, 403, 404, 406, 407, 411, 415, 417, 423, 424, 427, 429, 435, 436,
          439, 443, 446,
        ],
      },
    ],
  },
  {
    domainId: 'domain-4',
    domainNumber: 4,
    title: 'Domain 4 — Billing, Pricing & Support',
    weight: '12%',
    endBlockId: 'task-4-3',
    nextBlockId: 'final-boss',
    nextLabel: 'Continue to Final Boss',
    sections: [
      {
        title: 'Billing, Pricing & Support',
        questionIds: [
          9, 10, 13, 15, 16, 20, 27, 28, 33, 44, 46, 48, 54, 57, 71, 82, 91, 104, 107, 112, 126,
          128, 129, 131, 135, 138, 141, 171, 186, 203, 204, 206, 213, 222, 224, 226, 230, 236, 245,
          246, 270, 282, 301, 313, 328, 339, 350, 352, 356, 357, 358, 359, 380, 413, 437, 445,
        ],
      },
    ],
  },
];

export const DOMAIN_QUIZZES: DomainQuizConfig[] = RAW_DOMAINS.map((d) => {
  const questionIds: number[] = [];
  const topicByQuestion: Record<number, string> = {};
  for (const s of d.sections) {
    for (const qId of s.questionIds) {
      questionIds.push(qId);
      topicByQuestion[qId] = s.title;
    }
  }
  return { ...d, questionIds, topicByQuestion };
});

export const DOMAIN_QUIZ_BY_END_BLOCK: Record<string, DomainQuizConfig> = Object.fromEntries(
  DOMAIN_QUIZZES.map((d) => [d.endBlockId, d])
);

export const DOMAIN_QUIZ_BY_ID: Record<string, DomainQuizConfig> = Object.fromEntries(
  DOMAIN_QUIZZES.map((d) => [d.domainId, d])
);

/**
 * Concise two-line explanations (correct insight + distractor elimination)
 * for all 262 mapped domain quiz questions.
 * Overrides for Q29, Q126, Q170, Q202, and Q249 match official AWS docs.
 */
export const QUESTION_EXPLANATIONS: Record<number, string> = {
  ...EXPLANATIONS_D1_D2,
  ...EXPLANATIONS_D3,
  ...EXPLANATIONS_D4,
};
