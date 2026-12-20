import type { ReactNode } from 'react';
import { B, Chips, Compare, Flow, Nested, Tiles } from '../revision/Visuals';
import { Acronym, Formula, MemoryCard, Pairs, Spectrum } from './Memory';

export const unit2Recaps: Record<string, () => ReactNode> = {
  '2.1': () => (
    <MemoryCard
      code="2.1"
      title="Relational Model & Codd's Rules"
      tint="violet"
      headline={<>Relation = table · tuple = row · attribute = column. <B>Degree = columns, cardinality = rows.</B></>}
      mnemonic={<><B>Codd, IBM, 1970</B> — 13 rules numbered <B>0–12</B>. Degree goes Down the header, Cardinality Counts rows.</>}
    >
      <Chips tint="violet" items={['atomic values', 'no duplicate rows', 'row/column order doesn’t matter', 'unique column names', 'one domain per column']} />
      <Tiles
        cols={4}
        items={[
          { term: 'Rule 1', def: 'all data as table values', tint: 'violet' },
          { term: 'Rule 2', def: 'table + PK + column', tint: 'blue' },
          { term: 'Rule 3', def: 'systematic NULLs', tint: 'green' },
          { term: 'Rules 8–9', def: 'physical / logical indep.', tint: 'yellow' },
        ]}
      />
    </MemoryCard>
  ),

  '2.2': () => (
    <MemoryCard
      code="2.2"
      title="Types of Keys"
      tint="blue"
      headline={<><B>Super ⊇ Candidate ⊇ Primary.</B> Candidate = minimal super key; the unchosen candidates are alternate keys.</>}
      mnemonic={<><B>“Super is Sloppy, Candidate is Clean, Primary is Picked.”</B></>}
    >
      <Nested
        layers={[
          { label: 'Super key', note: 'any set that identifies a row', tint: 'blue' },
          { label: 'Candidate key', note: 'a minimal super key', tint: 'violet' },
          { label: 'Primary key', note: 'the chosen CK · UNIQUE + NOT NULL', tint: 'green' },
        ]}
      />
      <Tiles
        cols={4}
        items={[
          { term: 'Alternate', def: 'CKs not chosen' },
          { term: 'Composite', def: '2+ attributes' },
          { term: 'Foreign', def: 'refers to a parent PK' },
          { term: 'Surrogate', def: 'system number, no meaning' },
        ]}
      />
    </MemoryCard>
  ),

  '2.3': () => (
    <MemoryCard
      code="2.3"
      title="Integrity Constraints"
      tint="green"
      headline={<>Four guards check every insert, update and delete: <B>Domain, Key, Entity, Referential</B>.</>}
      mnemonic={<><B>DKER — “Don't Keep Error Records.”</B> Parent deleted? Restrict, Cascade or Set NULL.</>}
    >
      <Acronym
        letters={[
          { l: 'D', word: 'Domain', note: 'type, NOT NULL, CHECK, DEFAULT', tint: 'green' },
          { l: 'K', word: 'Key', note: 'PRIMARY KEY, UNIQUE', tint: 'blue' },
          { l: 'E', word: 'Entity integrity', note: 'PK is never NULL', tint: 'violet' },
          { l: 'R', word: 'Referential', note: 'FK matches a PK or is NULL', tint: 'peach' },
        ]}
      />
    </MemoryCard>
  ),

  '2.4': () => (
    <MemoryCard
      code="2.4"
      title="σ, π, ρ & Set Operations"
      tint="yellow"
      headline={<><B>σ picks rows, π picks columns</B>, ρ renames. ∪ ∩ − need union-compatible tables.</>}
      mnemonic={<><B>σ = Sigma Slices rows, π = Pi Picks pillars</B> (columns). Filter first, then pick columns.</>}
    >
      <Compare
        cols={[
          { title: 'σ Select', tint: 'yellow', points: ['rows by condition', 'degree unchanged', 'like WHERE'] },
          { title: 'π Project', tint: 'green', points: ['chosen columns', 'removes duplicates', 'like SELECT col'] },
        ]}
      />
      <Formula tex={'\\pi_{Name}(\\sigma_{Marks>80}(STUDENT))'} tint="yellow" />
    </MemoryCard>
  ),

  '2.5': () => (
    <MemoryCard
      code="2.5"
      title="Cross Product, Joins & Division"
      tint="peach"
      headline={<>Join = <B>cross product + select</B>. Outer joins keep unmatched rows with NULLs. <B>“All” ⇒ ÷</B>.</>}
      mnemonic={<><B>Left join: Left Loses nothing.</B> Cross product: rows multiply (m·n), columns add (p+q).</>}
    >
      <Formula tex={'R \\bowtie_{\\theta} S = \\sigma_{\\theta}(R \\times S)'} tint="peach" />
      <Tiles
        cols={4}
        items={[
          { term: 'Natural ⋈', def: 'matches only', tint: 'peach' },
          { term: 'Left ⟕', def: '+ all of left', tint: 'blue' },
          { term: 'Right ⟖', def: '+ all of right', tint: 'green' },
          { term: 'Full ⟗', def: '+ both sides', tint: 'yellow' },
        ]}
      />
    </MemoryCard>
  ),

  '2.6': () => (
    <MemoryCard
      code="2.6"
      title="Writing RA Queries"
      tint="pink"
      headline={<>Build inside-out: <B>⋈ the tables → σ the rows → π the columns</B>.</>}
      mnemonic={<><B>“Join, Sift, Show.”</B> “All details” means no π.</>}
    >
      <Spectrum
        left="inside"
        right="outside"
        stops={[
          { label: '⋈ join', tint: 'blue' },
          { label: 'σ filter', tint: 'yellow' },
          { label: 'π show', tint: 'green' },
        ]}
      />
      <Pairs
        tint="pink"
        rows={[
          ['“all”', '÷ division'],
          ['“not / never”', '− set difference'],
          ['“maximum”', 'self-join (ρ) + difference'],
          ['“total per”', '𝒢 grouping'],
        ]}
      />
    </MemoryCard>
  ),

  '2.7': () => (
    <MemoryCard
      code="2.7"
      title="SQL Commands & Data Types"
      tint="blue"
      headline={<>SQL is <B>declarative</B> — say what, not how. Five command families.</>}
      mnemonic={<><B>Define, Manipulate, Query, Control, Transact.</B> DELETE is DML (can roll back); TRUNCATE and DROP are DDL.</>}
    >
      <Pairs
        tint="blue"
        rows={[
          ['DDL', 'CREATE · ALTER · DROP · TRUNCATE'],
          ['DML', 'INSERT · UPDATE · DELETE'],
          ['DQL', 'SELECT'],
          ['DCL', 'GRANT · REVOKE'],
          ['TCL', 'COMMIT · ROLLBACK · SAVEPOINT'],
        ]}
      />
      <Chips tint="blue" items={['INT · DECIMAL', 'CHAR · VARCHAR', 'DATE · TIMESTAMP', 'BOOLEAN', 'BLOB · CLOB']} />
    </MemoryCard>
  ),

  '2.8': () => (
    <MemoryCard
      code="2.8"
      title="GROUP BY, HAVING & Aggregates"
      tint="green"
      headline={<><B>WHERE filters rows, HAVING filters groups.</B> Aggregates ignore NULLs (except COUNT(*)).</>}
      mnemonic={<><B>“Some French Waiters Grow Healthy Oranges”</B> — the writing order. WHERE runs before grouping, so it can’t use COUNT().</>}
    >
      <Flow numbered tint="green" steps={['FROM', 'WHERE (rows)', 'GROUP BY', 'HAVING (groups)', 'SELECT', 'ORDER BY']} />
      <Chips tint="green" items={['COUNT', 'SUM', 'AVG', 'MAX', 'MIN']} />
    </MemoryCard>
  ),

  '2.9': () => (
    <MemoryCard
      code="2.9"
      title="SQL Joins & Set Operators"
      tint="violet"
      headline={<>Joins add <B>columns</B> (side by side); set operators combine <B>rows</B> (stacked).</>}
      mnemonic={<><B>UNION drops duplicates, UNION ALL keeps all.</B> Self join = same table, two aliases.</>}
    >
      <Compare
        cols={[
          { title: 'Joins', tint: 'violet', points: ['INNER · LEFT · RIGHT · FULL', 'CROSS (m × n)', 'SELF (employee ↔ manager)'] },
          { title: 'Set operators', tint: 'blue', points: ['UNION / UNION ALL', 'INTERSECT', 'MINUS (EXCEPT)'] },
        ]}
      />
    </MemoryCard>
  ),

  '2.10': () => (
    <MemoryCard
      code="2.10"
      title="Subqueries & Views"
      tint="yellow"
      headline={<>Subquery = query inside a query (inner runs first). View = a <B>saved query with no data of its own</B>.</>}
      mnemonic={<><B>&gt; ALL</B> beats the max, <B>&gt; ANY</B> beats the min. A view is a <B>window</B> onto base tables.</>}
    >
      <Tiles
        cols={4}
        items={[
          { term: 'Single-row', def: '= , >', tint: 'green' },
          { term: 'Multi-row', def: 'IN, ANY, ALL', tint: 'blue' },
          { term: 'Correlated', def: 'runs per outer row', tint: 'yellow' },
          { term: 'EXISTS', def: 'any row returned?', tint: 'violet' },
        ]}
      />
      <Compare
        cols={[
          { title: 'View ✓', tint: 'green', points: ['security', 'hides complex joins'] },
          { title: 'View ✗', tint: 'pink', points: ['joins / GROUP BY views not updatable'] },
        ]}
      />
    </MemoryCard>
  ),
};
