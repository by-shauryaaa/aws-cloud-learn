import { Arrow, B, Box, Compare, Hook, K, Label, MiniTable, Nested, RCard, Svg, Tex, Tiles, svgMuted, svgText } from './Visuals';

/* Transaction state diagram */
export function StateDiagram() {
  return (
    <Svg w={560} h={190} label="Transaction state diagram">
      <Box x={10} y={30} w={96} h={40} tint="blue" label="Active" rx={20} />
      <Box x={142} y={30} w={130} h={40} tint="violet" label="Partially" sub="committed" rx={20} />
      <Box x={308} y={30} w={110} h={40} tint="green" label="Committed" rx={20} />
      <Box x={448} y={88} w={104} h={40} tint="yellow" label="Terminated" rx={20} />
      <Box x={142} y={136} w={130} h={40} tint="pink" label="Failed" rx={20} />
      <Box x={308} y={136} w={110} h={40} tint="peach" label="Aborted" sub="kill / restart" rx={20} />

      <Arrow x1={106} y1={50} x2={140} y2={50} />
      <Arrow x1={272} y1={50} x2={306} y2={50} />
      <Arrow x1={418} y1={58} x2={470} y2={86} />
      <Arrow x1={70} y1={70} x2={160} y2={136} />
      <Arrow x1={207} y1={70} x2={207} y2={134} />
      <Arrow x1={272} y1={156} x2={306} y2={156} />
      <Arrow x1={418} y1={150} x2={468} y2={130} />

      <text x={123} y={42} textAnchor="middle" fontSize={9.5} style={svgMuted}>last op</text>
      <text x={289} y={42} textAnchor="middle" fontSize={9.5} style={svgMuted}>commit</text>
      <text x={95} y={112} fontSize={9.5} style={svgMuted}>error</text>
      <text x={213} y={106} fontSize={9.5} style={svgMuted}>fail</text>
      <text x={289} y={148} textAnchor="middle" fontSize={9.5} style={svgMuted}>rollback</text>
      <text x={10} y={16} fontSize={11} fontWeight={600} style={svgText}>Happy path along the top · failure path along the bottom</text>
    </Svg>
  );
}

/* Precedence graphs: acyclic vs cyclic */
export function PrecedenceGraphs() {
  const node = (cx: number, cy: number, label: string, tint: string) => (
    <g>
      <circle cx={cx} cy={cy} r={18} fill={`var(--tint-${tint})`} stroke={`var(--dot-${tint})`} strokeWidth={1.5} />
      <text x={cx} y={cy + 4} textAnchor="middle" fontSize={12} fontWeight={700} style={svgText}>{label}</text>
    </g>
  );
  return (
    <Svg w={480} h={150} label="Precedence graph without and with a cycle">
      {node(40, 60, 'T1', 'green')}
      {node(130, 60, 'T2', 'green')}
      {node(220, 60, 'T3', 'green')}
      <Arrow x1={58} y1={60} x2={110} y2={60} />
      <Arrow x1={148} y1={60} x2={200} y2={60} />
      <text x={130} y={110} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="var(--ok)">No cycle → serializable</text>
      <text x={130} y={126} textAnchor="middle" fontSize={10.5} style={svgMuted}>equivalent serial order: T1, T2, T3</text>

      {node(330, 60, 'T1', 'pink')}
      {node(430, 60, 'T2', 'pink')}
      <path d="M346 50 Q380 28 412 50" fill="none" stroke="var(--text-secondary)" strokeWidth={1.4} markerEnd="url(#rv-arrow)" />
      <path d="M414 70 Q380 92 348 70" fill="none" stroke="var(--text-secondary)" strokeWidth={1.4} markerEnd="url(#rv-arrow)" />
      <text x={380} y={110} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="var(--bad)">Cycle → not conflict serializable</text>
    </Svg>
  );
}

/* 2PL: number of locks held over time */
export function TwoPhaseChart() {
  return (
    <Svg w={420} h={160} label="Two-phase locking: growing then shrinking phase" maxW={420}>
      <line x1={30} y1={130} x2={400} y2={130} stroke="var(--border-strong)" />
      <line x1={30} y1={130} x2={30} y2={14} stroke="var(--border-strong)" />
      <text x={36} y={22} fontSize={10.5} style={svgMuted}>locks held</text>
      <text x={398} y={146} textAnchor="end" fontSize={10.5} style={svgMuted}>time</text>
      <polyline
        points="30,130 70,130 70,104 120,104 120,78 170,78 170,46 215,46 215,78 260,78 260,104 320,104 320,130 380,130"
        fill="none"
        stroke="var(--dot-violet)"
        strokeWidth={2.4}
      />
      <line x1={215} y1={30} x2={215} y2={130} stroke="var(--dot-orange)" strokeDasharray="4 3" />
      <text x={215} y={26} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="var(--dot-orange)">lock point</text>
      <text x={120} y={146} textAnchor="middle" fontSize={11} fontWeight={600} style={svgText}>Growing · acquire only</text>
      <text x={290} y={146} textAnchor="middle" fontSize={11} fontWeight={600} style={svgText}>Shrinking · release only</text>
    </Svg>
  );
}

