import type { ReactNode } from 'react';
import { B, Chips, Compare, Flow, K, MiniTable } from '../revision/Visuals';
import { Acronym, MemoryCard, Spectrum } from './Memory';

export const unit5Recaps: Record<string, () => ReactNode> = {
  '5.1': () => (
    <MemoryCard
      code="5.1"
      title="Recovery & Failures"
      tint="pink"
      headline={<>Back to the last consistent state: <B>UNDO</B> uncommitted, <B>REDO</B> committed.</>}
      mnemonic={<><B>Committed? Redo. Not committed? Undo.</B> Incremental = since any backup · Differential = since last full.</>}
    >
      <Spectrum
        left="small loss"
        right="big loss"
        stops={[
          { label: 'Transaction', tint: 'yellow' },
          { label: 'System crash', tint: 'peach' },
          { label: 'Disk failure', tint: 'pink' },
        ]}
      />
    </MemoryCard>
  ),

  '5.2': () => (
    <MemoryCard
      code="5.2"
      title="Recoverable Schedules"
      tint="yellow"
      headline={<>If Tj reads Ti’s write, <B>Ti commits first</B>. Read only committed data ⇒ no cascading rollback.</>}
      mnemonic={<><B>“Writer commits before reader.”</B></>}
    >
      <Flow tint="yellow" steps={['Strict', '⊂ Cascadeless', '⊂ Recoverable']} />
    </MemoryCard>
  ),

  '5.3': () => (
    <MemoryCard
      code="5.3"
      title="Log-Based Recovery & Checkpoints"
      tint="green"
      headline={<>Log <K>&lt;T, X, old, new&gt;</K>. Start + commit ⇒ <B>REDO</B>; start only ⇒ <B>UNDO</B>.</>}
      mnemonic={<><B>WAL: write the log ahead of the data.</B> Checkpoint = bookmark; ignore what committed before it.</>}
    >
      <Compare
        cols={[
          { title: 'Deferred', tint: 'blue', points: ['REDO only'] },
          { title: 'Immediate', tint: 'violet', points: ['UNDO + REDO'] },
        ]}
      />
    </MemoryCard>
  ),

  '5.4': () => (
    <MemoryCard
      code="5.4"
      title="Shadow Paging"
      tint="blue"
      headline={<>Old page table untouched, changes on new pages; commit = swap a pointer. <B>No log, no UNDO/REDO.</B></>}
      mnemonic={<><B>“Shadow stays, current plays.”</B> Crash → discard current.</>}
    />
  ),

  '5.5': () => (
    <MemoryCard
      code="5.5"
      title="ARIES"
      tint="violet"
      headline={<>Three passes: <B>Analysis → Redo → Undo</B>.</>}
      mnemonic={<>Redo <B>repeats history</B>; undo writes <B>CLRs</B>; WAL throughout.</>}
    >
      <Flow numbered tint="violet" steps={['Analysis', 'Redo', 'Undo']} />
    </MemoryCard>
  ),

  '5.6': () => (
    <MemoryCard
      code="5.6"
      title="Deadlock"
      tint="peach"
      headline={<>A waiting cycle. Prevent (wait-die, wound-wait) or detect with a <B>wait-for graph</B>.</>}
      mnemonic={<>The <B>older one always wins</B>: wait-die → old waits, young dies · wound-wait → old wounds, young waits.</>}
    >
      <MiniTable
        head={['Requester', 'Wait-die', 'Wound-wait']}
        rows={[
          ['older', 'waits', 'wounds'],
          ['younger', 'dies', 'waits'],
        ]}
      />
    </MemoryCard>
  ),

  '5.7': () => (
    <MemoryCard
      code="5.7"
      title="PL/SQL Basics"
      tint="blue"
      headline={<>SQL + variables, IF, loops, exceptions — sent as <B>one block</B>.</>}
      mnemonic={<><B>“Do Basic Exams Easily”</B> — DECLARE, BEGIN, EXCEPTION, END. Only BEGIN and END are required.</>}
    >
      <Chips tint="blue" items={['LOOP … EXIT WHEN', 'WHILE … LOOP', 'FOR i IN 1..n']} />
    </MemoryCard>
  ),

  '5.8': () => (
    <MemoryCard
      code="5.8"
      title="Cursors"
      tint="violet"
      headline={<>Pointer to a query’s result, processed <B>one row at a time</B>. Implicit (auto) or explicit (yours).</>}
      mnemonic={<><B>DOFC — Don’t Open Files Carelessly.</B></>}
    >
      <Flow numbered tint="violet" steps={['DECLARE', 'OPEN', 'FETCH', 'CLOSE']} />
    </MemoryCard>
  ),

  '5.9': () => (
    <MemoryCard
      code="5.9"
      title="Procedures & Functions"
      tint="green"
      headline={<>Function <B>must RETURN one value</B> and works in SELECT; procedure performs a task.</>}
      mnemonic={<><B>Functions Feed SELECT, Procedures Perform.</B> Params: IN · OUT · IN OUT.</>}
    />
  ),

  '5.10': () => (
    <MemoryCard
      code="5.10"
      title="Triggers"
      tint="yellow"
      headline={<>Fires <B>automatically</B> on INSERT / UPDATE / DELETE — never called.</>}
      mnemonic={<><K>:OLD</K> = before, <K>:NEW</K> = after.</>}
    >
      <Acronym
        letters={[
          { l: 'E', word: 'Event', tint: 'yellow' },
          { l: 'C', word: 'Condition', tint: 'blue' },
          { l: 'A', word: 'Action', tint: 'green' },
        ]}
      />
    </MemoryCard>
  ),

  '5.11': () => (
    <MemoryCard
      code="5.11"
      title="Indexing"
      tint="blue"
      headline={<>(search key, pointer) pairs: <B>faster reads, slower writes</B>.</>}
      mnemonic={<><B>Dense = every record, Sparse = some.</B> B+ tree for ranges, hash for equality.</>}
    >
      <Chips tint="blue" items={['Primary', 'Clustering', 'Secondary', 'Dense', 'Sparse', 'B+ tree', 'Hash']} />
    </MemoryCard>
  ),

  '5.12': () => (
    <MemoryCard
      code="5.12"
      title="Azure SQL Database"
      tint="peach"
      headline={<>Microsoft’s <B>fully managed cloud SQL Server</B> (DBaaS).</>}
      mnemonic={<>Managed · auto backups (point-in-time restore) · high availability · scalable · secure.</>}
    >
      <Chips tint="peach" items={['Single database', 'Elastic pool', 'Managed instance']} />
    </MemoryCard>
  ),
};
