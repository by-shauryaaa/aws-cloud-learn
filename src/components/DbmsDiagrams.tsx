import React from 'react';

interface DiagramWrapperProps {
  title: string;
  caption?: string;
  children: React.ReactNode;
}

function DiagramCard({ title, caption, children }: DiagramWrapperProps) {
  return (
    <figure
      className="my-5 rounded-lg border overflow-hidden not-prose"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-color)',
      }}
    >
      <div
        className="px-3.5 py-2 border-b flex items-center justify-between gap-2"
        style={{
          backgroundColor: 'var(--bg-surface-alt)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <span
          className="text-[11px] font-bold uppercase tracking-wider font-mono"
          style={{ color: 'var(--text-secondary)' }}
        >
          {title}
        </span>
        <span
          className="text-[10px] font-mono px-1.5 py-0.5 rounded border"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--text-muted)',
          }}
        >
          SVG Diagram
        </span>
      </div>
      <div className="p-3 sm:p-5 overflow-x-auto flex justify-center">{children}</div>
      {caption && (
        <figcaption
          className="px-4 py-2 border-t text-[11px] text-center"
          style={{
            borderColor: 'var(--border-subtle)',
            color: 'var(--text-muted)',
          }}
        >
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

const FONT = "Inter, system-ui, -apple-system, sans-serif";
const MONO = "'JetBrains Mono', ui-monospace, monospace";

function AnsiSparcSvg() {
  return (
    <DiagramCard
      title="Three-Level ANSI-SPARC Architecture"
      caption="Separates user views from logical design and physical disk storage using two mappings"
    >
      <svg viewBox="0 0 760 405" className="w-full max-w-[740px] h-auto" fontFamily={FONT}>
        <defs>
          <marker id="arr-dbms" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-secondary)" />
          </marker>
        </defs>

        {/* External Level */}
        {[
          { x: 20, label: 'External View 1', sub: 'Student Portal' },
          { x: 210, label: 'External View 2', sub: 'Faculty Portal' },
          { x: 400, label: 'External View N', sub: 'Admin Report' },
        ].map((v) => (
          <g key={v.label}>
            <rect
              x={v.x}
              y={18}
              width={165}
              height={58}
              rx={7}
              fill="var(--accent-soft)"
              stroke="var(--accent)"
              strokeWidth={1.6}
            />
            <text x={v.x + 82.5} y={42} textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ink-strong)">
              {v.label}
            </text>
            <text x={v.x + 82.5} y={61} textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
              {v.sub}
            </text>
          </g>
        ))}
        <text x={600} y={42} fontSize="11.5" fontWeight="700" fill="var(--accent-text)">
          External (View) Level
        </text>
        <text x={600} y={59} fontSize="10.5" fill="var(--text-muted)">
          Highest · User-specific
        </text>

        {/* Connections to Conceptual */}
        <path d="M 102 76 L 102 104 L 292 104 L 292 134" fill="none" stroke="var(--text-secondary)" strokeWidth={1.5} markerEnd="url(#arr-dbms)" />
        <line x1={292} y1={76} x2={292} y2={134} stroke="var(--text-secondary)" strokeWidth={1.5} markerEnd="url(#arr-dbms)" />
        <path d="M 482 76 L 482 104 L 292 104" fill="none" stroke="var(--text-secondary)" strokeWidth={1.5} />
        <rect x={306} y={91} width={186} height={22} rx={4} fill="var(--bg-surface-alt)" stroke="var(--border-subtle)" />
        <text x={399} y={106} textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text-secondary)" fontFamily={MONO}>
          External / Conceptual Mapping
        </text>

        {/* Conceptual Schema */}
        <rect
          x={20}
          y={138}
          width={545}
          height={72}
          rx={8}
          fill="var(--bg-surface-alt)"
          stroke="var(--text-primary)"
          strokeWidth={1.6}
        />
        <text x={292.5} y={166} textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--ink-strong)">
          Conceptual (Logical) Schema
        </text>
        <text x={292.5} y={189} textAnchor="middle" fontSize="11.5" fill="var(--text-secondary)">
          Describes WHAT data is stored: tables, attributes, data types, relationships &amp; constraints
        </text>
        <text x={600} y={168} fontSize="11.5" fontWeight="700" fill="var(--ink-strong)">
          Logical Level
        </text>
        <text x={600} y={186} fontSize="10.5" fill="var(--text-muted)">
          Logical Data Independence
        </text>

        {/* Mapping arrow */}
        <line x1={292} y1={210} x2={292} y2={256} stroke="var(--text-secondary)" strokeWidth={1.5} markerEnd="url(#arr-dbms)" />
        <rect x={306} y={221} width={186} height={22} rx={4} fill="var(--bg-surface-alt)" stroke="var(--border-subtle)" />
        <text x={399} y={236} textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text-secondary)" fontFamily={MONO}>
          Conceptual / Internal Mapping
        </text>

        {/* Internal Schema */}
        <rect
          x={20}
          y={260}
          width={545}
          height={70}
          rx={8}
          fill="var(--bg-surface-alt)"
          stroke="var(--border-color)"
          strokeWidth={1.6}
        />
        <text x={292.5} y={288} textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--ink-strong)">
          Internal (Physical) Schema
        </text>
        <text x={292.5} y={310} textAnchor="middle" fontSize="11.5" fill="var(--text-secondary)">
          Describes HOW data is stored: files, B+ trees, hashing, block sizes &amp; compression
        </text>
        <text x={600} y={289} fontSize="11.5" fontWeight="700" fill="var(--ink-strong)">
          Physical Level
        </text>
        <text x={600} y={307} fontSize="10.5" fill="var(--text-muted)">
          Physical Data Independence
        </text>

        {/* Physical Disk */}
        <line x1={292} y1={330} x2={292} y2={352} stroke="var(--text-secondary)" strokeWidth={1.5} markerEnd="url(#arr-dbms)" />
        <g transform="translate(202, 355)">
          <ellipse cx={90} cy={10} rx={90} ry={10} fill="var(--bg-surface-alt)" stroke="var(--accent)" strokeWidth={1.5} />
          <path d="M 0 10 L 0 32 A 90 10 0 0 0 180 32 L 180 10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth={1.5} />
          <ellipse cx={90} cy={10} rx={90} ry={10} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth={1.5} />
          <text x={90} y={32} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ink-strong)">
            Physical Disk Storage
          </text>
        </g>
      </svg>
    </DiagramCard>
  );
}