export function Unit4Revision() {
  return (
    <>
      <RCard title="Transaction states" topics={['4.1']} wide>
        <StateDiagram />
      </RCard>

      <RCard title="ACID — and who guarantees it" topics={['4.2']}>
        <Tiles
          cols={2}
          items={[
            { badge: 'A', term: 'Atomicity', def: 'All or nothing · Transaction manager', tint: 'blue' },
            { badge: 'C', term: 'Consistency', def: 'Valid state to valid state · App programmer', tint: 'green' },
            { badge: 'I', term: 'Isolation', def: 'Runs as if alone · Concurrency-control manager', tint: 'violet' },
            { badge: 'D', term: 'Durability', def: 'Commits survive crashes · Recovery manager', tint: 'peach' },
          ]}
        />
      </RCard>

      <RCard title="Schedules — how many?" topics={['4.3']}>
        <Compare
          cols={[
            { title: 'Serial', tag: 'no interleaving', tint: 'green', points: [<><Tex>{'n!'}</Tex> orders for <Tex>{'n'}</Tex> transactions</>, 'Always consistent, slow'] },
            {
              title: 'Non-serial',
              tag: 'interleaved',
              tint: 'yellow',
              points: [<Tex key="f">{'\\dfrac{(n_1+n_2+\\dots+n_k)!}{n_1!\\,n_2!\\cdots n_k!}'}</Tex>, <>e.g. 2 ops + 3 ops: <Tex>{'\\tfrac{5!}{2!\\,3!} = 10'}</Tex></>],
            },
          ]}
        />
      </RCard>

      <RCard title="5 concurrency problems" topics={['4.3']} wide>
        <Tiles
          cols={3}
          items={[
            { term: 'Dirty read', def: 'Reads an uncommitted value that is later rolled back (temporary update)', tint: 'pink' },
            { term: 'Lost update', def: 'Two writes overlap; one overwrites the other', tint: 'pink' },
            { term: 'Incorrect summary', def: 'Aggregate computed while another txn is updating', tint: 'pink' },
            { term: 'Unrepeatable read', def: 'Same item read twice gives different values', tint: 'peach' },
            { term: 'Phantom read', def: 'Re-running a query returns new rows', tint: 'peach' },
          ]}
        />
      </RCard>

      <RCard title="Recoverability hierarchy" topics={['4.3', '5.2']}>
        <Nested
          layers={[
            { label: 'Recoverable', note: 'Tj commits after the Ti it read from', tint: 'yellow' },
            { label: 'Cascadeless', note: 'read only committed data', tint: 'blue' },
            { label: 'Strict', note: 'no read or write of X until its writer ends', tint: 'violet' },
            { label: 'Serial', tint: 'green' },
          ]}
        />
      </RCard>

      <RCard title="Conflict serializability" topics={['4.4']}>
        <p className="mb-2">
          Two ops <B>conflict</B> if they are from different transactions, on the same item, and at least one is a <K>Write</K>.
        </p>
        <MiniTable head={['', 'Read', 'Write']} rows={[['Read', '✓ no conflict', '✗ conflict'], ['Write', '✗ conflict', '✗ conflict']]} />
        <Label>Draw Ti → Tj for each conflict where Ti goes first</Label>
        <PrecedenceGraphs />
      </RCard>

      <RCard title="View serializability" topics={['4.5']}>
        <p className="mb-2">Equivalent to a serial schedule if all three match:</p>
        <Tiles
          cols={3}
          items={[
            { badge: 1, term: 'Initial read', def: 'Same txn reads each item first', tint: 'blue' },
            { badge: 2, term: 'Reads-from', def: 'Same updated reads', tint: 'blue' },
            { badge: 3, term: 'Final write', def: 'Same txn writes each item last', tint: 'blue' },
          ]}
        />
        <Hook>
          Conflict-serializable ⇒ view-serializable. The reverse only fails with <B>blind writes</B>.
        </Hook>
      </RCard>

      <RCard title="Locks & two-phase locking" topics={['4.6', '4.7']}>
        <MiniTable
          head={['Held \\ Requested', 'S (read)', 'X (write)']}
          rows={[
            ['S', '✓ grant', '✗ wait'],
            ['X', '✗ wait', '✗ wait'],
          ]}
        />
        <div className="mt-3">
          <TwoPhaseChart />
        </div>
        <Tiles
          cols={2}
          items={[
            { term: 'Strict 2PL', def: 'Hold X-locks until commit', tint: 'violet' },
            { term: 'Rigorous 2PL', def: 'Hold all locks until commit', tint: 'violet' },
          ]}
        />
        <Hook>Upgrade S → X only while growing; downgrade X → S only while shrinking.</Hook>
      </RCard>

      <RCard title="Timestamp ordering (deadlock-free)" topics={['4.8']}>
        <p className="mb-2">
          Each item Q keeps <Tex>{'R\\text{-}ts(Q)'}</Tex> and <Tex>{'W\\text{-}ts(Q)'}</Tex>. Older txn = smaller TS.
        </p>
        <MiniTable
          head={['Ti wants to', 'Roll back Ti if', 'Otherwise']}
          rows={[
            [<K key="r">Read(Q)</K>, <Tex key="a">{'TS(T_i) < W\\text{-}ts(Q)'}</Tex>, 'read, update R-ts'],
            [<K key="w">Write(Q)</K>, <Tex key="b">{'TS(T_i) < R\\text{-}ts(Q) \\text{ or } W\\text{-}ts(Q)'}</Tex>, 'write, set W-ts'],
          ]}
        />
        <Hook>
          <B>Thomas write rule:</B> if only <Tex>{'TS(T_i) < W\\text{-}ts(Q)'}</Tex>, the write is obsolete — <B>ignore it</B> instead of rolling back.
        </Hook>
      </RCard>
    </>
  );
}
