import { B, Chips, Compare, Flow, Hook, K, Label, MiniTable, Nested, RCard, Svg, Tex, Tiles, svgMuted, svgText } from './Visuals';

/* A tiny relation annotated with degree / cardinality */
export function RelationAnatomy() {
  const cols = ['roll', 'name', 'dept'];
  const rows = [
    ['101', 'Asha', 'CSE'],
    ['102', 'Ravi', 'IT'],
    ['103', 'Meera', 'CSE'],
  ];
  const x0 = 60;
  const y0 = 40;
  const cw = 90;
  const rh = 28;
  return (
    <Svg w={470} h={210} label="Relation anatomy: tuples, attributes, degree and cardinality">
      {/* degree brace */}
      <line x1={x0} y1={18} x2={x0 + cw * 3} y2={18} stroke="var(--dot-violet)" strokeWidth={1.6} />
      <line x1={x0} y1={12} x2={x0} y2={24} stroke="var(--dot-violet)" strokeWidth={1.6} />
      <line x1={x0 + cw * 3} y1={12} x2={x0 + cw * 3} y2={24} stroke="var(--dot-violet)" strokeWidth={1.6} />
      <text x={x0 + cw * 1.5} y={12} textAnchor="middle" fontSize={11} fontWeight={700} fill="var(--dot-violet)">degree = 3 (columns)</text>

      {cols.map((c, i) => (
        <g key={c}>
          <rect x={x0 + i * cw} y={y0} width={cw} height={rh} fill="var(--tint-violet)" stroke="var(--border-strong)" />
          <text x={x0 + i * cw + cw / 2} y={y0 + 18} textAnchor="middle" fontSize={12} fontWeight={700} style={svgText}>{c}</text>
        </g>
      ))}
      {rows.map((r, ri) =>
        r.map((v, ci) => (
          <g key={`${ri}-${ci}`}>
            <rect
              x={x0 + ci * cw}
              y={y0 + rh * (ri + 1)}
              width={cw}
              height={rh}
              fill={ri === 1 ? 'var(--tint-yellow)' : 'var(--bg-surface)'}
              stroke="var(--border-strong)"
            />
            <text x={x0 + ci * cw + cw / 2} y={y0 + rh * (ri + 1) + 18} textAnchor="middle" fontSize={12} style={svgText}>{v}</text>
          </g>
        ))
      )}
      {/* cardinality brace */}
      <line x1={x0 + cw * 3 + 14} y1={y0 + rh} x2={x0 + cw * 3 + 14} y2={y0 + rh * 4} stroke="var(--dot-green)" strokeWidth={1.6} />
      <text x={x0 + cw * 3 + 22} y={y0 + rh * 2.4} fontSize={11} fontWeight={700} fill="var(--dot-green)">cardinality</text>
      <text x={x0 + cw * 3 + 22} y={y0 + rh * 2.4 + 14} fontSize={11} fill="var(--dot-green)">= 3 (rows)</text>

      <text x={x0 - 8} y={y0 + rh * 2 + 18} textAnchor="end" fontSize={11} fontWeight={600} fill="var(--dot-yellow)">tuple →</text>
      <text x={x0 - 8} y={y0 + 18} textAnchor="end" fontSize={11} fontWeight={600} fill="var(--dot-violet)">attributes →</text>
      <text x={x0 + cw * 1.5} y={y0 + rh * 4 + 24} textAnchor="middle" fontSize={11} style={svgMuted}>the whole table = a relation</text>
    </Svg>
  );
}

/* σ picks rows, π picks columns */
export function SelectProject() {
  const grid = (x: number, pick: (r: number, c: number) => boolean, title: string, sub: string) => (
    <g>
      <text x={x + 60} y={14} textAnchor="middle" fontSize={12.5} fontWeight={700} style={svgText}>{title}</text>
      {Array.from({ length: 4 }).map((_, r) =>
        Array.from({ length: 4 }).map((__, c) => (
          <rect
            key={`${r}${c}`}
            x={x + c * 30}
            y={24 + r * 20}
            width={30}
            height={20}
            fill={pick(r, c) ? 'var(--tint-violet)' : 'var(--bg-surface)'}
            stroke={pick(r, c) ? 'var(--dot-violet)' : 'var(--border-color)'}
          />
        ))
      )}
      <text x={x + 60} y={124} textAnchor="middle" fontSize={10.5} style={svgMuted}>{sub}</text>
    </g>
  );
  return (
    <Svg w={330} h={132} label="Selection picks rows, projection picks columns" maxW={330}>
      {grid(10, (r) => r === 1 || r === 3, 'σ  SELECT', 'keeps matching rows')}
      {grid(190, (_r, c) => c === 0 || c === 2, 'π  PROJECT', 'keeps chosen columns')}
    </Svg>
  );
}

