import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const docsDir = path.join(rootDir, 'docs');
const outDir = path.join(rootDir, 'src', 'data');

fs.mkdirSync(outDir, { recursive: true });

// Canonical corrections matching docs/aws_clf_c02_official_complete_exam_guide_2026.md
// and docs/antigravity_website_build_spec_prompt.md
const CORRECTIONS = {
  29: {
    summary: 'Customer responsibilities (Choose two)',
    rawPdfKey: 'B (incomplete)',
    correctAnswer: 'A & B (Configure SGs + Classify assets)',
    gradedAnswers: ['A', 'B'],
    explanation:
      'Raw PDF key lists only B, which is incomplete for a "Choose two" question. Under the AWS Shared Responsibility Model, both A (configuring the security group firewall) and B (classifying company assets in the AWS Cloud) are customer responsibilities.',
    optionTypo: false,
  },
  126: {
    summary: 'Best-practice checks (5 categories)',
    rawPdfKey: 'A (Shield)',
    correctAnswer: 'C — AWS Trusted Advisor',
    gradedAnswers: ['C'],
    explanation:
      'Raw PDF key lists A (AWS Shield), which provides DDoS protection. The official correct answer is C — AWS Trusted Advisor, which evaluates cost, performance, service limits, fault tolerance, and security.',
    optionTypo: false,
  },
  170: {
    summary: 'Central SAML 2.0 portal for business apps',
    rawPdfKey: 'B (Cognito)',
    correctAnswer: 'C — AWS IAM Identity Center',
    gradedAnswers: ['C'],
    explanation:
      'Raw PDF key lists B (Amazon Cognito), which handles consumer/app end-user authentication. The official correct answer is C — AWS IAM Identity Center (formerly AWS SSO), which provides centralized workforce SAML 2.0 access to business apps.',
    optionTypo: false,
  },
  202: {
    summary: 'Services used by a user in a date range',
    rawPdfKey: 'D (Access Analyzer)',
    correctAnswer: 'IAM Access Advisor (Access Analyzer = external sharing)',
    gradedAnswers: ['D'],
    explanation:
      'Raw PDF lists D (IAM Access Analyzer) — and omits the real service from the options. Under official AWS documentation, IAM Access Advisor shows services last accessed by a user within a date range, while IAM Access Analyzer identifies resources shared externally. Quiz grades D to match the source PDF option list while flagging this discrepancy.',
    optionTypo: true,
  },
  249: {
    summary: 'Shared control between AWS and customer',
    rawPdfKey: 'D (IAM)',
    correctAnswer: 'A — Configuration management',
    gradedAnswers: ['A'],
    explanation:
      'Raw PDF key lists D (IAM), which is a customer responsibility. Under the official AWS Shared Responsibility Model, A — Configuration management is one of the shared controls (along with Patch management and Awareness & training).',
    optionTypo: false,
  },
};

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[`*_~]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function stripMarkdown(md) {
  return md
    .replace(/```mermaid[\s\S]*?```/g, ' ')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/[#>*_`|]/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractHeadings(md) {
  const headings = [];
  const usedIds = new Map();
  let inCode = false;
  for (const line of md.split(/\r?\n/)) {
    if (/^```/.test(line.trim())) {
      inCode = !inCode;
      continue;
    }
    if (inCode) continue;
    const m = line.match(/^(#{2,4})\s+(.+?)\s*$/);
    if (m) {
      const level = m[1].length;
      const rawText = m[2].replace(/[`*]/g, '').trim();
      let id = slugify(rawText);
      const count = usedIds.get(id) || 0;
      usedIds.set(id, count + 1);
      if (count > 0) id = `${id}-${count}`;
      headings.push({ id, level, text: rawText });
    }
  }
  return headings;
}

