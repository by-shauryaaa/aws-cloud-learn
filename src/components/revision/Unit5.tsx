import { Arrow, B, Box, Chips, Compare, Flow, Hook, K, Label, MiniTable, RCard, Svg, Tiles, svgMuted, svgText } from './Visuals';

/* Checkpoint + crash timeline: what to do with each transaction */
export function CheckpointTimeline() {
  const ck = 200;
  const crash = 430;
  const bar = (y: number, x1: number, x2: number, name: string, action: string, color: string, committed: boolean) => (
    <g>
      <text x={14} y={y + 4} fontSize={11.5} fontWeight={700} style={svgText}>{name}</text>
      <line x1={x1} y1={y} x2={x2} y2={y} stroke={`var(--dot-${color})`} strokeWidth={6} strokeLinecap="round" />
      {committed && <circle cx={x2} cy={y} r={4.5} fill="var(--bg-surface)" stroke={`var(--dot-${color})`} strokeWidth={2} />}
      <text x={crash + 14} y={y + 4} fontSize={11.5} fontWeight={700} fill={`var(--dot-${color})`}>{action}</text>
    </g>
  );
  return (
    <Svg w={540} h={190} label="Checkpoint and crash timeline">
      <line x1={ck} y1={14} x2={ck} y2={170} stroke="var(--dot-blue)" strokeWidth={1.6} strokeDasharray="5 3" />
      <text x={ck} y={184} textAnchor="middle" fontSize={11} fontWeight={700} fill="var(--dot-blue)">checkpoint</text>
      <line x1={crash} y1={14} x2={crash} y2={170} stroke="var(--bad)" strokeWidth={1.8} />
      <text x={crash} y={184} textAnchor="middle" fontSize={11} fontWeight={700} fill="var(--bad)">crash ⚡</text>

      {bar(34, 50, 160, 'T1', 'ignore', 'green', true)}
      {bar(68, 120, 300, 'T2', 'REDO', 'blue', true)}
      {bar(102, 250, 380, 'T3', 'REDO', 'blue', true)}
      {bar(136, 150, crash, 'T4', 'UNDO', 'pink', false)}
      <text x={60} y={162} fontSize={10} style={svgMuted}>○ = commit</text>
    </Svg>
  );
}

/* Shadow paging */
export function ShadowPaging() {
  const table = (x: number, title: string, tint: 'violet' | 'green', entries: string[]) => (
    <g>
      <text x={x + 45} y={14} textAnchor="middle" fontSize={11.5} fontWeight={700} style={svgText}>{title}</text>
      {entries.map((e, i) => (
        <g key={i}>
          <rect x={x} y={22 + i * 28} width={90} height={28} fill={`var(--tint-${tint})`} stroke={`var(--dot-${tint})`} />
          <text x={x + 45} y={40 + i * 28} textAnchor="middle" fontSize={11} style={svgText}>{e}</text>
        </g>
      ))}
    </g>
  );
  return (
    <Svg w={460} h={150} label="Shadow paging: shadow table and current table" maxW={460}>
      {table(10, 'Shadow table', 'violet', ['page 1', 'page 2', 'page 3'])}
      {table(360, 'Current table', 'green', ['page 1', "page 2′", 'page 3'])}
      <Box x={180} y={22} w={100} h={26} tint="yellow" label="P1" size={11} />
      <Box x={180} y={56} w={100} h={26} tint="yellow" label="P2 (old)" size={11} />
      <Box x={180} y={90} w={100} h={26} tint="pink" label="P2′ (new copy)" size={11} />
      <Box x={180} y={124} w={100} h={22} tint="yellow" label="P3" size={11} />
      <Arrow x1={100} y1={36} x2={178} y2={35} />
      <Arrow x1={100} y1={64} x2={178} y2={69} />
      <Arrow x1={100} y1={92} x2={178} y2={134} />
      <Arrow x1={360} y1={36} x2={282} y2={35} />
      <Arrow x1={360} y1={64} x2={282} y2={103} />
      <Arrow x1={360} y1={92} x2={282} y2={134} />
    </Svg>
  );
}

