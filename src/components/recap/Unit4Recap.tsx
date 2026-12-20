import type { ReactNode } from 'react';
import { B, Flow, MiniTable, Tex } from '../revision/Visuals';
import { Acronym, MemoryCard, Pairs, Spectrum } from './Memory';

export const unit4Recaps: Record<string, () => ReactNode> = {
  '4.1': () => (
    <MemoryCard
      code="4.1"
      title="Transaction & States"
      tint="blue"
      headline={<>One logical unit of work — <B>all or nothing</B>. Six states.</>}
      mnemonic={<>Happy path <B>A-P-C</B>; sad path <B>Failed → Aborted</B> (restart or kill). Both end in Terminated.</>}
    >
      <Flow tint="blue" steps={['Active', 'Partially committed', 'Committed', 'Terminated']} />
      <Flow tint="pink" steps={['Active', 'Failed', 'Aborted', 'Terminated']} />
    </MemoryCard>
  ),

  '4.2': () => (
    <MemoryCard
      code="4.2"
      title="ACID"
      tint="green"
      headline={<>All-or-nothing, valid states, no interference, permanent after commit.</>}
      mnemonic={<><B>“A Tired Cat Plays In Cozy Dens Regularly”</B> — owners: Transaction mgr, Programmer, Concurrency control, Recovery mgr.</>}
    >
      <Acronym
        letters={[
          { l: 'A', word: 'Atomicity', note: 'all or nothing', tint: 'green' },
          { l: 'C', word: 'Consistency', note: 'valid → valid', tint: 'blue' },
          { l: 'I', word: 'Isolation', note: 'no interference', tint: 'violet' },
          { l: 'D', word: 'Durability', note: 'survives crashes', tint: 'peach' },
        ]}
      />
    </MemoryCard>
  ),

  '4.3': () => (
    <MemoryCard
      code="4.3"
      title="Schedules & Concurrency Problems"
      tint="yellow"
      headline={<>Interleaving is fast but causes problems. Serial schedules: <B>n!</B></>}
      mnemonic={<>Name the problem by its conflict pair.</>}
    >
      <Pairs
        tint="yellow"
        rows={[
          ['W–W', 'Lost update'],
          ['W–R', 'Dirty read'],
          ['R–W', 'Unrepeatable read'],
        ]}
      />
    </MemoryCard>
  ),

  '4.4': () => (
    <MemoryCard
      code="4.4"
      title="Conflict Serializability"
      tint="violet"
      headline={<>Arrow for every conflicting pair, earlier → later. <B>No cycle ⇒ serializable</B>.</>}
      mnemonic={<>Conflict = <B>D-S-W</B>: Different transactions, Same item, one Write.</>}
    >
      <Flow tint="violet" steps={['list ops per item', 'draw edges', 'cycle?', 'no → topological order']} />
    </MemoryCard>
  ),

  '4.5': () => (
    <MemoryCard
      code="4.5"
      title="View Serializability"
      tint="pink"
      headline={<>Same <B>initial reads, reads-from, final writes</B> as a serial schedule.</>}
      mnemonic={<><B>Serial ⊂ Conflict ⊂ View.</B> No blind write ⇒ not view serializable either.</>}
    >
      <Flow numbered tint="pink" steps={['First read', 'Who wrote it', 'Last write']} />
    </MemoryCard>
  ),

  '4.6': () => (
    <MemoryCard
      code="4.6"
      title="Locks"
      tint="peach"
      headline={<><B>S</B> = read, many holders. <B>X</B> = write, one holder. Only S + S coexist.</>}
      mnemonic={<><B>Shared is Social, eXclusive is eXtra private.</B> Coarser lock = less concurrency.</>}
    >
      <Spectrum
        left="coarse"
        right="fine"
        stops={[
          { label: 'DB', tint: 'pink' },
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
      headline={<><B>Growing</B> (only lock) then <B>shrinking</B> (only unlock). Guarantees conflict serializability.</>}
      mnemonic={<><B>Strict</B> holds X-locks to commit · <B>Rigorous</B> holds all · <B>Conservative</B> locks all first (no deadlock).</>}
    >
      <Flow tint="blue" steps={['growing ↑', 'lock point', 'shrinking ↓']} />
    </MemoryCard>
  ),

  '4.8': () => (
    <MemoryCard
      code="4.8"
      title="Timestamp Ordering"
      tint="green"
      headline={<>Older = smaller TS. Out-of-order operation ⇒ <B>rollback</B>. No locks ⇒ <B>no deadlock</B>.</>}
      mnemonic={<>Too old to read what the young wrote; too old to write what the young read. <B>Thomas: ignore the obsolete write.</B></>}
    >
      <MiniTable
        head={['Op', 'Roll back if']}
        rows={[
          ['read(Q)', <Tex key="r">{'TS < W\\text{-}TS'}</Tex>],
          ['write(Q)', <Tex key="w">{'TS < R\\text{-}TS \\;\\text{or}\\; TS < W\\text{-}TS'}</Tex>],
        ]}
      />
    </MemoryCard>
  ),
};
