import type { ReactNode } from 'react';
import { B, Chips, Compare, Flow, K, Label, Ladder, MiniTable, Tex, Tiles } from '../revision/Visuals';
import { Acronym, Duo, Formula, MemoryCard, Pairs, Spectrum } from './Memory';

/** Tiny chase-matrix picture: rows × columns of a / b cells */
function ChaseGrid({ rows, cols }: { rows: Array<{ name: string; cells: string }>; cols: string }) {
  return (
    <div className="overflow-x-auto">
      <table className="text-[0.8rem] font-mono border-separate" style={{ borderSpacing: 3 }}>
        <thead>
          <tr>
            <th />
            {cols.split('').map((c) => (
              <th key={c} className="px-1.5 font-semibold" style={{ color: 'var(--ink-strong)' }}>
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.name}>
              <td className="pr-2 font-sans text-[0.78rem]" style={{ color: 'var(--text-secondary)' }}>
                {r.name}
              </td>
              {r.cells.split('').map((x, i) => (
                <td
                  key={i}
                  className="w-7 h-7 text-center rounded-md font-semibold"
                  style={{ backgroundColor: x === 'a' ? 'var(--tint-green)' : 'var(--bg-surface-alt)', color: x === 'a' ? 'var(--ink-strong)' : 'var(--text-muted)' }}
                >
                  {x}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export const unit3Recaps: Record<string, () => ReactNode> = {
  '3.1': () => (
    <MemoryCard
      code="3.1"
      title="Functional Dependencies & Types"
      tint="yellow"
      headline={<><Tex>{'X \\to Y'}</Tex>: <B>same X ⇒ same Y</B>, every time. Partial FDs break 2NF, transitive FDs break 3NF.</>}
      mnemonic={
        <>
          Read the arrow as <B>“X decides Y”</B> (determinant → dependent). <B>Partial = “part of the key is enough”</B>; <B>Transitive = “passes through a middleman”</B> (Roll → Dept → HOD). <B>Trivial = “tells you nothing new”</B> (AB → A).
        </>
      }
      recall={[
        { q: 'Rows (1, x), (1, y) — does A → B hold?', a: 'No — same A (1), different B.' },
        { q: 'Key (Roll, Course); Roll → Name. Which FD type?', a: 'Partial dependency (Name depends on part of the key) → breaks 2NF.' },
        { q: 'Two problems a transitive dependency causes?', a: 'Update anomaly (change HOD in many rows), insertion anomaly (new dept needs a student), deletion anomaly, redundancy.' },
      ]}
    >
      <Formula tex={'t_1[X] = t_2[X] \\;\\Rightarrow\\; t_1[Y] = t_2[Y]'} caption="the whole definition" tint="yellow" />
      <Tiles
        cols={3}
        items={[
          { term: 'Trivial', def: <><Tex>{'Y \\subseteq X'}</Tex> · AB → A</>, tint: 'green' },
          { term: 'Non-trivial', def: <><Tex>{'Y \\not\\subseteq X'}</Tex> · Roll → Name</>, tint: 'blue' },
          { term: 'Full', def: 'needs the whole key', tint: 'violet' },
          { term: 'Partial', def: 'part of key → non-prime ✗2NF', tint: 'pink' },
          { term: 'Transitive', def: 'key → non-key → non-key ✗3NF', tint: 'yellow' },
          { term: 'Multivalued', def: <><Tex>{'X \\twoheadrightarrow Y'}</Tex> ✗4NF</>, tint: 'peach' },
        ]}
      />
    </MemoryCard>
  ),

  '3.2': () => (
    <MemoryCard
      code="3.2"
      title="Armstrong's Axioms"
      tint="violet"
      headline={<>Three axioms — <B>Reflexivity, Augmentation, Transitivity</B> — generate every other FD. They are <B>sound and complete</B>.</>}
      mnemonic={
        <>
          <B>“RAT”</B> are the axioms; <B>“UDP”</B> (like the network protocol) are the derived rules: <B>U</B>nion, <B>D</B>ecomposition, <B>P</B>seudo-transitivity. Every derived proof = <B>augment, then transit</B>.
        </>
      }
      recall={[
        { q: 'Prove union: X → Y, X → Z ⇒ X → YZ.', a: 'Augment X→Y by X: X → XY. Augment X→Z by Y: XY → YZ. Transitivity: X → YZ.' },
        { q: 'Pseudo-transitivity statement?', a: 'X → Y and WY → Z ⇒ WX → Z.' },
        { q: 'Sound and complete mean?', a: 'Sound: only correct FDs are derived. Complete: every FD in F⁺ can be derived.' },
      ]}
    >
      <Acronym
        letters={[
          { l: 'R', word: 'Reflexivity', note: <><Tex>{'Y \\subseteq X \\Rightarrow X \\to Y'}</Tex></>, tint: 'violet' },
          { l: 'A', word: 'Augmentation', note: <><Tex>{'X \\to Y \\Rightarrow XZ \\to YZ'}</Tex></>, tint: 'blue' },
          { l: 'T', word: 'Transitivity', note: <><Tex>{'X \\to Y, Y \\to Z \\Rightarrow X \\to Z'}</Tex></>, tint: 'green' },
        ]}
      />
      <Label>Derived — UDP</Label>
      <Pairs
        tint="violet"
        rows={[
          ['Union', <><Tex>{'X \\to Y,\\ X \\to Z \\Rightarrow X \\to YZ'}</Tex></>],
          ['Decomposition', <><Tex>{'X \\to YZ \\Rightarrow X \\to Y,\\ X \\to Z'}</Tex></>],
          ['Pseudo-transitivity', <><Tex>{'X \\to Y,\\ WY \\to Z \\Rightarrow WX \\to Z'}</Tex></>],
        ]}
      />
    </MemoryCard>
  ),

  '3.3': () => (
    <MemoryCard
      code="3.3"
      title="Attribute Closure & Candidate Keys"
      tint="green"
      headline={<><Tex>{'X^+'}</Tex> = everything X can reach. If <Tex>{'X^+'}</Tex> = all attributes, X is a <B>super key</B>; if also minimal, a <B>candidate key</B>.</>}
      mnemonic={
        <>
          <B>“Left-only must stay, right-only must go.”</B> Attributes never on a right side are in <B>every</B> key; attributes only on right sides are in <B>no</B> key. Start the closure with the left-only set, then add one “both-side” attribute at a time.
        </>
      }
      recall={[
        { q: 'R(A,B,C,D), F = {A→B, B→C}. Candidate key?', a: 'A and D never on the right → AD. (AD)⁺ = ABCD. Only key: AD.' },
        { q: 'How do you test whether X → Y is implied by F?', a: 'Compute X⁺ using F; it is implied iff Y ⊆ X⁺.' },
        { q: 'Prime attribute?', a: 'An attribute that belongs to at least one candidate key.' },
      ]}
    >
      <Flow numbered tint="green" steps={['Start X⁺ = X', 'LHS inside X⁺? add RHS', 'repeat until no change', 'X⁺ = R ⇒ super key']} />
      <Label>Sort attributes first</Label>
      <Tiles
        cols={3}
        items={[
          { term: 'Left-only', def: 'in EVERY key', tint: 'green', badge: 'L' },
          { term: 'Both sides', def: 'try adding one by one', tint: 'yellow', badge: '±' },
          { term: 'Right-only', def: 'in NO key', tint: 'pink', badge: 'R' },
        ]}
      />
      <Label>Example: R(A,B,C,D,E,H), F = {'{'}A → B, BC → D, E → C, D → A{'}'}</Label>
      <Chips tint="green" items={['L-only: E, H', '(EH)⁺ = EHC ✗', '(AEH)⁺ = all ✓', '(BEH)⁺ = all ✓', '(DEH)⁺ = all ✓']} />
    </MemoryCard>
  ),

  '3.4': () => (
    <MemoryCard
      code="3.4"
      title="FD Equivalence & Minimal Cover"
      tint="blue"
      headline={<>F ≡ G when <B>each covers the other</B>. The minimal cover is the <B>smallest equivalent set</B>: single RHS, no extra LHS attribute, no redundant FD.</>}
      mnemonic={
        <>
          Minimal cover = <B>“Split, Shrink, Strike”</B> — <B>split</B> right sides into single attributes, <B>shrink</B> left sides (drop extraneous attributes), <B>strike</B> out FDs you can still derive without.
        </>
      }
      recall={[
        { q: 'How do you check that F covers G?', a: 'For every X → Y in G, compute X⁺ using F; Y must be inside it.' },
        { q: 'When is B extraneous in AB → C?', a: 'When C ∈ A⁺ (computed with the full F).' },
        { q: 'Minimal cover of {A→BC, B→C, A→B, AB→C}?', a: '{A → B, B → C}.' },
      ]}
    >
      <Flow numbered tint="blue" steps={['Split: X → AB ⇒ X → A, X → B', 'Shrink: XY → A, A ∈ X⁺? drop Y', 'Strike: A still in X⁺ without X → A? delete it']} />
      <Duo>
        <Compare
          cols={[
            { title: 'F covers G', tint: 'blue', points: ['each G-FD from F-closures'] },
            { title: 'G covers F', tint: 'green', points: ['each F-FD from G-closures'] },
          ]}
        />
        <div className="rounded-xl p-3 text-center flex flex-col justify-center" style={{ backgroundColor: 'var(--tint-violet)' }}>
          <div className="font-display text-[1.3rem]" style={{ color: 'var(--ink-strong)' }}>both ✓ ⇒ F ≡ G</div>
          <div className="text-[0.8rem]" style={{ color: 'var(--text-secondary)' }}>
            <Tex>{'F^+ = G^+'}</Tex>
          </div>
        </div>
      </Duo>
    </MemoryCard>
  ),

  '3.5': () => (
    <MemoryCard
      code="3.5"
      title="Normalization, Anomalies, 1NF & 2NF"
      tint="pink"
      headline={<>Normalization splits tables to kill <B>redundancy and the three anomalies</B>. 1NF = <B>atomic cells</B>; 2NF = <B>no partial dependency</B>.</>}
      mnemonic={
        <>
          Anomalies = <B>“IUD”</B> — the three things you do to data: <B>I</B>nsert, <B>U</B>pdate, <B>D</B>elete each goes wrong. The NF oath: <B>“The key (1NF), the whole key (2NF), and nothing but the key (3NF).”</B>
        </>
      }
      recall={[
        { q: 'Give one example of each anomaly.', a: 'Insert: can’t add a course with no student. Update: fee repeated in many rows. Delete: removing the last student loses the course.' },
        { q: 'When is a 1NF relation automatically in 2NF?', a: 'When every candidate key is a single attribute (no part of a key exists).' },
        { q: 'Decompose for partial dependency Course_ID → Course_Name.', a: 'Move it out: COURSE(Course_ID, Course_Name); keep ENROLL(Student_ID, Course_ID).' },
      ]}
    >
      <Acronym
        letters={[
          { l: 'I', word: 'Insertion', note: 'can’t add a fact without another', tint: 'pink' },
          { l: 'U', word: 'Update', note: 'change in one row, forget others', tint: 'yellow' },
          { l: 'D', word: 'Deletion', note: 'delete one fact, lose another', tint: 'peach' },
        ]}
      />
      <Duo>
        <div>
          <Label>1NF — split the cell</Label>
          <Flow tint="pink" steps={['Rahul | DBMS, OS', 'Rahul | DBMS', 'Rahul | OS']} />
        </div>
        <div>
          <Label>2NF — move part-key facts out</Label>
          <Flow tint="green" steps={[<K key="a">(SID, CID, CName)</K>, <K key="b">(SID, CID)</K>, <K key="c">(CID, CName)</K>]} />
        </div>
      </Duo>
    </MemoryCard>
  ),

  '3.6': () => (
    <MemoryCard
      code="3.6"
      title="3NF, BCNF & the Highest Normal Form"
      tint="violet"
      headline={<>For every <Tex>{'X \\to A'}</Tex>: <B>BCNF</B> needs X to be a super key. <B>3NF</B> also accepts A being prime.</>}
      mnemonic={
        <>
          <B>“3NF has a Prime Pass, BCNF has no Pass.”</B> To find the highest NF, judge each FD with two questions: <B>is the left a super key?</B> and <B>is the right prime?</B> The <B>worst</B> FD decides the answer.
        </>
      }
      recall={[
        { q: 'R(W,X,Y,Z), F = {WY → XZ, X → Y}. Highest NF?', a: 'Keys WX, WY → X, Y prime. X → Y: X not super key but Y prime ⇒ 3NF, not BCNF.' },
        { q: 'Which decomposition is always lossless AND dependency-preserving?', a: '3NF synthesis. BCNF is always lossless but may lose dependencies.' },
        { q: 'Classic 3NF-but-not-BCNF example?', a: '(Student, Teacher, Subject) with Teacher → Subject.' },
      ]}
    >
      <MiniTable
        head={['Left side X', 'Right side A', 'Verdict']}
        rows={[
          ['super key', 'anything', '✓ BCNF'],
          ['not super key', 'prime', '3NF ✓ · BCNF ✗'],
          ['part of a key', 'non-prime', 'partial ⇒ ✗ 2NF'],
          ['non-key', 'non-prime', 'transitive ⇒ ✗ 3NF'],
        ]}
      />
      <Ladder
        steps={[
          { label: '2NF', rule: 'no partial dependency', tint: 'yellow' },
          { label: '3NF', rule: 'X super key OR A prime', tint: 'green' },
          { label: 'BCNF', rule: 'X super key — no exceptions', tint: 'violet' },
        ]}
      />
    </MemoryCard>
  ),

  '3.7': () => (
    <MemoryCard
      code="3.7"
      title="Lossless Join & Dependency Preservation"
      tint="green"
      headline={<>Lossless = joining the pieces gives <B>exactly R</B> (no spurious rows). Test: the <B>common attributes are a key of one piece</B>.</>}
      mnemonic={
        <>
          <B>“Share a key, or pay with fake rows.”</B> For 3+ pieces use the <B>chase (ABU)</B> matrix: put <B>a</B> where an attribute is present, apply FDs to spread a's — <B>a row of all a's = lossless</B>. Dependency preserving = every FD checkable <B>inside one piece</B>.
        </>
      }
      recall={[
        { q: 'R1(A,B), R2(A,C), F = {A → B}. Lossless?', a: 'Yes — R1 ∩ R2 = A, and A → B, so A is a key of R1 (Heath’s theorem).' },
        { q: 'F = {A→B, B→C}; R1(A,B), R2(A,C). Dependency preserving?', a: 'No — B → C is lost (B⁺ using {A→B, A→C} = {B}). It is lossless though.' },
        { q: 'Stopping rule of the chase test?', a: 'Lossless as soon as some row becomes all a’s; lossy if no FD changes anything and no row is all a.' },
      ]}
    >
      <Formula tex={'R_1 \\cap R_2 \\to R_1 \\quad\\text{or}\\quad R_1 \\cap R_2 \\to R_2'} caption="binary lossless test (Heath)" tint="green" />
      <Duo>
        <div>
          <Label>Chase: PYQ R(ABCDEG) → D1 ends all a ✓</Label>
          <ChaseGrid
            cols="ABCDEG"
            rows={[
              { name: 'D1 ABC', cells: 'aaaaaa' },
              { name: 'D2 BD', cells: 'bababb' },
              { name: 'D3 ACEG', cells: 'aaabaa' },
            ]}
          />
        </div>
        <Compare
          cols={[
            { title: 'Lossless', tint: 'green', tag: 'must', points: ['no spurious tuples', 'common attr = key of a side'] },
            { title: 'Dep. preserving', tint: 'blue', tag: 'nice', points: [<Tex key="d">{'(F_1 \\cup \\dots \\cup F_n)^+ = F^+'}</Tex>, 'no join needed to check FDs'] },
          ]}
        />
      </Duo>
    </MemoryCard>
  ),

  '3.8': () => (
    <MemoryCard
      code="3.8"
      title="MVD & 4NF, Join Dependency & 5NF"
      tint="peach"
      headline={<>MVD: one X has <B>two independent lists</B> (instructors, textbooks) — store them apart (<B>4NF</B>). 5NF: split only if <B>three-way joins</B> are needed to rebuild.</>}
      mnemonic={
        <>
          <B>“Two independent lists in one table = every combination stored.”</B> 2 instructors × 2 books = 4 rows. 4NF splits them into two tables. <B>5NF = Project-Join NF</B> — can't be split further without spurious rows.
        </>
      }
      recall={[
        { q: 'Minimum attributes needed for a non-trivial MVD?', a: 'Three (X, Y and the remaining Z, with Y and Z independent).' },
        { q: '4NF condition?', a: 'In BCNF and for every non-trivial MVD X ↠ Y, X is a super key.' },
        { q: 'Is every FD an MVD?', a: 'Yes. Not every MVD is an FD.' },
      ]}
    >
      <Duo>
        <div>
          <Label>Course ↠ Instructor, Course ↠ Book</Label>
          <MiniTable
            firstColBold={false}
            head={['Course', 'Instructor', 'Book']}
            rows={[
              ['DBMS', 'X', 'Korth'],
              ['DBMS', 'X', 'Navathe'],
              ['DBMS', 'Y', 'Korth'],
              ['DBMS', 'Y', 'Navathe'],
            ]}
          />
        </div>
        <div>
          <Label>4NF split</Label>
          <Flow vertical tint="peach" steps={[<K key="a">(Course, Instructor)</K>, <K key="b">(Course, Book)</K>]} />
          <Label>5NF example</Label>
          <Chips tint="peach" items={['(Subject, Class)', '(Class, Teacher)', '(Subject, Teacher)']} />
        </div>
      </Duo>
    </MemoryCard>
  ),

  '3.9': () => (
    <MemoryCard
      code="3.9"
      title="Normalization Case Study"
      tint="yellow"
      headline={<>Same routine every time: <B>FDs → 1NF → key → 2NF → 3NF</B>, and name the dependency you removed at each step.</>}
      mnemonic={
        <>
          <B>“Find, Flatten, Key, Partial, Transitive.”</B> End with a clean list of tables, <B>PK underlined and FK marked</B> — examiners give marks for the final schema even if the steps are short.
        </>
      }
      recall={[
        { q: 'R(A..F), F = {A→B, C→D, AC→E, D→F}. Key and highest NF?', a: 'Key AC. A → B and C → D are partial ⇒ 1NF.' },
        { q: 'Its 3NF tables?', a: 'R1(A,B), R2(C,D), R3(D,F), R4(A,C,E).' },
        { q: 'Why must one final table contain the key?', a: 'To keep the decomposition lossless.' },
      ]}
    >
      <Spectrum
        left="raw table"
        right="3NF schema"
        stops={[
          { label: 'FDs', tint: 'blue' },
          { label: '1NF', tint: 'pink' },
          { label: 'Key', tint: 'violet' },
          { label: '2NF', tint: 'yellow' },
          { label: '3NF', tint: 'green' },
        ]}
      />
      <Ladder
        steps={[
          { label: '1NF', rule: <>ORDER_INFO · key <K>(Order_ID, Product_ID)</K></>, tint: 'pink' },
          { label: '2NF', rule: 'ORDER · PRODUCT · ORDER_LINE', tint: 'yellow' },
          { label: '3NF', rule: 'ORDER · CUSTOMER · PRODUCT · ORDER_LINE', tint: 'green' },
        ]}
      />
    </MemoryCard>
  ),
};
