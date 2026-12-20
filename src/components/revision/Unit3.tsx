import { B, Chips, Compare, Flow, Hook, K, Label, Ladder, MiniTable, RCard, Tex, Tiles } from './Visuals';

export function Unit3Revision() {
  return (
    <>
      <RCard title="Functional dependency X → Y" topics={['3.1']}>
        <p className="mb-2">
          If two rows agree on <B>X</B>, they must agree on <B>Y</B>.
        </p>
        <Tiles
          cols={2}
          items={[
            { term: 'Trivial', def: <Tex>{'Y \\subseteq X'}</Tex>, tint: 'green' },
            { term: 'Non-trivial', def: <Tex>{'Y \\not\\subseteq X'}</Tex>, tint: 'blue' },
            { term: 'Partial', def: 'Non-prime depends on part of a CK', tint: 'pink' },
            { term: 'Transitive', def: <Tex>{'X \\to Y,\\; Y \\not\\to X,\\; Y \\to Z'}</Tex>, tint: 'yellow' },
          ]}
        />
      </RCard>

      <RCard title="Armstrong's inference rules" topics={['3.2']}>
        <MiniTable
          head={['Rule', 'If …', 'then …']}
          rows={[
            ['Reflexive', <Tex>{'Y \\subseteq X'}</Tex>, <Tex>{'X \\to Y'}</Tex>],
            ['Augmentation', <Tex>{'X \\to Y'}</Tex>, <Tex>{'XZ \\to YZ'}</Tex>],
            ['Transitive', <Tex>{'X \\to Y,\\ Y \\to Z'}</Tex>, <Tex>{'X \\to Z'}</Tex>],
            ['Union', <Tex>{'X \\to Y,\\ X \\to Z'}</Tex>, <Tex>{'X \\to YZ'}</Tex>],
            ['Decomposition', <Tex>{'X \\to YZ'}</Tex>, <Tex>{'X \\to Y,\\ X \\to Z'}</Tex>],
            ['Pseudo-transitive', <Tex>{'X \\to Y,\\ WY \\to Z'}</Tex>, <Tex>{'WX \\to Z'}</Tex>],
          ]}
        />
        <Hook>
          The first three (<B>R-A-T</B>) are the axioms; the other three are derived from them.
        </Hook>
      </RCard>

      <RCard title="Attribute closure X⁺ → candidate keys" topics={['3.3']} wide>
        <div className="grid @2xl:grid-cols-2 gap-4">
          <div>
            <Label>Algorithm</Label>
            <Flow
              vertical
              numbered
              tint="yellow"
              steps={['Start with X⁺ = X', 'For any FD whose LHS ⊆ X⁺, add its RHS', 'Repeat until nothing changes']}
            />
            <Label>Reading the result</Label>
            <Tiles
              cols={2}
              items={[
                { term: 'X⁺ = all of R', def: 'X is a super key', tint: 'green' },
                { term: '… and minimal', def: 'X is a candidate key', tint: 'green' },
                { term: 'Prime attribute', def: 'In some candidate key' },
                { term: 'Non-prime', def: 'In no candidate key' },
              ]}
            />
          </div>
          <div>
            <Label>Worked example</Label>
            <p className="text-[0.85rem] mb-2">
              <Tex>{'R(A,B,C,D),\\ F = \\{A \\to B,\\ B \\to C,\\ C \\to D\\}'}</Tex>
            </p>
            <Flow
              vertical
              tint="green"
              steps={[
                <Tex key="1">{'\\{A\\}'}</Tex>,
                <span key="2"><Tex>{'\\{A,B\\}'}</Tex> &nbsp;via A → B</span>,
                <span key="3"><Tex>{'\\{A,B,C\\}'}</Tex> &nbsp;via B → C</span>,
                <span key="4"><Tex>{'\\{A,B,C,D\\} = R'}</Tex> &nbsp;via C → D</span>,
              ]}
            />
            <p className="mt-2 text-[0.85rem]">
              So <B>A is a candidate key</B>.
            </p>
            <Hook>Shortcut: an attribute that never appears on any right-hand side must be in every candidate key.</Hook>
          </div>
        </div>
      </RCard>

      <RCard title="FD equivalence & minimal cover" topics={['3.4']}>
        <p className="mb-2">
          <Tex>{'F_1 \\equiv F_2'}</Tex> when every FD of <Tex>{'F_1'}</Tex> follows from <Tex>{'F_2'}</Tex> <B>and</B> vice versa.
        </p>
        <Label>Minimal (canonical) cover in 3 steps</Label>
        <Flow
          vertical
          numbered
          tint="violet"
          steps={[
            'Split RHS → one attribute each',
            'Drop redundant FDs (is RHS still in LHS⁺ without it?)',
            'Drop extraneous LHS attributes',
          ]}
        />
      </RCard>

      <RCard title="Why normalize? Anomalies" topics={['3.5']}>
        <Tiles
          cols={3}
          items={[
            { term: 'Insertion', def: 'Can’t add a fact without unrelated data', tint: 'pink' },
            { term: 'Update', def: 'Same fact in many rows; edits miss some', tint: 'pink' },
            { term: 'Deletion', def: 'Deleting a row loses another fact', tint: 'pink' },
          ]}
        />
        <Label>Normal forms nest</Label>
        <Chips items={['5NF ⊂ 4NF ⊂ BCNF ⊂ 3NF ⊂ 2NF ⊂ 1NF']} tint="yellow" />
      </RCard>

      <RCard title="Normal forms — each adds one rule" topics={['3.5', '3.6', '3.8']} wide>
        <div className="grid @2xl:grid-cols-[1.1fr_1fr] gap-4">
          <Ladder
            steps={[
              { label: '1NF', rule: 'Atomic (single-valued) cells, no repeating groups', tint: 'green' },
              { label: '2NF', rule: '+ no partial dependency', tint: 'blue' },
              { label: '3NF', rule: <>+ for each non-trivial X → Y: <B>X is a super key</B> or <B>Y is prime</B></>, tint: 'violet' },
              { label: 'BCNF', rule: <>+ <B>X must be a super key</B> (no exceptions)</>, tint: 'yellow' },
              { label: '4NF', rule: <>+ no non-trivial MVD <Tex>{'A \\twoheadrightarrow B'}</Tex></>, tint: 'peach' },
              { label: '5NF', rule: '+ no non-trivial join dependency (PJNF)', tint: 'pink' },
            ]}
          />
          <div>
            <Label>Check one FD X → Y</Label>
            <MiniTable
              head={['X', 'Y', 'Breaks']}
              firstColBold={false}
              rows={[
                ['Super key', 'anything', '— fine (BCNF)'],
                ['Not SK', 'prime', 'BCNF only'],
                ['Proper part of a CK', 'non-prime', '2NF (partial)'],
                ['Not part of any CK', 'non-prime', '3NF (transitive)'],
              ]}
            />
            <Hook>
              BCNF decomposition is always <B>lossless</B> but not always <B>dependency-preserving</B>; 3NF can always keep both.
            </Hook>
          </div>
        </div>
      </RCard>

      <RCard title="Good decomposition" topics={['3.7']} wide>
        <Compare
          cols={[
            {
              title: 'Lossless join',
              tag: 'must have',
              tint: 'green',
              points: [
                <>Joining the parts gives back exactly <Tex>{'R'}</Tex> — no spurious tuples</>,
                <>Binary test: <Tex>{'R_1 \\cap R_2 \\to R_1'}</Tex> or <Tex>{'R_1 \\cap R_2 \\to R_2'}</Tex></>,
                'i.e. the common attributes are a key of one side',
              ],
            },
            {
              title: 'Dependency preserving',
              tag: 'nice to have',
              tint: 'blue',
              points: [
                <><Tex>{'(F_1 \\cup F_2 \\cup \\dots \\cup F_n)^+ = F^+'}</Tex></>,
                'Every FD can be checked inside one table without joins',
              ],
            },
          ]}
        />
      </RCard>

      <RCard title="Case study: table → 3NF" topics={['3.9']} wide>
        <Flow
          numbered
          tint="yellow"
          steps={['Write the FDs', '1NF: one value per cell', 'Find the key', '2NF: move part-key FDs out', '3NF: move non-key → non-key FDs out', 'Underline PKs, mark FKs']}
        />
        <Label>Order example</Label>
        <Ladder
          steps={[
            { label: '1NF', rule: <>ORDER_INFO, key <K>(Order_ID, Product_ID)</K></>, tint: 'pink' },
            { label: '2NF', rule: <>ORDER · PRODUCT · ORDER_LINE(Order_ID, Product_ID, Qty)</>, tint: 'yellow' },
            { label: '3NF', rule: <>ORDER(Order_ID, Date, Cust_ID) + CUSTOMER(Cust_ID, Name, City)</>, tint: 'green' },
          ]}
        />
        <Hook>Each step removes one kind of dependency — say which one in your answer.</Hook>
      </RCard>
    </>
  );
}
