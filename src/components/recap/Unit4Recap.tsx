import type { ReactNode } from 'react';
import { B, Chips, Compare, Flow, K, MiniTable, Tex, Tiles } from '../revision/Visuals';
import { PrecedenceGraphs, StateDiagram, TwoPhaseChart } from '../revision/Unit4';
import { Acronym, Duo, Formula, MemoryCard, Pairs, Spectrum } from './Memory';

/** Lock-compatibility grid: only S + S is green */
function LockGrid() {
  const cell = (ok: boolean) => (
    <td
      className="w-16 h-10 text-center rounded-lg font-semibold"
      style={{ backgroundColor: ok ? 'var(--tint-green)' : 'var(--tint-pink)', color: 'var(--ink-strong)' }}
    >
      {ok ? '✓ grant' : '✗ wait'}
    </td>
  );
  return (
    <table className="text-[0.84rem] border-separate" style={{ borderSpacing: 4 }}>
      <thead>
        <tr>
          <th className="text-[0.72rem] font-normal pr-1" style={{ color: 'var(--text-muted)' }}>
            held ↓ / asked →
          </th>
          <th style={{ color: 'var(--ink-strong)' }}>S</th>
          <th style={{ color: 'var(--ink-strong)' }}>X</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th style={{ color: 'var(--ink-strong)' }}>S</th>
          {cell(true)}
          {cell(false)}
        </tr>
        <tr>
          <th style={{ color: 'var(--ink-strong)' }}>X</th>
          {cell(false)}
          {cell(false)}
        </tr>
      </tbody>
    </table>
  );
}

