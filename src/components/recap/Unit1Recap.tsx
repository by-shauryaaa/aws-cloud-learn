import type { ReactNode } from 'react';
import { B, Chips, Compare, Flow, K, Label, MiniTable, Nested, Tiles } from '../revision/Visuals';
import { IsaDiagram, ThreeSchema, TierDiagram } from '../revision/Unit1';
import { Duo, MemoryCard, Pairs, Spectrum } from './Memory';

export const unit1Recaps: Record<string, () => ReactNode> = {
  '1.1': () => (
    <MemoryCard
      code="1.1"
      title="DBMS vs File System"
      tint="green"
      headline={<>A file system just <B>stores files</B>; a DBMS <B>manages shared data</B> — one copy, rules enforced, safe from crashes and clashes.</>}
      mnemonic={
        <>
          The 7 file-system problems: <B>“Rude Dogs Ignore Instructions And Chew Shoes”</B> — <B>R</B>edundancy &amp; inconsistency, <B>D</B>ifficult access, <B>I</B>solation of data, <B>I</B>ntegrity problems, <B>A</B>tomicity problems, <B>C</B>oncurrent-access anomalies, <B>S</B>ecurity problems.
        </>
      }
      recall={[
        { q: 'Name four problems of the file-system approach.', a: 'Redundancy & inconsistency, difficult access, integrity problems, atomicity problems, concurrent-access anomalies, security problems, data isolation.' },
        { q: 'Data vs information?', a: 'Data = raw facts (85). Information = processed, meaningful data (“Rahul scored 85 in DBMS”).' },
        { q: 'One disadvantage of a DBMS?', a: 'Cost of hardware/software, complexity, needs a trained DBA, overhead for small apps, single point of failure.' },
      ]}
    >
      <Compare
        cols={[
          { title: 'File system', tint: 'pink', tag: 'old way', points: ['Same data copied in many files', 'Each program has its own format', 'No rollback on crash', 'Two users can overwrite each other', 'Security per file only'] },
          { title: 'DBMS', tint: 'green', tag: 'fix', points: ['One shared copy, less redundancy', 'Query with SQL — easy access', 'Transactions: all-or-nothing', 'Concurrency control (locks)', 'Users, roles, GRANT/REVOKE'] },
        ]}
      />
      <Label>Data → information</Label>
      <Flow tint="green" steps={['85 (raw data)', 'processed + context', '“Rahul scored 85 in DBMS” (information)']} />
    </MemoryCard>
  ),

  '1.2': () => (
    <MemoryCard
      code="1.2"
      title="Architecture & Data Abstraction"
      tint="blue"
      headline={<>Three levels hide complexity: <B>users see views</B>, designers see the <B>logical schema</B>, the system handles <B>physical storage</B>.</>}
      mnemonic={
        <>
          Read it bottom-up as <B>“P-L-V: Put, Link, View”</B> — <B>P</B>hysical = how it's <i>put</i> on disk, <B>L</B>ogical = what's stored and how it <i>links</i>, <B>V</B>iew = what each user <i>sees</i>. Tiers: <B>1</B> = all on one machine, <B>2</B> = client talks to DB, <B>3</B> = a server sits between.
        </>
      }
      recall={[
        { q: 'The three levels of abstraction, bottom to top?', a: 'Physical (internal) → Logical (conceptual) → View (external).' },
        { q: 'Who uses the 3-tier architecture and why?', a: 'Web apps: client ↔ application server ↔ DB. Better security (no direct DB access), scalability, business logic in the middle.' },
        { q: 'How many external schemas can a DB have?', a: 'Many — one per user group. Only one conceptual and one internal schema.' },
      ]}
    >
      <Duo>
        <Nested
          layers={[
            { label: 'View level', note: 'many external schemas — what each user sees', tint: 'green' },
            { label: 'Logical level', note: 'one conceptual schema — tables, keys, constraints', tint: 'blue' },
            { label: 'Physical level', note: 'one internal schema — files, indexes, blocks', tint: 'violet' },
          ]}
        />
        <ThreeSchema />
      </Duo>
      <Label>Tiers</Label>
      <TierDiagram />
    </MemoryCard>
  ),

  '1.3': () => (
    <MemoryCard
      code="1.3"
      title="Data Models, Schema & Instance"
      tint="violet"
      headline={<>Schema = the <B>blueprint</B> (rarely changes). Instance = the <B>snapshot</B> of data right now (changes all the time).</>}
      mnemonic={
        <>
          <B>Schema is the class, instance is the object.</B> Or: schema = the <i>shape of the glass</i>, instance = the <i>water in it right now</i>. Models in order of age: <B>“Hi, Net, Rel, ER, OO”</B> — Hierarchical (tree), Network (graph), Relational (tables), ER (diagram), Object-oriented.
        </>
      }
      recall={[
        { q: 'Schema or instance: STUDENT(Roll, Name, Age)?', a: 'Schema — it is the structure. The 4 rows currently in STUDENT are the instance.' },
        { q: 'Which data model uses a tree with parent–child links?', a: 'Hierarchical (1:N only). The network model allows many parents (graph).' },
        { q: 'Another name for schema / instance?', a: 'Schema = intension (metadata). Instance = extension / database state.' },
      ]}
    >
      <Compare
        cols={[
          { title: 'Schema', tint: 'violet', tag: 'design time', points: [<K key="s">STUDENT(Roll, Name, Age)</K>, 'Logical structure + constraints', 'Changes rarely (ALTER)'] },
          { title: 'Instance', tint: 'yellow', tag: 'run time', points: ['(1, Rahul, 20), (2, Priya, 19)…', 'Data at one moment', 'Changes with every INSERT/UPDATE'] },
        ]}
      />
      <Label>Data models</Label>
      <Tiles
        cols={4}
        items={[
          { term: 'Hierarchical', def: 'Tree · 1:N', tint: 'peach', badge: '🌳' },
          { term: 'Network', def: 'Graph · M:N via sets', tint: 'yellow', badge: '🕸' },
          { term: 'Relational', def: 'Tables · rows & columns', tint: 'green', badge: '▦' },
          { term: 'ER / OO', def: 'Diagram design · objects', tint: 'blue', badge: '◇' },
        ]}
      />
    </MemoryCard>
  ),

  '1.4': () => (
    <MemoryCard
      code="1.4"
      title="Data Independence"
      tint="yellow"
      headline={<>Change one level <B>without rewriting</B> the level above it.</>}
      mnemonic={
        <>
          <B>“Physical is Possible, Logical is Laborious.”</B> Physical independence (change storage, keep tables) is easy. Logical independence (change tables, keep apps) is hard — apps depend on the table structure.
        </>
      }
      recall={[
        { q: 'Adding an index — which independence protects the apps?', a: 'Physical data independence (internal schema changes, conceptual schema unchanged).' },
        { q: 'Splitting a table into two — which one?', a: 'Logical data independence — conceptual schema changes, external views/apps unchanged (via views).' },
        { q: 'Which is harder to achieve, and why?', a: 'Logical — application programs depend heavily on the logical structure.' },
      ]}
    >
      <Duo>
        <div className="rounded-xl p-3" style={{ backgroundColor: 'var(--tint-green)' }}>
          <div className="font-semibold" style={{ color: 'var(--ink-strong)' }}>Physical independence</div>
          <div className="text-[0.84rem] mt-1">Internal ↕ conceptual mapping absorbs the change.</div>
          <Chips tint="green" items={['new index', 'new file organisation', 'move to SSD', 'compression']} />
          <div className="text-[0.8rem] mt-1.5" style={{ color: 'var(--text-secondary)' }}>✓ easy</div>
        </div>
        <div className="rounded-xl p-3" style={{ backgroundColor: 'var(--tint-pink)' }}>
          <div className="font-semibold" style={{ color: 'var(--ink-strong)' }}>Logical independence</div>
          <div className="text-[0.84rem] mt-1">Conceptual ↕ external mapping (views) absorbs it.</div>
          <Chips tint="pink" items={['add a column', 'split a table', 'merge tables', 'new relationship']} />
          <div className="text-[0.8rem] mt-1.5" style={{ color: 'var(--text-secondary)' }}>✗ hard</div>
        </div>
      </Duo>
    </MemoryCard>
  ),

  '1.5': () => (
    <MemoryCard
      code="1.5"
      title="Overall Database Structure"
      tint="peach"
      headline={<>A query travels: <B>user → query processor → storage manager → disk</B>, and the answer comes back up.</>}
      mnemonic={
        <>
          Query processor = <B>“DDL-DML-Engine”</B> (interpreter, compiler, evaluation engine). Storage manager = <B>“A-T-F-B”: Authorization, Transaction, File, Buffer</B> managers. Disk holds <B>data, data dictionary, indices, statistics</B>.
        </>
      }
      recall={[
        { q: 'Four components of the storage manager?', a: 'Authorization & integrity manager, transaction manager, file manager, buffer manager.' },
        { q: 'What does the data dictionary hold?', a: 'Metadata — schemas, constraints, users, privileges (data about data).' },
        { q: 'Four types of database users?', a: 'Naïve users, application programmers, sophisticated users, DBA (+ specialised users).' },
      ]}
    >
      <Flow
        vertical
        numbered
        tint="peach"
        steps={[
          <>Users: <B>naïve · programmers · sophisticated · DBA</B></>,
          <>Query processor: <B>DDL interpreter · DML compiler · evaluation engine</B></>,
          <>Storage manager: <B>authorization · transaction · file · buffer</B></>,
          <>Disk: <B>data files · data dictionary · indices · statistics</B></>,
        ]}
      />
      <Label>DBA's job in five words</Label>
      <Chips tint="peach" items={['schema definition', 'storage structure', 'grant access', 'backup & recovery', 'performance tuning']} />
    </MemoryCard>
  ),

  '1.6': () => (
    <MemoryCard
      code="1.6"
      title="ER Model Concepts & Notation"
      tint="green"
      headline={<>The <B>shape tells you the meaning</B>: rectangle = entity, ellipse = attribute, diamond = relationship.</>}
      mnemonic={
        <>
          <B>Double = “more”</B>: double rectangle = weak entity (needs more help), double ellipse = multivalued (more values), double diamond = identifying relationship. <B>Dashed</B> ellipse = derived (“calculated, not stored”). <B>Underline</B> = key.
        </>
      }
      recall={[
        { q: 'Symbol for a multivalued attribute? A derived one?', a: 'Double ellipse (Phone*). Dashed ellipse (Age from DOB).' },
        { q: 'What is a weak entity?', a: 'An entity with no key of its own; identified by its owner’s key + a partial key (dashed underline). Double rectangle.' },
        { q: 'Composite vs simple attribute?', a: 'Composite splits into parts (Name → First, Last). Simple cannot be divided (Roll_No).' },
      ]}
    >
      <Pairs
        tint="green"
        rows={[
          ['▭ Rectangle', 'Strong entity (Student)'],
          ['▭▭ Double rectangle', 'Weak entity (Dependent)'],
          ['◯ Ellipse', 'Attribute · underlined = key'],
          ['◎ Double ellipse', 'Multivalued (Phone numbers)'],
          ['◌ Dashed ellipse', 'Derived (Age ← DOB)'],
          ['◇ Diamond', 'Relationship (Enrolls)'],
          ['◈ Double diamond', 'Identifying relationship (owner ↔ weak)'],
          ['═ Double line', 'Total participation'],
        ]}
      />
    </MemoryCard>
  ),

  '1.7': () => (
    <MemoryCard
      code="1.7"
      title="Relationships, Mapping Constraints & ER Keys"
      tint="blue"
      headline={<>Every relationship line answers two questions: <B>how many?</B> (cardinality) and <B>must it?</B> (participation).</>}
      mnemonic={
        <>
          <B>Cardinality = count, Participation = compulsion.</B> Total (double line) = “every one <i>must</i> take part” — every Loan must have a Branch. Partial (single line) = “may”. Degree: <B>uni-, bi-, ter-nary</B> = 1, 2, 3 entity sets.
        </>
      }
      recall={[
        { q: 'Four mapping cardinalities with an example each?', a: '1:1 Person–Passport, 1:N Dept–Employee, N:1 Employee–Dept, M:N Student–Course.' },
        { q: 'Total vs partial participation?', a: 'Total: every entity must participate (double line). Partial: some may not (single line).' },
        { q: 'What is the degree of a relationship?', a: 'Number of entity sets in it: unary (recursive, e.g. manages), binary, ternary.' },
      ]}
    >
      <Tiles
        cols={4}
        items={[
          { term: '1 : 1', def: 'Person — Passport', tint: 'green', badge: '1' },
          { term: '1 : N', def: 'Dept — Employees', tint: 'blue', badge: '2' },
          { term: 'N : 1', def: 'Employees — Dept', tint: 'violet', badge: '3' },
          { term: 'M : N', def: 'Students — Courses', tint: 'pink', badge: '4' },
        ]}
      />
      <Duo>
        <Compare
          cols={[
            { title: 'Total ═', tint: 'blue', points: ['Every entity must take part', 'Loan ═ Borrower'] },
            { title: 'Partial —', tint: 'yellow', points: ['Some may not', 'Customer — Borrower'] },
          ]}
        />
        <MiniTable
          head={['Degree', 'Example']}
          rows={[
            ['Unary', 'Employee manages Employee'],
            ['Binary', 'Student enrolls Course'],
            ['Ternary', 'Supplier–Part–Project'],
          ]}
        />
      </Duo>
    </MemoryCard>
  ),

  '1.8': () => (
    <MemoryCard
      code="1.8"
      title="Generalization, Specialization & Aggregation"
      tint="violet"
      headline={<><B>Specialization goes down</B> (split into subclasses), <B>generalization goes up</B> (merge into a superclass), <B>aggregation boxes a relationship</B> so it can join another one.</>}
      mnemonic={
        <>
          <B>“Special = Split, General = Gather.”</B> Both draw an <B>ISA</B> triangle. Aggregation = <B>“relationship in a box”</B> — use it when a relationship must relate to an entity (Employee works-on Project, <i>that work</i> uses Machinery).
        </>
      }
      recall={[
        { q: 'Top-down or bottom-up: specialization?', a: 'Top-down — Employee split into Engineer, Manager.' },
        { q: 'What problem does aggregation solve?', a: 'ER cannot connect a relationship to another relationship/entity; aggregation treats the relationship as a higher-level entity.' },
        { q: 'Disjoint vs overlapping; total vs partial (in ISA)?', a: 'Disjoint: entity in at most one subclass (d). Overlapping: in many (o). Total: every superclass entity must be in some subclass.' },
      ]}
    >
      <Duo>
        <div>
          <IsaDiagram />
        </div>
        <Compare
          cols={[
            { title: 'Specialization ↓', tint: 'violet', points: ['Top-down', 'Find sub-groups with extra attributes', 'Employee → Engineer, Manager'] },
            { title: 'Generalization ↑', tint: 'green', points: ['Bottom-up', 'Common attributes → superclass', 'Car, Truck → Vehicle'] },
          ]}
        />
      </Duo>
      <Flow tint="yellow" steps={['Employee', '◇ works-on', 'Project', <>⬚ box them = <B>aggregation</B></>, '◇ uses', 'Machinery']} />
    </MemoryCard>
  ),

  '1.9': () => (
    <MemoryCard
      code="1.9"
      title="Reducing ER Diagrams to Tables"
      tint="peach"
      headline={<>Each ER piece has a <B>fixed conversion rule</B> — and only <B>M:N and multivalued</B> attributes get a table of their own.</>}
      mnemonic={
        <>
          <B>“Many-to-many makes a middleman.”</B> M:N → new table with both keys. 1:N → put the 1-side key into the <B>N side</B> (“the many carries the foreign key”). Weak entity → <B>owner key + partial key</B>.
        </>
      }
      recall={[
        { q: 'Student (M:N) Course with Grade — how many tables?', a: '3: Student, Course, Enroll(Roll, Course_ID, Grade) with composite PK.' },
        { q: 'Dept (1:N) Employee — where does the FK go?', a: 'In Employee (the N side): Employee(…, Dept_ID FK).' },
        { q: 'Multivalued Phone of Customer?', a: 'Separate table Customer_Phone(Cust_ID, Phone), PK both.' },
      ]}
    >
      <Pairs
        tint="peach"
        rows={[
          ['Strong entity', 'Table; key → PK'],
          ['Composite attr.', 'Only the leaf parts become columns'],
          ['Multivalued attr.', <>New table <K>(PK, value)</K></>],
          ['Derived attr.', 'Not stored (computed)'],
          ['Weak entity', <>Table, PK = <K>owner PK + partial key</K></>],
          ['1 : 1', 'FK on either side (prefer the total side)'],
          ['1 : N', <>FK goes to the <B>N</B> side</>],
          ['M : N', <>New table, PK = <K>both keys</K> + rel. attributes</>],
        ]}
      />
    </MemoryCard>
  ),

  '1.10': () => (
    <MemoryCard
      code="1.10"
      title="Use Cases: Banking & NHL"
      tint="green"
      headline={<>Any “draw an ER diagram” question = <B>nouns → entities, verbs → relationships</B>, then mark keys, ratios and participation.</>}
      mnemonic={
        <>
          <B>“KAR-PA”</B> checklist for marks — <B>K</B>eys underlined, <B>A</B>ttribute variety (composite, multivalued, derived), <B>R</B>atios on every line, <B>P</B>articipation (double lines), <B>A</B>ssumptions written below.
        </>
      }
      recall={[
        { q: 'Which banking entity is weak and who owns it?', a: 'Payment — owned by Loan; PK (Loan_No, Pay_No).' },
        { q: 'How do you show home and visiting team in NHL?', a: 'Two relationships between Team and Game (two roles of the same entity) → Home_Team_ID and Visitor_Team_ID in Game.' },
        { q: 'Banking: Customer–Account ratio?', a: 'M:N via Depositor (a customer has many accounts, a joint account has many customers).' },
      ]}
    >
      <Duo>
        <div>
          <Label>Banking</Label>
          <Tiles
            items={[
              { term: 'Branch', def: 'Branch_Name, City, Assets', tint: 'blue' },
              { term: 'Customer', def: 'Cust_ID, Name, Phone*', tint: 'green' },
              { term: 'Account', def: 'Acc_No, Balance', tint: 'yellow' },
              { term: 'Loan ⟶ Payment', def: 'Payment is weak', tint: 'pink' },
            ]}
          />
        </div>
        <div>
          <Label>National Hockey League</Label>
          <Tiles
            items={[
              { term: 'Team', def: '1:N players, 1:1 coach', tint: 'blue' },
              { term: 'Player', def: 'total participation in Team', tint: 'green' },
              { term: 'Game', def: 'Home team + Visitor team', tint: 'yellow' },
              { term: 'Plays_In', def: 'Player M:N Game (goals)', tint: 'pink' },
            ]}
          />
        </div>
      </Duo>
      <Spectrum
        left="start"
        right="finish"
        stops={[
          { label: 'Nouns', tint: 'green' },
          { label: 'Keys', tint: 'blue' },
          { label: 'Verbs', tint: 'violet' },
          { label: '1/N/M', tint: 'yellow' },
          { label: 'Assume', tint: 'peach' },
        ]}
      />
    </MemoryCard>
  ),
};