function DbmsStructureSvg() {
  return (
    <DiagramCard
      title="Overall Database System Structure"
      caption="Flow from database users through Query Processor and Storage Manager to Disk Storage"
    >
      <svg viewBox="0 0 740 430" className="w-full max-w-[720px] h-auto" fontFamily={FONT}>
        <defs>
          <marker id="arr-struct" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-secondary)" />
          </marker>
        </defs>

        {/* Users Row */}
        {[
          { x: 20, title: 'Naive Users', tool: 'App Interfaces / UI' },
          { x: 200, title: 'App Programmers', tool: 'DML Precompiler' },
          { x: 380, title: 'Sophisticated Users', tool: 'Query Tools (SQL)' },
          { x: 560, title: 'DBA', tool: 'Admin Tools (DDL)' },
        ].map((u) => (
          <g key={u.title}>
            <rect x={u.x} y={14} width={160} height={36} rx={18} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth={1.4} />
            <text x={u.x + 80} y={36} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ink-strong)">
              {u.title}
            </text>
            <line x1={u.x + 80} y1={50} x2={u.x + 80} y2={68} stroke="var(--text-secondary)" strokeWidth={1.3} markerEnd="url(#arr-struct)" />
            <rect x={u.x} y={71} width={160} height={34} rx={6} fill="var(--bg-surface-alt)" stroke="var(--border-color)" strokeWidth={1.2} />
            <text x={u.x + 80} y={92} textAnchor="middle" fontSize="11" fontFamily={MONO} fill="var(--text-secondary)">
              {u.tool}
            </text>
            <line x1={u.x + 80} y1={105} x2={u.x + 80} y2={120} stroke="var(--text-secondary)" strokeWidth={1.3} />
          </g>
        ))}

        {/* Merge bus */}
        <line x1={100} y1={120} x2={640} y2={120} stroke="var(--text-secondary)" strokeWidth={1.3} />
        <line x1={370} y1={120} x2={370} y2={140} stroke="var(--text-secondary)" strokeWidth={1.5} markerEnd="url(#arr-struct)" />

        {/* Query Processor */}
        <rect x={20} y={144} width={700} height={78} rx={9} fill="var(--bg-surface-alt)" stroke="var(--accent)" strokeWidth={1.6} />
        <text x={370} y={165} textAnchor="middle" fontSize="11.5" fontWeight="700" letterSpacing="1" fill="var(--accent-text)">
          QUERY PROCESSOR
        </text>
        {[
          { x: 40, w: 205, label: 'DDL Interpreter', sub: 'Stores schema metadata' },
          { x: 267.5, w: 205, label: 'DML Compiler', sub: 'Translates & optimizes queries' },
          { x: 495, w: 205, label: 'Query Evaluation Engine', sub: 'Executes low-level plans' },
        ].map((b) => (
          <g key={b.label}>
            <rect x={b.x} y={175} width={b.w} height={36} rx={6} fill="var(--bg-surface)" stroke="var(--border-color)" />
            <text x={b.x + b.w / 2} y={191} textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--ink-strong)">
              {b.label}
            </text>
            <text x={b.x + b.w / 2} y={205} textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
              {b.sub}
            </text>
          </g>
        ))}

        <line x1={370} y1={222} x2={370} y2={244} stroke="var(--text-secondary)" strokeWidth={1.5} markerEnd="url(#arr-struct)" />

        {/* Storage Manager */}
        <rect x={20} y={248} width={700} height={82} rx={9} fill="var(--bg-surface-alt)" stroke="var(--text-primary)" strokeWidth={1.5} />
        <text x={370} y={269} textAnchor="middle" fontSize="11.5" fontWeight="700" letterSpacing="1" fill="var(--ink-strong)">
          STORAGE MANAGER
        </text>
        {[
          { x: 38, w: 168, label: 'Auth & Integrity Mgr', sub: 'Privileges & rules' },
          { x: 218, w: 158, label: 'Transaction Mgr', sub: 'ACID & concurrency' },
          { x: 388, w: 150, label: 'File Manager', sub: 'Disk space allocation' },
          { x: 550, w: 152, label: 'Buffer Manager', sub: 'RAM block caching' },
        ].map((b) => (
          <g key={b.label}>
            <rect x={b.x} y={280} width={b.w} height={38} rx={6} fill="var(--bg-surface)" stroke="var(--border-color)" />
            <text x={b.x + b.w / 2} y={297} textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--ink-strong)">
              {b.label}
            </text>
            <text x={b.x + b.w / 2} y={311} textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
              {b.sub}
            </text>
          </g>
        ))}

        <line x1={370} y1={330} x2={370} y2={352} stroke="var(--text-secondary)" strokeWidth={1.5} markerEnd="url(#arr-struct)" />

        {/* Disk Storage */}
        <rect x={20} y={356} width={700} height={64} rx={9} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth={1.4} />
        <text x={370} y={376} textAnchor="middle" fontSize="11.5" fontWeight="700" letterSpacing="1" fill="var(--accent-text)">
          DISK STORAGE
        </text>
        {[
          { x: 40, w: 155, label: 'Data Files' },
          { x: 208, w: 155, label: 'Data Dictionary' },
          { x: 376, w: 155, label: 'Indices' },
          { x: 544, w: 155, label: 'Statistical Data' },
        ].map((b) => (
          <g key={b.label}>
            <rect x={b.x} y={384} width={b.w} height={26} rx={5} fill="var(--bg-surface)" stroke="var(--accent)" strokeWidth={1.1} />
            <text x={b.x + b.w / 2} y={401} textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--ink-strong)">
              {b.label}
            </text>
          </g>
        ))}
      </svg>
    </DiagramCard>
  );
}