export const unit4Recaps: Record<string, () => ReactNode> = {
  '4.1': () => (
    <MemoryCard
      code="4.1"
      title="Transaction, Operations & States"
      tint="blue"
      headline={<>A transaction is <B>one logical unit of work</B> — all of it happens or none of it. It moves through <B>6 states</B>.</>}
      mnemonic={
        <>
          The happy path is <B>“A-P-C”: Active → Partially committed → Committed</B> (like “a PC” finishing a job). The sad path is <B>Failed → Aborted</B>; then <B>restart</B> (hardware/software error) or <B>kill</B> (logical error). Both paths end in <B>Terminated</B>.
        </>
      }
      recall={[
        { q: 'Difference between partially committed and committed?', a: 'Partially committed: last statement done but changes still in memory. Committed: changes permanently written.' },
        { q: 'After abort, when restart vs kill?', a: 'Restart if the failure was hardware/software (not the transaction’s fault); kill if it was a logical error in the transaction.' },
        { q: 'Four basic operations?', a: 'read(X), write(X), commit, rollback/abort.' },
      ]}
    >
      <StateDiagram />
      <Tiles
        cols={4}
        items={[
          { term: 'read(X)', def: 'DB → buffer', tint: 'blue' },
          { term: 'write(X)', def: 'buffer → DB', tint: 'blue' },
          { term: 'commit', def: 'make permanent', tint: 'green' },
          { term: 'rollback', def: 'undo all', tint: 'pink' },
        ]}
      />
    </MemoryCard>
  ),

  '4.2': () => (
    <MemoryCard
      code="4.2"
      title="ACID Properties"
      tint="green"
      headline={<>ACID keeps a transaction safe: <B>all-or-nothing, valid states, no interference, permanent once committed</B>.</>}
      mnemonic={
        <>
          Each letter has an owner — <B>“A Tired Cat Plays In Cozy Dens Regularly”</B>: <B>A</B>tomicity–<B>T</B>ransaction manager, <B>C</B>onsistency–<B>P</B>rogrammer, <B>I</B>solation–<B>C</B>oncurrency control, <B>D</B>urability–<B>R</B>ecovery manager.
        </>
      }
      recall={[
        { q: 'Transfer ₹100 from X(500) to Y(200): show consistency.', a: 'Sum before 500 + 200 = 700; after 400 + 300 = 700.' },
        { q: 'Which ACID property does the log’s old value protect? New value?', a: 'Old value → UNDO → atomicity. New value → REDO → durability.' },
        { q: 'Isolation in one line?', a: 'Concurrent transactions behave as if run one after another; no one sees half-done work.' },
      ]}
    >
      <Acronym
        letters={[
          { l: 'A', word: 'Atomicity', note: 'all or nothing · transaction mgr (UNDO)', tint: 'green' },
          { l: 'C', word: 'Consistency', note: 'valid → valid · programmer', tint: 'blue' },
          { l: 'I', word: 'Isolation', note: 'no interference · concurrency ctrl', tint: 'violet' },
          { l: 'D', word: 'Durability', note: 'survives crashes · recovery mgr (REDO)', tint: 'peach' },
        ]}
      />
      <Flow tint="green" steps={['X = 500, Y = 200', 'X −100', 'Y +100', 'X = 400, Y = 300 · total still 700']} />
    </MemoryCard>
  ),

  '4.3': () => (
    <MemoryCard
      code="4.3"
      title="Schedules & Concurrency Problems"
      tint="yellow"
      headline={<>A schedule is the <B>order of operations</B> across transactions. Interleaving is fast but can cause <B>lost updates, dirty reads and more</B>.</>}
      mnemonic={
        <>
          Name the problem by the <B>conflict pair</B>: <B>W–W = Lost update</B> (“write over write”), <B>W–R = Dirty read</B> (“read someone’s dirty write”), <B>R–W = Unrepeatable read</B> (“read, it changes, read again”). Serial schedules: <B>n!</B>.
        </>
      }
      recall={[
        { q: 'How many serial schedules for 3 transactions?', a: '3! = 6.' },
        { q: 'Dirty read in one line?', a: 'T2 reads a value written by T1 that T1 later rolls back.' },
        { q: 'Serial vs non-serial: one advantage of each?', a: 'Serial: always consistent. Non-serial: concurrency → better throughput.' },
      ]}
    >
      <Pairs
        tint="yellow"
        rows={[
          ['W–W', 'Lost update — the later write overwrites the earlier'],
          ['W–R', 'Dirty read — reading uncommitted data that is rolled back'],
          ['R–W', 'Unrepeatable read — same item, two different values'],
          ['many R + W', 'Incorrect summary — SUM over half-updated rows'],
          ['INSERT/DELETE', 'Phantom — new rows appear on re-query'],
        ]}
      />
      <Spectrum
        left="safest"
        right="fastest"
        stops={[
          { label: 'Serial', tint: 'green' },
          { label: 'Serializable', tint: 'blue' },
          { label: 'Non-serializable', tint: 'pink' },
        ]}
      />
    </MemoryCard>
  ),

  '4.4': () => (
    <MemoryCard
      code="4.4"
      title="Conflict Serializability & Precedence Graph"
      tint="violet"
      headline={<>Draw an arrow for every <B>conflicting pair</B>. <B>No cycle ⇒ conflict serializable</B>; the topological order is the serial order.</>}
      mnemonic={
        <>
          A conflict needs <B>“D-S-W”: Different transactions, Same item, at least one Write</B>. Read–read never conflicts. The arrow always goes <B>from the earlier operation to the later one</B>.
        </>
      }
      recall={[
        { q: 'R1(X), R2(X), R2(Y), W2(Y), R1(Y), W1(X) — serializable?', a: 'Edges R2(X)→W1(X) and W2(Y)→R1(Y): both T2 → T1. No cycle ⇒ yes, ≡ T2 T1.' },
        { q: 'Do W1(A) and W2(B) conflict?', a: 'No — different items.' },
        { q: 'What does a cycle T1 → T2 → T1 mean?', a: 'Not conflict serializable (it may still be view serializable).' },
      ]}
    >
      <Acronym
        letters={[
          { l: 'D', word: 'Different transactions', tint: 'violet' },
          { l: 'S', word: 'Same data item', tint: 'blue' },
          { l: 'W', word: 'at least one Write', tint: 'pink' },
        ]}
      />
      <PrecedenceGraphs />
      <Flow numbered tint="violet" steps={['list ops per item', 'earlier → later for each conflict', 'cycle?', 'no ⇒ topological order']} />
    </MemoryCard>
  ),

  '4.5': () => (
    <MemoryCard
      code="4.5"
      title="View Serializability"
      tint="pink"
      headline={<>Two schedules are view-equivalent if they have the <B>same initial reads, same reads-from and same final writes</B>.</>}
      mnemonic={
        <>
          <B>“First read, Who-wrote-it, Last write.”</B> Not conflict serializable? Look for a <B>blind write</B> (a write with no read before it). <B>No blind write ⇒ not view serializable either.</B>
        </>
      }
      recall={[
        { q: 'R1(A), W2(A), W1(A), W3(A) — view serializable?', a: 'Yes, ≡ T1 T2 T3: T1 reads the initial A, T3 does the final write. (Not conflict serializable — cycle.)' },
        { q: 'What is a blind write?', a: 'A write of an item that the same transaction never read before.' },
        { q: 'Set relationship of serial, conflict and view?', a: 'Serial ⊂ conflict serializable ⊂ view serializable.' },
      ]}
    >
      <Acronym
        letters={[
          { l: '1', word: 'Initial read', note: 'same transaction reads the original value', tint: 'blue' },
          { l: '2', word: 'Reads-from', note: 'Ti reads X written by the same Tj', tint: 'violet' },
          { l: '3', word: 'Final write', note: 'same transaction writes X last', tint: 'pink' },
        ]}
      />
      <Duo>
        <Flow vertical numbered tint="pink" steps={['conflict serializable? ⇒ view too', 'no blind write? ⇒ NOT view', 'else check 1-2-3 against a serial order']} />
        <div className="rounded-xl p-3 text-center flex flex-col justify-center" style={{ backgroundColor: 'var(--tint-blue)' }}>
          <div className="font-display text-[1.1rem]" style={{ color: 'var(--ink-strong)' }}>Serial ⊂ Conflict ⊂ View</div>
          <div className="text-[0.8rem]" style={{ color: 'var(--text-secondary)' }}>the gap between conflict and view = blind writes</div>
        </div>
      </Duo>
    </MemoryCard>
  ),

  '4.6': () => (
    <MemoryCard
      code="4.6"
      title="Concurrency Control & Locks"
      tint="peach"
      headline={<>A lock controls access: <B>Shared for reading (many), Exclusive for writing (one)</B>. Only S + S can coexist.</>}
      mnemonic={
        <>
          <B>“Shared is Social, eXclusive is eXtra private.”</B> Granularity: <B>coarse = few locks, little concurrency</B>; <B>fine = many locks, lots of concurrency</B>. Order: <B>Database → Table → Page → Row → Field</B>.
        </>
      }
      recall={[
        { q: 'T1 holds S(A); T2 asks X(A). Result?', a: 'T2 waits — S and X are incompatible.' },
        { q: 'Five levels of locking?', a: 'Database, table (file), page (block), row (tuple), field (attribute).' },
        { q: 'Four protocols to achieve serializability?', a: 'Lock-based (2PL), timestamp ordering, validation (optimistic), graph/tree-based (+ multiversion).' },
      ]}
    >
      <Duo>
        <LockGrid />
        <Compare
          cols={[
            { title: 'Shared (S)', tint: 'green', points: ['lock-S(X)', 'read only', 'many holders'] },
            { title: 'Exclusive (X)', tint: 'pink', points: ['lock-X(X)', 'read + write', 'one holder'] },
          ]}
        />
      </Duo>
      <Spectrum
        left="coarse · less concurrency"
        right="fine · more overhead"
        stops={[
          { label: 'Database', tint: 'pink' },
          { label: 'Table', tint: 'peach' },
          { label: 'Page', tint: 'yellow' },
          { label: 'Row', tint: 'green' },
          { label: 'Field', tint: 'blue' },
        ]}
      />
    </MemoryCard>
  ),

  '4.7': () => (
    <MemoryCard
      code="4.7"
      title="Two-Phase Locking (2PL)"
      tint="blue"
      headline={<>First <B>only acquire</B> (growing), then <B>only release</B> (shrinking). The switch point is the <B>lock point</B>; 2PL guarantees conflict serializability.</>}
      mnemonic={
        <>
          <B>“Grow, then shrink — never grow again.”</B> Variants by how long locks are held: <B>Strict</B> keeps <B>X-locks</B> till commit (no cascading rollback), <B>Rigorous</B> keeps <B>all</B> locks, <B>Conservative</B> grabs all locks <B>up front</B> (no deadlock).
        </>
      }
      recall={[
        { q: 'Which 2PL variant is deadlock-free?', a: 'Conservative (static) 2PL — it locks everything before starting.' },
        { q: 'When can S be upgraded to X?', a: 'Only in the growing phase (downgrade only in the shrinking phase).' },
        { q: 'Two drawbacks of basic 2PL?', a: 'Deadlocks are possible; cascading rollbacks are possible.' },
      ]}
    >
      <TwoPhaseChart />
      <MiniTable
        head={['Variant', 'Holds until commit', 'Gives']}
        rows={[
          ['Basic', '—', 'serializable'],
          ['Strict', 'X-locks', '+ no cascading rollback'],
          ['Rigorous', 'all locks', '+ order = commit order'],
          ['Conservative', 'locks all first', '+ no deadlock'],
        ]}
      />
    </MemoryCard>
  ),

  '4.8': () => (
    <MemoryCard
      code="4.8"
      title="Timestamp Ordering & Thomas' Write Rule"
      tint="green"
      headline={<>Older transaction = smaller TS. Operations must follow TS order — <B>a late, too-old operation is rolled back</B>. No locks ⇒ <B>no deadlock</B>.</>}
      mnemonic={
        <>
          <B>“Too old to read what the young wrote; too old to write what the young read.”</B> Read: <Tex>{'TS < W\\text{-}TS'}</Tex> ⇒ roll back. Write: <Tex>{'TS < R\\text{-}TS'}</Tex> or <Tex>{'TS < W\\text{-}TS'}</Tex> ⇒ roll back. <B>Thomas</B> just <B>ignores</B> the obsolete write.
        </>
      }
      recall={[
        { q: 'TS(T1)=10 writes Q after TS(T2)=20 read Q. Result?', a: '10 < R-TS(Q) = 20 ⇒ T1 is rolled back and restarts with a new timestamp.' },
        { q: 'What does Thomas’ write rule change?', a: 'If TS(Ti) < W-TS(Q) on a write, ignore the write instead of rolling back.' },
        { q: 'Timestamp vs 2PL on conflicts?', a: 'Timestamp: roll back (no waiting, no deadlock). 2PL: wait (deadlock possible).' },
      ]}
    >
      <Duo>
        <Pairs
          tint="green"
          rows={[
            [<>read(Q)</>, <><K>TS &lt; W-TS</K> ⇒ rollback · else R-TS = max</>],
            [<>write(Q)</>, <><K>TS &lt; R-TS</K> ⇒ rollback</>],
            [<>write(Q)</>, <><K>TS &lt; W-TS</K> ⇒ rollback (Thomas: ignore)</>],
            [<>else</>, <>execute · W-TS = TS</>],
          ]}
        />
        <Compare
          cols={[
            { title: 'Timestamp', tint: 'green', points: ['order fixed by age', 'conflict ⇒ rollback', 'no deadlock'] },
            { title: '2PL', tint: 'blue', points: ['order by lock points', 'conflict ⇒ wait', 'deadlock possible'] },
          ]}
        />
      </Duo>
      <Formula tex={'TS(T_{old}) < TS(T_{young})'} caption="smaller timestamp = older = higher priority" tint="green" />
      <Chips tint="green" items={['✓ conflict serializable', '✓ deadlock-free', '✗ starvation possible', '✗ cascading rollback possible']} />
    </MemoryCard>
  ),
};
