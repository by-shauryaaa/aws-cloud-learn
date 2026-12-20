import type { ReactNode } from 'react';
import { B, Flow, MiniTable, Tex, Tiles } from '../revision/Visuals';
import { Acronym, Formula, MemoryCard, Spectrum } from './Memory';

export const unit3Recaps: Record<string, () => ReactNode> = {
  '3.1': () => (
    <MemoryCard
      code="3.1"
      title="Functional Dependencies"
      tint="yellow"
      headline={<><Tex>{'X \\to Y'}</Tex>: <B>same X ⇒ same Y</B>. Partial breaks 2NF, transitive breaks 3NF.</>}
      mnemonic={<><B>Partial</B> = part of the key is enough · <B>Transitive</B> = passes through a middleman (Roll → Dept → HOD).</>}
    >
      <Tiles
        cols={4}
        items={[
          { term: 'Trivial', def: 'AB → A', tint: 'green' },
          { term: 'Partial', def: '✗ 2NF', tint: 'pink' },
          { term: 'Transitive', def: '✗ 3NF', tint: 'yellow' },
          { term: 'Multivalued', def: '✗ 4NF', tint: 'peach' },
        ]}
      />
    </MemoryCard>
  ),

  '3.2': () => (
    <MemoryCard
      code="3.2"
      title="Armstrong's Axioms"
      tint="violet"
      headline={<>Axioms <B>RAT</B> (sound and complete); derived rules <B>UDP</B>.</>}
      mnemonic={<><B>RAT</B> = Reflexive, Augment, Transitive · <B>UDP</B> = Union, Decomposition, Pseudo-transitive.</>}
    >
      <Acronym
        letters={[
          { l: 'R', word: 'Reflexivity', note: <Tex>{'Y \\subseteq X \\Rightarrow X \\to Y'}</Tex>, tint: 'violet' },
          { l: 'A', word: 'Augmentation', note: <Tex>{'X \\to Y \\Rightarrow XZ \\to YZ'}</Tex>, tint: 'blue' },
          { l: 'T', word: 'Transitivity', note: <Tex>{'X \\to Y \\to Z \\Rightarrow X \\to Z'}</Tex>, tint: 'green' },
        ]}
      />
    </MemoryCard>
  ),

  '3.3': () => (
    <MemoryCard
      code="3.3"
      title="Closure & Candidate Keys"
      tint="green"
      headline={<><Tex>{'X^+'}</Tex> = all X reaches. <Tex>{'X^+'}</Tex> = R ⇒ super key; minimal ⇒ candidate key.</>}
      mnemonic={<><B>“Left-only must stay, right-only must go.”</B> Start the closure from the left-only attributes.</>}
    >
      <Flow tint="green" steps={['X⁺ = X', 'add RHS when LHS ⊆ X⁺', 'repeat', 'X⁺ = R ?']} />
    </MemoryCard>
  ),

  '3.4': () => (
    <MemoryCard
      code="3.4"
      title="FD Equivalence & Minimal Cover"
      tint="blue"
      headline={<>F ≡ G if <B>each covers the other</B>. Minimal cover = smallest equivalent set.</>}
      mnemonic={<><B>“Split, Shrink, Strike”</B> — split RHS, shrink LHS, strike redundant FDs.</>}
    >
      <Flow numbered tint="blue" steps={['Split RHS', 'Shrink LHS', 'Strike redundant']} />
    </MemoryCard>
  ),

  '3.5': () => (
    <MemoryCard
      code="3.5"
      title="Anomalies, 1NF & 2NF"
      tint="pink"
      headline={<>Normalization removes <B>Insert, Update, Delete</B> anomalies. 1NF = atomic cells; 2NF = no partial dependency.</>}
      mnemonic={<><B>“The key (1NF), the whole key (2NF), and nothing but the key (3NF).”</B></>}
    >
      <Acronym
        letters={[
          { l: 'I', word: 'Insertion', tint: 'pink' },
          { l: 'U', word: 'Update', tint: 'yellow' },
          { l: 'D', word: 'Deletion', tint: 'peach' },
        ]}
      />
    </MemoryCard>
  ),

  '3.6': () => (
    <MemoryCard
      code="3.6"
      title="3NF, BCNF & Highest NF"
      tint="violet"
      headline={<>For <Tex>{'X \\to A'}</Tex>: <B>BCNF</B> needs X super key; <B>3NF</B> also allows A prime.</>}
      mnemonic={<><B>“3NF has a Prime Pass, BCNF has no Pass.”</B> The worst FD decides the highest NF.</>}
    >
      <MiniTable
        head={['X', 'A', 'Verdict']}
        rows={[
          ['super key', 'any', 'BCNF ✓'],
          ['not super key', 'prime', '3NF only'],
          ['part of key', 'non-prime', '✗ 2NF'],
          ['non-key', 'non-prime', '✗ 3NF'],
        ]}
      />
    </MemoryCard>
  ),

  '3.7': () => (
    <MemoryCard
      code="3.7"
      title="Lossless Join & Dependency Preservation"
      tint="green"
      headline={<>Lossless = join gives back <B>exactly R</B>. Dependency preserving = every FD checkable in <B>one piece</B>.</>}
      mnemonic={<><B>“Share a key, or pay with fake rows.”</B> 3+ pieces: chase matrix — a row of all <B>a</B> = lossless.</>}
    >
      <Formula tex={'R_1 \\cap R_2 \\to R_1 \\;\\text{ or }\\; R_1 \\cap R_2 \\to R_2'} tint="green" />
    </MemoryCard>
  ),

  '3.8': () => (
    <MemoryCard
      code="3.8"
      title="MVD & 4NF, JD & 5NF"
      tint="peach"
      headline={<>MVD = one X with <B>two independent lists</B> → split them (4NF). 5NF = no further lossless split.</>}
      mnemonic={<>2 instructors × 2 books = <B>4 rows of every combination</B> — that’s the MVD smell.</>}
    >
      <Flow tint="peach" steps={['(Course, Instructor, Book)', '(Course, Instructor) + (Course, Book)']} />
    </MemoryCard>
  ),

  '3.9': () => (
    <MemoryCard
      code="3.9"
      title="Normalization Case Study"
      tint="yellow"
      headline={<>Same routine every time; <B>name the dependency</B> you remove at each step.</>}
      mnemonic={<>Finish with the final tables — <B>PK underlined, FK marked</B>.</>}
    >
      <Spectrum
        left="raw"
        right="3NF"
        stops={[
          { label: 'FDs', tint: 'blue' },
          { label: '1NF', tint: 'pink' },
          { label: 'Key', tint: 'violet' },
          { label: '2NF', tint: 'yellow' },
          { label: '3NF', tint: 'green' },
        ]}
      />
    </MemoryCard>
  ),
};
