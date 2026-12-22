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

function parseServicesCheatSheet(fileName = 'aws_clf_c02_services_cheat_sheet.md') {
  const filePath = path.join(docsDir, fileName);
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

const AIF_CAUTIONS = {
  97: {
    summary: 'AWS service supporting RAG vector similarity search',
    rawPdfKey: 'B (Amazon Neptune ML)',
    officialLabel: 'Amazon OpenSearch / Aurora pgvector / Neptune Analytics',
    gradedAnswers: ['B'],
    explanation:
      'Bank grades B as the source key; note that the exam notes specify Amazon Neptune Analytics (not Neptune ML) alongside OpenSearch Service and Aurora/RDS pgvector for vector search.',
  },
  117: {
    summary: 'Amazon Bedrock model customization step sequence',
    rawPdfKey: 'ACF (order A → F → C)',
    officialLabel: 'Prepare data → Run Bedrock customization job → Serve (Provisioned Throughput)',
    gradedAnswers: ['A', 'C', 'F'],
    explanation:
      'Bank grades ACF as the three-step selection (required order: A → F → C); note that the source PDF included a stray "Create a training job in Amazon SageMaker" line that is not a Bedrock customization prerequisite.',
  },
  149: {
    summary: 'Major GenAI security threats (OWASP-style)',
    rawPdfKey: 'BDF',
    officialLabel: 'Prompt injection, Training data poisoning, Model DoS (others also valid)',
    gradedAnswers: ['B', 'D', 'F'],
    explanation:
      'Bank expects BDF, though options A (overreliance), C (model theft), and E (excessive agency) are also recognized GenAI risks.',
  },
  320: {
    summary: 'Cost-effective production hosting of a fine-tuned Bedrock LLM',
    rawPdfKey: 'D (Provisioned Throughput)',
    officialLabel: 'D — Provisioned Throughput (model & deployment dependent)',
    gradedAnswers: ['D'],
    explanation:
      'Source bank key expects Provisioned Throughput for fine-tuned Bedrock models; verify current Bedrock documentation as on-demand support depends on the specific model and deployment mode.',
  },
  376: {
    summary: 'Preventing outputs derived from confidential training data',
    rawPdfKey: 'B (Dynamic data masking)',
    officialLabel: 'B (source key) vs A (delete, sanitize data & retrain)',
    gradedAnswers: ['B'],
    explanation:
      'Source key selects dynamic runtime masking (B); however, removing confidential facts from learned model weights literally requires cleaning the dataset and retraining (A).',
  },
  385: {
    summary: 'Potential risk and limitation of prompt engineering',
    rawPdfKey: 'B (Prompt injection vulnerabilities)',
    officialLabel: 'B — Prompt injection (D unreliable outputs also true)',
    gradedAnswers: ['B'],
    explanation:
      'Source key expects B (prompt injection vulnerability); option D (prompts do not guarantee consistently reliable real-world outputs) is also a genuine limitation.',
  },
  390: {
    summary: 'Bedrock FM failing to read SSE-S3 encrypted S3 bucket',
    rawPdfKey: 'A (Decrypt key permission)',
    officialLabel: 'A (source key) — Check s3:GetObject & bucket policy for SSE-S3',
    gradedAnswers: ['A'],
    explanation:
      'Source key points to role decryption permissions; technically SSE-S3 uses S3-managed keys and does not require a separate KMS decrypt permission (the question confuses SSE-S3 with SSE-KMS).',
  },
};

const AIF_DOMAIN_ORDER = [
  {
    domainId: 'domain-1',
    domainNumber: 1,
    domainName: 'Fundamentals of AI and ML',
    title: 'Domain 1 — Fundamentals of AI and ML',
    weight: '20%',
    endBlockId: 'section-1-6',
    nextBlockId: 'section-2-1',
    nextLabel: 'Continue to Domain 2',
    sampleSize: 15,
    targetMinutes: 15,
  },
  {
    domainId: 'domain-2',
    domainNumber: 2,
    domainName: 'Fundamentals of Generative AI',
    title: 'Domain 2 — Fundamentals of Generative AI',
    weight: '24%',
    endBlockId: 'section-2-5',
    nextBlockId: 'section-3-1',
    nextLabel: 'Continue to Domain 3',
    sampleSize: 20,
    targetMinutes: 20,
  },
  {
    domainId: 'domain-3',
    domainNumber: 3,
    domainName: 'Applications of Foundation Models',
    title: 'Domain 3 — Applications of Foundation Models',
    weight: '28%',
    endBlockId: 'section-3-7',
    nextBlockId: 'section-4-1',
    nextLabel: 'Continue to Domain 4',
    sampleSize: 25,
    targetMinutes: 25,
  },
  {
    domainId: 'domain-4',
    domainNumber: 4,
    domainName: 'Guidelines for Responsible AI',
    title: 'Domain 4 — Guidelines for Responsible AI',
    weight: '14%',
    endBlockId: 'section-4-5',
    nextBlockId: 'section-5-1',
    nextLabel: 'Continue to Domain 5',
    sampleSize: 15,
    targetMinutes: 15,
  },
  {
    domainId: 'domain-5',
    domainNumber: 5,
    domainName: 'Security, Compliance and Governance',
    title: 'Domain 5 — Security, Compliance & Governance',
    weight: '14%',
    endBlockId: 'section-5-5',
    nextBlockId: 'final-boss',
    nextLabel: 'Continue to Final Boss',
    sampleSize: 15,
    targetMinutes: 15,
  },
];

function parseAifStudyGuide() {
  const filePath = path.join(docsDir, 'aws_aif_c01_complete_exam_notes.md');
  const raw = fs.readFileSync(filePath, 'utf8').replace(/\r\n/g, '\n');

  const h1Regex = /^# (.+)$/gm;
  const h1Matches = [...raw.matchAll(h1Regex)];
  if (h1Matches.length < 7) {
    throw new Error(`Expected >= 7 top-level headings in AIF study guide, found ${h1Matches.length}`);
  }

  const title = h1Matches[0][1].trim();
  const overviewEnd = h1Matches[1].index;
  const overviewMarkdown = raw
    .slice(h1Matches[0].index + h1Matches[0][0].length, overviewEnd)
    .replace(/\n---\s*$/g, '')
    .trim();

  const blocks = [];
  const domains = [];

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
      const rawDName = dm ? dm[2].trim() : h1Title;
      const dName = rawDName.replace(/\s+—.*$/, '').trim();
      const rawWeight = dm ? dm[3].trim() : undefined;
      const dWeight = rawWeight ? rawWeight.match(/^\d+%/)?.[0] || rawWeight : undefined;
      const domainId = `domain-${dNum}`;
      const blockIds = [];

      const secParts = sectionBody.split(/(?=^## \d+\.\d+\s+)/m).filter((p) => p.trim());
      for (const part of secParts) {
        const cleanPart = part.replace(/\n---\s*$/g, '').trim();
        const sm = cleanPart.match(/^## (\d+\.\d+)\s+(.+)$/m);
        if (!sm) continue;
        const code = sm[1];
        const secTitle = sm[2].trim();
        const shortTitle = secTitle.replace(/\s*\([^)]*\)\s*$/, '').trim();
        const blockId = `section-${code.replace('.', '-')}`;
        blockIds.push(blockId);

        blocks.push({
          id: blockId,
          slug: blockId,
          code,
          title: `${code} ${secTitle}`,
          shortTitle,
          domainId,
          domainTitle: `Domain ${dNum}: ${dName}`,
          domainWeight: dWeight,
          markdown: cleanPart,
          headings: extractHeadings(cleanPart),
          plainText: stripMarkdown(cleanPart),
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
        title: 'Final Boss: Contrast Pairs, Traps, Self-Test & Key Notes',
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

  const corrections = Object.entries(AIF_CAUTIONS).map(([qId, c]) => ({
    questionId: Number(qId),
    summary: c.summary,
    rawPdfKey: c.rawPdfKey,
    correctAnswer: c.officialLabel,
    gradedAnswers: c.gradedAnswers,
    explanation: c.explanation,
  }));

  if (confusingPairs.length !== 13) {
    console.warn(`Warning: expected 13 AIF confusing pairs, found ${confusingPairs.length}`);
  }

  return { title, overviewMarkdown, domains, blocks, confusingPairs, corrections };
}

function getAifSourceMeta(id) {
  if (id <= 60) return { part: '1–60', sourcePdf: '60 Questions Explained' };
  if (id <= 160) return { part: '61–160', sourcePdf: '75 Essential Explained' };
  return { part: '161–415', sourcePdf: '233 Questions Explained' };
}

function parseAifQuestions() {
  const filePath = path.join(docsDir, 'aws_aif_c01_368_explained_practice_questions.md');
  const raw = fs.readFileSync(filePath, 'utf8').replace(/\r\n/g, '\n');

  const chunks = raw
    .split(/(?=^### Q\d+\b)/m)
    .filter((b) => /^### Q\d+\b/.test(b));

  const questions = [];
  const domainPools = Object.fromEntries(AIF_DOMAIN_ORDER.map((d) => [d.domainName, []]));

  for (const chunk of chunks) {
    const lines = chunk.split('\n');
    const idMatch = lines[0].match(/^### Q(\d+)/);
    if (!idMatch) continue;
    const id = parseInt(idMatch[1], 10);

    const optStart = lines.findIndex((l) => /^- [A-F]\.\s+/.test(l));
    const ansIdx = lines.findIndex((l) => /^\*\*(?:Correct )?Answer:/.test(l));
    if (optStart === -1 || ansIdx === -1) {
      throw new Error(`Malformed AIF question Q${id}: optStart=${optStart}, ansIdx=${ansIdx}`);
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
      throw new Error(`Could not parse AIF answer for Q${id}: ${ansLine}`);
    }
    const rawAnswer = ansMatch[1].replace(/[^A-F]/g, '').split('').sort();

    let domain = '';
    let sourceLabel = '';
    let expStartIdx = -1;
    for (let i = ansIdx + 1; i < lines.length; i++) {
      const line = lines[i].trim();
      const dm = line.match(/^\*\*Domain:\*\*\s*(.+)$/);
      if (dm) domain = dm[1].trim();
      const sm = line.match(/^\*\*Source:\*\*\s*(.+)$/);
      if (sm) sourceLabel = sm[1].trim();
      if (line === '**Explanation:**') {
        expStartIdx = i + 1;
        break;
      }
    }

    const expLines = [];
    if (expStartIdx !== -1) {
      for (let i = expStartIdx; i < lines.length; i++) {
        const line = lines[i].trim();
        if (line === '---' || line.startsWith('## Part ')) break;
        if (line) expLines.push(line);
      }
    }
    const explanation = expLines.join('\n').trim();
    if (!domain || !explanation) {
      throw new Error(`Missing domain or explanation on AIF Q${id}`);
    }

    const selectCount =
      /\((?:Choose|Select)\s+three\.?\)/i.test(prompt) || /\b(?:Select|Which)\s+THREE\b/i.test(prompt)
        ? 3
        : /\((?:Choose|Select)\s+two\.?\)/i.test(prompt) || /\b(?:Select|Which)\s+TWO\b/i.test(prompt)
          ? 2
          : 1;

    if (rawAnswer.length !== selectCount) {
      throw new Error(`AIF Q${id}: answer count ${rawAnswer.length} != selectCount ${selectCount}`);
    }

    if (!domainPools[domain]) {
      throw new Error(`AIF Q${id}: unexpected domain "${domain}"`);
    }
    domainPools[domain].push(id);

    const { part, sourcePdf } = getAifSourceMeta(id);
    const corr = AIF_CAUTIONS[id];
    const correctAnswer = corr ? [...corr.gradedAnswers].sort() : rawAnswer;

    questions.push({
      id,
      part,
      sourcePdf: sourceLabel || sourcePdf,
      domain,
      explanation,
      prompt,
      options,
      multiSelect: selectCount > 1,
      selectCount,
      rawAnswer,
      correctAnswer,
      ...(corr
        ? {
            correction: {
              rawPdfKey: corr.rawPdfKey,
              officialLabel: corr.officialLabel,
              explanation: corr.explanation,
            },
          }
        : {}),
    });
  }

  questions.sort((a, b) => a.id - b.id);
  if (questions.length !== 415) {
    throw new Error(`Expected 415 AIF questions, parsed ${questions.length}`);
  }
  for (let i = 1; i <= 415; i++) {
    if (questions[i - 1].id !== i) {
      throw new Error(`Missing or out-of-order AIF question at index ${i}: got Q${questions[i - 1].id}`);
    }
  }

  const domainQuizzes = AIF_DOMAIN_ORDER.map((d) => {
    const questionIds = domainPools[d.domainName];
    const topicByQuestion = Object.fromEntries(questionIds.map((qId) => [qId, d.domainName]));
    return {
      domainId: d.domainId,
      domainNumber: d.domainNumber,
      title: d.title,
      weight: d.weight,
      endBlockId: d.endBlockId,
      nextBlockId: d.nextBlockId,
      nextLabel: d.nextLabel,
      sampleSize: d.sampleSize,
      targetMinutes: d.targetMinutes,
      sections: [{ title: d.domainName, questionIds }],
      questionIds,
      topicByQuestion,
    };
  });

  return { questions, domainQuizzes };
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

const aifStudyGuide = parseAifStudyGuide();
const { serviceCategories: aifServiceCategories, totalServices: aifTotalServices } =
  parseServicesCheatSheet('aws_aif_c01_services_cheat_sheet.md');
const { questions: aifQuestions, domainQuizzes: aifDomainQuizzes } = parseAifQuestions();

const combinedAifGuide = {
  ...aifStudyGuide,
  serviceCategories: aifServiceCategories,
  totalServices: aifTotalServices,
};

fs.writeFileSync(path.join(outDir, 'aifStudyGuide.json'), JSON.stringify(combinedAifGuide, null, 2));
fs.writeFileSync(path.join(outDir, 'aifQuestions.json'), JSON.stringify(aifQuestions, null, 2));
fs.writeFileSync(path.join(outDir, 'aifDomainQuizzes.json'), JSON.stringify(aifDomainQuizzes, null, 2));

console.log(
  `Generated CLF-C02: studyGuide.json (${studyGuide.blocks.length} blocks, ${studyGuide.confusingPairs.length} pairs, ${studyGuide.corrections.length} corrections, ${serviceCategories.length} categories / ${totalServices} services) and questions.json (${questions.length} Qs).`
);
console.log(
  `Generated AIF-C01: aifStudyGuide.json (${aifStudyGuide.blocks.length} blocks, ${aifStudyGuide.confusingPairs.length} pairs, ${aifStudyGuide.corrections.length} cautions, ${aifServiceCategories.length} categories / ${aifTotalServices} services), aifQuestions.json (${aifQuestions.length} Qs, ${aifQuestions.filter((q) => q.multiSelect).length} multi-select), aifDomainQuizzes.json (${aifDomainQuizzes.map((d) => d.questionIds.length).join('+')}).`
);
