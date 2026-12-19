import { EXPLANATIONS_D1_D2 } from './explanationsD1D2';
import { EXPLANATIONS_D3 } from './explanationsD3';
import { EXPLANATIONS_D4 } from './explanationsD4';
import { EXPLANATIONS_EXTRA } from './explanationsExtra';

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
  sampleSize: number;
  targetMinutes: number;
  sections: DomainQuizSection[];
  questionIds: number[];
  topicByQuestion: Record<number, string>;
}

// Complete zero-leak 450-question pools (70 + 132 + 179 + 69 = 450).
// Q179 (Amazon S3 object storage) is included in Domain 3 to complete the 179-Q pool.
const RAW_DOMAINS: Array<Omit<DomainQuizConfig, 'questionIds' | 'topicByQuestion'>> = [
  {
    domainId: 'domain-1',
    domainNumber: 1,
    title: 'Domain 1 — Cloud Concepts',
    weight: '24%',
    endBlockId: 'task-1-4',
    nextBlockId: 'task-2-1',
    nextLabel: 'Continue to Domain 2',
    sampleSize: 20,
    targetMinutes: 20,
    sections: [
      {
        title: 'Cloud Concepts',
        questionIds: [
          6, 11, 23, 25, 30, 34, 38, 40, 45, 50, 76, 77, 89, 93, 97, 101, 102, 114, 127, 133, 134,
          137, 139, 142, 145, 148, 154, 164, 167, 169, 178, 180, 183, 185, 210, 215, 266, 276, 286,
          288, 295, 298, 302, 305, 307, 309, 310, 322, 330, 332, 333, 334, 337, 338, 341, 354, 355,
          361, 366, 371, 373, 375, 378, 390, 405, 412, 431, 432, 442, 450,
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
    sampleSize: 25,
    targetMinutes: 25,
    sections: [
      {
        title: 'Security & Compliance',
        questionIds: [
          2, 4, 5, 8, 26, 29, 32, 35, 36, 37, 39, 41, 42, 52, 53, 56, 58, 59, 60, 65, 72, 74, 79,
          83, 84, 88, 94, 95, 98, 99, 105, 106, 108, 111, 115, 117, 120, 122, 124, 130, 132, 146,
          149, 155, 156, 158, 159, 160, 163, 165, 168, 170, 173, 174, 175, 177, 184, 192, 195, 197,
          198, 200, 202, 211, 214, 216, 217, 218, 219, 220, 221, 223, 225, 229, 231, 232, 233, 234,
          235, 238, 239, 241, 243, 244, 249, 251, 252, 253, 285, 287, 290, 291, 294, 299, 324, 329,
          335, 336, 342, 343, 344, 345, 360, 363, 364, 367, 368, 369, 370, 374, 376, 379, 384, 385,
          386, 388, 398, 399, 400, 408, 419, 421, 425, 426, 428, 430, 433, 434, 441, 444, 448, 449,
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
    sampleSize: 35,
    targetMinutes: 35,
    sections: [
      {
        title: 'Cloud Technology & Services',
        questionIds: [
          1, 3, 7, 12, 14, 17, 18, 19, 21, 22, 24, 31, 43, 47, 49, 51, 55, 61, 62, 63, 64, 66, 68,
          69, 70, 73, 75, 78, 80, 81, 85, 86, 87, 90, 92, 96, 100, 103, 109, 110, 113, 116, 118,
          119, 121, 123, 125, 140, 143, 147, 150, 151, 152, 153, 157, 161, 166, 172, 176, 179, 181,
          182, 187, 188, 189, 190, 191, 193, 194, 196, 199, 201, 205, 207, 208, 209, 212, 227, 237,
          240, 242, 248, 254, 255, 256, 257, 258, 259, 260, 261, 262, 263, 264, 265, 267, 268, 269,
          271, 272, 273, 274, 275, 277, 278, 279, 280, 283, 284, 289, 292, 293, 296, 297, 300, 303,
          304, 306, 308, 311, 312, 314, 315, 316, 317, 318, 319, 320, 321, 323, 326, 327, 340, 348,
          349, 351, 353, 362, 365, 372, 377, 381, 383, 387, 389, 391, 392, 393, 394, 395, 396, 397,
          401, 402, 403, 404, 406, 407, 409, 410, 411, 414, 415, 416, 417, 418, 420, 422, 423, 424,
          427, 429, 435, 436, 438, 439, 440, 443, 446, 447,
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
    sampleSize: 20,
    targetMinutes: 20,
    sections: [
      {
        title: 'Billing, Pricing & Support',
        questionIds: [
          9, 10, 13, 15, 16, 20, 27, 28, 33, 44, 46, 48, 54, 57, 67, 71, 82, 91, 104, 107, 112,
          126, 128, 129, 131, 135, 136, 138, 141, 144, 162, 171, 186, 203, 204, 206, 213, 222, 224,
          226, 228, 230, 236, 245, 246, 247, 250, 270, 281, 282, 301, 313, 325, 328, 331, 339, 346,
          347, 350, 352, 356, 357, 358, 359, 380, 382, 413, 437, 445,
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
 * for all 450 questions in the bank.
 * Overrides for Q29, Q126, Q170, Q202, and Q249 match official AWS docs.
 */
export const QUESTION_EXPLANATIONS: Record<number, string> = {
  ...EXPLANATIONS_D1_D2,
  ...EXPLANATIONS_D3,
  ...EXPLANATIONS_D4,
  ...EXPLANATIONS_EXTRA,
};