/* ARIES: three passes over the log */
export function AriesPasses() {
  return (
    <Svg w={540} h={160} label="ARIES analysis, redo and undo passes over the log">
      <line x1={20} y1={22} x2={520} y2={22} stroke="var(--border-strong)" strokeWidth={2} />
      <text x={20} y={14} fontSize={10.5} style={svgMuted}>older log</text>
      <text x={520} y={14} textAnchor="end" fontSize={10.5} style={svgMuted}>end of log (crash)</text>
      <line x1={260} y1={16} x2={260} y2={150} stroke="var(--dot-blue)" strokeDasharray="5 3" />
      <text x={262} y={150} fontSize={10.5} fontWeight={700} fill="var(--dot-blue)">checkpoint</text>
      <line x1={140} y1={16} x2={140} y2={150} stroke="var(--dot-orange)" strokeDasharray="5 3" />
      <text x={142} y={150} fontSize={10.5} fontWeight={700} fill="var(--dot-orange)">smallest recLSN</text>

      <line x1={260} y1={50} x2={512} y2={50} stroke="var(--dot-violet)" strokeWidth={3} markerEnd="url(#rv-arrow)" />
      <text x={512} y={44} textAnchor="end" fontSize={11.5} fontWeight={700} style={svgText}>1 · Analysis → rebuild txn & dirty-page tables</text>
      <line x1={140} y1={84} x2={512} y2={84} stroke="var(--dot-green)" strokeWidth={3} markerEnd="url(#rv-arrow)" />
      <text x={148} y={78} fontSize={11.5} fontWeight={700} style={svgText}>2 · REDO → repeat history (check PageLSN)</text>
      <line x1={512} y1={118} x2={60} y2={118} stroke="var(--dot-pink)" strokeWidth={3} markerEnd="url(#rv-arrow)" />
      <text x={505} y={112} textAnchor="end" fontSize={11.5} fontWeight={700} style={svgText}>3 · UNDO ← reverse losers, write CLRs</text>
    </Svg>
  );
}

/* Wait-for graph with a cycle */
export function WaitForGraph() {
  const node = (cx: number, cy: number, label: string) => (
    <g>
      <circle cx={cx} cy={cy} r={18} fill="var(--tint-pink)" stroke="var(--dot-pink)" strokeWidth={1.5} />
      <text x={cx} y={cy + 4} textAnchor="middle" fontSize={12} fontWeight={700} style={svgText}>{label}</text>
    </g>
  );
  return (
    <Svg w={220} h={150} label="Wait-for graph with a cycle" maxW={220}>
      {node(110, 26, 'T1')}
      {node(180, 112, 'T2')}
      {node(40, 112, 'T3')}
      <Arrow x1={122} y1={40} x2={168} y2={96} />
      <Arrow x1={160} y1={112} x2={62} y2={112} />
      <Arrow x1={50} y1={96} x2={98} y2={40} />
      <text x={110} y={144} textAnchor="middle" fontSize={11} fontWeight={700} fill="var(--bad)">cycle = deadlock</text>
    </Svg>
  );
}