function ErNotationsSvg() {
  return (
    <DiagramCard
      title="Standard ER Diagram Notations"
      caption="Chen's notation symbols used across Unit 1 and exam questions"
    >
      <svg viewBox="0 0 740 264" className="w-full max-w-[720px] h-auto" fontFamily={FONT}>
        {/* Row 1 */}
        {/* Strong Entity */}
        <rect x={24} y={20} width={118} height={42} fill="var(--bg-surface-alt)" stroke="var(--ink-strong)" strokeWidth={1.6} />
        <text x={83} y={45} textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--ink-strong)">Entity</text>
        <text x={83} y={78} textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">Strong Entity</text>

        {/* Weak Entity */}
        <rect x={182} y={20} width={124} height={42} fill="var(--bg-surface-alt)" stroke="var(--ink-strong)" strokeWidth={1.6} />
        <rect x={187} y={25} width={114} height={32} fill="none" stroke="var(--ink-strong)" strokeWidth={1.2} />
        <text x={244} y={45} textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--ink-strong)">Weak Entity</text>
        <text x={244} y={78} textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">Double Rectangle</text>

        {/* Relationship */}
        <polygon points="415,14 480,41 415,68 350,41" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth={1.6} />
        <text x={415} y={45} textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--ink-strong)">Relation</text>
        <text x={415} y={81} textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">Relationship</text>

        {/* Identifying Relationship */}
        <polygon points="595,12 670,41 595,70 520,41" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth={1.6} />
        <polygon points="595,18 658,41 595,64 532,41" fill="none" stroke="var(--accent)" strokeWidth={1.2} />
        <text x={595} y={45} textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--ink-strong)">Identifying</text>
        <text x={595} y={82} textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">Double Diamond</text>

        {/* Row 2 */}
        {/* Simple Attribute */}
        <ellipse cx={83} cy={135} rx={58} ry={22} fill="var(--bg-surface)" stroke="var(--ink-strong)" strokeWidth={1.5} />
        <text x={83} y={139} textAnchor="middle" fontSize="11.5" fill="var(--ink-strong)">Attribute</text>
        <text x={83} y={172} textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">Simple Attribute</text>

        {/* Key Attribute */}
        <ellipse cx={244} cy={135} rx={60} ry={22} fill="var(--bg-surface)" stroke="var(--ink-strong)" strokeWidth={1.5} />
        <text x={244} y={139} textAnchor="middle" fontSize="11.5" fontWeight="600" textDecoration="underline" fill="var(--ink-strong)">
          Key_Attr
        </text>
        <text x={244} y={172} textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">Primary Key</text>

        {/* Multivalued */}
        <ellipse cx={415} cy={135} rx={64} ry={24} fill="var(--bg-surface)" stroke="var(--ink-strong)" strokeWidth={1.5} />
        <ellipse cx={415} cy={135} rx={58} ry={18.5} fill="none" stroke="var(--ink-strong)" strokeWidth={1.1} />
        <text x={415} y={139} textAnchor="middle" fontSize="11" fill="var(--ink-strong)">Multivalued</text>
        <text x={415} y={172} textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">Double Oval</text>

        {/* Derived */}
        <ellipse cx={595} cy={135} rx={58} ry={22} fill="var(--bg-surface)" stroke="var(--ink-strong)" strokeWidth={1.5} strokeDasharray="5,4" />
        <text x={595} y={139} textAnchor="middle" fontSize="11.5" fill="var(--ink-strong)">Derived</text>
        <text x={595} y={172} textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">Dashed Oval</text>

        {/* Row 3: Composite + Participation */}
        <g transform="translate(20, 192)">
          <ellipse cx={95} cy={22} rx={50} ry={17} fill="var(--bg-surface)" stroke="var(--ink-strong)" strokeWidth={1.4} />
          <text x={95} y={26} textAnchor="middle" fontSize="11" fill="var(--ink-strong)">Composite</text>
          <line x1={145} y1={18} x2={190} y2={10} stroke="var(--text-secondary)" strokeWidth={1.2} />
          <line x1={145} y1={26} x2={190} y2={34} stroke="var(--text-secondary)" strokeWidth={1.2} />
          <ellipse cx={225} cy={10} rx={36} ry={11} fill="var(--bg-surface)" stroke="var(--text-secondary)" strokeWidth={1.2} />
          <text x={225} y={14} textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">FName</text>
          <ellipse cx={225} cy={35} rx={36} ry={11} fill="var(--bg-surface)" stroke="var(--text-secondary)" strokeWidth={1.2} />
          <text x={225} y={39} textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">LName</text>
          <text x={160} y={60} textAnchor="middle" fontSize="10" fill="var(--text-muted)">Sub-attributes</text>

          {/* Partial Participation */}
          <line x1={345} y1={22} x2={445} y2={22} stroke="var(--ink-strong)" strokeWidth={1.6} />
          <text x={395} y={42} textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">Partial Participation (Single Line)</text>

          {/* Total Participation */}
          <line x1={515} y1={19} x2={615} y2={19} stroke="var(--ink-strong)" strokeWidth={1.6} />
          <line x1={515} y1={25} x2={615} y2={25} stroke="var(--ink-strong)" strokeWidth={1.6} />
          <text x={565} y={42} textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">Total Participation (Double Line)</text>
        </g>
      </svg>
    </DiagramCard>
  );
}

function GenSpecSvg() {
  return (
    <DiagramCard
      title="Generalization (Bottom-Up) vs Specialization (Top-Down)"
      caption="Subclasses inherit all attributes and relationships of their superclass via the ISA triangle"
    >
      <svg viewBox="0 0 740 250" className="w-full max-w-[720px] h-auto" fontFamily={FONT}>
        {/* Divider */}
        <line x1={370} y1={16} x2={370} y2={234} stroke="var(--border-subtle)" strokeDasharray="4,4" strokeWidth={1.2} />

        {/* Left: Generalization */}
        <text x={185} y={24} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent-text)">
          Generalization (Bottom-Up ↑)
        </text>
        <rect x={125} y={42} width={120} height={40} rx={4} fill="var(--bg-surface-alt)" stroke="var(--ink-strong)" strokeWidth={1.6} />
        <text x={185} y={66} textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ink-strong)">Vehicle</text>
        <line x1={185} y1={82} x2={185} y2={108} stroke="var(--ink-strong)" strokeWidth={1.5} />
        <polygon points="185,108 158,144 212,144" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth={1.6} />
        <text x={185} y={136} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ink-strong)">ISA</text>
        <line x1={170} y1={144} x2={105} y2={182} stroke="var(--ink-strong)" strokeWidth={1.4} />
        <line x1={200} y1={144} x2={265} y2={182} stroke="var(--ink-strong)" strokeWidth={1.4} />
        <rect x={50} y={182} width={110} height={38} rx={4} fill="var(--bg-surface)" stroke="var(--ink-strong)" strokeWidth={1.5} />
        <text x={105} y={205} textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--ink-strong)">Car</text>
        <rect x={210} y={182} width={110} height={38} rx={4} fill="var(--bg-surface)" stroke="var(--ink-strong)" strokeWidth={1.5} />
        <text x={265} y={205} textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--ink-strong)">Truck</text>
        <text x={185} y={236} textAnchor="middle" fontSize="10" fill="var(--text-muted)">Combines common attributes upward</text>

        {/* Right: Specialization */}
        <text x={555} y={24} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent-text)">
          Specialization (Top-Down ↓)
        </text>
        <rect x={495} y={42} width={120} height={40} rx={4} fill="var(--bg-surface-alt)" stroke="var(--ink-strong)" strokeWidth={1.6} />
        <text x={555} y={66} textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ink-strong)">Employee</text>
        <line x1={555} y1={82} x2={555} y2={108} stroke="var(--ink-strong)" strokeWidth={1.5} />
        <polygon points="555,108 528,144 582,144" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth={1.6} />
        <text x={555} y={136} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ink-strong)">ISA</text>
        <line x1={538} y1={144} x2={445} y2={182} stroke="var(--ink-strong)" strokeWidth={1.4} />
        <line x1={555} y1={144} x2={555} y2={182} stroke="var(--ink-strong)" strokeWidth={1.4} />
        <line x1={572} y1={144} x2={665} y2={182} stroke="var(--ink-strong)" strokeWidth={1.4} />
        {[
          { x: 398, label: 'Manager' },
          { x: 508, label: 'Engineer' },
          { x: 618, label: 'Clerk' },
        ].map((sub) => (
          <g key={sub.label}>
            <rect x={sub.x} y={182} width={94} height={38} rx={4} fill="var(--bg-surface)" stroke="var(--ink-strong)" strokeWidth={1.5} />
            <text x={sub.x + 47} y={205} textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--ink-strong)">
              {sub.label}
            </text>
          </g>
        ))}
        <text x={555} y={236} textAnchor="middle" fontSize="10" fill="var(--text-muted)">Splits into distinct subgroups downward</text>
      </svg>
    </DiagramCard>
  );
}

