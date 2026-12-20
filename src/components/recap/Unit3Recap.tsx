import type { ReactNode } from 'react';
import { B, Compare, Flow, Ladder, MiniTable, Tex, Tiles } from '../revision/Visuals';
import { Acronym, Formula, MemoryCard, Pairs, Spectrum } from './Memory';

export const unit3Recaps: Record<string, () => ReactNode> = {
  '3.1': () => (
    <MemoryCard
      code="3.1"
      title="Functional Dependencies"
      tint="yellow"
      headline={<><Tex>{'X \\to Y'}</Tex>: whenever two rows have the <B>same X, they have the same Y</B>.</>}
      mnemonic={<><B>Partial</B> = part of the key is enough · <B>Transitive</B> = passes through a middleman (Roll → Dept → HOD).</>}
    >
      <Tiles
        cols={3}
        items={[
          { term: 'Trivial', def: <><Tex>{'Y \\subseteq X'}</Tex> · AB → A</>, tint: 'green' },
          { term: 'Non-trivial', def: <><Tex>{'Y \\not\\subseteq X'}</Tex> · Roll → Name</>, tint: 'blue' },
          { term: 'Full', def: 'needs the whole key', tint: 'violet' },
          { term: 'Partial', def: 'part of key → non-prime · ✗ 2NF', tint: 'pink' },
          { term: 'Transitive', def: 'key → non-key → non-key · ✗ 3NF', tint: 'yellow' },
          { term: 'Multivalued', def: <><Tex>{'X \\twoheadrightarrow Y'}</Tex> · ✗ 4NF</>, tint: 'peach' },
        ]}
      />
    </MemoryCard>
  ),

  '3.2': () => (
    <MemoryCard
      code="3.2"
      title="Armstrong's Axioms"
      tint="violet"
      headline={<>Three axioms generate every FD — they are <B>sound and complete</B>.</>}
      mnemonic={<><B>RAT</B> are the axioms; <B>UDP</B> are derived. Every derived proof = augment, then transit.</>}
    >
      <Acronym
        letters={[
          { l: 'R', word: 'Reflexivity', note: <Tex>{'Y \\subseteq X \\Rightarrow X \\to Y'}</Tex>, tint: 'violet' },
          { l: 'A', word: 'Augmentation', note: <Tex>{'X \\to Y \\Rightarrow XZ \\to YZ'}</Tex>, tint: 'blue' },
          { l: 'T', word: 'Transitivity', note: <Tex>{'X \\to Y,\\ Y \\to Z \\Rightarrow X \\to Z'}</Tex>, tint: 'green' },
        ]}
      />
      <Pairs
        tint="violet"
        rows={[
          ['Union', <Tex key="u">{'X \\to Y,\\ X \\to Z \\Rightarrow X \\to YZ'}</Tex>],
          ['Decomposition', <Tex key="d">{'X \\to YZ \\Rightarrow X \\to Y'}</Tex>],
          ['Pseudo-transitive', <Tex key="p">{'X \\to Y,\\ WY \\to Z \\Rightarrow WX \\to Z'}</Tex>],
        ]}
      />
    </MemoryCard>
  ),

  '3.3': () => (
    <MemoryCard
      code="3.3"
      title="Closure & Candidate Keys"
      tint="green"
      headline={<><Tex>{'X^+'}</Tex> = everything X can reach. <Tex>{'X^+ = R'}</Tex> ⇒ super key; minimal too ⇒ <B>candidate key</B>.</>}
      mnemonic={<><B>“Left-only must stay, right-only must go.”</B> Start the closure from the left-only attributes.</>}
    >
      <Flow numbered tint="green" steps={['X⁺ = X', 'LHS inside X⁺? add RHS', 'repeat until no change', 'X⁺ = R ⇒ super key']} />
      <Tiles
        cols={3}
        items={[
          { term: 'Left-only', def: 'in EVERY key', tint: 'green' },
          { term: 'Both sides', def: 'try adding one by one', tint: 'yellow' },
          { term: 'Right-only', def: 'in NO key', tint: 'pink' },
        ]}
      />
    </MemoryCard>
  ),

  '3.4': () => (
    <MemoryCard
      code="3.4"
      title="FD Equivalence & Minimal Cover"
      tint="blue"
      headline={<>F ≡ G when <B>each covers the other</B>. The minimal cover is the smallest equivalent set.</>}
      mnemonic={<><B>“Split, Shrink, Strike.”</B> To check F covers G: closure of each G-LHS using F.</>}
    >
      <Pairs
        tint="blue"
        rows={[
          ['1 · Split', 'X → AB becomes X → A, X → B'],
          ['2 · Shrink', 'XY → A: if A ∈ X⁺, drop Y'],
          ['3 · Strike', 'remove X → A if A still in X⁺ without it'],
        ]}
      />
    </MemoryCard>
  ),

  '3.5': () => (
    <MemoryCard
      code="3.5"
      title="Anomalies, 1NF & 2NF"
      tint="pink"
      headline={<>Normalization splits tables to kill redundancy. <B>1NF</B> = atomic cells; <B>2NF</B> = no partial dependency.</>}
      mnemonic={<><B>“The key (1NF), the whole key (2NF), and nothing but the key (3NF).”</B></>}
    >
      <Acronym
        letters={[
          { l: 'I', word: 'Insertion', note: 'can’t add a fact alone', tint: 'pink' },
          { l: 'U', word: 'Update', note: 'change one row, miss others', tint: 'yellow' },
          { l: 'D', word: 'Deletion', note: 'delete one fact, lose another', tint: 'peach' },
        ]}
      />
      <Flow tint="green" steps={['(SID, CID, CName)', '2NF ⇒ (SID, CID) + (CID, CName)']} />
    </MemoryCard>
  ),

  '3.6': () => (
    <MemoryCard
      code="3.6"
      title="3NF, BCNF & Highest NF"
      tint="violet"
      headline={<>For every <Tex>{'X \\to A'}</Tex>: <B>BCNF</B> needs X to be a super key; <B>3NF</B> also accepts A prime.</>}
      mnemonic={<><B>“3NF has a Prime Pass, BCNF has no Pass.”</B> The worst FD decides the highest NF.</>}
    >
      <MiniTable
        head={['X (left)', 'A (right)', 'Verdict']}
        rows={[
          ['super key', 'anything', 'BCNF ✓'],
          ['not super key', 'prime', '3NF ✓ · BCNF ✗'],
          ['part of a key', 'non-prime', 'partial ⇒ ✗ 2NF'],
          ['non-key', 'non-prime', 'transitive ⇒ ✗ 3NF'],
        ]}
      />
    </MemoryCard>
  ),

  '3.7': () => (
    <MemoryCard
      code="3.7"
      title="Lossless Join & Dependency Preservation"
      tint="green"
      headline={<>Lossless = joining the pieces gives back <B>exactly R</B> — no spurious rows.</>}
      mnemonic={<><B>“Share a key, or pay with fake rows.”</B> 3+ pieces: chase matrix — a row of all <B>a</B>'s = lossless.</>}
    >
      <Formula tex={'R_1 \\cap R_2 \\to R_1 \\;\\text{ or }\\; R_1 \\cap R_2 \\to R_2'} caption="binary test (Heath’s theorem)" tint="green" />
      <Compare
        cols={[
          { title: 'Lossless', tint: 'green', tag: 'must', points: ['no spurious tuples', 'common attributes = key of one side'] },
          { title: 'Dependency preserving', tint: 'blue', tag: 'nice', points: ['each FD checkable inside one piece'] },
        ]}
      />
    </MemoryCard>
  ),

  '3.8': () => (
    <MemoryCard
      code="3.8"
      title="MVD & 4NF, JD & 5NF"
      tint="peach"
      headline={<>MVD = one X with <B>two independent lists</B>. 4NF splits them; 5NF = no further lossless split.</>}
      mnemonic={<>2 instructors × 2 books = <B>4 rows of every combination</B> — that’s the MVD smell.</>}
    >
      <Ladder
        steps={[
          { label: 'MVD', rule: <>Course ↠ Instructor, Course ↠ Book</>, tint: 'pink' },
          { label: '4NF', rule: <>(Course, Instructor) + (Course, Book)</>, tint: 'yellow' },
          { label: '5NF', rule: <>only a 3-way join rebuilds R → split into 3</>, tint: 'green' },
        ]}
      />
    </MemoryCard>
  ),

  '3.9': () => (
    <MemoryCard
      code="3.9"
      title="Normalization Case Study"
      tint="yellow"
      headline={<>Same routine every time, and <B>name the dependency</B> you remove at each step.</>}
      mnemonic={<>Finish with the final tables — <B>PK underlined, FK marked</B>.</>}
    >
      <Spectrum
        left="raw table"
        right="3NF schema"
        stops={[
          { label: 'FDs', tint: 'blue' },
          { label: '1NF', tint: 'pink' },
          { label: 'Key', tint: 'violet' },
          { label: '2NF', tint: 'yellow' },
          { label: '3NF', tint: 'green' },
        ]}
      />
      <Ladder
        steps={[
          { label: '1NF', rule: 'ORDER_INFO · key (Order_ID, Product_ID)', tint: 'pink' },
          { label: '2NF', rule: 'ORDER · PRODUCT · ORDER_LINE', tint: 'yellow' },
          { label: '3NF', rule: '+ CUSTOMER split out of ORDER', tint: 'green' },
        ]}
      />
    </MemoryCard>
  ),
};
