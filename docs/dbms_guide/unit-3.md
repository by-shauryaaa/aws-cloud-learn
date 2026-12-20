# Unit 3: Database Design and Normalization

## 3.1 Functional Dependencies & their Types *(Lecture 15)*

> [!DEF] Functional dependency (FD)
> In a relation R, $X \to Y$ (**X functionally determines Y**) means: whenever two tuples have the **same value of X**, they **must have the same value of Y**. X is the **determinant**, Y the **dependent**.

*Example:* in `Employee(Emp_Id, Emp_Name, Dept_Id, Dept_Name)`: `Emp_Id → Emp_Name`, `Dept_Id → Dept_Name`.

> [!TRAP] Direction
> `DeptId → DeptName` reads "DeptId **determines** DeptName", i.e. "DeptName **depends on** DeptId". Don't swap them when writing.

### Checking an FD on a table

$X \to Y$ is **violated** if you find two rows with the same X but different Y. Rows with different X never violate it.

| A | B |
|---|---|
| 1 | x |
| 1 | x |
| 2 | y |

$A \to B$ holds. $B \to A$ also holds here (x always with 1).

### Types of FDs

```tiles
Trivial :: $X \to Y$ with $Y \subseteq X$ — e.g. $AB \to A$. Always true. {green}
Non-trivial :: $Y \not\subseteq X$ — e.g. $Roll \to Name$ {blue}
Completely non-trivial :: $X \cap Y = \emptyset$ {blue}
Full :: Y depends on the whole X, not on any proper subset of X {violet}
Partial :: A **non-prime** attribute depends on **part** of a candidate key — breaks 2NF {pink}
Transitive :: $X \to Y$, $Y \not\to X$, $Y \to Z$ ⇒ $X \to Z$ — breaks 3NF {yellow}
Multivalued :: $X \twoheadrightarrow Y$ — one X gives a set of Y values, independent of the rest — breaks 4NF {peach}
```

**Partial dependency example:** `StudentProject(StudentID, ProjectNo, StudentName, ProjectName)`; key = (StudentID, ProjectNo); `StudentID → StudentName` is partial.

**Transitive dependency example:** `Book → Author`, `Author → Author_Age` ⇒ `Book → Author_Age` (transitive through Author).

### Problems caused by transitive dependency (also asked)

In `Student(Roll, Name, Dept_ID, Dept_Head)` with `Roll → Dept_ID → Dept_Head`:
1. **Update anomaly** — if a department's head changes, every student row of that department must be updated; missing one creates inconsistency.
2. **Insertion anomaly** — a new department with its head cannot be stored until at least one student joins it.
3. **Deletion anomaly** — deleting the last student of a department also deletes who heads that department.
4. **Redundancy** — Dept_Head is repeated for every student.


## 3.2 Armstrong's Axioms & Inference Rules *(Lecture 15)*

> [!DEF] Inference rules
> Rules used to **derive new FDs from a given set F**. Armstrong's axioms are **sound** (derive only correct FDs) and **complete** (derive all FDs in $F^+$).

| # | Rule | If | Then | Example |
|---|---|---|---|---|
| IR1 | **Reflexivity** | $Y \subseteq X$ | $X \to Y$ | $AB \to A$ |
| IR2 | **Augmentation** | $X \to Y$ | $XZ \to YZ$ | $A \to B \Rightarrow AC \to BC$ |
| IR3 | **Transitivity** | $X \to Y,\ Y \to Z$ | $X \to Z$ | $A \to B, B \to C \Rightarrow A \to C$ |
| IR4 | Union (additive) | $X \to Y,\ X \to Z$ | $X \to YZ$ | |
| IR5 | Decomposition (projective) | $X \to YZ$ | $X \to Y,\ X \to Z$ | |
| IR6 | Pseudo-transitivity | $X \to Y,\ WY \to Z$ | $WX \to Z$ | |

> [!TIP] Remember
> **R-A-T** (Reflexive, Augment, Transitive) are the **three axioms**. **U-D-P** (Union, Decomposition, Pseudo-transitive) are **derived** from them.

### Proofs (write these for "explain in detail")

**Union:** $X \to Y$ and $X \to Z$.
1. $X \to XY$ — augment $X \to Y$ with X ($XX = X$).
2. $XY \to YZ$ — augment $X \to Z$ with Y.
3. $X \to YZ$ — transitivity on 1 and 2. ∎

**Decomposition:** $X \to YZ$.
1. $YZ \to Y$ — reflexivity.
2. $X \to Y$ — transitivity. (Similarly $X \to Z$.) ∎

**Pseudo-transitivity:** $X \to Y$ and $WY \to Z$.
1. $WX \to WY$ — augment $X \to Y$ with W.
2. $WX \to Z$ — transitivity with $WY \to Z$. ∎

### Role in database design

- Finding **closures** and **candidate keys**.
- Testing whether an FD is **implied** by F.
- Checking **equivalence** of two FD sets and finding the **minimal cover**.
- Testing **normal forms**, **lossless join** and **dependency preservation** during normalization.


## 3.3 Closure of Attributes & Finding Candidate Keys *(Lectures 15 & 16)*

> [!DEF] Attribute closure $X^+$
> The **set of all attributes functionally determined by X** using the FDs in F.
> **$F^+$** (closure of F) = the set of **all FDs** that can be derived from F.

> [!METHOD] Computing $X^+$
> 1. Start with $X^+ = X$.
> 2. Scan the FDs: if the **whole LHS is inside $X^+$**, add the RHS to $X^+$.
> 3. Repeat until nothing new is added.

**Example:** R(A, B, C, D, E), F = {A → B, B → C, CD → E}. Find $(AD)^+$.

```steps
@tint yellow
$(AD)^+ = \{A, D\}$
A → B gives $\{A, B, D\}$
B → C gives $\{A, B, C, D\}$
CD → E gives $\{A, B, C, D, E\}$ = all of R ⇒ AD is a super key
```

### Uses of closure

- $X^+$ contains **all attributes** ⇒ X is a **super key**.
- X is a super key and **no proper subset** is ⇒ X is a **candidate key**.
- $X \to Y$ is implied by F **iff** $Y \subseteq X^+$.

> [!METHOD] Finding ALL candidate keys quickly
> 1. Split the attributes into three groups:
>    - **L-only** — appear only on the left side (or nowhere): **must be in every key**.
>    - **R-only** — appear only on the right side: **never in any key**.
>    - **Both sides** — may or may not be in a key.
> 2. Find the closure of the L-only set. If it is all of R, it is the **only** candidate key — stop.
> 3. Otherwise, add attributes from the "both" group one at a time (then two at a time…) and take closures. Keep the **minimal** sets whose closure = R.
> 4. Write **prime attributes** = union of all candidate keys; the rest are **non-prime**.