function AggregationSvg() {
  return (
    <DiagramCard
      title="ER Aggregation"
      caption="Relationship set (Works_On) and its entities are boxed as a higher-level abstract entity connected to Manager"
    >
      <svg viewBox="0 0 600 250" className="w-full max-w-[580px] h-auto" fontFamily={FONT}>
        {/* Abstract outer box */}
        <rect
          x={50}
          y={22}
          width={500}
          height={98}
          rx={8}
          fill="var(--bg-surface-alt)"
          stroke="var(--accent)"
          strokeWidth={1.8}
          strokeDasharray="6,4"
        />
        <text x={66} y={39} fontSize="10" fontWeight="700" fontFamily={MONO} fill="var(--accent-text)">
          Abstract Entity (Aggregation)
        </text>

        {/* Employee */}
        <rect x={78} y={54} width={118} height={44} fill="var(--bg-surface)" stroke="var(--ink-strong)" strokeWidth={1.6} />
        <text x={137} y={80} textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ink-strong)">Employee</text>

        <line x1={196} y1={76} x2={244} y2={76} stroke="var(--ink-strong)" strokeWidth={1.5} />

        {/* Works_On */}
        <polygon points="300,48 356,76 300,104 244,76" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth={1.6} />
        <text x={300} y={80} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ink-strong)">Works_On</text>

        <line x1={356} y1={76} x2={404} y2={76} stroke="var(--ink-strong)" strokeWidth={1.5} />

        {/* Project */}
        <rect x={404} y={54} width={118} height={44} fill="var(--bg-surface)" stroke="var(--ink-strong)" strokeWidth={1.6} />
        <text x={463} y={80} textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ink-strong)">Project</text>

        {/* Link downward to Managed_By */}
        <line x1={300} y1={120} x2={300} y2={140} stroke="var(--ink-strong)" strokeWidth={1.6} />
        <polygon points="300,140 364,168 300,196 236,168" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth={1.6} />
        <text x={300} y={172} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ink-strong)">Managed_By</text>

        <line x1={300} y1={196} x2={300} y2={212} stroke="var(--ink-strong)" strokeWidth={1.6} />
        <rect x={240} y={212} width={120} height={32} fill="var(--bg-surface-alt)" stroke="var(--ink-strong)" strokeWidth={1.6} />
        <text x={300} y={232} textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ink-strong)">Manager</text>
      </svg>
    </DiagramCard>
  );
}

function ErEmployeeProjectSvg() {
  return (
    <DiagramCard
      title="ER Diagram — Employee Project Management System"
      caption="Total participation of Employee in Belongs_To (double line); Hours is a descriptive attribute on Works_On"
    >
      <svg viewBox="0 0 760 360" className="w-full max-w-[740px] h-auto" fontFamily={FONT}>
        {/* Employee Attributes */}
        {[
          { cx: 70, cy: 36, label: 'Emp_ID', key: true },
          { cx: 175, cy: 26, label: 'Name', key: false },
          { cx: 268, cy: 42, label: 'Salary', key: false },
        ].map((a) => (
          <g key={a.label}>
            <line x1={a.cx} y1={a.cy + 16} x2={175} y2={104} stroke="var(--text-secondary)" strokeWidth={1.2} />
            <ellipse cx={a.cx} cy={a.cy} rx={40} ry={16} fill="var(--bg-surface)" stroke="var(--ink-strong)" strokeWidth={1.3} />
            <text
              x={a.cx}
              y={a.cy + 4}
              textAnchor="middle"
              fontSize="10.5"
              fontWeight={a.key ? '700' : '500'}
              textDecoration={a.key ? 'underline' : undefined}
              fill="var(--ink-strong)"
            >
              {a.label}
            </text>
          </g>
        ))}

        {/* Department Attributes */}
        {[
          { cx: 515, cy: 34, label: 'Dept_ID', key: true },
          { cx: 635, cy: 34, label: 'DName', key: false },
        ].map((a) => (
          <g key={a.label}>
            <line x1={a.cx} y1={a.cy + 16} x2={575} y2={104} stroke="var(--text-secondary)" strokeWidth={1.2} />
            <ellipse cx={a.cx} cy={a.cy} rx={42} ry={16} fill="var(--bg-surface)" stroke="var(--ink-strong)" strokeWidth={1.3} />
            <text
              x={a.cx}
              y={a.cy + 4}
              textAnchor="middle"
              fontSize="10.5"
              fontWeight={a.key ? '700' : '500'}
              textDecoration={a.key ? 'underline' : undefined}
              fill="var(--ink-strong)"
            >
              {a.label}
            </text>
          </g>
        ))}

        {/* Employee Entity */}
        <rect x={115} y={104} width={120} height={44} fill="var(--bg-surface-alt)" stroke="var(--ink-strong)" strokeWidth={1.7} />
        <text x={175} y={130} textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ink-strong)">Employee</text>

        {/* Department Entity */}
        <rect x={515} y={104} width={120} height={44} fill="var(--bg-surface-alt)" stroke="var(--ink-strong)" strokeWidth={1.7} />
        <text x={575} y={130} textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ink-strong)">Department</text>

        {/* Belongs_To (Total on Employee side, N:1) */}
        <line x1={235} y1={123} x2={315} y2={123} stroke="var(--ink-strong)" strokeWidth={1.5} />
        <line x1={235} y1={129} x2={315} y2={129} stroke="var(--ink-strong)" strokeWidth={1.5} />
        <text x={264} y={115} textAnchor="middle" fontSize="11" fontWeight="700" fontFamily={MONO} fill="var(--accent-text)">N</text>

        <polygon points="375,98 435,126 375,154 315,126" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth={1.6} />
        <text x={375} y={130} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ink-strong)">Belongs_To</text>

        <line x1={435} y1={126} x2={515} y2={126} stroke="var(--ink-strong)" strokeWidth={1.5} />
        <text x={486} y={117} textAnchor="middle" fontSize="11" fontWeight="700" fontFamily={MONO} fill="var(--accent-text)">1</text>

        {/* Works_On (M:N) */}
        <line x1={175} y1={148} x2={175} y2={194} stroke="var(--ink-strong)" strokeWidth={1.5} />
        <text x={190} y={176} fontSize="11" fontWeight="700" fontFamily={MONO} fill="var(--accent-text)">M</text>

        <polygon points="175,194 235,222 175,250 115,222" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth={1.6} />
        <text x={175} y={226} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ink-strong)">Works_On</text>

        {/* Hours attribute on Works_On */}
        <line x1={115} y1={222} x2={82} y2={222} stroke="var(--text-secondary)" strokeWidth={1.2} />
        <ellipse cx={48} cy={222} rx={36} ry={15} fill="var(--bg-surface)" stroke="var(--ink-strong)" strokeWidth={1.3} />
        <text x={48} y={226} textAnchor="middle" fontSize="10.5" fill="var(--ink-strong)">Hours</text>

        <line x1={175} y1={250} x2={175} y2={286} stroke="var(--ink-strong)" strokeWidth={1.5} />
        <text x={190} y={272} fontSize="11" fontWeight="700" fontFamily={MONO} fill="var(--accent-text)">N</text>

        {/* Project Entity */}
        <rect x={115} y={286} width={120} height={44} fill="var(--bg-surface-alt)" stroke="var(--ink-strong)" strokeWidth={1.7} />
        <text x={175} y={312} textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ink-strong)">Project</text>

        {/* Project Attributes */}
        <line x1={140} y1={330} x2={98} y2={342} stroke="var(--text-secondary)" strokeWidth={1.2} />
        <ellipse cx={64} cy={340} rx={38} ry={14} fill="var(--bg-surface)" stroke="var(--ink-strong)" strokeWidth={1.3} />
        <text x={64} y={344} textAnchor="middle" fontSize="10" fontWeight="700" textDecoration="underline" fill="var(--ink-strong)">Proj_ID</text>

        <line x1={210} y1={330} x2={250} y2={342} stroke="var(--text-secondary)" strokeWidth={1.2} />
        <ellipse cx={286} cy={340} rx={38} ry={14} fill="var(--bg-surface)" stroke="var(--ink-strong)" strokeWidth={1.3} />
        <text x={286} y={344} textAnchor="middle" fontSize="10" fill="var(--ink-strong)">PName</text>

        {/* Controls (1:N from Department to Project) */}
        <line x1={575} y1={148} x2={575} y2={194} stroke="var(--ink-strong)" strokeWidth={1.5} />
        <text x={590} y={176} fontSize="11" fontWeight="700" fontFamily={MONO} fill="var(--accent-text)">1</text>

        <polygon points="575,194 635,222 575,250 515,222" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth={1.6} />
        <text x={575} y={226} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ink-strong)">Controls</text>

        <path d="M 575 250 L 575 308 L 235 308" fill="none" stroke="var(--ink-strong)" strokeWidth={1.5} />
        <text x={490} y={300} textAnchor="middle" fontSize="11" fontWeight="700" fontFamily={MONO} fill="var(--accent-text)">N</text>
      </svg>
    </DiagramCard>
  );
}

