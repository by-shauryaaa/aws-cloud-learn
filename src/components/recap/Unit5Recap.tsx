import type { ReactNode } from 'react';
import { B, Chips, Compare, Flow, K, Label, MiniTable, Nested, Tiles } from '../revision/Visuals';
import { AriesPasses, CheckpointTimeline, ShadowPaging, WaitForGraph } from '../revision/Unit5';
import { Acronym, Duo, Formula, MemoryCard, Pairs, Spectrum } from './Memory';

/** A tiny log with REDO / UNDO tags next to each line */
function LogStrip({ lines }: { lines: Array<{ text: string; tag?: 'REDO' | 'UNDO' | 'CRASH' }> }) {
  return (
    <div className="rounded-xl overflow-hidden border font-mono text-[0.8rem]" style={{ borderColor: 'var(--border-subtle)' }}>
      {lines.map((l, i) => (
        <div
          key={i}
          className="flex items-center justify-between gap-3 px-3 py-1 border-t first:border-t-0"
          style={{
            borderColor: 'var(--border-subtle)',
            backgroundColor: l.tag === 'CRASH' ? 'var(--tint-pink)' : l.tag === 'REDO' ? 'var(--tint-green)' : l.tag === 'UNDO' ? 'var(--tint-yellow)' : 'var(--bg-surface)',
            color: 'var(--ink-strong)',
          }}
        >
          <span>{l.text}</span>
          {l.tag && <span className="font-sans text-[0.72rem] font-bold">{l.tag}</span>}
        </div>
      ))}
    </div>
  );
}