**Example:** R(A, B, C, D, E, H), F = {A → B, BC → D, E → C, D → A}

- L-only: **E, H**. R-only: none. Both: A, B, C, D.
- $(EH)^+ = \{E, H, C\}$ — not all.
- $(AEH)^+ = \{A, E, H, B, C, D\}$ ✓ · $(BEH)^+ = \{B, E, H, C, D, A\}$ ✓ · $(DEH)^+ = \{D, E, H, A, C, B\}$ ✓ · $(CEH)^+ = \{C, E, H\}$ ✗
- **Candidate keys: AEH, BEH, DEH**; prime = {A, B, D, E, H}; non-prime = {C}.

**GATE 2014 example:** R(E, F, G, H, I, J, K, L, M, N), F = {EF → G, F → IJ, EH → KL, K → M, L → N}. L-only = E, F, H. $(EFH)^+$ = all ⇒ **key = EFH**.


## 3.4 FD Equivalence & Minimal Cover *(Lectures 16 & 17)*

### Equivalence of two FD sets

F and G are **equivalent** ($F \equiv G$) if $F^+ = G^+$, i.e. **F covers G and G covers F**.

> [!METHOD] Checking F ≡ G
> 1. **F covers G?** For every FD $X \to Y$ in G, compute $X^+$ **using F**. If $Y \subseteq X^+$ for all, then $F \supseteq G$.
> 2. **G covers F?** Repeat the other way using G.
> 3. Both true ⇒ equivalent. If either fails ⇒ not equivalent (say which FD fails).

**Example:** R(A, B, C, D), F1 = {A → B, B → C, AB → D}, F2 = {A → B, B → C, A → C, A → D}
- F1 in F2: A→B ✓, B→C ✓, AB→D: $(AB)^+_{F2} = ABCD$ ✓
- F2 in F1: A→C: $A^+_{F1} = ABCD$ ✓, A→D ✓
- **F1 ≡ F2.**

### Minimal (canonical / irreducible) cover

> [!DEF] Minimal cover
> A simplest set $F_c$ equivalent to F in which (1) every RHS has **one attribute**, (2) **no FD is redundant**, (3) **no LHS has an extraneous attribute**.

> [!METHOD] Three steps to the minimal cover
> 1. **Split RHS:** $X \to AB$ becomes $X \to A$, $X \to B$ (decomposition rule).
> 2. **Remove extraneous LHS attributes:** for $XY \to A$, if $A \in X^+$ (using the full current F), drop Y.
> 3. **Remove redundant FDs:** for each $X \to A$, delete it **temporarily**, compute $X^+$ with the rest. If A is still in $X^+$, the FD is redundant — remove it permanently.
>
> *(Lecture notes do step 3 before step 2; either order is accepted — just recheck at the end.)*

**Worked example:** F = {A → B, C → B, D → ABC, AC → D}

```steps
@tint violet
Split RHS: A→B, C→B, D→A, D→B, D→C, AC→D
LHS of AC→D: $A^+ = AB$, $C^+ = CB$ — neither contains D, so keep AC
Redundant? Remove D→B: $D^+ = \{D, A, C, B\}$ still has B ⇒ redundant, drop it
Others: A→B (A⁺ = A without it), C→B, D→A, D→C, AC→D all needed
Minimal cover = {A→B, C→B, D→A, D→C, AC→D}
```


## 3.5 Normalization, Anomalies, 1NF & 2NF *(Lecture 18)*

> [!DEF] Normalization
> The process of **decomposing a relation into smaller, well-structured relations** to **reduce redundancy** and remove **insertion, update and deletion anomalies**, using functional and multivalued dependencies. Each normal form is a stricter condition.

### Anomalies (problems of a badly designed table)

**STUDENT_COURSE(Roll, Name, Course_ID, Course_Name, Fee)**

```tiles
@cols 3
Insertion anomaly :: Can't add a new course until some student takes it (Roll is part of the key, can't be NULL) {pink}
Update anomaly :: Course fee repeated in many rows; changing it in one row only → inconsistency {pink}
Deletion anomaly :: Deleting the only student of a course also deletes the course's details {pink}
```

**Advantages of normalization:** less redundancy and storage, no anomalies, better consistency and integrity, smaller tables that are easier to maintain, a clearer design.
**Disadvantage:** more tables → more joins → queries can be slower.

### Normal forms nest

$$5NF \subset 4NF \subset BCNF \subset 3NF \subset 2NF \subset 1NF$$

| NF | Condition (on top of the previous one) | Removes |
|---|---|---|
| 1NF | All values **atomic**, no repeating groups | Multivalued/composite cells |
| 2NF | No **partial** dependency of a non-prime attribute on a candidate key | Partial dependency |
| 3NF | No **transitive** dependency — for every $X \to A$: X is a super key **or** A is prime | Transitive dependency |
| BCNF | For every non-trivial $X \to A$: **X is a super key** | Every non-key determinant |
| 4NF | No non-trivial **MVD** unless X is a super key | Multivalued dependency |
| 5NF | No **join dependency** that isn't implied by keys | Join dependency |

### First Normal Form (1NF)

A relation is in 1NF if **every attribute holds only atomic (single, indivisible) values** — no multivalued attributes, no composite attributes, no repeating groups.

**Not in 1NF:**

| Roll | Name | Courses |
|---|---|---|
| 1 | Rahul | DBMS, OS |
| 2 | Priya | CN |

**In 1NF (one value per cell):**

| Roll | Name | Course |
|---|---|---|
| 1 | Rahul | DBMS |
| 1 | Rahul | OS |
| 2 | Priya | CN |

### Second Normal Form (2NF)

A relation is in 2NF if it is in **1NF** and **every non-prime attribute is fully functionally dependent on every candidate key** (no partial dependency).

*Note: if every candidate key has a single attribute, the relation is automatically in 2NF.*

**STUDENT_COURSE(Student_ID, Course_ID, Course_Name, Course_Fee)**, key = (Student_ID, Course_ID), `Course_ID → Course_Name, Course_Fee` is **partial** ⇒ not 2NF.

**Decompose:** `ENROLL(Student_ID, Course_ID)` and `COURSE(Course_ID, Course_Name, Course_Fee)` ⇒ both in 2NF.

> [!METHOD] Decomposing into 2NF
> For each partial dependency $X \to Y$ (X = part of a key): make a new table $(X, Y)$ and **remove Y** from the original. Keep the original key table.


## 3.6 3NF, BCNF & Finding the Highest Normal Form *(Lectures 18 & 19)*

### Third Normal Form (3NF)

A relation is in 3NF if it is in **2NF** and has **no transitive dependency** of a non-prime attribute on a key.

