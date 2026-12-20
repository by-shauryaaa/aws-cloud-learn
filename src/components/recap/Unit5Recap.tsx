import type { ReactNode } from 'react';
import { B, Chips, Compare, Flow, K, MiniTable, Nested, Tiles } from '../revision/Visuals';
import { Acronym, Formula, MemoryCard, Pairs, Spectrum } from './Memory';

export const unit5Recaps: Record<string, () => ReactNode> = {
  '5.1': () => (
    <MemoryCard
      code="5.1"
      title="Recovery & Failures"
      tint="pink"
      headline={<>Recovery returns the DB to the <B>last consistent state</B>: UNDO what didn't commit, REDO what did.</>}
      mnemonic={<><B>Committed? Redo. Not committed? Undo.</B> Incremental = since any backup · Differential = since the last full.</>}
    >
      <Spectrum
        left="small loss"
        right="big loss"
        stops={[
          { label: 'Transaction', tint: 'yellow' },
          { label: 'System crash (RAM)', tint: 'peach' },
          { label: 'Disk failure', tint: 'pink' },
        ]}
      />
      <Compare
        cols={[
          { title: 'UNDO', tint: 'yellow', points: ['no commit record', 'restore OLD values'] },
          { title: 'REDO', tint: 'green', points: ['commit record present', 'apply NEW values'] },
        ]}
      />
    </MemoryCard>
  ),

  '5.2': () => (
    <MemoryCard
      code="5.2"
      title="Recoverable Schedules"
      tint="yellow"
      headline={<>If Tj reads what Ti wrote, <B>Ti must commit first</B>. Reading only committed data avoids cascading rollback.</>}
      mnemonic={<><B>“Writer commits before reader.”</B> Strict 2PL gives strict schedules.</>}
    >
      <Nested
        layers={[
          { label: 'Recoverable', note: 'writer commits before the reader commits', tint: 'yellow' },
          { label: 'Cascadeless', note: 'read only committed data', tint: 'green' },
          { label: 'Strict', note: 'no read or write until the writer ends', tint: 'blue' },
        ]}
      />
    </MemoryCard>
  ),

  '5.3': () => (
    <MemoryCard
      code="5.3"
      title="Log-Based Recovery & Checkpoints"
      tint="green"
      headline={<>Log records <K>&lt;T, X, old, new&gt;</K>. Start + commit ⇒ <B>REDO</B>; start without commit ⇒ <B>UNDO</B>.</>}
      mnemonic={<><B>WAL: write the log ahead of the data.</B> Checkpoint = bookmark — ignore everything committed before it.</>}
    >
      <Compare
        cols={[
          { title: 'Deferred update', tint: 'blue', points: ['DB written after commit', 'REDO only'] },
          { title: 'Immediate update', tint: 'violet', points: ['DB written before commit', 'UNDO + REDO'] },
        ]}
      />
      <Flow tint="green" steps={['scan back to checkpoint', 'UNDO list ← no commit', 'REDO list ← commit']} />
    </MemoryCard>
  ),

  '5.4': () => (
    <MemoryCard
      code="5.4"
      title="Shadow Paging"
      tint="blue"
      headline={<>Keep the old page table untouched and write changes to new pages; commit = swap one pointer. <B>No log, no UNDO/REDO.</B></>}
      mnemonic={<><B>“Shadow stays, current plays.”</B> Crash → discard current; commit → current becomes the shadow.</>}
    >
      <Compare
        cols={[
          { title: '✓ Pros', tint: 'green', points: ['no log overhead', 'instant recovery'] },
          { title: '✗ Cons', tint: 'pink', points: ['page-table copying', 'fragmentation, garbage'] },
        ]}
      />
    </MemoryCard>
  ),

  '5.5': () => (
    <MemoryCard
      code="5.5"
      title="ARIES"
      tint="violet"
      headline={<>Three passes after a crash: <B>Analysis → Redo → Undo</B>.</>}
      mnemonic={<>Redo <B>repeats history</B> (even losers); undo writes <B>CLRs</B> so it is never repeated.</>}
    >
      <Pairs
        tint="violet"
        rows={[
          ['Analysis', 'find dirty pages + loser transactions'],
          ['Redo', 'replay updates where LSN > PageLSN'],
          ['Undo', 'roll back losers, write CLRs'],
        ]}
      />
    </MemoryCard>
  ),

  '5.6': () => (
    <MemoryCard
      code="5.6"
      title="Deadlock"
      tint="peach"
      headline={<>Transactions wait for each other in a cycle. <B>Prevent</B> it or <B>detect</B> it with a wait-for graph.</>}
      mnemonic={<>The <B>older one always wins</B>. Coffman: <B>“My Hungry Nephew Circles”</B> — Mutual exclusion, Hold & wait, No pre-emption, Circular wait.</>}
    >
      <MiniTable
        head={['Requester is…', 'Wait-die', 'Wound-wait']}
        rows={[
          ['older', 'waits', 'wounds the holder'],
          ['younger', 'dies', 'waits'],
        ]}
      />
      <Chips tint="peach" items={['WFG cycle ⇒ deadlock', 'pick a victim', 'roll back', 'count rollbacks (no starvation)']} />
    </MemoryCard>
  ),

  '5.7': () => (
    <MemoryCard
      code="5.7"
      title="PL/SQL Basics"
      tint="blue"
      headline={<>PL/SQL = SQL + <B>variables, IF, loops, exceptions</B>, sent to the server as one block.</>}
      mnemonic={<><B>“Do Basic Exams Easily”</B> — DECLARE, BEGIN, EXCEPTION, END. Only BEGIN and END are required.</>}
    >
      <Acronym
        letters={[
          { l: 'D', word: 'DECLARE', note: 'optional', tint: 'blue' },
          { l: 'B', word: 'BEGIN', note: 'required', tint: 'green' },
          { l: 'E', word: 'EXCEPTION', note: 'optional', tint: 'yellow' },
          { l: 'E', word: 'END;', note: 'required', tint: 'green' },
        ]}
      />
      <Chips tint="blue" items={['LOOP … EXIT WHEN', 'WHILE … LOOP', 'FOR i IN 1..n', '%TYPE · %ROWTYPE']} />
    </MemoryCard>
  ),

  '5.8': () => (
    <MemoryCard
      code="5.8"
      title="Cursors"
      tint="violet"
      headline={<>A cursor points to a query's result so PL/SQL can process it <B>one row at a time</B>.</>}
      mnemonic={<><B>DOFC — Don't Open Files Carelessly.</B> Exit the fetch loop with <K>c%NOTFOUND</K>.</>}
    >
      <Flow numbered tint="violet" steps={['DECLARE', 'OPEN', 'FETCH (loop)', 'CLOSE']} />
      <Compare
        cols={[
          { title: 'Implicit', tint: 'green', points: ['automatic for DML', 'named SQL'] },
          { title: 'Explicit', tint: 'violet', points: ['declared by you', 'multi-row SELECT'] },
        ]}
      />
    </MemoryCard>
  ),

  '5.9': () => (
    <MemoryCard
      code="5.9"
      title="Procedures & Functions"
      tint="green"
      headline={<>Both are named, stored blocks. A function <B>must RETURN one value</B> and works inside SELECT.</>}
      mnemonic={<><B>Functions Feed SELECT, Procedures Perform.</B> Run a procedure with <K>EXEC name(args);</K></>}
    >
      <MiniTable
        head={['', 'Procedure', 'Function']}
        rows={[
          ['Returns', '0 or many (OUT)', 'exactly 1 (RETURN)'],
          ['In SELECT', '✗', '✓'],
        ]}
      />
      <Tiles
        cols={3}
        items={[
          { term: 'IN', def: 'input · default', tint: 'blue' },
          { term: 'OUT', def: 'output', tint: 'green' },
          { term: 'IN OUT', def: 'both', tint: 'violet' },
        ]}
      />
    </MemoryCard>
  ),

  '5.10': () => (
    <MemoryCard
      code="5.10"
      title="Triggers"
      tint="yellow"
      headline={<>A trigger <B>fires by itself</B> on INSERT / UPDATE / DELETE — you never call it.</>}
      mnemonic={<><K>:OLD</K> = before, <K>:NEW</K> = after. Row-level fires per row; statement-level once.</>}
    >
      <Acronym
        letters={[
          { l: 'E', word: 'Event', note: 'INSERT / UPDATE / DELETE', tint: 'yellow' },
          { l: 'C', word: 'Condition', note: 'optional WHEN', tint: 'blue' },
          { l: 'A', word: 'Action', note: 'the PL/SQL body', tint: 'green' },
        ]}
      />
      <Chips tint="yellow" items={['BEFORE', 'AFTER', 'INSTEAD OF (views)', 'FOR EACH ROW']} />
    </MemoryCard>
  ),

  '5.11': () => (
    <MemoryCard
      code="5.11"
      title="Indexing"
      tint="blue"
      headline={<>An index stores <B>(search key, pointer)</B> pairs: faster reads, slower writes, extra space.</>}
      mnemonic={<><B>Dense = every record, Sparse = some.</B> B+ tree for ranges, hash for equality.</>}
    >
      <Formula tex={'\\text{index} = \\langle \\text{search key},\\ \\text{pointer} \\rangle'} tint="blue" />
      <Pairs
        tint="blue"
        rows={[
          ['Primary', 'sorted key field'],
          ['Clustering', 'sorted non-key field'],
          ['Secondary', 'unsorted field · many allowed'],
        ]}
      />
    </MemoryCard>
  ),

  '5.12': () => (
    <MemoryCard
      code="5.12"
      title="Azure SQL Database"
      tint="peach"
      headline={<>Microsoft's <B>fully managed cloud SQL Server</B> (DBaaS) — patching, backups and failover are done for you.</>}
      mnemonic={<>Ties to this unit: <B>ACID, write-ahead logging, automatic backups, T-SQL triggers</B>.</>}
    >
      <Acronym
        letters={[
          { l: 'M', word: 'Managed', note: 'patching, upgrades', tint: 'peach' },
          { l: 'B', word: 'Backups', note: 'point-in-time restore', tint: 'green' },
          { l: 'A', word: 'Availability', note: 'replicas, failover', tint: 'blue' },
          { l: 'S', word: 'Scale + Security', note: 'serverless, TDE', tint: 'violet' },
        ]}
      />
    </MemoryCard>
  ),
};