export const unit5Recaps: Record<string, () => ReactNode> = {
  '5.1': () => (
    <MemoryCard
      code="5.1"
      title="Recovery Concepts, Failures & Backup"
      tint="pink"
      headline={<>Recovery brings the DB back to the <B>last consistent state</B>: <B>UNDO</B> what didn't commit, <B>REDO</B> what did.</>}
      mnemonic={
        <>
          <B>“Committed? Redo. Not committed? Undo.”</B> Failures by what's lost: <B>transaction</B> (one job), <B>system crash</B> (RAM lost, disk ok), <B>media</B> (disk lost → backup). Backups: <B>Full</B> = everything, <B>Incremental</B> = since <i>any</i> last backup, <B>Differential</B> = since last <i>full</i>.
        </>
      }
      recall={[
        { q: 'System crash vs disk failure: what is lost and how do you recover?', a: 'Crash: main memory lost → log UNDO/REDO. Disk failure: disk data lost → restore backup + REDO from archived log.' },
        { q: 'Incremental vs differential backup?', a: 'Incremental: changes since the last backup of any kind. Differential: changes since the last full backup.' },
        { q: 'Stable storage?', a: 'Storage replicated so it is treated as never lost — the log lives there.' },
      ]}
    >
      <Spectrum
        left="small loss"
        right="big loss"
        stops={[
          { label: 'Transaction failure', tint: 'yellow' },
          { label: 'System crash (RAM)', tint: 'peach' },
          { label: 'Disk / media failure', tint: 'pink' },
        ]}
      />
      <Duo>
        <Compare
          cols={[
            { title: 'UNDO', tint: 'yellow', points: ['no commit record', 'restore OLD values', 'scan backward'] },
            { title: 'REDO', tint: 'green', points: ['has commit record', 'apply NEW values', 'scan forward'] },
          ]}
        />
        <Tiles
          items={[
            { term: 'Full', def: 'whole DB', tint: 'blue' },
            { term: 'Incremental', def: 'since last backup', tint: 'violet' },
            { term: 'Differential', def: 'since last FULL', tint: 'green' },
            { term: 'Hot / cold', def: 'online / offline', tint: 'peach' },
          ]}
        />
      </Duo>
    </MemoryCard>
  ),

  '5.2': () => (
    <MemoryCard
      code="5.2"
      title="Recoverability of Schedules"
      tint="yellow"
      headline={<>If Tj reads what Ti wrote, <B>Ti must commit first</B> (recoverable). Reading only committed data avoids <B>cascading rollback</B>.</>}
      mnemonic={
        <>
          <B>“Writer commits before reader.”</B> The three nest like dolls: <B>Strict ⊂ Cascadeless ⊂ Recoverable</B> — strict also forbids <i>writing</i> over uncommitted data. Strict 2PL gives you strict schedules.
        </>
      }
      recall={[
        { q: 'T1 writes A, T2 reads A and commits, then T1 aborts. Problem?', a: 'Non-recoverable — T2 committed a value that never existed and can’t be undone.' },
        { q: 'What is cascading rollback?', a: 'One abort forces several dependent transactions (which read its uncommitted data) to roll back.' },
        { q: 'Which locking protocol gives cascadeless schedules?', a: 'Strict 2PL (hold X-locks until commit).' },
      ]}
    >
      <Nested
        layers={[
          { label: 'Recoverable', note: 'writer commits before the reader commits', tint: 'yellow' },
          { label: 'Cascadeless', note: 'read only committed data', tint: 'green' },
          { label: 'Strict', note: 'no read OR write until the writer ends', tint: 'blue' },
        ]}
      />
      <Flow tint="pink" steps={['T1 writes A', 'T2 reads A', 'T3 reads T2’s value', 'T1 aborts ⇒ T2, T3 roll back (cascade)']} />
    </MemoryCard>
  ),

  '5.3': () => (
    <MemoryCard
      code="5.3"
      title="Log-Based Recovery & Checkpoints"
      tint="green"
      headline={<>The log stores <K>&lt;T, X, old, new&gt;</K>. After a crash: <B>start + commit ⇒ REDO</B>, <B>start without commit ⇒ UNDO</B>.</>}
      mnemonic={
        <>
          <B>WAL = “Write the log Ahead of the data.”</B> <B>Deferred = No-UNDO</B> (DB touched only after commit), <B>Immediate = UNDO + REDO</B>. A checkpoint is a <B>bookmark</B>: ignore everything committed before it.
        </>
      }
      recall={[
        { q: 'Log: T0 start, A 1000→950, B 2000→2050, T0 commit, T1 start, C 700→600, crash. Final values?', a: 'REDO T0, UNDO T1 ⇒ A = 950, B = 2050, C = 700.' },
        { q: 'Why is no UNDO needed with deferred update?', a: 'The DB is written only after commit, so uncommitted transactions never touched it.' },
        { q: 'Three things done at a checkpoint?', a: 'Flush log records, flush modified buffer blocks, write <checkpoint L>.' },
      ]}
    >
      <Duo>
        <LogStrip
          lines={[
            { text: '<T0 start>' },
            { text: '<T0, A, 1000, 950>', tag: 'REDO' },
            { text: '<T0, B, 2000, 2050>', tag: 'REDO' },
            { text: '<T0 commit>' },
            { text: '<T1 start>' },
            { text: '<T1, C, 700, 600>', tag: 'UNDO' },
            { text: '— crash —', tag: 'CRASH' },
          ]}
        />
        <div className="space-y-2">
          <Compare
            cols={[
              { title: 'Deferred', tint: 'blue', points: ['new values only', 'REDO only'] },
              { title: 'Immediate', tint: 'violet', points: ['old + new', 'UNDO + REDO'] },
            ]}
          />
          <Chips tint="green" items={['A = 950', 'B = 2050', 'C = 700']} />
        </div>
      </Duo>
      <CheckpointTimeline />
    </MemoryCard>
  ),

  '5.4': () => (
    <MemoryCard
      code="5.4"
      title="Shadow Paging"
      tint="blue"
      headline={<>Keep the <B>old page table untouched</B>, write changes to <B>new pages</B>; commit = swap one pointer. <B>No log, no UNDO, no REDO.</B></>}
      mnemonic={
        <>
          <B>“Shadow stays, current plays.”</B> The shadow table is the safety copy; the current table is where you work. Crash? <B>Throw away current.</B> Commit? <B>Current becomes the new shadow.</B> Cost: <B>copying, fragmentation, garbage</B>.
        </>
      }
      recall={[
        { q: 'What happens on failure before commit?', a: 'Discard the current page table; the shadow table still points to the old, consistent pages.' },
        { q: 'Three disadvantages?', a: 'Copying the page table is costly, data fragmentation, garbage collection — and hard with concurrency.' },
        { q: 'Does shadow paging need a log?', a: 'No (single-user form).' },
      ]}
    >
      <ShadowPaging />
      <Compare
        cols={[
          { title: '✓ Pros', tint: 'green', points: ['no log overhead', 'instant recovery', 'no UNDO / REDO'] },
          { title: '✗ Cons', tint: 'pink', points: ['page-table copying', 'fragmentation', 'garbage collection', 'bad with concurrency'] },
        ]}
      />
    </MemoryCard>
  ),

  '5.5': () => (
    <MemoryCard
      code="5.5"
      title="ARIES"
      tint="violet"
      headline={<>Three passes after a crash: <B>Analysis → Redo → Undo</B>. Redo <B>repeats history</B> (even losers); undo writes <B>CLRs</B>.</>}
      mnemonic={
        <>
          <B>“ARU — Analyse, Replay, Undo.”</B> Three principles: <B>WAL</B>, <B>repeating history</B>, <B>logging during undo (CLR)</B>. LSN = each log record's number; PageLSN = latest update on a page — redo only if <K>LSN &gt; PageLSN</K>.
        </>
      }
      recall={[
        { q: 'What does the analysis pass find?', a: 'Dirty pages, active (loser) transactions, and where redo must start (RedoLSN).' },
        { q: 'Why write CLRs during undo?', a: 'So an undo is never repeated if the system crashes again during recovery.' },
        { q: 'Expand ARIES.', a: 'Algorithms for Recovery and Isolation Exploiting Semantics.' },
      ]}
    >
      <AriesPasses />
      <Acronym
        letters={[
          { l: 'W', word: 'Write-ahead logging', tint: 'violet' },
          { l: 'H', word: 'Repeat history on redo', tint: 'blue' },
          { l: 'C', word: 'CLRs during undo', tint: 'green' },
        ]}
      />
    </MemoryCard>
  ),

  '5.6': () => (
    <MemoryCard
      code="5.6"
      title="Deadlock Handling"
      tint="peach"
      headline={<>Deadlock = <B>a waiting cycle</B>. Prevent it (wait-die, wound-wait), or detect it with a <B>wait-for graph</B> and roll back a victim.</>}
      mnemonic={
        <>
          The <B>older one always wins</B>. <B>Wait-die</B>: old waits, young dies. <B>Wound-wait</B>: old wounds, young waits. Read each name as <B>“what the OLD one does – what the YOUNG one does”</B>. Coffman conditions: <B>“My Hungry Nephew Circles”</B> — Mutual exclusion, Hold & wait, No pre-emption, Circular wait.
        </>
      }
      recall={[
        { q: 'Wait-die: older T1 requests a lock held by younger T2?', a: 'T1 waits.' },
        { q: 'Wound-wait: older T1 requests a lock held by younger T2?', a: 'T1 wounds T2 — T2 is rolled back.' },
        { q: 'How does the DBMS detect deadlock?', a: 'Wait-for graph: edge Ti → Tj if Ti waits for Tj; a cycle means deadlock.' },
      ]}
    >
      <Duo>
        <WaitForGraph />
        <MiniTable
          head={['Requester is…', 'Wait-die', 'Wound-wait']}
          rows={[
            ['older', 'waits', 'wounds holder'],
            ['younger', 'dies', 'waits'],
          ]}
        />
      </Duo>
      <Acronym
        letters={[
          { l: 'M', word: 'Mutual exclusion', tint: 'peach' },
          { l: 'H', word: 'Hold & wait', tint: 'yellow' },
          { l: 'N', word: 'No pre-emption', tint: 'pink' },
          { l: 'C', word: 'Circular wait', tint: 'violet' },
        ]}
      />
    </MemoryCard>
  ),

  '5.7': () => (
    <MemoryCard
      code="5.7"
      title="PL/SQL: Block, Data Types & Loops"
      tint="blue"
      headline={<>PL/SQL = SQL + <B>variables, IF, loops, exceptions</B>. Code lives in blocks: <B>DECLARE – BEGIN – EXCEPTION – END</B>.</>}
      mnemonic={
        <>
          <B>“Do Basic Exams Easily”</B> — <B>D</B>ECLARE (optional), <B>B</B>EGIN (required), <B>E</B>XCEPTION (optional), <B>E</B>ND (required). Every program answer starts with <K>SET SERVEROUTPUT ON;</K> and ends with <K>/</K>. Assignment is <K>:=</K>, joining text is <K>||</K>.
        </>
      }
      recall={[
        { q: 'Which two block sections are mandatory?', a: 'BEGIN and END.' },
        { q: 'How do you run DDL inside PL/SQL?', a: <K>EXECUTE IMMEDIATE 'CREATE TABLE …'</K> },
        { q: '%TYPE vs %ROWTYPE?', a: '%TYPE copies the type of one column; %ROWTYPE a whole row.' },
      ]}
    >
      <Acronym
        letters={[
          { l: 'D', word: 'DECLARE', note: 'variables · optional', tint: 'blue' },
          { l: 'B', word: 'BEGIN', note: 'statements · required', tint: 'green' },
          { l: 'E', word: 'EXCEPTION', note: 'errors · optional', tint: 'yellow' },
          { l: 'E', word: 'END;', note: 'required', tint: 'green' },
        ]}
      />
      <Duo>
        <Tiles
          items={[
            { term: 'LOOP … EXIT WHEN', def: 'exit check anywhere', tint: 'blue' },
            { term: 'WHILE c LOOP', def: 'check before each pass', tint: 'green' },
            { term: 'FOR i IN 1..n', def: 'i auto-declared', tint: 'violet' },
            { term: 'IF … ELSIF … ELSE', def: 'note: ELSIF', tint: 'yellow' },
          ]}
        />
        <Pairs
          tint="blue"
          rows={[
            ['Scalar', 'NUMBER, VARCHAR2, DATE, BOOLEAN'],
            ['Composite', 'RECORD, TABLE, VARRAY'],
            ['Reference', 'REF CURSOR'],
            ['LOB', 'BLOB, CLOB, BFILE'],
          ]}
        />
      </Duo>
      <Compare
        cols={[
          { title: 'SQL', tint: 'peach', points: ['declarative', 'one statement at a time', 'no loops / IF'] },
          { title: 'PL/SQL', tint: 'blue', points: ['procedural', 'whole block at once', 'variables, loops, exceptions'] },
        ]}
      />
    </MemoryCard>
  ),

  '5.8': () => (
    <MemoryCard
      code="5.8"
      title="Cursors"
      tint="violet"
      headline={<>A cursor is a <B>pointer to a query's result</B> that lets PL/SQL handle it <B>one row at a time</B>.</>}
      mnemonic={
        <>
          Explicit cursor life cycle = <B>“DOFC — Don't Open Files Carelessly”</B>: <B>D</B>ECLARE, <B>O</B>PEN, <B>F</B>ETCH (in a loop, <K>EXIT WHEN c%NOTFOUND</K>), <B>C</B>LOSE. <B>Implicit</B> = Oracle makes it for every DML, named <K>SQL</K>.
        </>
      }
      recall={[
        { q: 'Why is a cursor needed?', a: 'SELECT INTO can return only one row; a cursor processes multi-row results row by row.' },
        { q: 'Four cursor attributes?', a: '%FOUND, %NOTFOUND, %ROWCOUNT, %ISOPEN.' },
        { q: 'How many rows did the last UPDATE change?', a: <K>SQL%ROWCOUNT</K> },
      ]}
    >
      <Flow numbered tint="violet" steps={['DECLARE c IS SELECT…', 'OPEN c', 'FETCH c INTO v — loop', 'CLOSE c']} />
      <Duo>
        <Compare
          cols={[
            { title: 'Implicit', tint: 'green', points: ['automatic', 'DML / single-row', 'name: SQL'] },
            { title: 'Explicit', tint: 'violet', points: ['declared by you', 'multi-row SELECT', 'DOFC steps'] },
          ]}
        />
        <Tiles
          items={[
            { term: '%FOUND', def: 'last fetch got a row', tint: 'green' },
            { term: '%NOTFOUND', def: 'loop exit test', tint: 'pink' },
            { term: '%ROWCOUNT', def: 'rows so far', tint: 'blue' },
            { term: '%ISOPEN', def: 'is it open?', tint: 'yellow' },
          ]}
        />
      </Duo>
    </MemoryCard>
  ),

  '5.9': () => (
    <MemoryCard
      code="5.9"
      title="Stored Procedures & Functions"
      tint="green"
      headline={<>Both are <B>named, stored PL/SQL blocks</B>. A function <B>must RETURN one value</B> and can be used in SELECT; a procedure does a job.</>}
      mnemonic={
        <>
          <B>“Functions Feed SELECT, Procedures Perform tasks.”</B> Parameter modes: <B>IN</B> (comes in, read-only), <B>OUT</B> (goes out), <B>IN OUT</B> (both). Run a procedure with <K>EXEC name(args);</K>.
        </>
      }
      recall={[
        { q: 'Can a procedure return values?', a: 'Yes, through OUT / IN OUT parameters — but not with RETURN value.' },
        { q: 'Default parameter mode?', a: 'IN.' },
        { q: 'Two advantages of stored procedures?', a: 'Reuse, compiled once (faster), less network traffic, security via EXECUTE grant.' },
      ]}
    >
      <MiniTable
        head={['', 'Procedure', 'Function']}
        rows={[
          ['Returns', '0 or many (OUT)', 'exactly 1 (RETURN)'],
          ['Inside SELECT', '✗', '✓'],
          ['Called by', 'EXEC / a block', 'expression / SQL'],
          ['Purpose', 'perform an action', 'compute a value'],
        ]}
      />
      <Tiles
        cols={3}
        items={[
          { term: 'IN', def: 'input · default', tint: 'blue', badge: '→' },
          { term: 'OUT', def: 'output', tint: 'green', badge: '←' },
          { term: 'IN OUT', def: 'both', tint: 'violet', badge: '⇄' },
        ]}
      />
    </MemoryCard>
  ),

  '5.10': () => (
    <MemoryCard
      code="5.10"
      title="Triggers"
      tint="yellow"
      headline={<>A trigger <B>fires by itself</B> when INSERT / UPDATE / DELETE happens — you never call it.</>}
      mnemonic={
        <>
          <B>ECA — “Every Change Alarms”</B>: <B>E</B>vent, <B>C</B>ondition (WHEN), <B>A</B>ction. Inside a row trigger, <K>:OLD</K> = before, <K>:NEW</K> = after (INSERT has no :OLD, DELETE has no :NEW).
        </>
      }
      recall={[
        { q: 'Row-level vs statement-level trigger?', a: 'Row-level (FOR EACH ROW) fires once per affected row; statement-level fires once per statement.' },
        { q: 'Which timing is used on views?', a: 'INSTEAD OF.' },
        { q: 'Three uses of triggers?', a: 'Auditing/logging, enforcing business rules, auto-filling/derived values, preventing invalid changes.' },
      ]}
    >
      <Acronym
        letters={[
          { l: 'E', word: 'Event', note: 'INSERT / UPDATE OF col / DELETE', tint: 'yellow' },
          { l: 'C', word: 'Condition', note: 'optional WHEN (…)', tint: 'blue' },
          { l: 'A', word: 'Action', note: 'BEGIN … END; body', tint: 'green' },
        ]}
      />
      <Duo>
        <Pairs
          tint="yellow"
          rows={[
            ['Timing', 'BEFORE · AFTER · INSTEAD OF'],
            ['Level', 'row (FOR EACH ROW) · statement'],
            [':OLD', 'value before change'],
            [':NEW', 'value after change'],
          ]}
        />
        <Flow vertical numbered tint="yellow" steps={['UPDATE emp SET salary…', 'AFTER UPDATE OF salary fires', 'INSERT INTO salary_audit(:OLD, :NEW)']} />
      </Duo>
    </MemoryCard>
  ),

  '5.11': () => (
    <MemoryCard
      code="5.11"
      title="Indexing"
      tint="blue"
      headline={<>An index = <B>(search key, pointer)</B> pairs, like a book's index. <B>Faster reads, slower writes</B>, extra space.</>}
      mnemonic={
        <>
          <B>Dense = Every entry, Sparse = Some entries</B> (one per block; file must be sorted). <B>Primary</B> on the sorted key, <B>Clustering</B> on a sorted non-key, <B>Secondary</B> on anything unsorted. <B>B+ tree for ranges, hash for equality.</B>
        </>
      }
      recall={[
        { q: 'Dense vs sparse index?', a: 'Dense: an entry for every search-key value/record. Sparse: entries for only some (one per block); needs a sorted file.' },
        { q: 'How many clustering indexes per table?', a: 'One (the file can be sorted only one way). Secondary indexes: many.' },
        { q: 'Why can an index slow down INSERT?', a: 'Every index must also be updated on each insert/update/delete.' },
      ]}
    >
      <Duo>
        <Compare
          cols={[
            { title: 'Dense', tint: 'blue', points: ['every record', 'fast lookup', 'more space'] },
            { title: 'Sparse', tint: 'green', points: ['one per block', 'less space', 'file must be sorted'] },
          ]}
        />
        <Pairs
          tint="blue"
          rows={[
            ['Primary', 'sorted key field'],
            ['Clustering', 'sorted non-key field'],
            ['Secondary', 'unsorted field · many'],
            ['B+ tree', 'range queries'],
            ['Hash', 'equality queries'],
          ]}
        />
      </Duo>
      <Formula tex={'\\text{index} = \\langle\\, \\text{search key},\\ \\text{pointer} \\,\\rangle'} tint="blue" />
    </MemoryCard>
  ),

  '5.12': () => (
    <MemoryCard
      code="5.12"
      title="Case Study: Azure SQL Database"
      tint="peach"
      headline={<>Microsoft's <B>fully managed cloud SQL Server (DBaaS)</B> — patching, backups and failover are done for you.</>}
      mnemonic={
        <>
          <B>“MBASSI”</B> — <B>M</B>anaged, <B>B</B>ackups with point-in-time restore, <B>A</B>vailability (replicas, geo-replication), <B>S</B>calable (serverless, Hyperscale), <B>S</B>ecure (TDE, firewall, auditing), <B>I</B>ntelligent tuning. Tie it to this unit: <B>ACID, WAL, backups, T-SQL triggers</B>.
        </>
      }
      recall={[
        { q: 'Three deployment options?', a: 'Single database, elastic pool, managed instance (SQL Server on VMs is IaaS).' },
        { q: 'How does Azure SQL relate to recovery?', a: 'Automatic full/differential/log backups, point-in-time restore, write-ahead logging, geo-replicated failover.' },
        { q: 'What is DBaaS?', a: 'Database-as-a-Service — the provider runs the DB engine and infrastructure.' },
      ]}
    >
      <Acronym
        letters={[
          { l: 'M', word: 'Managed', note: 'patching, upgrades', tint: 'peach' },
          { l: 'B', word: 'Backups', note: 'point-in-time restore', tint: 'green' },
          { l: 'A', word: 'Availability', note: 'replicas, failover', tint: 'blue' },
          { l: 'S', word: 'Scale', note: 'serverless, Hyperscale', tint: 'violet' },
          { l: 'S', word: 'Security', note: 'TDE, firewall, audit', tint: 'pink' },
        ]}
      />
      <Label>Deployment options</Label>
      <Chips tint="peach" items={['Single database', 'Elastic pool', 'Managed instance']} />
    </MemoryCard>
  ),
};