**Formal test:** for every non-trivial FD $X \to A$, **at least one** holds:
1. X is a **super key**, or
2. A is a **prime attribute** (part of some candidate key).

**Example:** `CANDIDATE(CAND_NO, NAME, STATE, COUNTRY, AGE)` with `CAND_NO → STATE`, `STATE → COUNTRY`. COUNTRY depends transitively on CAND_NO ⇒ not 3NF.
**Decompose:** `CANDIDATE(CAND_NO, NAME, STATE, AGE)`, `STATE_COUNTRY(STATE, COUNTRY)`.

### Boyce–Codd Normal Form (BCNF)

A relation is in BCNF if for **every non-trivial FD $X \to A$, X is a super key**. Every determinant must be a candidate key — no exception for prime attributes.

**Example where 3NF ≠ BCNF:** R(Student, Teacher, Subject) with FDs
(Student, Teacher) → Subject, (Student, Subject) → Teacher, Teacher → Subject.
- Candidate keys: {Student, Teacher}, {Student, Subject} ⇒ all attributes prime ⇒ **3NF** ✓
- Teacher → Subject: Teacher is **not** a super key ⇒ **not BCNF**.
- Anomaly: deleting the only student of a teacher loses which subject the teacher teaches.
- **Decompose:** R1(Teacher, Subject), R2(Student, Teacher) ⇒ BCNF (lossless, but the FD (Student, Subject) → Teacher is **not preserved**).

| 3NF | BCNF |
|---|---|
| X super key **or** A prime | X **must** be a super key |
| Allows some redundancy (prime attributes depending on a non-key) | Removes all FD-based redundancy |
| Lossless **and** dependency-preserving decomposition always possible | Lossless always, dependency preservation **not guaranteed** |
| Weaker | **Stronger** — every BCNF relation is in 3NF |

> [!METHOD] Finding the HIGHEST normal form (most common 7.5-marker)
> 1. **Find all candidate keys** (topic 3.3) → list prime and non-prime attributes.
> 2. Take each FD $X \to A$ (split the RHS) and classify it:
>
> | X | A | Verdict |
> |---|---|---|
> | Super key | anything | OK for **BCNF** |
> | Not a super key | **prime** | OK for 3NF, **breaks BCNF** |
> | **Proper part of a candidate key** | non-prime | **Partial** ⇒ breaks **2NF** |
> | Not part of any key (or mixed) | non-prime | **Transitive** ⇒ breaks **3NF** |
>
> 3. The highest NF is the **lowest level any FD reaches**. Assume 1NF unless told otherwise (relational tables have atomic values).

**Example:** R(A, B, C, D, E), F = {BC → D, AC → BE, B → E}
- L-only = A, C; $(AC)^+ = \{A, C, B, E, D\}$ ⇒ **CK = AC**; prime = {A, C}; non-prime = {B, D, E}.
- BC → D: BC not SK, BC not part of AC, D non-prime ⇒ **transitive** ✗3NF.
- B → E: transitive ✗3NF. No partial dependency (no FD from A alone or C alone).
- ⇒ **Highest NF = 2NF.**

> [!METHOD] Decomposing into 3NF (synthesis algorithm)
> 1. Find the **minimal cover** $F_c$.
> 2. For each FD $X \to A$ in $F_c$, make a relation $(X \cup A)$ — group FDs with the same LHS.
> 3. If no relation contains a **candidate key**, add one relation that is a candidate key.
> 4. Remove a relation if it is a subset of another.
> ⇒ Always **lossless and dependency-preserving**.

> [!METHOD] Decomposing into BCNF
> 1. Find an FD $X \to Y$ that violates BCNF (X not a super key).
> 2. Split R into $R_1 = X^+$ (X with everything it determines) and $R_2 = R - (X^+ - X)$.
> 3. Repeat on $R_1$ and $R_2$ until every relation is in BCNF.
> ⇒ Always **lossless**; may lose some FDs.


## 3.7 Lossless Join & Dependency-Preserving Decomposition *(Lecture 19)*

> [!DEF] Decomposition
> Replacing R by smaller relations $R_1, R_2, \dots, R_n$ with $R_1 \cup R_2 \cup \dots \cup R_n = R$. A good decomposition is (1) **lossless** (must), (2) **dependency preserving** (desirable), (3) low in redundancy.

### Lossless vs lossy

- **Lossless join:** $R_1 \bowtie R_2 \bowtie \dots \bowtie R_n = R$ exactly — no tuple lost, **no spurious tuple added**.
- **Lossy:** the natural join produces **extra (spurious) tuples**, so the original information can't be identified.

**Lossy example:** R(A, B, C) = (1, 2, 1), (2, 5, 3), (3, 3, 3). Split into R1(A, C), R2(B, C). Join on C gives 5 rows, including spurious (2, 3, 3) and (3, 5, 3) ⇒ lossy, because C is not a key of either part.

### Test 1 — binary decomposition (Heath's theorem)

> [!DEF] Heath's theorem
> If R(A, B, C) satisfies the FD $A \to B$, then the decomposition $R_1(A, B)$, $R_2(A, C)$ is **lossless**.
> General form: $R_1, R_2$ is lossless **iff** $(R_1 \cap R_2) \to R_1$ **or** $(R_1 \cap R_2) \to R_2$ — i.e. **the common attributes form a key of at least one of the two**.

> [!METHOD] Binary lossless test
> 1. $R_1 \cup R_2 = R$ (no attribute lost)? If not ⇒ lossy.
> 2. $R_1 \cap R_2 \neq \emptyset$ (they must share something)?
> 3. Compute $(R_1 \cap R_2)^+$. If it contains **all of $R_1$ or all of $R_2$** ⇒ lossless. Otherwise ⇒ lossy.
> For 3+ relations: join two at a time and apply the same test, or use the matrix test below.

### Test 2 — matrix / chase method (ABU's algorithm: Aho, Beeri & Ullman)

> [!METHOD] ABU's (chase / tableau) algorithm — works for any number of relations
> 1. Draw a table: **one row per sub-relation $R_i$**, **one column per attribute** of R.
> 2. In row $R_i$, put **$a_j$** (distinguished) if attribute $A_j$ is in $R_i$, else **$b_{ij}$**.
> 3. For each FD $X \to Y$: find rows that **agree on all X columns**. Make their Y values equal — if any of them is an **$a$**, set all to $a$; otherwise set them to the same $b$.
> 4. Repeat over all FDs until nothing changes.
> 5. If **some row becomes all $a$'s** ⇒ **LOSSLESS**; otherwise ⇒ **LOSSY**.

### Dependency preservation