function ErBankingSvg() {
  return (
    <DiagramCard
      title="ER Diagram — Banking System"
      caption="Includes strong entities (Branch, Account, Loan, Customer), M:N Depositor/Borrower, and weak entity Payment"
    >
      <svg viewBox="0 0 780 390" className="w-full max-w-[760px] h-auto" fontFamily={FONT}>
        {/* Branch attrs */}
        <line x1={90} y1={44} x2={120} y2={84} stroke="var(--text-secondary)" strokeWidth={1.2} />
        <ellipse cx={72} cy={30} rx={52} ry={15} fill="var(--bg-surface)" stroke="var(--ink-strong)" strokeWidth={1.3} />
        <text x={72} y={34} textAnchor="middle" fontSize="10" fontWeight="700" textDecoration="underline" fill="var(--ink-strong)">Branch_Name</text>

        <line x1={182} y1={44} x2={155} y2={84} stroke="var(--text-secondary)" strokeWidth={1.2} />
        <ellipse cx={190} cy={30} rx={36} ry={15} fill="var(--bg-surface)" stroke="var(--ink-strong)" strokeWidth={1.3} />
        <text x={190} y={34} textAnchor="middle" fontSize="10" fill="var(--ink-strong)">City</text>

        {/* Branch */}
        <rect x={85} y={84} width={110} height={42} fill="var(--bg-surface-alt)" stroke="var(--ink-strong)" strokeWidth={1.6} />
        <text x={140} y={109} textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ink-strong)">Branch</text>

        {/* Has_Acc -> Account */}
        <line x1={195} y1={105} x2={252} y2={105} stroke="var(--ink-strong)" strokeWidth={1.4} />
        <polygon points="304,80 356,105 304,130 252,105" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth={1.5} />
        <text x={304} y={109} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ink-strong)">Has_Acc</text>
        <line x1={356} y1={105} x2={415} y2={105} stroke="var(--ink-strong)" strokeWidth={1.4} />

        {/* Account attrs */}
        <line x1={432} y1={44} x2={455} y2={84} stroke="var(--text-secondary)" strokeWidth={1.2} />
        <ellipse cx={424} cy={30} rx={42} ry={15} fill="var(--bg-surface)" stroke="var(--ink-strong)" strokeWidth={1.3} />
        <text x={424} y={34} textAnchor="middle" fontSize="10" fontWeight="700" textDecoration="underline" fill="var(--ink-strong)">Acc_No</text>

        <line x1={518} y1={44} x2={495} y2={84} stroke="var(--text-secondary)" strokeWidth={1.2} />
        <ellipse cx={524} cy={30} rx={40} ry={15} fill="var(--bg-surface)" stroke="var(--ink-strong)" strokeWidth={1.3} />
        <text x={524} y={34} textAnchor="middle" fontSize="10" fill="var(--ink-strong)">Balance</text>

        {/* Account */}
        <rect x={415} y={84} width={114} height={42} fill="var(--bg-surface-alt)" stroke="var(--ink-strong)" strokeWidth={1.6} />
        <text x={472} y={109} textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ink-strong)">Account</text>

        {/* Depositor -> Customer */}
        <line x1={529} y1={105} x2={590} y2={105} stroke="var(--ink-strong)" strokeWidth={1.4} />
        <text x={548} y={96} fontSize="10.5" fontWeight="700" fontFamily={MONO} fill="var(--accent-text)">M</text>
        <polygon points="646,80 702,105 646,130 590,105" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth={1.5} />
        <text x={646} y={109} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ink-strong)">Depositor</text>
        <line x1={646} y1={130} x2={646} y2={198} stroke="var(--ink-strong)" strokeWidth={1.4} />
        <text x={658} y={166} fontSize="10.5" fontWeight="700" fontFamily={MONO} fill="var(--accent-text)">N</text>

        {/* Has_Loan -> Loan */}
        <line x1={140} y1={126} x2={140} y2={156} stroke="var(--ink-strong)" strokeWidth={1.4} />
        <polygon points="140,156 196,181 140,206 84,181" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth={1.5} />
        <text x={140} y={185} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ink-strong)">Has_Loan</text>
        <line x1={196} y1={181} x2={256} y2={220} stroke="var(--ink-strong)" strokeWidth={1.4} />

        {/* Loan */}
        <rect x={256} y={198} width={110} height={42} fill="var(--bg-surface-alt)" stroke="var(--ink-strong)" strokeWidth={1.6} />
        <text x={311} y={223} textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ink-strong)">Loan</text>

        {/* Borrower */}
        <line x1={366} y1={219} x2={428} y2={219} stroke="var(--ink-strong)" strokeWidth={1.4} />
        <polygon points="484,194 540,219 484,244 428,219" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth={1.5} />
        <text x={484} y={223} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ink-strong)">Borrower</text>
        <line x1={540} y1={219} x2={590} y2={219} stroke="var(--ink-strong)" strokeWidth={1.4} />

        {/* Customer */}
        <rect x={590} y={198} width={112} height={42} fill="var(--bg-surface-alt)" stroke="var(--ink-strong)" strokeWidth={1.6} />
        <text x={646} y={223} textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ink-strong)">Customer</text>

        {/* Customer attrs */}
        {[
          { cx: 585, cy: 292, label: 'Cust_ID', key: true },
          { cx: 668, cy: 292, label: 'Name', key: false },
          { cx: 742, cy: 266, label: 'Addr', key: false },
        ].map((a) => (
          <g key={a.label}>
            <line x1={646} y1={240} x2={a.cx} y2={a.cy - 14} stroke="var(--text-secondary)" strokeWidth={1.2} />
            <ellipse cx={a.cx} cy={a.cy} rx={36} ry={14} fill="var(--bg-surface)" stroke="var(--ink-strong)" strokeWidth={1.3} />
            <text
              x={a.cx}
              y={a.cy + 4}
              textAnchor="middle"
              fontSize="10"
              fontWeight={a.key ? '700' : '500'}
              textDecoration={a.key ? 'underline' : undefined}
              fill="var(--ink-strong)"
            >
              {a.label}
            </text>
          </g>
        ))}

        {/* Identifying Relationship: Loan_Pay -> Weak Entity Payment */}
        <line x1={311} y1={240} x2={311} y2={266} stroke="var(--ink-strong)" strokeWidth={1.5} />
        <polygon points="311,266 376,294 311,322 246,294" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth={1.6} />
        <polygon points="311,272 365,294 311,316 257,294" fill="none" stroke="var(--accent)" strokeWidth={1.2} />
        <text x={311} y={298} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ink-strong)">Loan_Pay</text>

        <line x1={308} y1={322} x2={308} y2={342} stroke="var(--ink-strong)" strokeWidth={1.5} />
        <line x1={314} y1={322} x2={314} y2={342} stroke="var(--ink-strong)" strokeWidth={1.5} />

        {/* Weak Entity: Payment */}
        <rect x={252} y={342} width={118} height={38} fill="var(--bg-surface-alt)" stroke="var(--ink-strong)" strokeWidth={1.6} />
        <rect x={257} y={347} width={108} height={28} fill="none" stroke="var(--ink-strong)" strokeWidth={1.2} />
        <text x={311} y={365} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ink-strong)">Payment</text>

        {/* Payment attrs (Pay_No dashed underline) */}
        <line x1={252} y1={361} x2={182} y2={361} stroke="var(--text-secondary)" strokeWidth={1.2} />
        <ellipse cx={142} cy={361} rx={40} ry={14} fill="var(--bg-surface)" stroke="var(--ink-strong)" strokeWidth={1.3} />
        <text x={142} y={364} textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--ink-strong)">Pay_No</text>
        <line x1={122} y1={367} x2={162} y2={367} stroke="var(--ink-strong)" strokeWidth={1.2} strokeDasharray="3,2" />

        <line x1={370} y1={356} x2={416} y2={348} stroke="var(--text-secondary)" strokeWidth={1.2} />
        <ellipse cx={454} cy={345} rx={38} ry={14} fill="var(--bg-surface)" stroke="var(--ink-strong)" strokeWidth={1.3} />
        <text x={454} y={349} textAnchor="middle" fontSize="10" fill="var(--ink-strong)">Amount</text>

        <line x1={370} y1={368} x2={416} y2={372} stroke="var(--text-secondary)" strokeWidth={1.2} />
        <ellipse cx={454} cy={372} rx={34} ry={13} fill="var(--bg-surface)" stroke="var(--ink-strong)" strokeWidth={1.3} />
        <text x={454} y={376} textAnchor="middle" fontSize="10" fill="var(--ink-strong)">Date</text>
      </svg>
    </DiagramCard>
  );
}