/* Venn diagrams for set operations */
export function Venns() {
  const venn = (x: number, label: string, mode: 'union' | 'inter' | 'minus', id: string) => (
    <g>
      <defs>
        <clipPath id={`${id}-a`}>
          <circle cx={x + 36} cy={50} r={30} />
        </clipPath>
        <mask id={`${id}-m`}>
          <rect x={x} y={0} width={110} height={100} fill="white" />
          <circle cx={x + 70} cy={50} r={30} fill="black" />
        </mask>
      </defs>
      {mode === 'union' && (
        <>
          <circle cx={x + 36} cy={50} r={30} fill="var(--tint-violet)" />
          <circle cx={x + 70} cy={50} r={30} fill="var(--tint-violet)" />
        </>
      )}
      {mode === 'inter' && <circle cx={x + 70} cy={50} r={30} fill="var(--dot-violet)" clipPath={`url(#${id}-a)`} opacity={0.55} />}
      {mode === 'minus' && <circle cx={x + 36} cy={50} r={30} fill="var(--dot-violet)" mask={`url(#${id}-m)`} opacity={0.55} />}
      <circle cx={x + 36} cy={50} r={30} fill="none" stroke="var(--ink-strong)" strokeWidth={1.3} />
      <circle cx={x + 70} cy={50} r={30} fill="none" stroke="var(--ink-strong)" strokeWidth={1.3} />
      <text x={x + 22} y={54} fontSize={11} fontWeight={700} style={svgText}>A</text>
      <text x={x + 78} y={54} fontSize={11} fontWeight={700} style={svgText}>B</text>
      <text x={x + 53} y={98} textAnchor="middle" fontSize={11.5} fontWeight={700} style={svgText}>{label}</text>
    </g>
  );
  return (
    <Svg w={360} h={104} label="UNION, INTERSECT and MINUS as Venn diagrams" maxW={360}>
      {venn(0, 'UNION', 'union', 'vu')}
      {venn(122, 'INTERSECT', 'inter', 'vi')}
      {venn(244, 'MINUS / EXCEPT', 'minus', 'vm')}
    </Svg>
  );
}

