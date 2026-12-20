import type { ReactNode } from 'react';
import { B, Chips, Compare, Flow, MiniTable, Tex } from '../revision/Visuals';
import { Acronym, MemoryCard, Pairs, Spectrum } from './Memory';

export const unit4Recaps: Record<string, () => ReactNode> = {
  '4.1': () => (
    <MemoryCard
      code="4.1"
      title="Transaction & States"
      tint="blue"
      headline={<>A transaction is <B>one logical unit of work</B> — all of it happens or none of it.</>}
      mnemonic={<>Happy path <B>A-P-C</B>; sad path <B>Failed → Aborted</B> (then restart or kill). Both end in Terminated.</>}
    >
      <Flow tint="green" steps={['Active', 'Partially committed', 'Committed', 'Terminated']} />
      <Flow tint="pink" steps={['Active', 'Failed', 'Aborted', 'Terminated']} />
      <Chips tint="blue" items={['read(X)', 'write(X)', 'commit', 'rollback']} />
    </MemoryCard>
  ),

  '4.2': () => (
    <MemoryCard
      code="4.2"
      title="ACID"
      tint="green"
      headline={<>ACID keeps a transaction safe: all-or-nothing, valid states, no interference, permanent after commit.</>}
      mnemonic={<><B>“A Tired Cat Plays In Cozy Dens Regularly”</B> — Atomicity–Transaction mgr, Consistency–Programmer, Isolation–Concurrency control, Durability–Recovery mgr.</>}
    >
      <Acronym
        letters={[
          { l: 'A', word: 'Atomicity', note: 'all or nothing · UNDO', tint: 'green' },
          { l: 'C', word: 'Consistency', note: 'valid → valid', tint: 'blue' },
          { l: 'I', word: 'Isolation', note: 'no interference', tint: 'violet' },
          { l: 'D', word: 'Durability', note: 'survives crashes · REDO', tint: 'peach' },
        ]}
      />
    </MemoryCard>
  ),

  '4.3': () => (
    <MemoryCard
      code="4.3"
      title="Schedules & Concurrency Problems"
      tint="yellow"
      headline={<>A schedule is the order of operations across transactions. Interleaving is fast but risky. Serial schedules: <B>n!</B></>}
      mnemonic={<>Name the problem by its conflict pair: <B>W–W lost, W–R dirty, R–W unrepeatable</B>.</>}
    >
      <Pairs
        tint="yellow"
        rows={[
          ['W–W', 'Lost update — later write overwrites'],
          ['W–R', 'Dirty read — reads data later rolled back'],
          ['R–W', 'Unrepeatable read — two different values'],
          ['Phantom', 'new rows appear on re-query'],
        ]}
      />
      <Spectrum
        left="safest"
        right="riskiest"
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
      title="Conflict Serializability"
      tint="violet"
      headline={<>Draw an edge for every conflicting pair, earlier → later. <B>No cycle ⇒ conflict serializable.</B></>}
      mnemonic={<>Conflict = <B>D-S-W</B>: Different transactions, Same item, at least one Write. Read–read never conflicts.</>}
    >
      <Acronym
        letters={[
          { l: 'D', word: 'Different transactions', tint: 'violet' },
          { l: 'S', word: 'Same data item', tint: 'blue' },
          { l: 'W', word: 'at least one Write', tint: 'pink' },
        ]}
      />
      <Flow numbered tint="violet" steps={['list ops per item', 'draw edges', 'cycle?', 'no ⇒ topological order']} />
    </MemoryCard>
  ),

  '4.5': () => (
    <MemoryCard
      code="4.5"
      title="View Serializability"
      tint="pink"
      headline={<>View-equivalent = same <B>initial reads, reads-from and final writes</B> as a serial schedule.</>}
      mnemonic={<><B>Serial ⊂ Conflict ⊂ View.</B> The gap is blind writes — no blind write ⇒ not view serializable either.</>}
    >
      <Acronym
        letters={[
          { l: '1', word: 'Initial read', note: 'same Ti reads the original value', tint: 'blue' },
          { l: '2', word: 'Reads-from', note: 'Ti reads X written by the same Tj', tint: 'violet' },
          { l: '3', word: 'Final write', note: 'same Ti writes X last', tint: 'pink' },
        ]}
      />
    </MemoryCard>
  ),

  '4.6': () => (
    <MemoryCard
      code="4.6"
      title="Locks"
      tint="peach"
      headline={<><B>Shared (S)</B> for reading — many holders. <B>Exclusive (X)</B> for writing — one holder. Only S + S coexist.</>}
      mnemonic={<><B>Shared is Social, eXclusive is eXtra private.</B> Coarser lock = less concurrency, less overhead.</>}
    >
      <MiniTable
        head={['held ↓ / asked →', 'S', 'X']}
        rows={[
          ['S', '✓ grant', '✗ wait'],
          ['X', '✗ wait', '✗ wait'],
        ]}
      />
      <Spectrum
        left="coarse"
        right="fine"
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
      title="Two-Phase Locking"
      tint="blue"
      headline={<><B>Growing</B> (only acquire) then <B>shrinking</B> (only release). Guarantees conflict serializability.</>}
      mnemonic={<><B>“Grow, then shrink — never grow again.”</B> Order of lock points = serial order.</>}
    >
      <Flow tint="blue" steps={['growing ↑ lock', 'lock point', 'shrinking ↓ unlock']} />
      <MiniTable
        head={['Variant', 'Rule', 'Gives']}
        rows={[
          ['Strict', 'hold X-locks to commit', 'no cascading rollback'],
          ['Rigorous', 'hold all locks to commit', 'order = commit order'],
          ['Conservative', 'lock everything first', 'no deadlock'],
        ]}
      />
    </MemoryCard>
  ),

  '4.8': () => (
    <MemoryCard
      code="4.8"
      title="Timestamp Ordering"
      tint="green"
      headline={<>Older = smaller TS. An operation that arrives out of order ⇒ <B>rollback</B>. No locks ⇒ <B>no deadlock</B>.</>}
      mnemonic={<>Too old to read what the young wrote; too old to write what the young read. <B>Thomas: ignore the obsolete write.</B></>}
    >
      <MiniTable
        head={['Operation', 'Roll back if']}
        rows={[
          ['read(Q)', <Tex key="r">{'TS < W\\text{-}TS(Q)'}</Tex>],
          ['write(Q)', <Tex key="w">{'TS < R\\text{-}TS(Q) \\;\\text{or}\\; TS < W\\text{-}TS(Q)'}</Tex>],
        ]}
      />
      <Compare
        cols={[
          { title: 'Timestamp', tint: 'green', points: ['conflict ⇒ rollback', 'deadlock-free'] },
          { title: '2PL', tint: 'blue', points: ['conflict ⇒ wait', 'deadlock possible'] },
        ]}
      />
    </MemoryCard>
  ),
};