function ErHospitalSvg() {
  return (
    <DiagramCard title="ER Diagram — Hospital Management System">
      <svg viewBox="0 0 700 280" className="w-full max-w-[680px] h-auto" fontFamily={FONT}>
        {/* Patient attrs */}
        {[
          { cx: 70, cy: 36, label: 'Pat_ID', key: true },
          { cx: 158, cy: 26, label: 'PName', key: false },
          { cx: 238, cy: 38, label: 'Age', key: false },
        ].map((a) => (
          <g key={a.label}>
            <line x1={a.cx} y1={a.cy + 15} x2={155} y2={92} stroke="var(--text-secondary)" strokeWidth={1.2} />
            <ellipse cx={a.cx} cy={a.cy} rx={36} ry={15} fill="var(--bg-surface)" stroke="var(--ink-strong)" strokeWidth={1.3} />
            <text
              x={a.cx}
              y={a.cy + 4}
              textAnchor="middle"
              fontSize="10"
              fontWeight={a.key ? '700' : '500'}
              textDecoration={a.key ? 'underline' : undefined}
              fill="var(--ink-strong)"
            >
              {a.label}
            </text>
          </g>
        ))}

        {/* Doctor attrs */}
        {[
          { cx: 465, cy: 36, label: 'Doc_ID', key: true },
          { cx: 550, cy: 26, label: 'DName', key: false },
          { cx: 632, cy: 38, label: 'Spec', key: false },
        ].map((a) => (
          <g key={a.label}>
            <line x1={a.cx} y1={a.cy + 15} x2={548} y2={92} stroke="var(--text-secondary)" strokeWidth={1.2} />
            <ellipse cx={a.cx} cy={a.cy} rx={36} ry={15} fill="var(--bg-surface)" stroke="var(--ink-strong)" strokeWidth={1.3} />
            <text
              x={a.cx}
              y={a.cy + 4}
              textAnchor="middle"
              fontSize="10"
              fontWeight={a.key ? '700' : '500'}
              textDecoration={a.key ? 'underline' : undefined}
              fill="var(--ink-strong)"
            >
              {a.label}
            </text>
          </g>
        ))}

        {/* Patient */}
        <rect x={95} y={92} width={120} height={42} fill="var(--bg-surface-alt)" stroke="var(--ink-strong)" strokeWidth={1.7} />
        <text x={155} y={117} textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ink-strong)">Patient</text>

        {/* Treats M:N */}
        <line x1={215} y1={113} x2={292} y2={113} stroke="var(--ink-strong)" strokeWidth={1.5} />
        <text x={252} y={104} fontSize="11" fontWeight="700" fontFamily={MONO} fill="var(--accent-text)">M</text>
        <polygon points="350,86 408,113 350,140 292,113" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth={1.6} />
        <text x={350} y={117} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ink-strong)">Treats</text>
        <line x1={408} y1={113} x2={488} y2={113} stroke="var(--ink-strong)" strokeWidth={1.5} />
        <text x={448} y={104} fontSize="11" fontWeight="700" fontFamily={MONO} fill="var(--accent-text)">N</text>

        {/* Doctor */}
        <rect x={488} y={92} width={120} height={42} fill="var(--bg-surface-alt)" stroke="var(--ink-strong)" strokeWidth={1.7} />
        <text x={548} y={117} textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ink-strong)">Doctor</text>

        {/* Admitted_In -> Room */}
        <line x1={155} y1={134} x2={155} y2={162} stroke="var(--ink-strong)" strokeWidth={1.5} />
        <polygon points="155,162 224,189 155,216 86,189" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth={1.6} />
        <text x={155} y={193} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ink-strong)">Admitted_In</text>
        <line x1={155} y1={216} x2={155} y2={234} stroke="var(--ink-strong)" strokeWidth={1.5} />

        <rect x={95} y={234} width={120} height={38} fill="var(--bg-surface-alt)" stroke="var(--ink-strong)" strokeWidth={1.7} />
        <text x={155} y={257} textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ink-strong)">Room</text>

        {/* Room attrs */}
        <line x1={215} y1={247} x2={274} y2={240} stroke="var(--text-secondary)" strokeWidth={1.2} />
        <ellipse cx={314} cy={238} rx={40} ry={14} fill="var(--bg-surface)" stroke="var(--ink-strong)" strokeWidth={1.3} />
        <text x={314} y={242} textAnchor="middle" fontSize="10" fontWeight="700" textDecoration="underline" fill="var(--ink-strong)">Room_No</text>

        <line x1={215} y1={260} x2={274} y2={264} stroke="var(--text-secondary)" strokeWidth={1.2} />
        <ellipse cx={314} cy={265} rx={36} ry={13} fill="var(--bg-surface)" stroke="var(--ink-strong)" strokeWidth={1.3} />
        <text x={314} y={269} textAnchor="middle" fontSize="10" fill="var(--ink-strong)">Type</text>
      </svg>
    </DiagramCard>
  );
}

