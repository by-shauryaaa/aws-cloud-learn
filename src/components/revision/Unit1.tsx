import { Arrow, B, Box, Chips, Compare, Flow, Hook, K, Label, MiniTable, RCard, Svg, Tiles, svgMuted, svgText } from './Visuals';

/* 1 / 2 / 3-tier architecture */
export function TierDiagram() {
  return (
    <Svg w={560} h={230} label="1-tier, 2-tier and 3-tier architecture">
      {/* column titles */}
      <text x={90} y={16} textAnchor="middle" fontSize={13} fontWeight={700} style={svgText}>1-Tier</text>
      <text x={280} y={16} textAnchor="middle" fontSize={13} fontWeight={700} style={svgText}>2-Tier</text>
      <text x={470} y={16} textAnchor="middle" fontSize={13} fontWeight={700} style={svgText}>3-Tier</text>

      {/* 1-tier: one machine */}
      <rect x={20} y={30} width={140} height={150} rx={12} fill="none" stroke="var(--border-strong)" strokeDasharray="5 4" />
      <text x={90} y={48} textAnchor="middle" fontSize={10.5} style={svgMuted}>one machine</text>
      <Box x={40} y={60} w={100} h={38} tint="blue" label="User / App" />
      <Arrow x1={90} y1={98} x2={90} y2={124} />
      <Box x={40} y={126} w={100} h={38} tint="green" label="Database" />

      {/* 2-tier */}
      <Box x={225} y={40} w={110} h={38} tint="blue" label="Client" />
      <Arrow x1={280} y1={78} x2={280} y2={140} label="ODBC / JDBC" />
      <Box x={225} y={142} w={110} h={38} tint="green" label="DB server" />

      {/* 3-tier */}
      <Box x={415} y={30} w={110} h={36} tint="blue" label="Client" sub="browser" />
      <Arrow x1={470} y1={66} x2={470} y2={88} />
      <Box x={415} y={90} w={110} h={36} tint="violet" label="App server" sub="business logic" />
      <Arrow x1={470} y1={126} x2={470} y2={148} />
      <Box x={415} y={150} w={110} h={36} tint="green" label="DB server" />

      <text x={90} y={210} textAnchor="middle" fontSize={11} style={svgMuted}>local dev</text>
      <text x={280} y={210} textAnchor="middle" fontSize={11} style={svgMuted}>client talks to DB directly</text>
      <text x={470} y={210} textAnchor="middle" fontSize={11} style={svgMuted}>web apps · best security & scale</text>
    </Svg>
  );
}

/* 3-schema architecture with the two independence boundaries */
export function ThreeSchema() {
  return (
    <Svg w={560} h={250} label="Three-level ANSI-SPARC architecture">
      <Box x={40} y={10} w={120} h={40} tint="blue" label="View 1" />
      <Box x={180} y={10} w={120} h={40} tint="blue" label="View 2" />
      <Box x={320} y={10} w={120} h={40} tint="blue" label="View n" />
      <text x={455} y={35} fontSize={11.5} fontWeight={600} style={svgText}>External</text>

      <line x1={20} y1={72} x2={445} y2={72} stroke="var(--dot-orange)" strokeWidth={1.4} strokeDasharray="6 4" />
      <text x={455} y={70} fontSize={10.5} fontWeight={600} fill="var(--dot-orange)">logical</text>
      <text x={455} y={83} fontSize={10.5} fill="var(--dot-orange)">independence</text>
      <Arrow x1={100} y1={52} x2={150} y2={100} />
      <Arrow x1={240} y1={52} x2={240} y2={100} />
      <Arrow x1={380} y1={52} x2={330} y2={100} />

      <Box x={80} y={102} w={320} h={44} tint="violet" label="Conceptual (logical) schema" sub="WHAT data is stored + relationships" />
      <text x={455} y={128} fontSize={11.5} fontWeight={600} style={svgText}>Conceptual</text>

      <line x1={20} y1={163} x2={445} y2={163} stroke="var(--dot-orange)" strokeWidth={1.4} strokeDasharray="6 4" />
      <text x={455} y={161} fontSize={10.5} fontWeight={600} fill="var(--dot-orange)">physical</text>
      <text x={455} y={174} fontSize={10.5} fill="var(--dot-orange)">independence</text>
      <Arrow x1={240} y1={146} x2={240} y2={186} />

      <Box x={80} y={188} w={320} h={44} tint="green" label="Internal (physical) schema" sub="HOW it is stored: files, indexes" />
      <text x={455} y={214} fontSize={11.5} fontWeight={600} style={svgText}>Internal</text>
    </Svg>
  );
}

