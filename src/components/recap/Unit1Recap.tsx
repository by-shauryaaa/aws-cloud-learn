import type { ReactNode } from 'react';
import { B, Chips, Compare, Flow, Tiles } from '../revision/Visuals';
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
      <Chips tint="pink" items={['Redundancy', 'Difficult access', 'Isolation', 'Integrity', 'Atomicity', 'Concurrency', 'Security']} />
    </MemoryCard>
  ),

  '1.2': () => (
    <MemoryCard
      code="1.2"
      title="Architecture & Data Abstraction"
      tint="blue"
      headline={<>Three levels: <B>View</B> (what users see) → <B>Logical</B> (what is stored) → <B>Physical</B> (how it is stored).</>}
      mnemonic={<>Tiers: <B>1</B> = all on one machine, <B>2</B> = client ↔ DB, <B>3</B> = client ↔ app server ↔ DB.</>}
    >
      <Flow tint="blue" steps={['View · many', 'Logical · one', 'Physical · one']} />
    </MemoryCard>
  ),

  '1.3': () => (
    <MemoryCard
      code="1.3"
      title="Data Models, Schema & Instance"
      tint="violet"
      headline={<><B>Schema</B> = the blueprint (rarely changes). <B>Instance</B> = the data right now (always changing).</>}
      mnemonic={<>Schema is the <B>glass</B>, instance is the <B>water in it</B>.</>}
    >
      <Chips tint="violet" items={['Hierarchical · tree', 'Network · graph', 'Relational · tables', 'ER · diagram', 'Object-oriented']} />
    </MemoryCard>
  ),

  '1.4': () => (
    <MemoryCard
      code="1.4"
      title="Data Independence"
      tint="yellow"
      headline={<>Change one level <B>without rewriting</B> the level above it.</>}
      mnemonic={<><B>“Physical is Possible, Logical is Laborious.”</B></>}
    >
      <Compare
        cols={[
          { title: 'Physical ✓ easy', tint: 'green', points: ['new index, new storage', 'tables unchanged'] },
          { title: 'Logical ✗ hard', tint: 'pink', points: ['add column, split table', 'apps/views unchanged'] },
        ]}
      />
    </MemoryCard>
  ),

  '1.5': () => (
    <MemoryCard
      code="1.5"
      title="Overall Database Structure"
      tint="peach"
      headline={<>Users → <B>query processor</B> → <B>storage manager</B> → disk.</>}
      mnemonic={<>Storage manager = <B>A-T-F-B</B>: Authorization, Transaction, File, Buffer.</>}
    >
      <Flow tint="peach" steps={['Users', 'Query processor', 'Storage manager', 'Data · dictionary · indices']} />
    </MemoryCard>
  ),

  '1.6': () => (
    <MemoryCard
      code="1.6"
      title="ER Concepts & Notation"
      tint="green"
      headline={<>▭ entity · ◯ attribute · ◇ relationship. <B>Double = more</B>, <B>dashed = derived</B>, <B>underline = key</B>.</>}
      mnemonic={<>Double rectangle = <B>weak</B> entity, double ellipse = <B>multivalued</B>, double diamond = <B>identifying</B> relationship.</>}
    />
  ),

  '1.7': () => (
    <MemoryCard
      code="1.7"
      title="Relationships, Mapping Constraints & Keys"
      tint="blue"
      headline={<>Each line says <B>how many</B> (1:1, 1:N, M:N) and <B>must it</B> (total ═ / partial —).</>}
      mnemonic={<><B>Cardinality = count, participation = compulsion.</B></>}
    >
      <Tiles
        cols={4}
        items={[
          { term: '1:1', def: 'Person–Passport', tint: 'green' },
          { term: '1:N', def: 'Dept–Employee', tint: 'blue' },
          { term: 'N:1', def: 'Employee–Dept', tint: 'violet' },
          { term: 'M:N', def: 'Student–Course', tint: 'pink' },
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
      mnemonic={<><B>“Special = Split, General = Gather.”</B> Aggregation = relationship in a box.</>}
    />
  ),

  '1.9': () => (
    <MemoryCard
      code="1.9"
      title="ER → Tables"
      tint="peach"
      headline={<>Entity → table. Only <B>M:N</B> and <B>multivalued</B> attributes get a new table.</>}
      mnemonic={<><B>“Many-to-many makes a middleman”</B>; in 1:N the <B>many side carries the FK</B>.</>}
    >
      <Pairs
        tint="peach"
        rows={[
          ['1:N', 'FK on the N side'],
          ['M:N', 'new table, PK = both keys'],
          ['Weak', 'PK = owner key + partial key'],
          ['Multivalued', 'new table (PK, value)'],
        ]}
      />
    </MemoryCard>
  ),

  '1.10': () => (
    <MemoryCard
      code="1.10"
      title="Use Cases: Banking & NHL"
      tint="green"
      headline={<>Nouns → entities, verbs → relationships, then mark <B>keys, ratios, participation</B>.</>}
      mnemonic={<>Banking: <B>Payment is weak</B> (owned by Loan). NHL: Team plays Game <B>twice</B> — home and visitor.</>}
    >
      <Flow numbered tint="green" steps={['Nouns', 'Keys', 'Verbs', '1 / N / M', 'Assumptions']} />
    </MemoryCard>
  ),
};