> [!DEF] Dependency preserving
> Decomposition $R_1, \dots, R_n$ preserves dependencies if $(F_1 \cup F_2 \cup \dots \cup F_n)^+ = F^+$, where $F_i$ = the FDs of $F^+$ whose attributes all lie in $R_i$. Each FD can then be checked inside one table, without a join.

> [!METHOD] Testing dependency preservation
> 1. For each $R_i$, find $F_i$: the FDs that hold on $R_i$ (use closures of subsets of $R_i$, not just the FDs written in F).
> 2. Let $G = F_1 \cup F_2 \cup \dots$.
> 3. For each FD $X \to Y$ of the **original F**: compute $X^+$ **using G**. If $Y \subseteq X^+$ for all ⇒ preserved; if any fails ⇒ **not** dependency preserving (name the lost FD).

**Example:** R(A, B, C, D), F = {AB → C, C → D, D → A}, decomposed into R1(A, B, C), R2(C, D).
- F1 on ABC: AB → C, and C → A (C → D → A, both inside? C, A ∈ R1 ✓). F2 on CD: C → D.
- G = {AB → C, C → A, C → D}. Check D → A: $D^+_G = \{D\}$ ✗ ⇒ **not dependency preserving**.


## 3.8 Multivalued Dependency & 4NF, Join Dependency & 5NF *(Lecture 19)*

### Multivalued dependency (MVD)

> [!DEF] MVD
> $X \twoheadrightarrow Y$ holds in R if, for each value of X, there is a **set of Y values** that is **independent of the remaining attributes** $Z = R - X - Y$. It needs **at least 3 attributes**, and Y and Z must be independent. Every FD is also an MVD, but not vice versa.

**Example:** a course has several instructors and several textbooks, unrelated to each other.

| Course | Instructor | Textbook |
|---|---|---|
| DBMS | X | Korth |
| DBMS | X | Navathe |
| DBMS | Y | Korth |
| DBMS | Y | Navathe |

`Course ↠ Instructor` and `Course ↠ Textbook`. Every combination must be stored (2 × 2 = 4 rows), which is redundant. Adding instructor Z needs 2 new rows.

### Fourth Normal Form (4NF)

A relation is in 4NF if it is in **BCNF** and for **every non-trivial MVD $X \twoheadrightarrow Y$, X is a super key** (i.e. no independent multivalued facts in one table).

**Decompose:** `COURSE_INSTRUCTOR(Course, Instructor)`, `COURSE_BOOK(Course, Textbook)` ⇒ 2 + 2 rows, no redundant pairs.

### Join dependency & Fifth Normal Form (5NF / PJNF)

> [!DEF] Join dependency (JD)
> R satisfies the JD $*(R_1, R_2, \dots, R_n)$ if R is always equal to $R_1 \bowtie R_2 \bowtie \dots \bowtie R_n$, i.e. R can be **losslessly decomposed into n projections** (but not necessarily into two).

A relation is in **5NF (Project-Join Normal Form)** if it is in **4NF** and **every join dependency is implied by the candidate keys** — it cannot be decomposed further without loss.

**Example:** R(Subject, Class, Teacher) = (math, 10, kartik), (math, 9, yash), (math, 10, yash), (science, 10, yash).
- Splitting into R1(Subject, Class) and R2(Class, Teacher) and joining gives a **spurious** tuple (science, 10, kartik) ⇒ two-way split is lossy.
- Adding R3(Subject, Teacher): $R1 \bowtie R2 \bowtie R3 = R$ exactly ⇒ the JD $*(R1, R2, R3)$ holds; the three tables are in **5NF**.

**Uses:** removes all redundancy and anomalies. **Limitations:** many tables, more joins, slower queries, complex design — rarely needed in practice.


## 3.9 Normalization Case Studies *(Syllabus)*

### Case 1 — a table is given: normalize it to a higher NF

**ORDER_INFO**

| Order_ID | Order_Date | Cust_ID | Cust_Name | Cust_City | Product_ID | Product_Name | Price | Qty |
|---|---|---|---|---|---|---|---|---|
| O1 | 01-Dec | C1 | Rahul | Delhi | P1, P2 | Pen, Book | 10, 50 | 2, 1 |
| O2 | 02-Dec | C2 | Priya | Noida | P1 | Pen | 10 | 5 |

> [!METHOD] Table → higher NF (step by step)
> 1. **Write the FDs** you can see from the data and their meaning.
> 2. **1NF:** split multivalued cells into separate rows.
> 3. **Find the key** of the 1NF table.
> 4. **2NF:** move attributes that depend on part of the key into their own tables.
> 5. **3NF:** move attributes that depend on non-key attributes into their own tables.
> 6. Write the final tables with **PK underlined** and **FKs marked**.

**FDs:** Order_ID → Order_Date, Cust_ID · Cust_ID → Cust_Name, Cust_City · Product_ID → Product_Name, Price · (Order_ID, Product_ID) → Qty

1. **1NF** — one product per row ⇒ key = (Order_ID, Product_ID).
2. **2NF** — Order_Date, Cust_* depend only on Order_ID; Product_Name, Price only on Product_ID (partial):
   - `ORDER(Order_ID, Order_Date, Cust_ID, Cust_Name, Cust_City)`
   - `PRODUCT(Product_ID, Product_Name, Price)`
   - `ORDER_LINE(Order_ID, Product_ID, Qty)`
3. **3NF** — in ORDER, Order_ID → Cust_ID → Cust_Name, Cust_City (transitive):
   - `ORDER(Order_ID, Order_Date, Cust_ID)`, `CUSTOMER(Cust_ID, Cust_Name, Cust_City)`
4. **Final (3NF and BCNF):** CUSTOMER, ORDER, PRODUCT, ORDER_LINE.

### Case 2 — a schema with FDs is given: normalize it

**R(A, B, C, D, E, F)**, F = {A → B, C → D, AC → E, D → F}

1. L-only = A, C; $(AC)^+ = \{A, C, B, D, E, F\}$ ⇒ **CK = AC**. Prime = A, C.
2. A → B: partial (A ⊂ AC) ✗2NF. C → D: partial ✗2NF. D → F: transitive. AC → E: OK.
3. Highest NF = **1NF**.
4. **2NF:** R1(A, B), R2(C, D, F), R3(A, C, E).
5. **3NF:** R2 has C → D → F ⇒ split into R21(C, D), R22(D, F).
6. **Final:** R1(A, B), R21(C, D), R22(D, F), R3(A, C, E) — each LHS is a key ⇒ BCNF; lossless (R3 holds the key AC) and dependency-preserving.

<!-- QUESTION BANK -->

# Unit 3: Question Bank

## Section A (Short Answer Questions)

### 1. Define the closure of an attribute set. `[Topic 3.3]`