export function Unit2Revision() {
  return (
    <>
      <RCard title="Relation vocabulary" topics={['2.1']}>
        <RelationAnatomy />
      </RCard>

      <RCard title="Keys — from widest to narrowest" topics={['2.2']}>
        <Nested
          layers={[
            { label: 'Super key', note: 'any set that uniquely identifies a row', tint: 'blue' },
            { label: 'Candidate key', note: 'a minimal super key', tint: 'violet' },
            { label: 'Primary key', note: 'the CK you choose · UNIQUE + NOT NULL', tint: 'green' },
          ]}
        />
        <Tiles
          cols={2}
          items={[
            { term: 'Alternate key', def: 'Candidate keys not chosen as PK' },
            { term: 'Composite key', def: '2+ attributes together' },
            { term: 'Foreign key', def: 'Refers to the PK of a parent table' },
            { term: 'Unique key', def: <>No duplicates, but <B>allows NULL</B></> },
          ]}
        />
      </RCard>

      <RCard title="Codd's 13 rules (0–12)" topics={['2.1']} wide>
        <Tiles
          cols={4}
          items={[
            { badge: 0, term: 'Foundation', def: 'Managed fully via relational features' },
            { badge: 1, term: 'Information', def: 'All data as values in cells' },
            { badge: 2, term: 'Guaranteed access', def: 'Table + PK + attribute' },
            { badge: 3, term: 'Systematic NULLs', def: 'Uniform missing-value handling' },
            { badge: 4, term: 'Online catalog', def: 'Metadata stored as tables' },
            { badge: 5, term: 'Data sublanguage', def: 'One powerful language (SQL)' },
            { badge: 6, term: 'View updation', def: 'Updatable views can be updated' },
            { badge: 7, term: 'Set-level ops', def: 'Insert / update / delete sets' },
            { badge: 8, term: 'Physical indep.', def: 'Storage changes hidden', tint: 'violet' },
            { badge: 9, term: 'Logical indep.', def: 'Schema changes hidden', tint: 'violet' },
            { badge: 10, term: 'Integrity indep.', def: 'Constraints in catalog', tint: 'violet' },
            { badge: 11, term: 'Distribution indep.', def: 'Location hidden', tint: 'violet' },
            { badge: 12, term: 'Non-subversion', def: 'No bypassing via low-level access' },
          ]}
        />
      </RCard>

      <RCard title="Integrity constraints" topics={['2.3']}>
        <Tiles
          cols={2}
          items={[
            { term: 'Entity integrity', def: 'PK can never be NULL', tint: 'green' },
            { term: 'Referential integrity', def: 'FK matches a parent PK, or is NULL', tint: 'blue' },
            { term: 'Key constraints', def: <><K>PRIMARY KEY</K>, <K>UNIQUE</K></>, tint: 'violet' },
            { term: 'Domain constraints', def: <><K>datatype</K> <K>NOT NULL</K> <K>CHECK</K> <K>DEFAULT</K></>, tint: 'yellow' },
          ]}
        />
        <Label>When a referenced parent row is deleted</Label>
        <Chips items={['NO ACTION — block it', 'CASCADE — delete children', 'SET NULL — clear the FK']} tint="blue" />
      </RCard>

      <RCard title="Relational algebra" topics={['2.4', '2.5', '2.6']}>
        <SelectProject />
        <MiniTable
          head={['Operator', 'Symbol', 'Result']}
          rows={[
            ['Cross product', <Tex>{'R \\times S'}</Tex>, <>rows <Tex>{'m \\times n'}</Tex>, degree <Tex>{'p + q'}</Tex></>],
            ['Join', <Tex>{'R \\bowtie S'}</Tex>, 'Theta, Equi, Natural'],
            ['Division', <Tex>{'R \\div S'}</Tex>, '“for ALL …” queries'],
            ['Outer joins', '⟕ ⟖ ⟗', 'Left / Right / Full, pad with NULL'],
          ]}
        />
        <Hook>π removes duplicate rows — it returns a set.</Hook>
      </RCard>

      <RCard title="SQL command families" topics={['2.7']}>
        <Tiles
          cols={2}
          items={[
            { term: 'DDL', def: 'CREATE · ALTER · DROP · TRUNCATE', tint: 'blue' },
            { term: 'DML', def: 'INSERT · UPDATE · DELETE', tint: 'green' },
            { term: 'DQL', def: 'SELECT', tint: 'violet' },
            { term: 'DCL', def: 'GRANT · REVOKE', tint: 'yellow' },
            { term: 'TCL', def: 'COMMIT · ROLLBACK · SAVEPOINT', tint: 'pink' },
          ]}
        />
      </RCard>

      <RCard title="How SQL actually runs a query" topics={['2.8']} wide>
        <Flow numbered tint="violet" steps={['FROM', 'JOIN', 'WHERE', 'GROUP BY', 'HAVING', 'SELECT', 'DISTINCT', 'ORDER BY', 'LIMIT']} />
        <div className="mt-3">
          <Compare
            cols={[
              { title: 'WHERE', tag: 'before grouping', tint: 'blue', points: ['Filters rows', 'No aggregates allowed'] },
              { title: 'HAVING', tag: 'after GROUP BY', tint: 'pink', points: ['Filters groups', <>Can use <K>COUNT()</K>, <K>SUM()</K>…</>] },
            ]}
          />
        </div>
      </RCard>

      <RCard title="Aggregates & set operations" topics={['2.8', '2.9']}>
        <Chips items={[<><K>COUNT(*)</K> counts NULL rows</>, <><K>COUNT(col)</K> skips NULLs</>, 'SUM', 'AVG', 'MAX', 'MIN']} tint="green" />
        <div className="mt-3">
          <Venns />
        </div>
        <Hook>
          <K>UNION</K> removes duplicates; <K>UNION ALL</K> keeps them.
        </Hook>
      </RCard>

      <RCard title="Subqueries & views" topics={['2.10']}>
        <Tiles
          cols={2}
          items={[
            { term: 'Single-row', def: <><K>=</K> <K>&gt;</K> <K>&lt;</K></>, tint: 'blue' },
            { term: 'Multi-row', def: <><K>IN</K> <K>NOT IN</K> <K>ANY</K> <K>ALL</K></>, tint: 'violet' },
            { term: 'Correlated', def: 'Inner query references the outer query', tint: 'yellow' },
            { term: 'Existence', def: <><K>EXISTS</K> / <K>NOT EXISTS</K></>, tint: 'green' },
          ]}
        />
        <Label>Views</Label>
        <p>
          A <B>virtual table</B> built from a stored <K>SELECT</K> — for security, simplicity and reuse. <K>DROP VIEW</K> keeps the base data.
        </p>
      </RCard>
    </>
  );
}