/* ER notation legend */
export function ErLegend() {
  const item = (x: number, y: number, shape: React.ReactNode, label: string, note: string) => (
    <g>
      {shape}
      <text x={x + 92} y={y + 14} fontSize={12} fontWeight={600} style={svgText}>{label}</text>
      <text x={x + 92} y={y + 29} fontSize={10.5} style={svgMuted}>{note}</text>
    </g>
  );
  const stroke = 'var(--ink-strong)';
  const fill = 'var(--bg-surface)';
  return (
    <Svg w={560} h={292} label="ER diagram notation legend">
      {item(0, 4, <rect x={8} y={6} width={70} height={28} fill={fill} stroke={stroke} strokeWidth={1.5} />, 'Strong entity', 'has its own PK')}
      {item(0, 52, <g><rect x={6} y={52} width={74} height={32} fill={fill} stroke={stroke} strokeWidth={1.5} /><rect x={10} y={56} width={66} height={24} fill="none" stroke={stroke} strokeWidth={1.2} /></g>, 'Weak entity', 'owner PK + partial key')}
      {item(0, 100, <polygon points="43,100 78,118 43,136 8,118" fill={fill} stroke={stroke} strokeWidth={1.5} />, 'Relationship', 'diamond')}
      {item(0, 148, <g><polygon points="43,146 80,166 43,186 6,166" fill={fill} stroke={stroke} strokeWidth={1.5} /><polygon points="43,152 70,166 43,180 16,166" fill="none" stroke={stroke} strokeWidth={1.2} /></g>, 'Identifying rel.', 'links weak entity to owner')}
      {item(0, 200, <g><line x1={6} y1={210} x2={80} y2={210} stroke={stroke} strokeWidth={1.4} /><line x1={6} y1={215} x2={80} y2={215} stroke={stroke} strokeWidth={1.4} /></g>, 'Total participation', 'double line — every entity takes part')}
      {item(0, 244, <line x1={6} y1={258} x2={80} y2={258} stroke={stroke} strokeWidth={1.4} />, 'Partial participation', 'single line — some may not')}

      {item(290, 4, <ellipse cx={333} cy={20} rx={36} ry={14} fill={fill} stroke={stroke} strokeWidth={1.5} />, 'Simple attribute', 'oval')}
      {item(290, 52, <g><ellipse cx={333} cy={68} rx={36} ry={14} fill={fill} stroke={stroke} strokeWidth={1.5} /><line x1={316} y1={74} x2={350} y2={74} stroke={stroke} strokeWidth={1.2} /><text x={333} y={72} textAnchor="middle" fontSize={10} style={svgText}>id</text></g>, 'Key attribute', 'underlined')}
      {item(290, 100, <g><ellipse cx={333} cy={116} rx={36} ry={14} fill={fill} stroke={stroke} strokeWidth={1.5} /><ellipse cx={333} cy={116} rx={31} ry={10} fill="none" stroke={stroke} strokeWidth={1.2} /></g>, 'Multivalued', 'double oval → own table')}
      {item(290, 148, <ellipse cx={333} cy={164} rx={36} ry={14} fill={fill} stroke={stroke} strokeWidth={1.5} strokeDasharray="5 3" />, 'Derived', 'dashed (age from DOB)')}
      {item(290, 196, <g><ellipse cx={333} cy={205} rx={30} ry={11} fill={fill} stroke={stroke} strokeWidth={1.5} /><ellipse cx={310} cy={234} rx={18} ry={8} fill={fill} stroke={stroke} strokeWidth={1.1} /><ellipse cx={356} cy={234} rx={18} ry={8} fill={fill} stroke={stroke} strokeWidth={1.1} /><line x1={320} y1={214} x2={312} y2={226} stroke={stroke} /><line x1={346} y1={214} x2={354} y2={226} stroke={stroke} /></g>, 'Composite', 'oval with sub-ovals')}
    </Svg>
  );
}

/* Generalization / specialization */
export function IsaDiagram() {
  return (
    <Svg w={460} h={190} label="Generalization and specialization with ISA">
      <Box x={170} y={10} w={120} h={36} tint="green" label="Vehicle" />
      <polygon points="230,62 262,104 198,104" fill="var(--bg-surface)" stroke="var(--ink-strong)" strokeWidth={1.4} />
      <text x={230} y={96} textAnchor="middle" fontSize={11} fontWeight={700} style={svgText}>ISA</text>
      <line x1={230} y1={46} x2={230} y2={62} stroke="var(--ink-strong)" strokeWidth={1.4} />
      <line x1={214} y1={104} x2={130} y2={138} stroke="var(--ink-strong)" strokeWidth={1.4} />
      <line x1={246} y1={104} x2={330} y2={138} stroke="var(--ink-strong)" strokeWidth={1.4} />
      <Box x={70} y={138} w={120} h={36} tint="blue" label="Car" />
      <Box x={270} y={138} w={120} h={36} tint="blue" label="Bus" />

      <Arrow x1={28} y1={160} x2={28} y2={30} />
      <text x={36} y={100} fontSize={11} fontWeight={600} style={svgText}>Generalization</text>
      <text x={36} y={114} fontSize={10.5} style={svgMuted}>bottom-up</text>
      <Arrow x1={432} y1={30} x2={432} y2={160} />
      <text x={424} y={92} textAnchor="end" fontSize={11} fontWeight={600} style={svgText}>Specialization</text>
      <text x={424} y={106} textAnchor="end" fontSize={10.5} style={svgMuted}>top-down</text>
    </Svg>
  );
}