function ErLibrarySvg() {
  return (
    <DiagramCard title="ER Diagram — Library Information System">
      <svg viewBox="0 0 700 220" className="w-full max-w-[680px] h-auto" fontFamily={FONT}>
        {/* Student attrs */}
        {[
          { cx: 68, cy: 36, label: 'RollNo', key: true },
          { cx: 155, cy: 26, label: 'SName', key: false },
          { cx: 238, cy: 38, label: 'Branch', key: false },
        ].map((a) => (
          <g key={a.label}>
            <line x1={a.cx} y1={a.cy + 15} x2={155} y2={92} stroke="var(--text-secondary)" strokeWidth={1.2} />
            <ellipse cx={a.cx} cy={a.cy} rx={38} ry={15} fill="var(--bg-surface)" stroke="var(--ink-strong)" strokeWidth={1.3} />
            <text
              x={a.cx}
              y={a.cy + 4}
              textAnchor="middle"
              fontSize="10"
              fontWeight={a.key ? '700' : '500'}
              textDecoration={a.key ? 'underline' : undefined}
              fill="var(--ink-strong)"
            >
              {a.label}
            </text>
          </g>
        ))}

        {/* Book attrs */}
        {[
          { cx: 462, cy: 36, label: 'ISBN', key: true },
          { cx: 548, cy: 26, label: 'Title', key: false },
          { cx: 632, cy: 38, label: 'Author', key: false },
        ].map((a) => (
          <g key={a.label}>
            <line x1={a.cx} y1={a.cy + 15} x2={548} y2={92} stroke="var(--text-secondary)" strokeWidth={1.2} />
            <ellipse cx={a.cx} cy={a.cy} rx={36} ry={15} fill="var(--bg-surface)" stroke="var(--ink-strong)" strokeWidth={1.3} />
            <text
              x={a.cx}
              y={a.cy + 4}
              textAnchor="middle"
              fontSize="10"
              fontWeight={a.key ? '700' : '500'}
              textDecoration={a.key ? 'underline' : undefined}
              fill="var(--ink-strong)"
            >
              {a.label}
            </text>
          </g>
        ))}

        <rect x={95} y={92} width={120} height={42} fill="var(--bg-surface-alt)" stroke="var(--ink-strong)" strokeWidth={1.7} />
        <text x={155} y={117} textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ink-strong)">Student</text>

        <line x1={215} y1={113} x2={292} y2={113} stroke="var(--ink-strong)" strokeWidth={1.5} />
        <text x={252} y={104} fontSize="11" fontWeight="700" fontFamily={MONO} fill="var(--accent-text)">M</text>
        <polygon points="350,86 408,113 350,140 292,113" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth={1.6} />
        <text x={350} y={117} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ink-strong)">Issues</text>
        <line x1={408} y1={113} x2={488} y2={113} stroke="var(--ink-strong)" strokeWidth={1.5} />
        <text x={448} y={104} fontSize="11" fontWeight="700" fontFamily={MONO} fill="var(--accent-text)">N</text>

        {/* Date_of_Issue */}
        <line x1={350} y1={140} x2={350} y2={172} stroke="var(--text-secondary)" strokeWidth={1.2} />
        <ellipse cx={350} cy={188} rx={54} ry={16} fill="var(--bg-surface)" stroke="var(--ink-strong)" strokeWidth={1.3} />
        <text x={350} y={192} textAnchor="middle" fontSize="10.5" fill="var(--ink-strong)">Date_of_Issue</text>

        <rect x={488} y={92} width={120} height={42} fill="var(--bg-surface-alt)" stroke="var(--ink-strong)" strokeWidth={1.7} />
        <text x={548} y={117} textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ink-strong)">Book</text>
      </svg>
    </DiagramCard>
  );
}