function parseStudyGuide() {
  const filePath = path.join(docsDir, 'aws_clf_c02_official_complete_exam_guide_2026.md');
  const raw = fs.readFileSync(filePath, 'utf8').replace(/\r\n/g, '\n');

  const h1Regex = /^# (.+)$/gm;
  const h1Matches = [...raw.matchAll(h1Regex)];
  if (h1Matches.length < 6) {
    throw new Error(`Expected >= 6 top-level headings in study guide, found ${h1Matches.length}`);
  }

  const title = h1Matches[0][1].trim();
  const overviewEnd = h1Matches[1].index;
  const overviewMarkdown = raw
    .slice(h1Matches[0].index + h1Matches[0][0].length, overviewEnd)
    .replace(/\n---\s*$/g, '')
    .trim();

  const blocks = [];
  const domains = [];

  // Overview block
  blocks.push({
    id: 'overview',
    slug: 'overview',
    code: 'Guide',
    title: 'Exam Overview & Domain Blueprint',
    shortTitle: 'Exam Overview',
    domainId: 'overview',
    domainTitle: 'Exam Blueprint',
    markdown: `## Exam Blueprint & 2025–2026 Updates\n\n${overviewMarkdown}`,
    headings: [{ id: 'exam-blueprint-2025-2026-updates', level: 2, text: 'Exam Blueprint & 2025–2026 Updates' }],
    plainText: stripMarkdown(overviewMarkdown),
    isTrackable: false,
  });

  // Parse each Domain / Final Boss H1 section
  for (let i = 1; i < h1Matches.length; i++) {
    const start = h1Matches[i].index;
    const end = i + 1 < h1Matches.length ? h1Matches[i + 1].index : raw.length;
    const h1Title = h1Matches[i][1].trim();
    const sectionBody = raw
      .slice(start + h1Matches[i][0].length, end)
      .replace(/\n---\s*$/g, '')
      .trim();

    if (/^DOMAIN\s+(\d+)/i.test(h1Title)) {
      const dm = h1Title.match(/^DOMAIN\s+(\d+)\s+[—–-]\s+(.+?)\s*\(([^)]+)\)/i);
      const dNum = dm ? dm[1] : String(i);
      const dName = dm ? dm[2].trim() : h1Title;
      const dWeight = dm ? dm[3].trim() : undefined;
      const domainId = `domain-${dNum}`;
      const blockIds = [];

      // Split sectionBody by ## Task X.Y: ...
      const taskParts = sectionBody.split(/(?=^## Task \d+\.\d+:)/m).filter((p) => p.trim());
      for (const part of taskParts) {
        const cleanPart = part.replace(/\n---\s*$/g, '').trim();
        const tm = cleanPart.match(/^## Task (\d+\.\d+):\s*(.+)$/m);
        if (!tm) continue;
        const code = tm[1];
        const taskTitle = tm[2].trim();
        const blockId = `task-${code.replace('.', '-')}`;
        blockIds.push(blockId);

        // Add subtle Deployment Models diagram to Task 3.1 to satisfy spec checklist
        let mdContent = cleanPart;
        if (code === '3.1' && !mdContent.includes('```mermaid')) {
          mdContent += `\n\n### Deployment Models Comparison\n\n\`\`\`mermaid\nflowchart LR\n    C["Cloud (All-in AWS)\\nNo owned data centers\\nFull elasticity & managed infra"] --- H["Hybrid\\nAWS + On-Premises\\nVPN / Direct Connect / Outposts"] --- O["On-Premises\\nPrivate data center\\nFull physical control"]\n\`\`\`\n`;
        }

        blocks.push({
          id: blockId,
          slug: blockId,
          code,
          title: `Task ${code}: ${taskTitle}`,
          shortTitle: taskTitle,
          domainId,
          domainTitle: `Domain ${dNum}: ${dName}`,
          domainWeight: dWeight,
          markdown: mdContent,
          headings: extractHeadings(mdContent),
          plainText: stripMarkdown(mdContent),
          isTrackable: true,
        });
      }

      domains.push({
        id: domainId,
        title: `Domain ${dNum}: ${dName}`,
        shortTitle: `Domain ${dNum} · ${dName}`,
        weight: dWeight,
        blockIds,
      });
    } else if (/^FINAL BOSS/i.test(h1Title)) {
      const blockId = 'final-boss';
      blocks.push({
        id: blockId,
        slug: blockId,
        code: 'Final Boss',
        title: 'Final Boss: Confusing Pairs, Numbers & Question-Bank Corrections',
        shortTitle: 'Final Boss Review',
        domainId: 'final-boss',
        domainTitle: 'Final Boss',
        markdown: sectionBody,
        headings: extractHeadings(sectionBody),
        plainText: stripMarkdown(sectionBody),
        isTrackable: true,
      });

      domains.push({
        id: 'final-boss',
        title: 'Final Boss Review',
        shortTitle: 'Final Boss',
        blockIds: [blockId],
      });
    }
  }

  // Extract confusing pairs table verbatim from Final Boss
  const confusingPairs = [];
  const fbBlock = blocks.find((b) => b.id === 'final-boss');
  if (fbBlock) {
    const pairSection = fbBlock.markdown.match(/## 1\. High-Frequency Confusing Pairs([\s\S]*?)## 2\./);
    if (pairSection) {
      let id = 1;
      for (const line of pairSection[1].split('\n')) {
        const m = line.match(/^\|\s*\*\*(.+?)\*\*\s*\|\s*(.+?)\s*\|$/);
        if (m) {
          confusingPairs.push({ id: id++, pair: m[1].trim(), difference: m[2].trim() });
        }
      }
    }
  }

  const corrections = Object.entries(CORRECTIONS).map(([qId, c]) => ({
    questionId: Number(qId),
    summary: c.summary,
    rawPdfKey: c.rawPdfKey,
    correctAnswer: c.correctAnswer,
    gradedAnswers: c.gradedAnswers,
    explanation: c.explanation,
  }));

  if (confusingPairs.length !== 14) {
    console.warn(`Warning: expected 14 confusing pairs, found ${confusingPairs.length}`);
  }

  return { title, overviewMarkdown, domains, blocks, confusingPairs, corrections };
}

function getSourcePdf(id) {
  if (id <= 250) return 'AWS CLF 1-250 (1)-1.pdf';
  if (id <= 350) return 'AWS CLF 251-350.pdf';
  if (id <= 400) return 'AWS CLF 351-400.pdf';
  return 'AWS CLF 401-450-1.pdf';
}

function getPartRange(id) {
  if (id <= 100) return '1–100';
  if (id <= 250) return '101–250';
  if (id <= 350) return '251–350';
  if (id <= 400) return '351–400';
  return '401–450';
}

function parseQuestions() {
  const filePath = path.join(docsDir, 'aws_clf_c02_450_practice_questions.md');
  const raw = fs.readFileSync(filePath, 'utf8').replace(/\r\n/g, '\n');

  const chunks = raw
    .split(/(?=^### (?:Q|Question #)\d+)/m)
    .filter((b) => /^### (?:Q|Question #)\d+/.test(b));

  const questions = [];
  for (const chunk of chunks) {
    const lines = chunk.split('\n');
    const idMatch = lines[0].match(/^### (?:Q|Question #)(\d+)/);
    if (!idMatch) continue;
    const id = parseInt(idMatch[1], 10);

    const optStart = lines.findIndex((l) => /^- [A-F]\.\s+/.test(l));
    const ansIdx = lines.findIndex((l) => /^\*\*(?:Correct )?Answer:/.test(l));
    if (optStart === -1 || ansIdx === -1) {
      throw new Error(`Malformed question Q${id}: optStart=${optStart}, ansIdx=${ansIdx}`);
    }

    const prompt = lines.slice(1, optStart).join(' ').trim();
    const options = [];
    for (let i = optStart; i < ansIdx; i++) {
      const om = lines[i].match(/^- ([A-F])\.\s+(.+)$/);
      if (om) {
        options.push({ label: om[1], text: om[2].trim() });
      }
    }

    const ansLine = lines[ansIdx];
    const ansMatch = ansLine.match(/^\*\*(?:Correct )?Answer:\s*([A-F,\s]+?)\*\*/);
    if (!ansMatch) {
      throw new Error(`Could not parse answer for Q${id}: ${ansLine}`);
    }
    const rawAnswer = ansMatch[1].replace(/[^A-F]/g, '').split('').sort();

    // Capture any trailing PDF note after answer line (e.g., Q134, Q135)
    const extraNotes = [];
    for (let i = ansIdx + 1; i < lines.length; i++) {
      const t = lines[i].trim();
      if (!t || t === '---' || t.startsWith('## Part ')) continue;
      extraNotes.push(t.replace(/^\*|\*$/g, '').trim());
    }

    const selectCount = /\(Choose three\.?\)/i.test(prompt)
      ? 3
      : /\(Choose two\.?\)/i.test(prompt)
        ? 2
        : 1;
    const corr = CORRECTIONS[id];
    const correctAnswer = corr ? [...corr.gradedAnswers].sort() : rawAnswer;

    questions.push({
      id,
      part: getPartRange(id),
      sourcePdf: getSourcePdf(id),
      prompt,
      options,
      multiSelect: selectCount > 1,
      selectCount,
      rawAnswer,
      correctAnswer,
      ...(extraNotes.length ? { pdfNote: extraNotes.join(' ') } : {}),
      ...(corr
        ? {
            correction: {
              rawPdfKey: corr.rawPdfKey,
              officialLabel: corr.correctAnswer,
              explanation: corr.explanation,
              optionTypo: corr.optionTypo,
            },
          }
        : {}),
    });
  }

  questions.sort((a, b) => a.id - b.id);
  if (questions.length !== 450) {
    throw new Error(`Expected 450 questions, parsed ${questions.length}`);
  }
  for (let i = 1; i <= 450; i++) {
    if (questions[i - 1].id !== i) {
      throw new Error(`Missing or out-of-order question at index ${i}: got Q${questions[i - 1].id}`);
    }
  }
  return questions;
}

function parseServicesCheatSheet() {
  const filePath = path.join(docsDir, 'aws_clf_c02_services_cheat_sheet.md');
  const raw = fs.readFileSync(filePath, 'utf8').replace(/\r\n/g, '\n');
  const sections = raw.split(/(?=^## \d+\.\s+)/m).filter((s) => /^## \d+\.\s+/.test(s));

  const categories = [];
  let totalServices = 0;

  for (const section of sections) {
    const lines = section.split('\n');
    const headerMatch = lines[0].match(/^## (\d+)\.\s+(.+)$/);
    if (!headerMatch) continue;
    const number = parseInt(headerMatch[1], 10);
    const title = headerMatch[2].trim();
    const shortTitle = title.split(',')[0].split('&')[0].trim();
    const catId = `svc-cat-${number}`;

    const services = [];
    for (const line of lines) {
      if (!line.startsWith('|')) continue;
      if (/^\|\s*(Service|---)/.test(line)) continue;
      const cells = line
        .split('|')
        .slice(1, -1)
        .map((c) => c.trim());
      if (cells.length < 3) continue;
      const [service, purpose, clueWords] = cells;
      if (!service || /^[-:\s]+$/.test(service)) continue;
      services.push({
        id: `${catId}-${services.length + 1}`,
        service,
        purpose,
        clueWords,
      });
    }

    totalServices += services.length;
    categories.push({
      id: catId,
      number,
      title,
      shortTitle,
      services,
    });
  }

  if (categories.length !== 10) {
    throw new Error(`Expected 10 service categories, parsed ${categories.length}`);
  }

  return { serviceCategories: categories, totalServices };
}

const studyGuide = parseStudyGuide();
const { serviceCategories, totalServices } = parseServicesCheatSheet();
const questions = parseQuestions();

const combinedGuide = {
  ...studyGuide,
  serviceCategories,
  totalServices,
};

fs.writeFileSync(path.join(outDir, 'studyGuide.json'), JSON.stringify(combinedGuide, null, 2));
fs.writeFileSync(path.join(outDir, 'questions.json'), JSON.stringify(questions, null, 2));

console.log(
  `Generated studyGuide.json (${studyGuide.blocks.length} blocks, ${studyGuide.confusingPairs.length} pairs, ${studyGuide.corrections.length} corrections, ${serviceCategories.length} service categories / ${totalServices} services) and questions.json (${questions.length} questions, ${questions.filter((q) => q.multiSelect).length} multi-select).`
);