export function Unit5Revision() {
  return (
    <>
      <RCard title="Failures & the two repair moves" topics={['5.1']}>
        <Chips items={['Transaction', 'System crash (RAM lost)', 'Media / disk', 'Communication', 'Catastrophic']} tint="pink" />
        <div className="mt-3">
          <Compare
            cols={[
              { title: 'UNDO', tag: 'old value', tint: 'pink', points: ['For incomplete transactions', 'Restore the before-image'] },
              { title: 'REDO', tag: 'new value', tint: 'green', points: ['For committed transactions', 'Re-apply the after-image'] },
            ]}
          />
        </div>
      </RCard>

      <RCard title="Log-based recovery & WAL" topics={['5.3']}>
        <Label>Log records</Label>
        <Chips items={[<K key="1">&lt;START T&gt;</K>, <K key="2">&lt;T, X, old, new&gt;</K>, <K key="3">&lt;COMMIT T&gt;</K>, <K key="4">&lt;ABORT T&gt;</K>, <K key="5">&lt;CHECKPOINT&gt;</K>]} />
        <Label>Write-ahead logging</Label>
        <Flow numbered tint="blue" steps={['Log record → stable storage', 'then dirty page → disk']} />
        <div className="mt-3">
          <Compare
            cols={[
              { title: 'Deferred update', tag: 'REDO only', tint: 'green', points: ['DB written after commit', 'Uncommitted txns: nothing to undo'] },
              { title: 'Immediate update', tag: 'UNDO + REDO', tint: 'yellow', points: ['DB written before commit', 'Must undo losers, redo winners'] },
            ]}
          />
        </div>
      </RCard>

      <RCard title="Checkpoints: what happens after a crash" topics={['5.3']} wide>
        <div className="grid @2xl:grid-cols-[1.5fr_1fr] gap-4 items-center">
          <CheckpointTimeline />
          <div>
            <Tiles
              cols={2}
              items={[
                { term: 'Quiescent', def: 'Pauses new transactions while checkpointing', tint: 'blue' },
                { term: 'Fuzzy', def: 'Keeps running — used by ARIES', tint: 'violet' },
              ]}
            />
            <Hook>Committed before the checkpoint → already on disk, ignore. Committed after → REDO. Still active at crash → UNDO.</Hook>
          </div>
        </div>
      </RCard>

      <RCard title="Shadow paging" topics={['5.4']}>
        <ShadowPaging />
        <Tiles
          cols={2}
          items={[
            { term: 'Commit', def: 'Atomically switch the root pointer to the current table', tint: 'green' },
            { term: 'Crash', def: 'Keep the shadow table — no log, no undo/redo', tint: 'pink' },
          ]}
        />
      </RCard>

      <RCard title="ARIES in three passes" topics={['5.5']}>
        <AriesPasses />
        <Hook>
          <B>CLRs</B> (compensation log records) make UNDO restartable if the system crashes again during recovery.
        </Hook>
      </RCard>

      <RCard title="Deadlock" topics={['5.6']} wide>
        <div className="grid @2xl:grid-cols-[auto_1fr_1.2fr] gap-4 items-start">
          <WaitForGraph />
          <div>
            <Label>All 4 needed (Coffman)</Label>
            <Tiles
              cols={2}
              items={[
                { badge: 1, term: 'Mutual exclusion', tint: 'pink' },
                { badge: 2, term: 'Hold & wait', tint: 'pink' },
                { badge: 3, term: 'No preemption', tint: 'pink' },
                { badge: 4, term: 'Circular wait', tint: 'pink' },
              ]}
            />
          </div>
          <div>
            <Label>Prevention by timestamp</Label>
            <MiniTable
              head={['', 'Older asks younger', 'Younger asks older']}
              rows={[
                ['Wait-Die', 'older waits', 'younger dies'],
                ['Wound-Wait', 'older wounds (aborts) younger', 'younger waits'],
              ]}
            />
            <p className="text-[0.82rem] mt-1.5" style={{ color: 'var(--text-secondary)' }}>
              Wait-Die is non-preemptive; Wound-Wait is preemptive. Either way, only the <B>younger</B> transaction is ever aborted.
            </p>
          </div>
        </div>
      </RCard>

      <RCard title="PL/SQL block" topics={['5.7']}>
        <Label>Block structure</Label>
        <div className="space-y-1 font-mono text-[0.82rem]">
          {[
            ['DECLARE', 'optional', 'blue'],
            ['BEGIN', 'required', 'green'],
            ['EXCEPTION', 'optional', 'blue'],
            ['END;', 'required', 'green'],
          ].map(([k, tag, tint], i) => (
            <div key={k} className="flex items-center justify-between rounded-lg px-2.5 py-1.5" style={{ backgroundColor: `var(--tint-${tint})`, marginLeft: i === 1 || i === 2 ? 12 : 0 }}>
              <span style={{ color: 'var(--ink-strong)', fontWeight: 700 }}>{k}</span>
              <span className="font-sans text-[0.72rem]" style={{ color: 'var(--text-secondary)' }}>{tag}</span>
            </div>
          ))}
        </div>
        <p className="text-[0.82rem] mt-2">
          DDL needs <K>EXECUTE IMMEDIATE</K>; DML and <K>SELECT INTO</K> run directly.
        </p>
        <Label>Loops</Label>
        <Tiles
          cols={3}
          items={[
            { term: 'LOOP … EXIT WHEN', def: 'Basic loop', tint: 'blue' },
            { term: 'WHILE c LOOP', def: 'Checks first', tint: 'green' },
            { term: 'FOR i IN 1..n', def: 'Counter auto-declared', tint: 'violet' },
          ]}
        />
      </RCard>

      <RCard title="Cursors" topics={['5.8']}>
        <Compare
          cols={[
            { title: 'Implicit', tint: 'green', points: ['Automatic', 'DML / single-row'] },
            { title: 'Explicit', tint: 'violet', points: ['Manual, multi-row'] },
          ]}
        />
        <div className="mt-2">
          <Flow numbered tint="violet" steps={['DECLARE', 'OPEN', 'FETCH', 'CLOSE']} />
        </div>
        <Label>Attributes</Label>
        <Chips tint="violet" items={['%FOUND', '%NOTFOUND', '%ROWCOUNT', '%ISOPEN']} />
      </RCard>

      <RCard title="Procedure vs function" topics={['5.9']}>
        <MiniTable
          head={['', 'Procedure', 'Function']}
          rows={[
            ['Returns', 'via OUT params', 'mandatory RETURN'],
            ['In SELECT?', 'No', 'Yes'],
          ]}
        />
        <Label>Parameter modes</Label>
        <Chips tint="blue" items={['IN (default)', 'OUT', 'IN OUT']} />
        <Hook>Function must RETURN one value and can sit inside SELECT; a procedure can't.</Hook>
      </RCard>

      <RCard title="Triggers" topics={['5.10']}>
        <Flow tint="yellow" steps={['INSERT / UPDATE / DELETE', 'BEFORE / AFTER', <>FOR EACH ROW → <K>:OLD</K> <K>:NEW</K></>]} />
        <Hook>Fires automatically — Event, (Condition), Action. Never called directly.</Hook>
      </RCard>

      <RCard title="Indexing" topics={['5.11']}>
        <MiniTable
          head={['Index', 'Use when']}
          rows={[
            ['B-Tree', 'Default; high-cardinality columns'],
            ['Bitmap', 'Low-cardinality columns (e.g. gender)'],
            ['Unique', 'Backs PRIMARY KEY / UNIQUE'],
            ['Composite', 'Queries filter on several columns'],
          ]}
        />
        <Hook>Indexes speed up SELECT but slightly slow down INSERT / UPDATE / DELETE.</Hook>
      </RCard>

      <RCard title="Case study: Azure SQL" topics={['5.12']}>
        <Label>Deployment models</Label>
        <Tiles
          cols={3}
          items={[
            { term: 'SQL Database', def: 'PaaS', tint: 'blue' },
            { term: 'Managed Instance', def: 'PaaS · lift-and-shift', tint: 'blue' },
            { term: 'SQL Server on VMs', def: 'IaaS', tint: 'peach' },
          ]}
        />
        <Label>Service tiers</Label>
        <Tiles
          cols={3}
          items={[
            { term: 'General Purpose', def: 'Compute & storage split', tint: 'green' },
            { term: 'Business Critical', def: '4-node Always On · RPO = 0', tint: 'violet' },
            { term: 'Hyperscale', def: '128 TB · 4 decoupled layers', tint: 'yellow' },
          ]}
        />
        <Label>Key features</Label>
        <Chips items={['ADR: O(1) rollback via PVS', 'RCSI', 'Query Store auto-tuning', 'PITR 7–35 days', 'TDE · Always Encrypted · Defender']} />
      </RCard>
    </>
  );
}