function TransactionStatesSvg() {
  return (
    <DiagramCard
      title="Transaction State Transition Diagram"
      caption="Every transaction starts Active and ends in either Committed or Aborted"
    >
      <svg viewBox="0 0 680 300" className="w-full max-w-[660px] h-auto" fontFamily={FONT}>
        <defs>
          <marker id="arr-tx" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-secondary)" />
          </marker>
          <marker id="arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--aws-green)" />
          </marker>
          <marker id="arr-err" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--aws-red)" />
          </marker>
        </defs>

        {/* Active */}
        <rect x={255} y={18} width={170} height={46} rx={23} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth={2} />
        <text x={340} y={46} textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--ink-strong)">Active</text>

        {/* Active -> Partially Committed */}
        <path d="M 285 64 L 185 114" fill="none" stroke="var(--text-secondary)" strokeWidth={1.6} markerEnd="url(#arr-tx)" />
        <text x={200} y={84} textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">last op done</text>

        {/* Active -> Failed */}
        <path d="M 395 64 L 495 114" fill="none" stroke="var(--aws-red)" strokeWidth={1.6} markerEnd="url(#arr-err)" />
        <text x={468} y={77} textAnchor="start" fontSize="10.5" fill="var(--aws-red)">failure during execution</text>

        {/* Partially Committed */}
        <rect x={75} y={118} width={210} height={48} rx={24} fill="var(--bg-surface-alt)" stroke="var(--ink-strong)" strokeWidth={1.6} />
        <text x={180} y={147} textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--ink-strong)">Partially Committed</text>

        {/* Failed */}
        <rect x={425} y={118} width={160} height={48} rx={24} fill="var(--error-bg)" stroke="var(--aws-red)" strokeWidth={1.8} />
        <text x={505} y={147} textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--aws-red)">Failed</text>

        {/* Partially Committed -> Failed */}
        <line x1={285} y1={142} x2={421} y2={142} stroke="var(--aws-red)" strokeWidth={1.6} markerEnd="url(#arr-err)" />
        <text x={353} y={133} textAnchor="middle" fontSize="10.5" fill="var(--aws-red)">failure</text>

        {/* Partially Committed -> Committed */}
        <line x1={180} y1={166} x2={180} y2={224} stroke="var(--aws-green)" strokeWidth={1.8} markerEnd="url(#arr-ok)" />
        <text x={115} y={200} textAnchor="middle" fontSize="10.5" fill="var(--aws-green)">saved to disk</text>

        {/* Failed -> Aborted */}
        <line x1={505} y1={166} x2={505} y2={224} stroke="var(--aws-red)" strokeWidth={1.8} markerEnd="url(#arr-err)" />
        <text x={542} y={200} textAnchor="start" fontSize="10.5" fill="var(--text-muted)">rollback</text>

        {/* Committed */}
        <rect x={95} y={228} width={170} height={48} rx={24} fill="var(--success-bg)" stroke="var(--aws-green)" strokeWidth={2} />
        <text x={180} y={257} textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--aws-green)">Committed</text>

        {/* Aborted */}
        <rect x={420} y={228} width={170} height={48} rx={24} fill="var(--error-bg)" stroke="var(--aws-red)" strokeWidth={2} />
        <text x={505} y={257} textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--aws-red)">Aborted</text>
      </svg>
    </DiagramCard>
  );
}

function PrecedenceT2T1Svg() {
  return (
    <DiagramCard
      title="Precedence (Serialization) Graph — S1"
      caption="No cycle exists → Schedule S1 is Conflict Serializable (Equivalent serial order: T2 → T1)"
    >
      <svg viewBox="0 0 460 120" className="w-full max-w-[440px] h-auto" fontFamily={FONT}>
        <defs>
          <marker id="arr-pg" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--aws-green)" />
          </marker>
        </defs>
        <circle cx={100} cy={60} r={28} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth={2} />
        <text x={100} y={65} textAnchor="middle" fontSize="15" fontWeight="700" fontFamily={MONO} fill="var(--ink-strong)">T2</text>

        <line x1={128} y1={60} x2={326} y2={60} stroke="var(--aws-green)" strokeWidth={2.2} markerEnd="url(#arr-pg)" />
        <text x={227} y={44} textAnchor="middle" fontSize="11" fontFamily={MONO} fill="var(--text-secondary)">
          R2(X) → W1(X)  |  W2(Y) → R1(Y)
        </text>
        <text x={227} y={82} textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--aws-green)">
          Acyclic · Serial order: T2 → T1
        </text>

        <circle cx={360} cy={60} r={28} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth={2} />
        <text x={360} y={65} textAnchor="middle" fontSize="15" fontWeight="700" fontFamily={MONO} fill="var(--ink-strong)">T1</text>
      </svg>
    </DiagramCard>
  );
}

function PyqQ1eEmployeeSvg() {
  return (
    <DiagramCard
      title="Q1(e) ER Diagram — Employee"
      caption="Emp_id (primary key), Name (simple attribute), Email_id (multivalued attribute)"
    >
      <svg viewBox="0 0 460 155" className="w-full max-w-[440px] h-auto" fontFamily={FONT}>
        {/* Connecting lines */}
        <line x1={190} y1={85} x2={98} y2={48} stroke="var(--text-secondary)" strokeWidth={1.4} />
        <line x1={230} y1={72} x2={230} y2={48} stroke="var(--text-secondary)" strokeWidth={1.4} />
        <line x1={270} y1={85} x2={362} y2={48} stroke="var(--text-secondary)" strokeWidth={1.4} />

        {/* Emp_id (key) */}
        <ellipse cx={82} cy={34} rx={52} ry={18} fill="var(--bg-surface)" stroke="var(--ink-strong)" strokeWidth={1.5} />
        <text x={82} y={39} textAnchor="middle" fontSize="11.5" fontWeight="700" textDecoration="underline" fill="var(--ink-strong)">
          Emp_id
        </text>

        {/* Name */}
        <ellipse cx={230} cy={32} rx={48} ry={18} fill="var(--bg-surface)" stroke="var(--ink-strong)" strokeWidth={1.5} />
        <text x={230} y={37} textAnchor="middle" fontSize="11.5" fill="var(--ink-strong)">Name</text>

        {/* Email_id (multivalued) */}
        <ellipse cx={378} cy={34} rx={58} ry={21} fill="var(--bg-surface)" stroke="var(--ink-strong)" strokeWidth={1.5} />
        <ellipse cx={378} cy={34} rx={51} ry={15} fill="none" stroke="var(--ink-strong)" strokeWidth={1.1} />
        <text x={378} y={38} textAnchor="middle" fontSize="11" fill="var(--ink-strong)">Email_id</text>

        {/* Employee entity */}
        <rect x={158} y={76} width={144} height={48} fill="var(--bg-surface-alt)" stroke="var(--accent)" strokeWidth={1.9} />
        <text x={230} y={105} textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--ink-strong)">Employee</text>

        <text x={82} y={70} textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Key</text>
        <text x={378} y={72} textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Multivalued</text>
      </svg>
    </DiagramCard>
  );
}

export function DbmsDiagram({ id }: { id: string }) {
  switch (id) {
    case 'ansi-sparc':
      return <AnsiSparcSvg />;
    case 'dbms-structure':
      return <DbmsStructureSvg />;
    case 'er-notations':
      return <ErNotationsSvg />;
    case 'gen-spec':
      return <GenSpecSvg />;
    case 'aggregation':
      return <AggregationSvg />;
    case 'er-employee-project':
      return <ErEmployeeProjectSvg />;
    case 'er-banking':
      return <ErBankingSvg />;
    case 'er-hospital':
      return <ErHospitalSvg />;
    case 'er-library':
      return <ErLibrarySvg />;
    case 'tx-states':
      return <TransactionStatesSvg />;
    case 'precedence-t2-t1':
      return <PrecedenceT2T1Svg />;
    case 'pyq-q1e-employee':
      return <PyqQ1eEmployeeSvg />;
    default:
      return null;
  }
}
