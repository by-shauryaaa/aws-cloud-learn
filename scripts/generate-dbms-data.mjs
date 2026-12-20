import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const docsDir = path.join(rootDir, 'docs');
const outPath = path.join(rootDir, 'src', 'data', 'dbmsData.json');

const SHORT_TITLES = {
  1: 'Intro & ER Model',
  2: 'Relational Model & SQL',
  3: 'Design & Normalization',
  4: 'Transaction Processing',
  5: 'Recovery & PL/SQL',
};

function stripMarkdownForSearch(md) {
  return md
    .replace(/\{\{DIAGRAM:[^}]+\}\}/g, ' ')
    .replace(/```[\s\S]*?```/g, (m) => m.replace(/```\w*/g, '').trim())
    .replace(/\$\$?([\s\S]*?)\$\$?/g, '$1')
    .replace(/\\text\{([^}]*)\}/g, '$1')
    .replace(/\\twoheadrightarrow/g, '↠')
    .replace(/\\rightarrow/g, '→')
    .replace(/\\implies/g, '⇒')
    .replace(/\\bowtie/g, '⋈')
    .replace(/\\mathrel\{([^}]*)\}/g, '$1')
    .replace(/\\not\\subseteq/g, '⊈')
    .replace(/\\subseteq/g, '⊆')
    .replace(/\\supseteq/g, '⊇')
    .replace(/\\sigma/g, 'σ')
    .replace(/\\Pi/g, 'Π')
    .replace(/\\pi/g, 'π')
    .replace(/\\rho/g, 'ρ')
    .replace(/\\theta/g, 'θ')
    .replace(/\\cup/g, '∪')
    .replace(/\\cap/g, '∩')
    .replace(/\\times/g, '×')
    .replace(/\\div/g, '÷')
    .replace(/\\land/g, '∧')
    .replace(/\\lor/g, '∨')
    .replace(/\\neq/g, '≠')
    .replace(/\\le/g, '≤')
    .replace(/\\ge/g, '≥')
    .replace(/\\in/g, '∈')
    .replace(/\\equiv/g, '≡')
    .replace(/\\dots/g, '…')
    .replace(/\\quad/g, ' ')
    .replace(/\\;/g, ' ')
    .replace(/\\,/g, ' ')
    .replace(/\\mathcal\{([^}]*)\}/g, '$1')
    .replace(/\\_/g, '_')
    .replace(/\\#/g, '#')
    .replace(/\{|\}/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_`#>|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// Convert specific ASCII diagrams to exact {{DIAGRAM:<id>}} markers while leaving
// non-diagram code blocks (like algorithms, RA patterns, SQL, PL/SQL, logs) intact.
function replaceAsciiDiagrams(markdown, context = 'theory') {
  return markdown.replace(/```([a-zA-Z]*)\r?\n([\s\S]*?)```/g, (full, lang, body) => {
    const trimmed = body.trim();
    if (lang === 'sql') return full;

    // Theory diagrams (Lectures 1-28 + original fallback)
    if (trimmed.includes('2-Tier Architecture') && trimmed.includes('3-Tier Architecture')) {
      return '\n\n{{DIAGRAM:two-tier-three-tier}}\n\n';
    }
    if (
      (trimmed.includes('External View 1') || trimmed.includes('External View')) &&
      trimmed.includes('Conceptual') &&
      trimmed.includes('Internal Schema')
    ) {
      return '\n\n{{DIAGRAM:ansi-sparc}}\n\n';
    }
    if (trimmed.includes('Data Dictionary') && trimmed.includes('Query Optimizer') && trimmed.includes('Buffer Manager')) {
      return '\n\n{{DIAGRAM:dbms-structure-l4}}\n\n';
    }
    if (trimmed.includes('QUERY PROCESSOR') && trimmed.includes('STORAGE MANAGER') && trimmed.includes('DISK STORAGE')) {
      return '\n\n{{DIAGRAM:dbms-structure}}\n\n';
    }
    if (trimmed.includes('[ Entity ]') && trimmed.includes('[[ Weak Entity ]]') && trimmed.includes('Multivalued')) {
      return '\n\n{{DIAGRAM:er-notations}}\n\n';
    }
    if (trimmed.includes('<works-on>') && trimmed.includes('<manages>') && trimmed.includes('[ job ]')) {
      return '\n\n{{DIAGRAM:aggregation-l8}}\n\n';
    }
    if (trimmed.includes('<Works_On>') && trimmed.includes('<Managed_By>') && trimmed.includes('[Manager]')) {
      return '\n\n{{DIAGRAM:aggregation}}\n\n';
    }
    if (trimmed.includes('Terminated') && trimmed.includes('Partially Committed') && trimmed.includes('Aborted')) {
      return '\n\n{{DIAGRAM:tx-states-6}}\n\n';
    }
    if (trimmed.includes('Partially Committed') && trimmed.includes('Committed') && trimmed.includes('Aborted')) {
      return '\n\n{{DIAGRAM:tx-states}}\n\n';
    }
    if (trimmed.includes('[Partially]') && trimmed.includes('[Committed]') && trimmed.includes('[ Aborted ]')) {
      return '\n\n{{DIAGRAM:tx-states}}\n\n';
    }

    // Question bank ER diagrams
    if (trimmed.includes('Belongs_To') && trimmed.includes('Controls') && trimmed.includes('[ Project ]')) {
      return '\n\n{{DIAGRAM:er-employee-project}}\n\n';
    }
    if (trimmed.includes('<Has_Acc>') && trimmed.includes('<Depositor>') && trimmed.includes('[[ Payment ]]')) {
      return '\n\n{{DIAGRAM:er-banking}}\n\n';
    }
    if (trimmed.includes('<Treats>') && trimmed.includes('<Admitted_In>') && trimmed.includes('[ Room ]')) {
      return '\n\n{{DIAGRAM:er-hospital}}\n\n';
    }
    if (trimmed.includes('<Issues>') && trimmed.includes('(Date_of_Issue)') && trimmed.includes('[ Book ]')) {
      return '\n\n{{DIAGRAM:er-library}}\n\n';
    }

    // Keep algorithms, RA examples, log traces intact!
    if (context === 'theory' || context === 'qbank') {
      return full;
    }
    return full;
  });
}

// Parse docs/dbms_complete_theory_notes.md
function parseTheory(rawText) {
  const text = rawText.replace(/\r\n/g, '\n');
  const unitChunks = text.split(/(?=^# Unit \d+:)/m).filter((c) => /^# Unit \d+:/.test(c));

  const units = unitChunks.map((chunk) => {
    const lines = chunk.split('\n');
    const titleMatch = lines[0].match(/^# Unit (\d+):\s*(.+)$/);
    const unitNumber = parseInt(titleMatch[1], 10);
    const title = titleMatch[2].trim();
    const rest = lines.slice(1).join('\n').trim();

    // Split by ## X.Y headings
    const topicChunks = rest
      .split(/(?=^## \d+\.\d+\s+)/m)
      .filter((c) => /^## \d+\.\d+\s+/.test(c));

    const topics = topicChunks.map((tChunk) => {
      const tLines = tChunk.split('\n');
      const hMatch = tLines[0].match(/^## (\d+\.\d+)\s+(.+)$/);
      const code = hMatch[1];
      // Clean markdown italics like `*(Lecture 1)*` into readable plain text `(Lecture 1)` for titles
      const tTitle = hMatch[2].replace(/\*\(([^)]+)\)\*/g, '($1)').trim();
      let body = tLines
        .slice(1)
        .join('\n')
        .replace(/\n---\s*$/m, '')
        .trim();

      body = replaceAsciiDiagrams(body, 'theory');

      // Append crisp ER Notations diagram in 1.4 right after the symbols table
      if (code === '1.4' && !body.includes('{{DIAGRAM:er-notations}}')) {
        body = body.replace(
          '### Entity Types: Strong vs Weak',
          '{{DIAGRAM:er-notations}}\n\n### Entity Types: Strong vs Weak'
        );
      }

      // Append a crisp Generalization/Specialization visual diagram right after the table in 1.6
      if (code === '1.6' && !body.includes('{{DIAGRAM:gen-spec}}')) {
        body = body.replace(
          '### Aggregation',
          '{{DIAGRAM:gen-spec}}\n\n### Aggregation'
        );
      }

      // Render Topic 2.4 Relational Algebra patterns (both Lecture 12 & legacy versions) with clean KaTeX math
      if (code === '2.4' && body.includes('σ_{Marks>80}(STUDENT)')) {
        body = [
          '- **Select rows:**',
          '  $$\\sigma_{\\text{Marks}>80}(\\text{STUDENT})$$',
          '- **Select with AND:**',
          '  $$\\sigma_{\\text{Marks}>80 \\land \\text{Course}=\\text{\'BCA\'}}(\\text{STUDENT})$$',
          '- **Project columns:**',
          '  $$\\pi_{\\text{Name}, \\text{Course}}(\\text{STUDENT})$$',
          '- **Combine Select + Project:**',
          '  $$\\pi_{\\text{Name}}(\\sigma_{\\text{Marks}>80}(\\text{STUDENT}))$$',
          '- **Join + Select + Project:**',
          '  $$\\pi_{\\text{Name}}(\\sigma_{\\text{Dept\\_Name}=\\text{\'Computer\'}}(\\text{STUDENT} \\bowtie_{\\text{STUDENT.Dept\\_ID}=\\text{DEPARTMENT.Dept\\_ID}} \\text{DEPARTMENT}))$$',
          '- **Division ("ALL" queries):**',
          '  $$\\text{ENROLLMENT} \\div \\text{REQUIRED\\_COURSE}$$',
        ].join('\n');
      } else if (code === '2.4' && body.includes('_{E#} G_{SUM(Hours)}')) {
        body = [
          '1. **Filter rows & pick columns:**',
          '   $$\\pi_{\\text{Name}}(\\sigma_{\\text{City}=\\text{\'Mumbai\'} \\land \\text{Salary}=50000}(\\text{Emp}))$$',
          '',
          '2. **Range filter:**',
          '   $$\\pi_{D\\#}(\\sigma_{\\text{Budget} \\ge 100000 \\land \\text{Budget} \\le 500000}(\\text{Dep}))$$',
          '',
          '3. **OR condition:**',
          '   $$\\pi_{D\\#}(\\sigma_{\\text{Location}=\\text{\'DELHI\'} \\lor \\text{Location}=\\text{\'CHENNAI\'}}(\\text{Dep}))$$',
          '',
          '4. **Join + Filter + Project:**',
          '   $$\\pi_{S.\\text{Name}}(\\sigma_{B.\\text{Publisher}=\\text{\'ABC\'}}(\\text{Student} \\bowtie \\text{Issue} \\bowtie \\text{Book}))$$',
          '',
          '5. **Maximum value (without aggregates):**',
          '   $$\\pi_{\\text{DNAME}}(\\text{Dep}) - \\pi_{D_1.\\text{DNAME}}(\\sigma_{D_1.\\text{Budget} < D_2.\\text{Budget}}(\\rho_{D_1}(\\text{Dep}) \\times \\rho_{D_2}(\\text{Dep})))$$',
          '',
          '6. **Grouping / Aggregation (Extended RA):**',
          '   $${}_{E\\#}\\mathcal{G}_{\\text{SUM}(\\text{Hours})}(\\text{Emp\\_Dep})$$',
        ].join('\n');
      }

      // Clean minor trailing separator lines left at end of topic
      body = body.replace(/\n+---\s*$/g, '').trim();

      return {
        id: code,
        unitNumber,
        code,
        title: tTitle,
        markdown: body,
        plainText: stripMarkdownForSearch(`${code} ${tTitle} ${body}`),
      };
    });

    return {
      number: unitNumber,
      id: `unit-${unitNumber}`,
      title,
      shortTitle: SHORT_TITLES[unitNumber] || title,
      topics,
    };
  });

  return units;
}

// Parse docs/dbms_question_bank_pyq.md
function parseQuestionBankAndPyq(rawText) {
  const text = rawText.replace(/\r\n/g, '\n');

  const pyqSplitIdx = text.indexOf('# Previous Year Question Paper');
  if (pyqSplitIdx === -1) {
    throw new Error('Could not find "# Previous Year Question Paper" heading.');
  }

  const qbankText = text.slice(0, pyqSplitIdx).trim();
  const pyqText = text.slice(pyqSplitIdx).trim();

  const unitChunks = qbankText
    .split(/(?=^# Unit \d+:)/m)
    .filter((c) => /^# Unit \d+:/.test(c));

  const qbankByUnit = {};

  for (const chunk of unitChunks) {
    const headerMatch = chunk.match(/^# Unit (\d+):/m);
    const unitNumber = parseInt(headerMatch[1], 10);

    const secAMatch = chunk.indexOf('## Section A');
    const secBMatch = chunk.indexOf('## Section B');

    const secAText =
      secAMatch !== -1
        ? chunk.slice(secAMatch, secBMatch !== -1 ? secBMatch : undefined)
        : '';
    const secBText = secBMatch !== -1 ? chunk.slice(secBMatch) : '';

    const parseSection = (secText, sectionCode) => {
      if (!secText) return [];
      const bodyWithoutHeader = secText.replace(/^## Section [AB][^\n]*\n/, '');
      const blocks = bodyWithoutHeader
        .split(/(?=^### )/m)
        .filter((b) => /^### /.test(b));

      return blocks.map((block, idx) => {
        const lines = block.split('\n');
        const headingLine = lines[0].replace(/^###\s+/, '').trim();
        let ansMarkdown = lines
          .slice(1)
          .join('\n')
          .replace(/\n+---\s*$/g, '')
          .trim();

        // Extract trailing `[Topic ...]` tag from heading
        let topicTag = '';
        let withoutTag = headingLine;
        const tagMatch = headingLine.match(/`\[([^\]]+)\]`\s*$/);
        if (tagMatch) {
          topicTag = tagMatch[1].trim();
          withoutTag = headingLine.slice(0, tagMatch.index).trim();
        }

        // Extract question number prefix (e.g. "1.", "4 & 5.", "Q1.", "2, 3 & 4.", "Q2 & Q7.")
        let numberLabel = `${idx + 1}`;
        let questionText = withoutTag;
        const numMatch = withoutTag.match(/^((?:Q?\d+)(?:\s*(?:,|&)\s*Q?\d+)*)\.\s+([\s\S]+)$/);
        if (numMatch) {
          numberLabel = numMatch[1].trim();
          questionText = numMatch[2].trim();
        }

        ansMarkdown = replaceAsciiDiagrams(ansMarkdown, 'qbank');

        // Add crisp Precedence Graph SVG for Unit 4 Long Q3/6/7
        if (
          unitNumber === 4 &&
          sectionCode === 'B' &&
          questionText.includes('R1(X), R2(X), R2(Y), W2(Y), R1(Y), W1(X)')
        ) {
          ansMarkdown = ansMarkdown.replace(
            '* **Precedence Graph:** `T2 ───→ T1` (**No cycle!**)',
            '* **Precedence Graph:** `T2 ───→ T1` (**No cycle!**)\n\n{{DIAGRAM:precedence-t2-t1}}'
          );
        }

        const id = `u${unitNumber}-s${sectionCode.toLowerCase()}-${idx + 1}`;
        return {
          id,
          unitNumber,
          section: sectionCode,
          numberLabel,
          question: questionText,
          topicTag,
          answerMarkdown: ansMarkdown,
          plainText: stripMarkdownForSearch(`${numberLabel} ${questionText} ${topicTag} ${ansMarkdown}`),
        };
      });
    };

    qbankByUnit[unitNumber] = {
      shortQuestions: parseSection(secAText, 'A'),
      longQuestions: parseSection(secBText, 'B'),
    };
  }

  // Parse PYQ verbatim
  const pyqLines = pyqText.split('\n');
  const title = pyqLines[0].replace(/^#\s+/, '').trim();

  const extractBoldLine = (regex) => {
    const m = pyqText.match(regex);
    return m ? m[1].trim() : '';
  };

  const subtitle = extractBoldLine(/\*\*(END SEMESTER EXAMINATION[^*]+)\*\*/);
  const courseLine = extractBoldLine(/\*\*(IT301L[^*]+)\*\*/);
  const programme = extractBoldLine(/\*\*Programme Name:\*\*\s*([^|\n]+)/);
  const semester = extractBoldLine(/\*\*Semester:\*\*\s*([^\n]+)/);
  const maxMarks = extractBoldLine(/\*\*Max\. Marks:\*\*\s*([^|\n]+)/);
  const maxTime = extractBoldLine(/\*\*Max\. Time:\*\*\s*([^\n]+)/);
  const paperId = extractBoldLine(/\*\*Question Paper ID:\*\*\s*([^\n]+)/);

  const instructionsBlock = pyqText.match(/\*\*Instructions:\*\*\n([\s\S]*?)\n---/);
  const instructions = instructionsBlock
    ? instructionsBlock[1]
        .split('\n')
        .map((l) => l.replace(/^\*\s+/, '').trim())
        .filter(Boolean)
    : [];

  const sec1HeaderMatch = pyqText.match(/^## (Section 1[^\n]*)$/m);
  const sec2HeaderMatch = pyqText.match(/^## (Section 2[^\n]*)$/m);

  const sec1Title = sec1HeaderMatch ? sec1HeaderMatch[1].trim() : 'Section 1';
  const sec2Title = sec2HeaderMatch ? sec2HeaderMatch[1].trim() : 'Section 2 (HOT)';

  const sec1Start = sec1HeaderMatch ? pyqText.indexOf(sec1HeaderMatch[0]) + sec1HeaderMatch[0].length : 0;
  const sec2Start = sec2HeaderMatch ? pyqText.indexOf(sec2HeaderMatch[0]) : pyqText.length;

  const sec1Body = pyqText.slice(sec1Start, sec2Start).replace(/\n---\s*$/g, '').trim();
  const sec2Body = sec2HeaderMatch
    ? pyqText.slice(sec2Start + sec2HeaderMatch[0].length).trim()
    : '';

  const parseSubItems = (groupId, body) => {
    // Split on top-level "* **a)**" / "* **b)**" / ... lines
    const parts = body.split(/(?=^\* \*\*[a-e]\)\*\*)/m).filter((p) => /^\* \*\*[a-e]\)\*\*/.test(p));
    return parts.map((raw) => {
      let cleaned = raw
        .replace(/^\* /, '')
        .replace(/\n\*\*\(OR\)\*\*[\s\S]*$/, '')
        .trim();

      const labelMatch = cleaned.match(/^\*\*([a-e]\))\*\*\s*/);
      const part = labelMatch ? labelMatch[1] : '';
      const content = labelMatch ? cleaned.slice(labelMatch[0].length).trim() : cleaned;

      // Extract marks/CO/BL from trailing italic meta like *(3 Marks, CO1, BL2)*
      const metaMatch = content.match(/\*\(([^)]*Marks[^)]*)\)\*/i);
      let marks = '';
      let co = '';
      let bl = '';
      if (metaMatch) {
        const meta = metaMatch[1];
        const mMarks = meta.match(/([\d.]+\s*Marks)/i);
        const mCo = meta.match(/(CO\d+)/i);
        const mBl = meta.match(/(BL\d+)/i);
        marks = mMarks ? mMarks[1] : '';
        co = mCo ? mCo[1] : '';
        bl = mBl ? mBl[1] : '';
      }

      // Attach crisp SVG diagram for Q1(e)
      const diagramId =
        groupId === 'q1' && part === 'e)' ? 'pyq-q1e-employee' : undefined;

      const partKey = part.replace(/[^a-z0-9]/gi, '');
      return {
        id: `pyq-${groupId}-${partKey}`,
        part,
        markdown: content,
        marks,
        co,
        bl,
        diagramId,
        plainText: stripMarkdownForSearch(`${groupId} ${part} ${content}`),
      };
    });
  };

  // Parse Section 1 groups Q1..Q5
  const qBlocks = sec1Body
    .split(/(?=^\*\*Q\d+\.\*\*)/m)
    .filter((b) => /^\*\*Q\d+\.\*\*/.test(b));

  const groups = qBlocks.map((b) => {
    const firstLineEnd = b.indexOf('\n');
    const firstLine = firstLineEnd === -1 ? b : b.slice(0, firstLineEnd);
    const rest = firstLineEnd === -1 ? '' : b.slice(firstLineEnd + 1);

    const qMatch = firstLine.match(/^\*\*(Q(\d+)\.)\*\*\s*(?:\*([^*]+)\*)?/);
    const label = qMatch ? qMatch[1] : 'Q?';
    const num = qMatch ? qMatch[2] : '0';
    const instruction = qMatch && qMatch[3] ? qMatch[3].trim() : undefined;
    const hasOrChoice = /\*\*\(OR\)\*\*/.test(rest);

    return {
      id: `q${num}`,
      section: 1,
      label,
      instruction,
      hasOrChoice,
      items: parseSubItems(`q${num}`, rest),
    };
  });

  // Parse Section 2 Q6. a)
  if (sec2Body) {
    const q6Meta = sec2Body.match(/\*\(([^)]*Marks[^)]*)\)\*/i);
    let marks = '15 Marks';
    let co = '';
    let bl = '';
    if (q6Meta) {
      const mMarks = q6Meta[1].match(/([\d.]+\s*Marks)/i);
      const mCo = q6Meta[1].match(/(CO\d+)/i);
      const mBl = q6Meta[1].match(/(BL\d+)/i);
      marks = mMarks ? mMarks[1] : marks;
      co = mCo ? mCo[1] : '';
      bl = mBl ? mBl[1] : '';
    }
    const q6Clean = sec2Body.replace(/^\*\*Q6\.\s*a\)\*\*\s*/, '').trim();
    groups.push({
      id: 'q6',
      section: 2,
      label: 'Q6.',
      items: [
        {
          id: 'pyq-q6-a',
          part: 'a)',
          markdown: q6Clean,
          marks,
          co,
          bl,
          plainText: stripMarkdownForSearch(`Q6 a) ${q6Clean}`),
        },
      ],
    });
  }

  return {
    qbankByUnit,
    pyq: {
      title,
      subtitle,
      courseLine,
      programme,
      semester,
      maxMarks,
      maxTime,
      paperId,
      instructions,
      section1Title: sec1Title,
      section2Title: sec2Title,
      groups,
      rawMarkdown: pyqText,
    },
  };
}

const theoryLecturesPath = path.join(docsDir, 'dbms_complete_theory_notes_from_lectures_1_28.md');
const theoryFallbackPath = path.join(docsDir, 'dbms_complete_theory_notes.md');
const theoryFile = fs.existsSync(theoryLecturesPath) ? theoryLecturesPath : theoryFallbackPath;
const theoryRaw = fs.readFileSync(theoryFile, 'utf8');
const qbankRaw = fs.readFileSync(path.join(docsDir, 'dbms_question_bank_pyq.md'), 'utf8');
console.log(`Using theory source: ${path.basename(theoryFile)}`);

const theoryUnits = parseTheory(theoryRaw);
const { qbankByUnit, pyq } = parseQuestionBankAndPyq(qbankRaw);

const units = theoryUnits.map((u) => ({
  ...u,
  shortQuestions: qbankByUnit[u.number]?.shortQuestions || [],
  longQuestions: qbankByUnit[u.number]?.longQuestions || [],
}));

const counts = {
  units: units.length,
  topics: units.reduce((sum, u) => sum + u.topics.length, 0),
  shortQuestions: units.reduce((sum, u) => sum + u.shortQuestions.length, 0),
  longQuestions: units.reduce((sum, u) => sum + u.longQuestions.length, 0),
  totalQuestions: 0,
  pyqSubQuestions: pyq.groups.reduce((sum, g) => sum + g.items.length, 0),
};
counts.totalQuestions = counts.shortQuestions + counts.longQuestions;

const output = {
  subjectCode: 'IT301L',
  subjectTitle: 'Database Systems',
  units,
  pyq,
  counts,
};

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, JSON.stringify(output, null, 2), 'utf8');

console.log(
  `Generated dbmsData.json: ${counts.units} units, ${counts.topics} topics, ` +
    `${counts.shortQuestions} short Qs, ${counts.longQuestions} long Qs (${counts.totalQuestions} total), ` +
    `${pyq.groups.length} PYQ groups (${counts.pyqSubQuestions} sub-questions).`
);

// Per-unit audit
for (const u of units) {
  console.log(
    `  Unit ${u.number}: ${u.topics.length} topics, ${u.shortQuestions.length} SA, ${u.longQuestions.length} LA`
  );
}
