import type { ReactNode } from 'react';
import { B, Chips, Compare, Flow, K, Label, MiniTable, Nested, Tex, Tiles } from '../revision/Visuals';
import { RelationAnatomy, SelectProject, Venns } from '../revision/Unit2';
import { Acronym, Duo, Formula, MemoryCard, Pairs, Spectrum } from './Memory';

export const unit2Recaps: Record<string, () => ReactNode> = {
  '2.1': () => (
    <MemoryCard
      code="2.1"
      title="Relational Model & Codd's Rules"
      tint="violet"
      headline={<>A relation is a <B>table with rules</B>: atomic cells, no duplicate rows, order doesn't matter. <B>Degree = columns, cardinality = rows.</B></>}
      mnemonic={
        <>
          <B>“Degree goes Down the header (columns), Cardinality Counts the rows.”</B> Codd = E.F. Codd, IBM, <B>1970</B>, <B>13 rules numbered 0–12</B>. Rule 0 foundation · 1 information (everything is a table value) · 2 guaranteed access (table + PK + column) · 3 NULLs.
        </>
      }
      recall={[
        { q: 'A table has 5 columns and 8 rows. Degree? Cardinality?', a: 'Degree 5, cardinality 8.' },
        { q: 'What does Codd’s Rule 2 (guaranteed access) say?', a: 'Every value is reachable with table name + primary key value + column name.' },
        { q: 'Three properties of a relation?', a: 'Atomic values; no duplicate tuples; order of rows/columns irrelevant; unique attribute names; values from one domain.' },
      ]}
    >
      <RelationAnatomy />
      <Label>Codd's rules you should be able to name</Label>
      <Tiles
        cols={4}
        items={[
          { term: 'Information', def: 'All data as table values', tint: 'violet', badge: '1' },
          { term: 'Guaranteed access', def: 'Table + PK + column', tint: 'blue', badge: '2' },
          { term: 'Systematic NULL', def: 'Uniform NULL handling', tint: 'green', badge: '3' },
          { term: 'Online catalog', def: 'Metadata in tables', tint: 'yellow', badge: '4' },
          { term: 'Data sublanguage', def: 'One language (SQL)', tint: 'peach', badge: '5' },
          { term: 'View updating', def: 'Updatable views', tint: 'pink', badge: '6' },
          { term: 'Phys. / logical indep.', def: 'Rules 8 & 9', tint: 'blue', badge: '8' },
          { term: 'Non-subversion', def: 'No backdoor past rules', tint: 'violet', badge: '12' },
        ]}
      />
    </MemoryCard>
  ),

  '2.2': () => (
    <MemoryCard
      code="2.2"
      title="Types of Keys"
      tint="blue"
      headline={<>Keys nest like boxes: <B>super ⊇ candidate ⊇ primary</B>. Candidate = <B>minimal</B> super key; the ones not chosen are <B>alternate</B>.</>}
      mnemonic={
        <>
          <B>“Super is Sloppy, Candidate is Clean, Primary is Picked.”</B> Super may carry extra attributes, candidate has none extra, primary is the one you pick (unique + NOT NULL). <B>Foreign</B> = a key from a <i>foreign</i> (other) table. <B>Surrogate</B> = a <i>stand-in</i> number with no meaning.
        </>
      }
      recall={[
        { q: 'Is {Roll_No, Name} a candidate key if Roll_No is unique?', a: 'No — it is a super key, but not minimal (Roll_No alone works).' },
        { q: 'Primary key vs unique key?', a: 'PK: one per table, NOT NULL. UNIQUE: many per table, allows NULL.' },
        { q: 'Composite key example?', a: '(Student_ID, Course_ID) in Enrollment.' },
      ]}
    >
      <Duo>
        <Nested
          layers={[
            { label: 'Super keys', note: '{ID}, {ID, Name}, {Email, Phone}…', tint: 'blue' },
            { label: 'Candidate keys', note: 'minimal: {ID}, {Email}, {Phone}', tint: 'violet' },
            { label: 'Primary key', note: 'chosen: ID', tint: 'green' },
          ]}
        />
        <Pairs
          tint="blue"
          rows={[
            ['Alternate', 'Candidate − Primary (Email, Phone)'],
            ['Composite', '2+ attributes (ID, Course)'],
            ['Foreign', 'Refers to PK of another table'],
            ['Unique', 'No duplicates, NULL allowed'],
            ['Surrogate', 'System number, no meaning'],
          ]}
        />
      </Duo>
    </MemoryCard>
  ),

  '2.3': () => (
    <MemoryCard
      code="2.3"
      title="Integrity Constraints"
      tint="green"
      headline={<>Four guards check every insert, update and delete: <B>domain, key, entity integrity, referential integrity</B>.</>}
      mnemonic={
        <>
          <B>“DKER — Don't Keep Error Records.”</B> Entity integrity = <B>PK never NULL</B> (an entity must be identifiable). Referential = <B>FK must point at something real</B> (or be NULL). Deleting a parent? <B>Cascade, Set NULL or Restrict</B>.
        </>
      }
      recall={[
        { q: 'Entity integrity in one line?', a: 'No part of the primary key can be NULL.' },
        { q: 'Referential integrity in one line?', a: 'A foreign key value must match an existing PK value in the parent, or be NULL.' },
        { q: 'Name four domain-constraint keywords.', a: 'NOT NULL, CHECK, DEFAULT, data type (+ UNIQUE is a key constraint).' },
      ]}
    >
      <Acronym
        letters={[
          { l: 'D', word: 'Domain', note: 'type, NOT NULL, CHECK, DEFAULT', tint: 'green' },
          { l: 'K', word: 'Key', note: 'PRIMARY KEY, UNIQUE', tint: 'blue' },
          { l: 'E', word: 'Entity integrity', note: 'PK ≠ NULL', tint: 'violet' },
          { l: 'R', word: 'Referential', note: 'FK ∈ parent PK or NULL', tint: 'peach' },
        ]}
      />
      <Label>Parent row deleted — what happens to children?</Label>
      <Tiles
        cols={3}
        items={[
          { term: 'RESTRICT / NO ACTION', def: 'Delete refused', tint: 'pink' },
          { term: 'CASCADE', def: 'Children deleted too', tint: 'yellow' },
          { term: 'SET NULL', def: 'Children’s FK → NULL', tint: 'blue' },
        ]}
      />
    </MemoryCard>
  ),

  '2.4': () => (
    <MemoryCard
      code="2.4"
      title="Relational Algebra: σ π ρ and Set Operations"
      tint="yellow"
      headline={<><B>σ picks rows, π picks columns</B>, ρ renames. ∪ ∩ − need <B>union-compatible</B> tables (same number and types of columns).</>}
      mnemonic={
        <>
          <B>σ = “Sigma Slices rows”</B> (S for Select, rows are slices), <B>π = “Pi Picks pillars”</B> (columns are pillars). Write them <B>inside-out</B>: <Tex>{'\\pi_{cols}(\\sigma_{cond}(R))'}</Tex> — filter first, then choose columns.
        </>
      }
      recall={[
        { q: 'Names of students with marks > 80?', a: <Tex>{'\\pi_{Name}(\\sigma_{Marks>80}(STUDENT))'}</Tex> },
        { q: 'Two conditions for union compatibility?', a: 'Same number of attributes, and corresponding attributes have the same domains.' },
        { q: 'Does π remove duplicates?', a: 'Yes — relational algebra works on sets (SQL needs DISTINCT).' },
      ]}
    >
      <Duo>
        <SelectProject />
        <Venns />
      </Duo>
      <Formula tex={'\\pi_{Name}\\big(\\sigma_{Marks>80 \\,\\land\\, Course=\\text{\'BCA\'}}(STUDENT)\\big)'} caption="the pattern for 80% of RA questions" tint="yellow" />
    </MemoryCard>
  ),

  '2.5': () => (
    <MemoryCard
      code="2.5"
      title="Cross Product, Joins & Division"
      tint="peach"
      headline={<>Join = <B>cross product + select</B>. Outer joins <B>keep the unmatched rows</B> with NULLs. Division answers <B>“… for ALL …”</B>.</>}
      mnemonic={
        <>
          <B>Left join = “Left Loses nothing”</B>, Right join = right loses nothing, Full = nobody loses. Cross product size: <B>rows multiply, columns add</B> (m·n rows, p+q columns). See <B>“all”</B> in a question → reach for <B>÷</B>.
        </>
      }
      recall={[
        { q: 'R has 3 rows, 2 cols; S has 4 rows, 3 cols. R × S?', a: '12 rows, 5 columns.' },
        { q: 'Equi join vs natural join?', a: 'Equi: condition with =, common column appears twice. Natural: automatic on same-named columns, appears once.' },
        { q: 'Which operator for “students who took all courses”?', a: 'Division: ENROLL(Student, Course) ÷ COURSES(Course).' },
      ]}
    >
      <Formula tex={'R \\bowtie_{\\theta} S \\;=\\; \\sigma_{\\theta}(R \\times S)'} tint="peach" />
      <Label>A(2,3,4) ⋈ B(2,3,5) on Number</Label>
      <MiniTable
        head={['Join', 'Keeps', 'Rows']}
        rows={[
          ['Natural ⋈', 'matches only', '2, 3'],
          ['Left ⟕', '+ unmatched of A', '2, 3, 4(NULL)'],
          ['Right ⟖', '+ unmatched of B', '2, 3, 5(NULL)'],
          ['Full ⟗', '+ both', '2, 3, 4, 5'],
          ['Cross ×', 'everything', '3 × 3 = 9'],
        ]}
      />
      <Flow tint="peach" steps={['ENROLL(Student, Course)', '÷ REQ(Course)', 'students paired with EVERY course']} />
    </MemoryCard>
  ),

  '2.6': () => (
    <MemoryCard
      code="2.6"
      title="Writing Relational Algebra Queries"
      tint="pink"
      headline={<>Translate English in a fixed order: <B>tables → join → condition (σ) → columns (π)</B>, and watch for trigger words.</>}
      mnemonic={
        <>
          <B>“Join, Sift, Show”</B> — ⋈ the tables, σ to sift rows, π to show columns. Trigger words: <B>all</B> → ÷, <B>not / never</B> → −, <B>max/min</B> → self-join difference, <B>total / per</B> → 𝒢.
        </>
      }
      recall={[
        { q: 'Department with the maximum budget (no aggregates)?', a: <Tex>{'\\pi_{DNAME}(Dep) - \\pi_{D1.DNAME}(\\sigma_{D1.B < D2.B}(\\rho_{D1}Dep \\times \\rho_{D2}Dep))'}</Tex> },
        { q: 'Employee-wise total hours?', a: <Tex>{'{}_{E\\#}\\mathcal{G}_{SUM(HOURS)}(Emp\\_Dep)'}</Tex> },
        { q: '“All details of …” — do you use π?', a: 'No. “All details” means keep every column: only σ.' },
      ]}
    >
      <Spectrum
        left="inside"
        right="outside"
        stops={[
          { label: '⋈ tables', tint: 'blue' },
          { label: 'σ rows', tint: 'yellow' },
          { label: 'π columns', tint: 'green' },
        ]}
      />
      <Pairs
        tint="pink"
        rows={[
          ['“… all …”', <>÷ division</>],
          ['“… not / never …”', <>− set difference</>],
          ['“… maximum …”', <>self-join (ρ) + difference, or 𝒢 MAX</>],
          ['“… total / per …”', <><Tex>{'{}_{X}\\mathcal{G}_{SUM(A)}'}</Tex> grouping</>],
          ['“… or …” / “between”', <><Tex>{'\\lor'}</Tex> / <Tex>{'\\ge \\land \\le'}</Tex> inside one σ</>],
        ]}
      />
    </MemoryCard>
  ),

  '2.7': () => (
    <MemoryCard
      code="2.7"
      title="SQL Basics: Commands & Data Types"
      tint="blue"
      headline={<>SQL is <B>declarative</B> (say what, not how). Five command families: <B>DDL, DML, DQL, DCL, TCL</B>.</>}
      mnemonic={
        <>
          <B>“Define, Manipulate, Query, Control, Transact.”</B> DDL shapes the <i>table</i>, DML changes the <i>rows</i>. <B>DELETE is DML</B> (rows, can roll back); <B>TRUNCATE and DROP are DDL</B> (no rollback) — TRUNCATE empties, DROP destroys.
        </>
      }
      recall={[
        { q: 'GRANT belongs to which family? SAVEPOINT?', a: 'GRANT → DCL. SAVEPOINT → TCL.' },
        { q: 'CHAR(10) vs VARCHAR(10)?', a: 'CHAR always uses 10 (padded). VARCHAR uses only the actual length.' },
        { q: 'DELETE vs TRUNCATE vs DROP?', a: 'DELETE: DML, chosen rows, can roll back. TRUNCATE: DDL, all rows, keeps structure. DROP: DDL, removes the table.' },
      ]}
    >
      <Acronym
        letters={[
          { l: 'D', word: 'DDL — Define', note: 'CREATE, ALTER, DROP, TRUNCATE', tint: 'blue' },
          { l: 'M', word: 'DML — Manipulate', note: 'INSERT, UPDATE, DELETE', tint: 'green' },
          { l: 'Q', word: 'DQL — Query', note: 'SELECT', tint: 'yellow' },
          { l: 'C', word: 'DCL — Control', note: 'GRANT, REVOKE', tint: 'pink' },
          { l: 'T', word: 'TCL — Transact', note: 'COMMIT, ROLLBACK, SAVEPOINT', tint: 'violet' },
        ]}
      />
      <Spectrum
        left="gentle"
        right="destructive"
        stops={[
          { label: 'DELETE … WHERE', tint: 'green' },
          { label: 'TRUNCATE', tint: 'yellow' },
          { label: 'DROP', tint: 'pink' },
        ]}
      />
      <Label>Data types</Label>
      <Chips tint="blue" items={['INT · DECIMAL(p,s)', 'CHAR(n) · VARCHAR(n)', 'DATE · TIMESTAMP', 'BOOLEAN', 'BLOB · CLOB']} />
    </MemoryCard>
  ),

  '2.8': () => (
    <MemoryCard
      code="2.8"
      title="GROUP BY, HAVING, ORDER BY & Aggregates"
      tint="green"
      headline={<><B>WHERE filters rows, HAVING filters groups.</B> SQL runs FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY.</>}
      mnemonic={
        <>
          Writing order: <B>“Some French Waiters Grow Healthy Oranges”</B> — SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY. Running order starts at <B>FROM</B>, so <B>WHERE can't see COUNT()</B> — groups don't exist yet.
        </>
      }
      recall={[
        { q: 'Why is “WHERE COUNT(*) > 1” an error?', a: 'WHERE runs before grouping, so aggregates don’t exist yet. Use HAVING.' },
        { q: 'COUNT(*) vs COUNT(col)?', a: 'COUNT(*) counts all rows; COUNT(col) skips NULLs.' },
        { q: 'Default ORDER BY direction?', a: 'ASC.' },
      ]}
    >
      <Flow numbered tint="green" steps={['FROM', 'WHERE (rows)', 'GROUP BY', 'HAVING (groups)', 'SELECT', 'ORDER BY']} />
      <Tiles
        cols={4}
        items={[
          { term: 'COUNT', def: 'how many', tint: 'green' },
          { term: 'SUM / AVG', def: 'total / mean', tint: 'blue' },
          { term: 'MAX / MIN', def: 'largest / smallest', tint: 'yellow' },
          { term: 'NULLs', def: 'ignored (except COUNT(*))', tint: 'pink' },
        ]}
      />
      <MiniTable
        head={['', 'WHERE', 'HAVING']}
        rows={[
          ['Filters', 'rows', 'groups'],
          ['Runs', 'before GROUP BY', 'after GROUP BY'],
          ['Aggregates?', '✗', '✓'],
        ]}
      />
    </MemoryCard>
  ),

  '2.9': () => (
    <MemoryCard
      code="2.9"
      title="SQL Joins & Set Operators"
      tint="violet"
      headline={<>Joins combine tables <B>side by side</B> (more columns); UNION / INTERSECT / MINUS stack results <B>on top</B> (more or fewer rows).</>}
      mnemonic={
        <>
          <B>Joins go sideways, set operators go up-and-down.</B> <B>UNION removes duplicates, UNION ALL keeps them</B> (“ALL = all copies”). Self join = the same table with <B>two aliases</B> (E and M for employee and manager).
        </>
      }
      recall={[
        { q: 'Departments with no employees appear in which join?', a: 'RIGHT JOIN (Employee ⟖ Department) or LEFT JOIN with Department on the left.' },
        { q: 'MINUS in standard SQL is called…?', a: 'EXCEPT.' },
        { q: 'Write a self join for employee–manager.', a: <K>FROM Emp E JOIN Emp M ON E.Mgr_ID = M.Emp_ID</K> },
      ]}
    >
      <Duo>
        <Tiles
          items={[
            { term: 'INNER', def: 'matches only', tint: 'violet' },
            { term: 'LEFT', def: 'all left + matches', tint: 'blue' },
            { term: 'RIGHT', def: 'all right + matches', tint: 'green' },
            { term: 'FULL', def: 'all of both', tint: 'yellow' },
            { term: 'CROSS', def: 'every pair (m × n)', tint: 'pink' },
            { term: 'SELF', def: 'table with itself', tint: 'peach' },
          ]}
        />
        <Pairs
          tint="violet"
          rows={[
            ['UNION', 'in A or B, no duplicates'],
            ['UNION ALL', 'keeps duplicates (faster)'],
            ['INTERSECT', 'in both'],
            ['MINUS / EXCEPT', 'in A, not in B'],
          ]}
        />
      </Duo>
    </MemoryCard>
  ),

  '2.10': () => (
    <MemoryCard
      code="2.10"
      title="Subqueries & Views"
      tint="yellow"
      headline={<>A <B>subquery</B> is a query inside a query (inner runs first). A <B>view</B> is a saved query that looks like a table but <B>stores no data</B>.</>}
      mnemonic={
        <>
          <B>View = window</B>: you look at the base tables through it — no data of its own. <B>&gt; ALL = beats the biggest, &gt; ANY = beats the smallest.</B> Correlated subquery = runs <B>once per outer row</B> (it “phones home” to the outer query).
        </>
      }
      recall={[
        { q: 'Second-highest salary?', a: <K>SELECT MAX(Sal) FROM Emp WHERE Sal &lt; (SELECT MAX(Sal) FROM Emp)</K> },
        { q: 'Can every view be updated?', a: 'No — views with joins, GROUP BY, DISTINCT or aggregates usually can’t.' },
        { q: 'Two advantages of views?', a: 'Security (hide columns/rows), simplicity (hide joins), logical data independence, reuse.' },
      ]}
    >
      <Duo>
        <Pairs
          tint="yellow"
          rows={[
            ['= , >', 'single-row subquery'],
            ['IN / NOT IN', 'list of values'],
            ['> ALL', 'greater than the max'],
            ['> ANY', 'greater than the min'],
            ['EXISTS', 'inner returns any row?'],
          ]}
        />
        <Compare
          cols={[
            { title: 'Table', tint: 'blue', points: ['Stores data', 'Always updatable'] },
            { title: 'View', tint: 'yellow', points: ['Stores only the query', 'Updatable only if simple'] },
          ]}
        />
      </Duo>
    </MemoryCard>
  ),
};
