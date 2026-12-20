import type { ReactNode } from 'react';
import { B, Chips, Compare, Flow, K, Nested, Tiles } from '../revision/Visuals';
import { MemoryCard, Pairs } from './Memory';

export const unit1Recaps: Record<string, () => ReactNode> = {
  '1.1': () => (
    <MemoryCard
      code="1.1"
      title="DBMS vs File System"
      tint="green"
      headline={<>A DBMS keeps <B>one shared, controlled copy</B> of data; a file system scatters copies with no rules.</>}
      mnemonic={<>7 file-system problems: <B>“Rude Dogs Ignore Instructions And Chew Shoes”</B> — Redundancy, Difficult access, Isolation, Integrity, Atomicity, Concurrency, Security.</>}
    >
      <Compare
        cols={[
          { title: 'File system', tint: 'pink', points: ['same data copied in many files', 'no rollback after a crash', 'users overwrite each other'] },
          { title: 'DBMS', tint: 'green', points: ['one copy, queried with SQL', 'transactions: all or nothing', 'locks, users, permissions'] },
        ]}
      />
    </MemoryCard>
  ),

  '1.2': () => (
    <MemoryCard
      code="1.2"
      title="Architecture & Data Abstraction"
      tint="blue"
      headline={<>Three levels hide complexity: users see <B>views</B>, designers see the <B>logical schema</B>, the system handles <B>physical storage</B>.</>}
      mnemonic={<>Tiers: <B>1</B> = all on one machine · <B>2</B> = client ↔ DB · <B>3</B> = client ↔ app server ↔ DB (web apps).</>}
    >
      <Nested
        layers={[
          { label: 'View level', note: 'many external schemas — what each user sees', tint: 'green' },
          { label: 'Logical level', note: 'one conceptual schema — tables, keys', tint: 'blue' },
          { label: 'Physical level', note: 'one internal schema — files, indexes', tint: 'violet' },
        ]}
      />
    </MemoryCard>
  ),

  '1.3': () => (
    <MemoryCard
      code="1.3"
      title="Data Models, Schema & Instance"
      tint="violet"
      headline={<><B>Schema</B> = the blueprint (rarely changes). <B>Instance</B> = the data at this moment (always changing).</>}
      mnemonic={<>Schema is the <B>shape of the glass</B>, instance is the <B>water in it right now</B>.</>}
    >
      <Compare
        cols={[
          { title: 'Schema', tint: 'violet', points: [<K key="s">STUDENT(Roll, Name, Age)</K>, 'design time · metadata'] },
          { title: 'Instance', tint: 'yellow', points: ['(1, Rahul, 20), (2, Priya, 19)', 'run time · changes on every insert'] },
        ]}
      />
      <Chips tint="violet" items={['Hierarchical · tree', 'Network · graph', 'Relational · tables', 'ER · diagram', 'Object-oriented']} />
    </MemoryCard>
  ),

  '1.4': () => (
    <MemoryCard
      code="1.4"
      title="Data Independence"
      tint="yellow"
      headline={<>Change one level <B>without rewriting</B> the level above it.</>}
      mnemonic={<><B>“Physical is Possible, Logical is Laborious”</B> — apps depend on the table structure, so logical independence is hard.</>}
    >
      <Compare
        cols={[
          { title: 'Physical ✓ easy', tint: 'green', tag: 'internal ↕ conceptual', points: ['add an index', 'change file organisation', 'tables stay the same'] },
          { title: 'Logical ✗ hard', tint: 'pink', tag: 'conceptual ↕ external', points: ['add a column', 'split / merge tables', 'views keep apps working'] },
        ]}
      />
    </MemoryCard>
  ),

  '1.5': () => (
    <MemoryCard
      code="1.5"
      title="Overall Database Structure"
      tint="peach"
      headline={<>A query travels <B>users → query processor → storage manager → disk</B>.</>}
      mnemonic={<>Storage manager = <B>A-T-F-B</B>: Authorization, Transaction, File, Buffer managers.</>}
    >
      <Flow
        vertical
        tint="peach"
        steps={[
          <>Users — <B>naïve · programmers · sophisticated · DBA</B></>,
          <>Query processor — <B>DDL interpreter · DML compiler · engine</B></>,
          <>Storage manager — <B>authorization · transaction · file · buffer</B></>,
          <>Disk — <B>data · data dictionary · indices · statistics</B></>,
        ]}
      />
    </MemoryCard>
  ),

  '1.6': () => (
    <MemoryCard
      code="1.6"
      title="ER Concepts & Notation"
      tint="green"
      headline={<>The <B>shape tells the meaning</B>: rectangle = entity, ellipse = attribute, diamond = relationship.</>}
      mnemonic={<><B>Double = “more”</B> (weak entity, multivalued, identifying). <B>Dashed = derived.</B> <B>Underline = key.</B></>}
    >
      <Pairs
        tint="green"
        rows={[
          ['▭ / ▭▭', 'strong entity / weak entity'],
          ['◯ / ◎', 'attribute / multivalued attribute'],
          ['◌ dashed', 'derived attribute (Age ← DOB)'],
          ['◇ / ◈', 'relationship / identifying relationship'],
          ['═ double line', 'total participation'],
        ]}
      />
    </MemoryCard>
  ),

  '1.7': () => (
    <MemoryCard
      code="1.7"
      title="Relationships, Mapping Constraints & Keys"
      tint="blue"
      headline={<>Every relationship line answers <B>how many?</B> (cardinality) and <B>must it?</B> (participation).</>}
      mnemonic={<><B>Cardinality = count, participation = compulsion.</B> Degree: unary · binary · ternary.</>}
    >
      <Tiles
        cols={4}
        items={[
          { term: '1 : 1', def: 'Person — Passport', tint: 'green' },
          { term: '1 : N', def: 'Dept — Employees', tint: 'blue' },
          { term: 'N : 1', def: 'Employees — Dept', tint: 'violet' },
          { term: 'M : N', def: 'Students — Courses', tint: 'pink' },
        ]}
      />
      <Compare
        cols={[
          { title: 'Total ═', tint: 'blue', points: ['every entity must take part'] },
          { title: 'Partial —', tint: 'yellow', points: ['some may not take part'] },
        ]}
      />
    </MemoryCard>
  ),

  '1.8': () => (
    <MemoryCard
      code="1.8"
      title="Generalization, Specialization & Aggregation"
      tint="violet"
      headline={<><B>Specialization ↓</B> splits into subclasses, <B>generalization ↑</B> merges into a superclass, <B>aggregation</B> boxes a relationship.</>}
      mnemonic={<><B>“Special = Split, General = Gather.”</B> Aggregation = relationship in a box, so it can relate to another entity.</>}
    >
      <Tiles
        cols={3}
        items={[
          { term: 'Specialization ↓', def: 'Employee → Engineer, Manager', tint: 'violet' },
          { term: 'Generalization ↑', def: 'Car, Truck → Vehicle', tint: 'green' },
          { term: 'Aggregation ⬚', def: '(Employee works-on Project) uses Machinery', tint: 'yellow' },
        ]}
      />
    </MemoryCard>
  ),

  '1.9': () => (
    <MemoryCard
      code="1.9"
      title="ER → Tables"
      tint="peach"
      headline={<>Each ER piece has a fixed rule. Only <B>M:N</B> and <B>multivalued</B> attributes get a table of their own.</>}
      mnemonic={<><B>“Many-to-many makes a middleman.”</B> In 1:N, the <B>many side carries the FK</B>.</>}
    >
      <Pairs
        tint="peach"
        rows={[
          ['Strong entity', 'own table, key → PK'],
          ['Composite attr.', 'only the leaf parts become columns'],
          ['Multivalued attr.', 'new table (PK, value)'],
          ['Weak entity', 'PK = owner key + partial key'],
          ['1 : N', 'FK on the N side'],
          ['M : N', 'new table, PK = both keys'],
        ]}
      />
    </MemoryCard>
  ),

  '1.10': () => (
    <MemoryCard
      code="1.10"
      title="Use Cases: Banking & NHL"
      tint="green"
      headline={<>Nouns → entities, verbs → relationships, then mark <B>keys, ratios and participation</B>.</>}
      mnemonic={<>Banking: <B>Payment is weak</B> (owned by Loan). NHL: Team relates to Game <B>twice</B> — home and visitor.</>}
    >
      <Flow numbered tint="green" steps={['Nouns → entities', 'Keys underlined', 'Verbs → relationships', '1 / N / M', 'Assumptions']} />
      <Compare
        cols={[
          { title: 'Banking', tint: 'blue', points: ['Customer M:N Account', 'Account N:1 Branch', 'Loan 1:N Payment (weak)'] },
          { title: 'NHL', tint: 'yellow', points: ['Team 1:N Player', 'Team 1:1 Coach', 'Team 1:N Game ×2'] },
        ]}
      />
    </MemoryCard>
  ),
};