The **closure of an attribute set X**, written $X^+$, is the set of **all attributes that can be functionally determined from X** using the given FDs F (by Armstrong's rules).

**Algorithm:** $X^+ = X$; repeatedly, for every FD $Y \to Z$ with $Y \subseteq X^+$, add Z; stop when nothing changes.

*Example:* F = {A → B, B → C}; $A^+ = \{A, B, C\}$.
*Use:* if $X^+$ = all attributes, X is a super key; used to find candidate keys and test FDs.

### 2. What are advantages of normalization? `[Topic 3.5]`

1. **Reduces data redundancy** — each fact stored once, saving storage.
2. **Removes anomalies** — insertion, update and deletion anomalies.
3. **Improves data consistency and integrity.**
4. **Better database structure** — smaller, focused tables that are easy to understand and maintain.
5. **Flexible design** — easier to extend the schema.
6. **Faster updates/inserts** — fewer rows to change.

### 3. Define functional dependency with a suitable example. `[Topic 3.1]`

A **functional dependency** $X \to Y$ holds in a relation R if any two tuples that have the **same value of X also have the same value of Y**. X is the determinant and Y the dependent attribute.

*Example:* `Employee(Emp_Id, Emp_Name, Salary)`: `Emp_Id → Emp_Name` — if we know the employee ID, the name is uniquely known. Two employees can share a name, so `Emp_Name → Emp_Id` does **not** hold.

### 4. Write about the different anomalies in the data. `[Topic 3.5]`

Anomalies are problems caused by redundant data in a badly designed table. Take `STUDENT(Roll, Name, Dept, HOD)`:

1. **Insertion anomaly** — cannot insert a fact without inserting another unrelated fact. A new department with its HOD can't be added until a student joins.
2. **Update (modification) anomaly** — the same data is repeated in many rows; updating only some of them causes inconsistency. If the HOD changes, every student row of that department must be updated.
3. **Deletion anomaly** — deleting one fact unintentionally deletes another. Deleting the last student of a department loses the HOD information.

### 5. Write different Inference Rule for Functional Dependency? `[Topic 3.2]`

1. **Reflexivity:** if $Y \subseteq X$ then $X \to Y$.
2. **Augmentation:** if $X \to Y$ then $XZ \to YZ$.
3. **Transitivity:** if $X \to Y$ and $Y \to Z$ then $X \to Z$.
4. **Union:** if $X \to Y$ and $X \to Z$ then $X \to YZ$.
5. **Decomposition:** if $X \to YZ$ then $X \to Y$ and $X \to Z$.
6. **Pseudo-transitivity:** if $X \to Y$ and $WY \to Z$ then $WX \to Z$.

Rules 1–3 are **Armstrong's axioms** (sound and complete); 4–6 are derived from them.

### 6. R(A,B,C,D), F: { A→B, B→C } Find the candidate key. `[Topic 3.3]`

1. Attributes never on the RHS: **A, D** ⇒ both must be in every candidate key.
2. $(AD)^+$: start {A, D}; A → B gives {A, B, D}; B → C gives **{A, B, C, D}** = R.
3. So AD is a super key. Subsets: $A^+ = \{A, B, C\}$, $D^+ = \{D\}$ — neither is a super key ⇒ AD is minimal.

**Candidate key = AD** (the only one). Prime = {A, D}; non-prime = {B, C}.

### 7. Define canonical or minimal cover of FDs. `[Topic 3.4]`

A **canonical (minimal) cover** $F_c$ of a set of FDs F is a **smallest set of FDs equivalent to F** ($F_c^+ = F^+$) such that:
1. Every FD has a **single attribute on the RHS**.
2. **No FD is redundant** (none can be derived from the others).
3. **No LHS has an extraneous attribute.**

*Example:* F = {A → BC, B → C, AB → C} ⇒ $F_c$ = {A → B, B → C}.

## Section B (Long Answer Questions)

### 1. Describe Armstrong's axioms in detail. What is the role of these rules in database development process? `[Topic 3.2]`

**Armstrong's axioms** are a set of inference rules used to derive all FDs implied by a given set F. They are **sound** (every derived FD is correct) and **complete** (every FD in $F^+$ can be derived).

**Axioms**
1. **Reflexivity** — if $Y \subseteq X$, then $X \to Y$ (trivial FD). *e.g.* $\{Roll, Name\} \to Roll$.
2. **Augmentation** — if $X \to Y$, then $XZ \to YZ$. *e.g.* $Roll \to Name \Rightarrow \{Roll, Course\} \to \{Name, Course\}$.
3. **Transitivity** — if $X \to Y$ and $Y \to Z$, then $X \to Z$. *e.g.* $Roll \to Dept, Dept \to HOD \Rightarrow Roll \to HOD$.

**Derived rules (with proofs)**
4. **Union** — $X \to Y, X \to Z \Rightarrow X \to YZ$. Proof: $X \to XY$ (aug. by X), $XY \to YZ$ (aug. by Y), so $X \to YZ$ (trans.).
5. **Decomposition** — $X \to YZ \Rightarrow X \to Y, X \to Z$. Proof: $YZ \to Y$ (reflex.), so $X \to Y$ (trans.).
6. **Pseudo-transitivity** — $X \to Y, WY \to Z \Rightarrow WX \to Z$. Proof: $WX \to WY$ (aug.), so $WX \to Z$ (trans.).

**Role in database development**
- Compute **closure** $X^+$ and $F^+$.
- Find **super keys and candidate keys**.
- Decide whether an FD is **implied** (redundant).
- Find the **minimal cover** and check **equivalence** of FD sets.
- Test **normal forms** (2NF/3NF/BCNF), **lossless join** and **dependency preservation** — i.e. the whole **normalization** process that removes redundancy and anomalies.

### 2. What is highest normal form of the Relation R(W,X,Y,Z) with the set F= { WY → XZ, X → Y } `[Topic 3.6]`

**Step 1 — candidate keys.** W never appears on the RHS ⇒ W is in every key. $W^+ = \{W\}$ — not enough.
- $(WX)^+$: X → Y gives {W, X, Y}; WY → XZ gives {W, X, Y, Z} ✓
- $(WY)^+$: WY → XZ gives {W, X, Y, Z} ✓
- $(WZ)^+ = \{W, Z\}$ ✗

**Candidate keys: WX, WY.** Prime = {W, X, Y}; non-prime = {Z}.

**Step 2 — check each FD.**

| FD | LHS super key? | RHS | Verdict |
|---|---|---|---|
| WY → X, WY → Z | Yes | — | BCNF ✓ |
| X → Y | No | Y is **prime** | 3NF ✓, **BCNF ✗** |

**Step 3 — 2NF:** the only non-prime attribute Z depends on WY fully ($W^+$, $Y^+$ don't contain Z) ⇒ no partial dependency ✓.

**Highest normal form = 3NF** (not BCNF because the determinant X in X → Y is not a super key).

*(To reach BCNF: R1(X, Y), R2(W, X, Z) — lossless since X → Y; but WY → Z is no longer preserved.)*

### 3. Consider a relation R(A,B,C,D,E) with set F= { A→CD, C→B, B→AE }. What are the prime attributes of this Relation, and Decompose the given relation in 3NF. `[Topic 3.3 / 3.6]`

**Step 1 — candidate keys**
- $A^+$: A → CD gives {A, C, D}; C → B gives {A, B, C, D}; B → AE gives **{A, B, C, D, E}** ✓
- $B^+$: B → AE gives {A, B, E}; A → CD gives **{A, B, C, D, E}** ✓
- $C^+$: C → B gives {B, C}; B → AE gives {A, B, C, E}; A → CD gives **all** ✓
- $D^+ = \{D\}$, $E^+ = \{E\}$, $(DE)^+ = \{D, E\}$ ✗

**Candidate keys: A, B, C.** **Prime attributes = {A, B, C}**; non-prime = {D, E}.

**Step 2 — normal form check**

| FD | LHS | Super key? |
|---|---|---|
| A → C, A → D | A | ✓ |
| C → B | C | ✓ |
| B → A, B → E | B | ✓ |

Every determinant is a candidate key ⇒ **R is already in BCNF, hence in 3NF.** No decomposition is required.

**Step 3 — if the 3NF synthesis algorithm is applied anyway**
- Minimal cover: {A → C, A → D, C → B, B → A, B → E} (no redundant FD, single-attribute LHS).
- One relation per LHS group: **R1(A, C, D)**, **R2(C, B)**, **R3(B, A, E)**.
- R1 contains the key A ⇒ lossless; every FD lies in some Ri ⇒ dependency preserving.

### 4. Describe the term MVD in the context of DBMS by giving an example. Discuss 4NF and 5NF also. `[Topic 3.8]`

**MVD:** In relation R, $X \twoheadrightarrow Y$ holds if each value of X is associated with a **set of Y values** that is **independent of the other attributes** $Z = R - X - Y$. It needs at least three attributes, with Y and Z independent of each other.

*Example:* `COURSE(Course, Instructor, Textbook)` — a course has many instructors and many books, unrelated to each other:

| Course | Instructor | Textbook |
|---|---|---|
| DBMS | X | Korth |
| DBMS | X | Navathe |
| DBMS | Y | Korth |
| DBMS | Y | Navathe |

`Course ↠ Instructor`, `Course ↠ Textbook` — all combinations must be stored (redundancy and anomalies).

**4NF:** a relation is in 4NF if it is in BCNF and for every non-trivial MVD $X \twoheadrightarrow Y$, X is a super key.
Fix: decompose into `CI(Course, Instructor)` and `CT(Course, Textbook)`.

**Join dependency and 5NF:** a JD $*(R_1, \dots, R_n)$ holds if R equals the natural join of its projections $R_1, \dots, R_n$. A relation is in **5NF (PJNF)** if it is in 4NF and every join dependency is implied by its candidate keys — it cannot be split further without loss.
*Example:* R(Subject, Class, Teacher) gives a spurious tuple when split into two tables, but splitting into (Subject, Class), (Class, Teacher), (Subject, Teacher) and joining all three gives R exactly ⇒ those three are in 5NF.

### 5. Compare 1NF, 2NF, 3NF and BCNF. `[Topic 3.5 / 3.6]`

| Basis | 1NF | 2NF | 3NF | BCNF |
|---|---|---|---|---|
| Pre-requisite | — | 1NF | 2NF | 3NF |
| Rule | Atomic values, no repeating groups | No partial dependency | No transitive dependency | Every determinant is a super key |
| FD test $X \to A$ | — | non-prime A not dependent on part of a key | X super key **or** A prime | X super key |
| Removes | Multivalued/composite values | Partial dependency | Transitive dependency | Remaining anomalies with overlapping keys |
| Redundancy | High | Less | Less | Least (for FDs) |
| Dependency preservation | Yes | Yes | Always possible | Not always |
| Example violation | Phone = "98, 99" | (Roll, Course) → CourseName from Course alone | Roll → Dept → HOD | Teacher → Subject where Teacher isn't a key |

### 6. Compare 3NF and BCNF and explain why BCNF is stronger than 3NF. `[Topic 3.6]`

| 3NF | BCNF |
|---|---|
| For each $X \to A$: X is a super key **or** A is prime | For each $X \to A$: X **must** be a super key |
| Allows a non-key determinant when the RHS is prime | No non-key determinant at all |
| Some redundancy may remain | No FD-based redundancy |
| Lossless **and** dependency-preserving decomposition always exists | Lossless always, dependency preservation not guaranteed |
| Less strict | Stricter — BCNF ⊂ 3NF |

**Why BCNF is stronger:** BCNF removes the "or A is prime" exception of 3NF. So every BCNF relation is in 3NF, but not every 3NF relation is in BCNF.

*Example:* R(Student, Teacher, Subject) with {Student, Teacher} → Subject, {Student, Subject} → Teacher, Teacher → Subject. Keys: (Student, Teacher), (Student, Subject); all attributes are prime ⇒ **3NF**. But in Teacher → Subject, Teacher is not a super key ⇒ **not BCNF**; deleting a student can lose which subject a teacher teaches. BCNF decomposition: (Teacher, Subject), (Student, Teacher).

### 7. Explain the Loss Less Decomposition with example. `[Topic 3.7]`

A decomposition of R into $R_1, R_2$ is **lossless** if the natural join of the parts gives back **exactly** R — no tuples lost and **no spurious tuples** added: $R_1 \bowtie R_2 = R$.

**Condition (Heath's theorem):** lossless iff $R_1 \cup R_2 = R$ and $(R_1 \cap R_2) \to R_1$ or $(R_1 \cap R_2) \to R_2$ — the common attribute is a key of at least one part.

**Lossless example:** R(A, B, C) = (55, 16, 27), (48, 52, 89) with A → B, B → C.
R1(A, B), R2(B, C); common B, and B → C so B is a key of R2 ⇒ lossless. Joining on B returns the 2 original rows.

**Lossy example:** R(A, B, C) = (1, 2, 1), (2, 5, 3), (3, 3, 3); R1(A, C), R2(B, C); common C is a key of neither.
Join on C ⇒ (1,2,1), (2,5,3), **(2,3,3)**, **(3,5,3)**, (3,3,3) — 5 rows instead of 3 ⇒ spurious tuples ⇒ **lossy**.

### 8. What is Functional Dependency? Explain the procedure of calculating the Canonical Cover of a given Functional Dependency Set with suitable example. `[Topic 3.1 / 3.4]`

**FD:** $X \to Y$ holds if tuples that agree on X also agree on Y (e.g. Roll → Name).

**Canonical cover $F_c$:** an equivalent minimal set — single RHS attribute, no extraneous LHS attribute, no redundant FD.

**Procedure**
1. Split every FD so the RHS has one attribute.
2. Remove extraneous attributes from each LHS: in $XY \to A$, if $A \in X^+$, drop Y.
3. Remove redundant FDs: drop $X \to A$ if A is still in $X^+$ computed from the other FDs.
4. (Optionally combine FDs with the same LHS using union.)

**Example:** F = {A → B, C → B, D → ABC, AC → D}
1. **Split:** A → B, C → B, D → A, D → B, D → C, AC → D.
2. **LHS of AC → D:** $A^+ = \{A, B\}$, $C^+ = \{C, B\}$ — no D ⇒ keep AC.
3. **Redundancy:**
   - A → B: without it $A^+ = \{A\}$ ⇒ needed.
   - C → B: $C^+ = \{C\}$ ⇒ needed.
   - D → A: $D^+ = \{D, B, C\}$ ⇒ needed.
   - **D → B: $D^+ = \{D, A, C, B\}$ contains B ⇒ redundant, remove.**
   - D → C: $D^+ = \{D, A, B\}$ ⇒ needed.
   - AC → D: $(AC)^+ = \{A, C, B\}$ ⇒ needed.

**$F_c$ = {A → B, C → B, D → A, D → C, AC → D}** (or written as {A → B, C → B, D → AC, AC → D}).

### 9. Consider the relation R(a,b,c,d) with Set F={a→c, b→d}. Decompose this relation in 2NF. `[Topic 3.5]`

**Step 1 — key:** a and b never appear on the RHS ⇒ $(ab)^+ = \{a, b, c, d\}$ ⇒ **candidate key = ab**. Prime = {a, b}, non-prime = {c, d}.

**Step 2 — check 2NF:**
- a → c: a is a **proper part** of key ab, c is non-prime ⇒ **partial dependency**.
- b → d: b is part of ab, d non-prime ⇒ **partial dependency**.
⇒ R is in **1NF only**.

**Step 3 — decompose:** move each partial dependency into its own table and keep the key:
- **R1(a, c)** — key a
- **R2(b, d)** — key b
- **R3(a, b)** — key ab (links R1 and R2)

All three are in 2NF (in fact BCNF). Lossless (R3 contains the key; a → c and b → d) and dependency preserving.

### 10. Suppose a relation R(A, B, C, D, E) is decomposed into R1(B,C,D) and R2(A,C,E) where F = {AB → C, C → E, B → D, E → A}. Prove that decomposition is lossless and find its normal form also. `[Topic 3.7 / 3.6]`

**Lossless proof (Heath's theorem)**
1. $R_1 \cup R_2 = \{A, B, C, D, E\} = R$ ✓
2. $R_1 \cap R_2 = \{C\}$
3. $C^+$: C → E gives {C, E}; E → A gives **{A, C, E}** = all attributes of $R_2$.
⇒ $C \to R_2$, so C is a key of $R_2$ ⇒ **decomposition is lossless.** ∎

**Normal form of R**
- B never appears on the RHS ⇒ in every key; $B^+ = \{B, D\}$.
- $(AB)^+ = \{A, B, C, D, E\}$ ✓, $(BC)^+ = \{B, C, E, A, D\}$ ✓, $(BE)^+ = \{B, E, A, D, C\}$ ✓, $(BD)^+ = \{B, D\}$ ✗
- **Candidate keys: AB, BC, BE.** Prime = {A, B, C, E}; non-prime = {D}.
- **B → D:** B is a proper part of key AB and D is non-prime ⇒ **partial dependency** ⇒ not in 2NF.
⇒ **R is in 1NF.**

*(Of the parts: R1(B, C, D) has key BC and B → D partial ⇒ 1NF; R2(A, C, E) has key C and C → E → A transitive ⇒ 2NF.)*

### 11. Explain the concept of the minimal cover using an example. Find the Minimal Cover of Relation R(A,B,C,D) having F:{ A→BC, B→C, A→B, AB→C }, G:{ A→B, B→C }. Are the sets equivalent? `[Topic 3.4]`

**Minimal cover** = smallest equivalent FD set with single-attribute RHS, no extraneous LHS attributes and no redundant FDs.

**Minimal cover of F**
1. **Split:** A → B, A → C, B → C, A → B (duplicate, drop), AB → C.
2. **LHS of AB → C:** $A^+ = \{A, B, C\}$ contains C ⇒ B is extraneous ⇒ becomes A → C (already present, drop).
3. **Redundancy:** A → C — without it, $A^+ = \{A, B, C\}$ (A → B, B → C) ⇒ **redundant**, remove. A → B and B → C are needed.

**$F_c$ = {A → B, B → C}.**

**Equivalence with G = {A → B, B → C}**
- G covers F: $A^+_G = \{A, B, C\}$ ⇒ A → BC ✓, A → B ✓, B → C ✓, AB → C ✓.
- F covers G: A → B ∈ F ✓, B → C ∈ F ✓.
⇒ **F ≡ G** (F's minimal cover is exactly G).

### 12. R(A,B,C) has F = {A→B, B→C}. R is decomposed in R1(A,B), R2(A,C). Examine whether decomposition is dependency preserving or not. `[Topic 3.7]`

1. **FDs on R1(A, B):** A → B.
2. **FDs on R2(A, C):** $A^+ = \{A, B, C\}$ ⇒ A → C holds on R2. $C^+ = \{C\}$ ⇒ nothing else.
3. **G = F1 ∪ F2 = {A → B, A → C}.**
4. Check the original FDs with G:
   - A → B ✓ (in G)
   - **B → C:** $B^+_G = \{B\}$ — C not included ✗

⇒ **Not dependency preserving** — B → C is lost (it can only be checked by joining R1 and R2).
*(It is lossless though: R1 ∩ R2 = A and A → B, so A is a key of R1.)*

### 13. R(A,B,C) has F = {A→B, B→C}. R is decomposed in R1(A,B), R2(B,C). Examine whether decomposition is dependency preserving or not. `[Topic 3.7]`

1. **F1 on R1(A, B):** A → B.
2. **F2 on R2(B, C):** B → C.
3. **G = {A → B, B → C}** — exactly F, so $G^+ = F^+$ (A → C follows by transitivity).

⇒ **Dependency preserving.** Also lossless: R1 ∩ R2 = B and B → C, so B is a key of R2.

### PYQ Q4(a). R(A,B,C,D,E,F,G,H), F = {AB→D, A→CE, B→C, C→FG}; D1 = [(A,B,C), (A,D,E), (B,C), (C,F,G,H)], D2 = [(A,B,D), (C,E), (B,C), (C,F,G)]. Find the lossless and lossy decomposition and justify. *(7.5 marks)* `[Topic 3.7]`

> [!METHOD] Plan
> First check attribute coverage, then apply the ABU (chase) matrix to each decomposition.

**Candidate key of R:** A, B and H never appear on the RHS ⇒ $(ABH)^+$ = {A, B, H, D, C, E, F, G} = R ⇒ **key = ABH**.

**D2:** $(A,B,D) \cup (C,E) \cup (B,C) \cup (C,F,G)$ = {A, B, C, D, E, F, G} — **attribute H is missing** ⇒ R can't be reconstructed ⇒ **D2 is LOSSY.**

**D1 — chase matrix** (a = attribute present, b = absent):

| | A | B | C | D | E | F | G | H |
|---|---|---|---|---|---|---|---|---|
| R1(ABC) | a | a | a | b | b | b | b | b |
| R2(ADE) | a | b | b | a | a | b | b | b |
| R3(BC) | b | a | a | b | b | b | b | b |
| R4(CFGH) | b | b | a | b | b | a | a | a |

- **A → CE:** R1 and R2 agree on A (a) ⇒ C becomes a in R2, E becomes a in R1.
- **B → C:** R1, R3 agree on B; C is already a in both.
- **C → FG:** R1, R2, R3, R4 now all have C = a; R4 has F = G = a ⇒ F, G become a in every row.
- **AB → D:** only R1 has both A = a and B = a; no other row agrees with it on AB ⇒ no change.

Final matrix:

| | A | B | C | D | E | F | G | H |
|---|---|---|---|---|---|---|---|---|
| R1 | a | a | a | **b** | a | a | a | **b** |
| R2 | a | b | a | a | a | a | a | b |
| R3 | b | a | a | b | b | a | a | b |
| R4 | b | b | a | b | b | a | a | a |

No more changes and **no row is all a** (R1 still lacks D and H, because no sub-relation contains the key ABH) ⇒ **D1 is also LOSSY.**

**Conclusion:** D2 is lossy (it loses H). D1 keeps every attribute, but the chase test shows it is lossy too. A lossless decomposition would need one sub-relation containing the key A, B, H (e.g. add (A, B, H) or (A, B, D, H)).

*(If you are short of time: state the attribute-coverage test — D1 covers all attributes and D2 does not — and then show the chase for D1.)*

### PYQ Q4(b). Explain Normalization and its different forms 1NF, 2NF, 3NF and BCNF with suitable example. *(7.5 marks)* `[Topic 3.5 / 3.6]`

**Normalization** is the process of decomposing relations to reduce redundancy and remove insertion, update and deletion anomalies, using FDs.

Running example — **STUDENT(Roll, Name, Phones, Course_ID, Course_Name, Dept, HOD)**:

1. **1NF** — all values atomic. `Phones = "98, 99"` breaks 1NF ⇒ store one phone per row (or a separate STUDENT_PHONE table).
2. **2NF** — 1NF + no partial dependency. Key (Roll, Course_ID); Roll → Name, Dept and Course_ID → Course_Name are partial ⇒ split: STUDENT(Roll, Name, Dept, HOD), COURSE(Course_ID, Course_Name), ENROLL(Roll, Course_ID).
3. **3NF** — 2NF + no transitive dependency (X super key or A prime). Roll → Dept → HOD is transitive ⇒ split: STUDENT(Roll, Name, Dept), DEPT(Dept, HOD).
4. **BCNF** — every determinant is a super key. Example where 3NF ≠ BCNF: (Student, Teacher, Subject) with Teacher → Subject ⇒ split (Teacher, Subject), (Student, Teacher).

Hierarchy: BCNF ⊂ 3NF ⊂ 2NF ⊂ 1NF. *(End with the comparison table from Long Q5.)*

### PYQ Q6(a). Explain Armstrong's inference rules. Why Heath theorem is used — explain with example. R(ABCDEG), F = {AB→C, BC→A, AC→B, B→D, AC→E, E→G}, decomposed into D1(A,B,C), D2(B,D), D3(A,C,E,G). Check lossless or lossy using ABU's algorithm. *(15 marks, HOT)* `[Topic 3.2 / 3.7]`

**(i) Armstrong's inference rules** — reflexivity, augmentation, transitivity (axioms) + union, decomposition, pseudo-transitivity (derived). *(Write the table with if/then and one-line proofs — see Long Q1.)*

**(ii) Heath's theorem — why it is used**
*Statement:* if R(X, Y, Z) satisfies $X \to Y$, then the decomposition $R_1(X, Y)$, $R_2(X, Z)$ is **lossless**.
*Use:* it gives a **quick test for a binary decomposition** without building the join: if the common attributes determine one of the parts ($R_1 \cap R_2 \to R_1$ or $\to R_2$), the decomposition is lossless.
*Example:* Emp(E_ID, Name, Dept) with E_ID → Name ⇒ (E_ID, Name) and (E_ID, Dept) is lossless.

**(iii) ABU's (Aho–Beeri–Ullman) chase algorithm**

Initial matrix:

| | A | B | C | D | E | G |
|---|---|---|---|---|---|---|
| D1(A,B,C) | a | a | a | b | b | b |
| D2(B,D) | b | a | b | a | b | b |
| D3(A,C,E,G) | a | b | a | b | a | a |

- **B → D:** D1 and D2 agree on B (a). D2 has D = a ⇒ **D1.D = a**.
- **AC → E:** D1 and D3 agree on A and C (a, a). D3 has E = a ⇒ **D1.E = a**.
- **AC → B:** D1 and D3 agree on AC; D1 has B = a ⇒ D3.B = a.
- **E → G:** D1 and D3 now agree on E (a); D3 has G = a ⇒ **D1.G = a**.

Final matrix:

| | A | B | C | D | E | G |
|---|---|---|---|---|---|---|
| D1 | **a** | **a** | **a** | **a** | **a** | **a** |
| D2 | b | a | b | a | b | b |
| D3 | a | a | a | b | a | a |

**Row D1 is all a ⇒ the decomposition is LOSSLESS.**

*Cross-check with Heath:* D1 ⋈ D2 on B: B → D, so B is a key of D2 ⇒ lossless, giving (A, B, C, D). Then (A, B, C, D) ⋈ D3 on AC: $(AC)^+ = \{A, C, B, E, D, G\}$ ⇒ AC is a key of D3 ⇒ lossless ✓.
