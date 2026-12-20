import type { ReactNode } from 'react';
import { B, Chips, Compare, Flow, Tiles } from '../revision/Visuals';
import { Acronym, Formula, MemoryCard, Pairs, Spectrum } from './Memory';

export const unit2Recaps: Record<string, () => ReactNode> = {
  '2.1': () => (
    <MemoryCard
      code="2.1"
      title="Relational Model & Codd's Rules"
      tint="violet"
      headline={<>Relation = table · tuple = row · attribute = column. <B>Degree = columns, cardinality = rows.</B></>}
      mnemonic={<><B>Codd, IBM, 1970</B> — 13 rules numbered <B>0–12</B>. Rule 1: everything is a table value. Rule 2: table + PK + column reaches any value.</>}
    >
      <Chips tint="violet" items={['atomic values', 'no duplicate rows', 'order doesn’t matter', 'unique column names']} />
    </MemoryCard>
  ),

  '2.2': () => (
    <MemoryCard
      code="2.2"
      title="Types of Keys"
      tint="blue"
      headline={<><B>Super ⊇ Candidate ⊇ Primary.</B> Candidate = minimal super key; unchosen candidates = alternate.</>}
      mnemonic={<><B>“Super is Sloppy, Candidate is Clean, Primary is Picked.”</B> Foreign = links to another table’s PK.</>}
    >
      <Flow tint="blue" steps={['Super {ID, Name}', 'Candidate {ID}, {Email}', 'Primary ID']} />
    </MemoryCard>
  ),

  '2.3': () => (
    <MemoryCard
      code="2.3"
      title="Integrity Constraints"
      tint="green"
      headline={<>Four guards on every change: <B>Domain, Key, Entity, Referential</B>.</>}
      mnemonic={<><B>DKER</B> — entity: PK never NULL · referential: FK matches a real PK or is NULL.</>}
    >
      <Acronym
        letters={[
          { l: 'D', word: 'Domain', note: 'type, NOT NULL, CHECK', tint: 'green' },
          { l: 'K', word: 'Key', note: 'PK, UNIQUE', tint: 'blue' },
          { l: 'E', word: 'Entity', note: 'PK ≠ NULL', tint: 'violet' },
          { l: 'R', word: 'Referential', note: 'FK → PK', tint: 'peach' },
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
      mnemonic={<><B>σ = Sigma Slices rows, π = Pi Picks pillars</B> (columns).</>}
    >
      <Formula tex={'\\pi_{Name}(\\sigma_{Marks>80}(STUDENT))'} tint="yellow" />
    </MemoryCard>
  ),

  '2.5': () => (
    <MemoryCard
      code="2.5"
      title="Cross Product, Joins & Division"
      tint="peach"
      headline={<>Join = <B>× then σ</B>. Outer joins keep unmatched rows with NULLs. <B>“All” ⇒ ÷</B>.</>}
      mnemonic={<><B>Left join: Left Loses nothing.</B> Cross product: rows multiply, columns add.</>}
    >
      <Tiles
        cols={4}
        items={[
          { term: 'Natural ⋈', def: 'matches only', tint: 'peach' },
          { term: 'Left ⟕', def: '+ all of left', tint: 'blue' },
          { term: 'Right ⟖', def: '+ all of right', tint: 'green' },
          { term: 'Full ⟗', def: '+ both', tint: 'yellow' },
        ]}
      />
    </MemoryCard>
  ),

  '2.6': () => (
    <MemoryCard
      code="2.6"
      title="Writing RA Queries"
      tint="pink"
      headline={<>Build inside-out: <B>⋈ tables → σ rows → π columns</B>.</>}
      mnemonic={<>Trigger words: <B>all</B> → ÷ · <B>not</B> → − · <B>max</B> → self-join difference · <B>total per</B> → 𝒢.</>}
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
    </MemoryCard>
  ),

  '2.7': () => (
    <MemoryCard
      code="2.7"
      title="SQL Commands & Data Types"
      tint="blue"
      headline={<>SQL is declarative. Five families: <B>DDL, DML, DQL, DCL, TCL</B>.</>}
      mnemonic={<><B>Define, Manipulate, Query, Control, Transact.</B> DELETE is DML (rollback ok); TRUNCATE & DROP are DDL.</>}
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
    </MemoryCard>
  ),

  '2.8': () => (
    <MemoryCard
      code="2.8"
      title="GROUP BY, HAVING & Aggregates"
      tint="green"
      headline={<><B>WHERE filters rows, HAVING filters groups.</B> Aggregates ignore NULLs (except COUNT(*)).</>}
      mnemonic={<><B>“Some French Waiters Grow Healthy Oranges”</B> — SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY.</>}
    >
      <Flow tint="green" steps={['FROM', 'WHERE', 'GROUP BY', 'HAVING', 'SELECT', 'ORDER BY']} />
    </MemoryCard>
  ),

  '2.9': () => (
    <MemoryCard
      code="2.9"
      title="SQL Joins & Set Operators"
      tint="violet"
      headline={<>Joins add <B>columns</B> (side by side); UNION / INTERSECT / MINUS combine <B>rows</B>.</>}
      mnemonic={<><B>UNION drops duplicates, UNION ALL keeps all.</B> Self join = same table, two aliases.</>}
    >
      <Chips tint="violet" items={['INNER', 'LEFT', 'RIGHT', 'FULL', 'CROSS', 'SELF', 'UNION', 'INTERSECT', 'MINUS']} />
    </MemoryCard>
  ),

  '2.10': () => (
    <MemoryCard
      code="2.10"
      title="Subqueries & Views"
      tint="yellow"
      headline={<>Subquery = query inside a query (inner first). View = <B>saved query, no data of its own</B>.</>}
      mnemonic={<><B>&gt; ALL</B> beats the max, <B>&gt; ANY</B> beats the min. A view is a <B>window</B> onto base tables.</>}
    >
      <Compare
        cols={[
          { title: 'Table', tint: 'blue', points: ['stores data'] },
          { title: 'View', tint: 'yellow', points: ['stores only the query'] },
        ]}
      />
    </MemoryCard>
  ),
};