export function Unit1Revision() {
  return (
    <>
      <RCard title="Data, information & data types" topics={['1.1']}>
        <Flow steps={['Data · raw facts', 'process', 'Information · meaningful']} tint="green" />
        <Label>Three kinds of data</Label>
        <Compare
          cols={[
            { title: 'Structured', tint: 'green', points: ['Tables / SQL', 'Fixed schema'] },
            { title: 'Semi-structured', tint: 'yellow', points: ['JSON, XML', 'Flexible schema'] },
            { title: 'Unstructured', tint: 'pink', points: ['Images, audio, PDFs', 'No schema'] },
          ]}
        />
      </RCard>

      <RCard title="Why a DBMS beats a file system" topics={['1.1']}>
        <MiniTable
          head={['', 'File system', 'DBMS']}
          rows={[
            ['Redundancy', 'High', 'Reduced'],
            ['Consistency', 'Copies drift apart', 'Improved'],
            ['Integrity & security', 'Per program', 'Enforced centrally'],
            ['Concurrency', 'Unsafe', 'Safe (ACID)'],
            ['Querying', 'Custom code', 'SQL'],
            ['Backup / recovery', 'Manual', 'Automated'],
          ]}
        />
      </RCard>

      <RCard title="5 components of a DBMS" topics={['1.5']}>
        <Tiles
          cols={2}
          items={[
            { badge: 1, term: 'Hardware', def: 'Disks, RAM, I/O', tint: 'green' },
            { badge: 2, term: 'Software', def: 'The DBMS itself', tint: 'green' },
            { badge: 3, term: 'Data', def: 'User data + metadata', tint: 'green' },
            { badge: 4, term: 'Procedures', def: 'Rules to run & manage it', tint: 'green' },
            { badge: 5, term: 'Access language', def: 'e.g. SQL', tint: 'green' },
          ]}
        />
        <Hook>
          <B>Metadata</B> = data about data (sizes, types, constraints) — it lives in the data dictionary.
        </Hook>
      </RCard>

      <RCard title="Schema vs instance" topics={['1.3']}>
        <Compare
          cols={[
            { title: 'Schema', tag: 'blueprint', tint: 'violet', points: ['Design of the database', 'Rarely changes', <>e.g. <K>Student(id, name)</K></>] },
            { title: 'Instance', tag: 'snapshot', tint: 'blue', points: ['Data at this moment', 'Changes constantly', 'e.g. the 500 rows today'] },
          ]}
        />
      </RCard>

      <RCard title="1 / 2 / 3-tier architecture" topics={['1.2']} wide>
        <TierDiagram />
      </RCard>

      <RCard title="3-level (3-schema) architecture & data independence" topics={['1.2', '1.4']} wide>
        <div className="grid @2xl:grid-cols-[1.4fr_1fr] gap-4 items-center">
          <ThreeSchema />
          <Compare
            cols={[
              { title: 'Physical independence', tag: 'easy', tint: 'green', points: ['Change internal schema', 'Conceptual unaffected', 'e.g. new index, hashing, storage'] },
              { title: 'Logical independence', tag: 'hard', tint: 'pink', points: ['Change conceptual schema', 'Views / apps unaffected', 'e.g. add or split attributes'] },
            ]}
          />
        </div>
      </RCard>

      <RCard title="Overall DBMS structure" topics={['1.5']} wide>
        <div className="grid @lg:grid-cols-3 gap-2">
          <div className="rounded-xl p-2.5" style={{ backgroundColor: 'var(--tint-blue)' }}>
            <div className="ui-eyebrow mb-1.5">DBA</div>
            <Flow steps={['DDL compiler', 'Data dictionary']} tint="blue" />
          </div>
          <div className="rounded-xl p-2.5" style={{ backgroundColor: 'var(--tint-blue)' }}>
            <div className="ui-eyebrow mb-1.5">Users · Query processor</div>
            <Flow steps={['Parse', 'Validate', 'Optimize', 'Execute']} tint="blue" />
          </div>
          <div className="rounded-xl p-2.5" style={{ backgroundColor: 'var(--tint-blue)' }}>
            <div className="ui-eyebrow mb-1.5">Application programs</div>
            <Flow steps={['DML compiler']} tint="blue" />
          </div>
        </div>
        <div className="text-center my-1" style={{ color: 'var(--text-muted)' }} aria-hidden="true">↓</div>
        <div className="rounded-xl p-2.5" style={{ backgroundColor: 'var(--tint-violet)' }}>
          <div className="ui-eyebrow mb-1.5">Database manager</div>
          <Chips items={['Authorization', 'Query optimizer', 'Integrity checker', 'Command processor']} />
        </div>
        <div className="text-center my-1" style={{ color: 'var(--text-muted)' }} aria-hidden="true">↓</div>
        <div className="rounded-xl p-2.5" style={{ backgroundColor: 'var(--tint-green)' }}>
          <div className="ui-eyebrow mb-1.5">Data manager</div>
          <Chips items={['Transaction manager', 'Scheduler', 'Buffer manager', 'Recovery manager']} />
        </div>
        <div className="text-center my-1" style={{ color: 'var(--text-muted)' }} aria-hidden="true">↓</div>
        <div className="rounded-xl p-2 text-center font-semibold text-sm" style={{ backgroundColor: 'var(--bg-surface-alt)', color: 'var(--ink-strong)' }}>
          Disk storage
        </div>
      </RCard>

      <RCard title="ER notation at a glance" topics={['1.6', '1.7']} wide>
        <div className="grid @2xl:grid-cols-[1.5fr_1fr] gap-4">
          <ErLegend />
          <div>
            <Label>Mapping cardinalities</Label>
            <Tiles
              cols={2}
              items={[
                { term: '1 : 1', def: 'Person — Passport', tint: 'green' },
                { term: '1 : M', def: 'Dept — Employees', tint: 'blue' },
                { term: 'M : 1', def: 'Employees — Dept', tint: 'violet' },
                { term: 'M : N', def: 'Students — Courses', tint: 'pink' },
              ]}
            />
            <Hook>
              A weak entity always has <B>total participation</B> (double line) in its identifying relationship.
            </Hook>
          </div>
        </div>
      </RCard>

      <RCard title="Extended ER (EER)" topics={['1.8']}>
        <IsaDiagram />
        <Tiles
          cols={2}
          items={[
            { term: 'Inheritance', def: 'Subclasses inherit attributes, relationships and participation', tint: 'green' },
            { term: 'Aggregation', def: 'Box around a relationship so it can relate to another entity', tint: 'yellow' },
          ]}
        />
      </RCard>

      <RCard title="ER → tables: quick count" topics={['1.9']}>
        <MiniTable
          head={['ER construct', 'Tables', 'Rule']}
          rows={[
            ['Strong entity', '1', 'Its own table'],
            ['Composite attr.', '0', 'Flatten into columns'],
            ['Multivalued attr.', '+1', 'Separate table'],
            ['Weak entity', '1', 'Owner PK + partial key'],
            ['1:1 · 1:M · M:1', '2', 'Merge rel. into the “many” side'],
            ['M:N', '3', 'Separate relationship table'],
          ]}
        />
      </RCard>

      <RCard title="Use cases: Banking & NHL" topics={['1.10']} wide>
        <Label>Any ER question in 5 moves</Label>
        <Flow numbered tint="green" steps={['Nouns → entities', 'Key + 2–3 attributes', 'Verbs → relationships + 1/N/M', 'Total = double line, add a weak entity', 'Write 2–3 assumptions']} />
        <div className="grid @2xl:grid-cols-2 gap-4 mt-3">
          <div>
            <Label>Banking</Label>
            <MiniTable
              head={['Relationship', 'Ratio']}
              rows={[
                ['Customer – Depositor – Account', 'M:N'],
                ['Customer – Borrower – Loan', 'M:N'],
                ['Account / Loan – Branch', 'N:1'],
                ['Loan – Payment (weak)', '1:N'],
              ]}
            />
          </div>
          <div>
            <Label>National Hockey League</Label>
            <MiniTable
              head={['Relationship', 'Ratio']}
              rows={[
                ['Team – Player (total)', '1:N'],
                ['Team – Coach', '1:1'],
                ['Team – Game (home / visitor roles)', '1:N ×2'],
                ['Player – Game (goals)', 'M:N'],
              ]}
            />
          </div>
        </div>
        <Hook>M:N becomes its own table (Depositor, Borrower, Plays_In); weak Payment takes Loan_No into its key.</Hook>
      </RCard>
    </>
  );
}
