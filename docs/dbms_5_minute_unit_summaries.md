# Database Systems (IT301L) — 5-Minute Unit Revision Summaries

---

## Unit 1: Introduction to Database System *(5 min)*

* **Data vs Information:** Data = raw, unprocessed facts; Information = processed, meaningful data.
* **Data Types:** Structured (tables/SQL), Semi-structured (JSON/XML, flexible schema), Unstructured (images, audio, PDFs).
* **DBMS vs File System:** DBMS reduces redundancy, improves consistency, enforces integrity/security centrally, supports concurrency (ACID), provides SQL, and automates backup/recovery.
* **5 DBMS Components:** Hardware, Software, Data (+ Metadata), Procedures, Database Access Language.
* **1 / 2 / 3-Tier Architecture:**
  * **1-Tier:** User + DB on the same machine (local dev).
  * **2-Tier:** Client talks *directly* to DB server via ODBC/JDBC.
  * **3-Tier:** Client → **Application Server** → DB Server (web apps; best security/scalability).
* **3-Level (3-Schema) Architecture (Data Abstraction):**
  * **External (View):** User-specific subset of data.
  * **Conceptual (Logical):** *What* data is stored & relationships.
  * **Internal (Physical):** *How* data is stored on disk (files, indexes).
* **Schema vs Instance:** Schema = blueprint (rarely changes); Instance = snapshot of data right now (changes constantly).
* **Data Independence:**
  * **Physical:** Change Internal schema without affecting Conceptual (easy — indexes, storage, hashing).
  * **Logical:** Change Conceptual schema without affecting External views/apps (hard — add/split attributes).
* **Overall Structure:** `DBA → DDL Compiler → Data Dictionary`; `Users → Query Processor (Parse → Validate → Optimize → Execute)`; `Apps → DML Compiler` → **Database Manager** (Auth, Optimizer, Integrity Checker, Command Proc.) → **Data Manager** (Transaction Mgr, Scheduler, Buffer Mgr, Recovery Mgr) → Disk.
* **ER Model Essentials:**
  * **Strong Entity** `[ ]` (own PK) vs **Weak Entity** `[[ ]]` (needs owner PK + partial key, linked via `<< >>` + total participation `===`).
  * **Attributes:** Simple `( )`, Key `( _attr_ )`, Composite (sub-ovals), Multivalued `(( ))`, Derived `( - - - )`.
  * **Cardinalities:** `1:1`, `1:M`, `M:1`, `M:N`. **Participation:** Total (`===`), Partial (`—`).
  * **EER:** **Generalization** (bottom-up: Car/Bus → Vehicle), **Specialization** (top-down: Vehicle → Car/Bus), **Inheritance** (attributes, relationships, participation), **Aggregation** (box around a relationship to link it to another entity).
* **ER-to-Table Rules (Quick Count):**
  * Strong entity = 1 table | Composite = flatten | Multivalued = +1 separate table | Weak entity = 1 table (Owner PK + Partial Key).
  * **1:1, 1:M, M:1** = 2 tables (merge into `many` side) | **M:N** = 3 tables (separate relationship table).

---

## Unit 2: Relational Data Model *(5 min)*

* **Terminology:** Relation = table, Tuple = row, Attribute = column, **Degree** = # of columns, **Cardinality** = # of rows.
* **Codd's Rules (0–12 Highlights):** Foundation (0), Information in cells (1), Guaranteed access `Table+PK+Attr` (2), Systematic NULLs (3), Active online catalog (4), Powerful language/SQL (5), View updation (6), Set ops (7), Physical/Logical/Integrity/Distribution independence (8–11), Nonsubversion (12).
* **Keys:**
  * **Super Key:** Uniquely identifies a row (may have extra attributes).
  * **Candidate Key:** **Minimal** super key.
  * **Primary Key:** Chosen CK (`UNIQUE` + `NOT NULL`).
  * **Alternate Key:** Unchosen CKs.
  * **Composite Key:** 2+ attributes together.
  * **Foreign Key:** References PK of parent table (links relations).
  * **Unique Key:** No duplicates, **allows `NULL`**.
* **Integrity Constraints:**
  * **Entity Integrity:** PK cannot be `NULL`.
  * **Referential Integrity:** FK must match parent PK or be `NULL`. Violation actions: `NO ACTION`, `CASCADE`, `SET NULL`.
  * **Key Constraints:** `PRIMARY KEY`, `UNIQUE`.
  * **Domain Constraints:** `DATATYPE`, `NOT NULL`, `CHECK`, `DEFAULT`.
* **Relational Algebra (Procedural):**
  * **Unary:** **SELECT** $\sigma_{\text{cond}}(R)$ (rows) | **PROJECT** $\pi_{\text{cols}}(R)$ (columns, removes duplicates).
  * **Binary:** **CROSS** $R \times S$ (rows = $m \times n$, deg = $p + q$) | **JOIN** $R \bowtie S$ (Theta, Equi, Natural) | **DIVISION** $R \div S$ ("ALL" queries).
  * **Outer Joins:** Left, Right, Full (pad unmatched rows with `NULL`).
* **SQL Command Categories:**
  * **DDL:** `CREATE`, `ALTER`, `DROP`, `TRUNCATE` | **DML:** `INSERT`, `UPDATE`, `DELETE` | **DQL:** `SELECT` | **DCL:** `GRANT`, `REVOKE` | **TCL:** `COMMIT`, `ROLLBACK`, `SAVEPOINT`.
* **SQL Clauses & Execution Order:**
  * `FROM → JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT`.
  * **`WHERE` vs `HAVING`:** `WHERE` filters *rows* before grouping (no aggregates); `HAVING` filters *groups* after `GROUP BY`.
* **Aggregates:** `COUNT(*)` (includes `NULL`s), `COUNT(col)` (ignores `NULL`s), `SUM()`, `AVG()`, `MAX()`, `MIN()`.
* **Set Ops:** `UNION` (distinct), `UNION ALL` (keeps duplicates), `INTERSECT` ($A \cap B$), `MINUS`/`EXCEPT` ($A - B$).
* **Subqueries:** Single-row (`=`, `>`, `<`), Multi-row (`IN`, `NOT IN`, `ANY`, `ALL`), Correlated (references outer query), `EXISTS`/`NOT EXISTS`.
* **Views:** Virtual table from a stored `SELECT` (security, simplicity, reusability; `DROP VIEW` keeps base data).

---

## Unit 3: Database Design and Normalization *(5 min)*

* **Functional Dependency ($X \rightarrow Y$):** Equal $X$ values force equal $Y$ values.
  * **Trivial:** $Y \subseteq X$ | **Non-Trivial:** $Y \not\subseteq X$ | **Partial:** Non-prime depends on *part* of CK | **Transitive:** $X \rightarrow Y$, $Y \not\rightarrow X$, $Y \rightarrow Z$.
* **Armstrong's 6 Inference Rules:**
  1. **Reflexive:** $Y \subseteq X \implies X \rightarrow Y$
  2. **Augmentation:** $X \rightarrow Y \implies XZ \rightarrow YZ$
  3. **Transitive:** $X \rightarrow Y, Y \rightarrow Z \implies X \rightarrow Z$
  4. **Union:** $X \rightarrow Y, X \rightarrow Z \implies X \rightarrow YZ$
  5. **Decomposition:** $X \rightarrow YZ \implies X \rightarrow Y, X \rightarrow Z$
  6. **Pseudo-Transitive:** $X \rightarrow Y, WY \rightarrow Z \implies WX \rightarrow Z$
* **Attribute Closure ($X^+$):** Start with $X$; keep adding RHS of any FD whose LHS $\subseteq X^+$ until no change.
  * If $X^+ = R$ → Super Key. Minimal → **Candidate Key**.
  * **Shortcut:** Attributes missing from all RHS *must* be in every CK.
  * **Prime** = part of any CK | **Non-Prime** = not in any CK.
* **FD Equivalence ($FD1 \equiv FD2$):** Every FD in $FD1$ derivable from $FD2$ **AND** vice versa.
* **Minimal (Canonical) Cover (3 Steps):**
  1. **Decompose RHS** (1 attribute per RHS).
  2. **Remove redundant FDs** (drop temporarily; check if RHS $\in$ LHS$^+$).
  3. **Minimize LHS** (drop extraneous LHS attributes if RHS still in closure).
* **Anomalies:** Insertion, Update, Deletion.
* **Normal Forms (`5NF ⊂ 4NF ⊂ BCNF ⊂ 3NF ⊂ 2NF ⊂ 1NF`):**
  * **1NF:** Atomic (single-valued) cells; no repeating groups.
  * **2NF:** 1NF + **no partial dependency**.
  * **3NF:** 2NF + for every non-trivial $X \rightarrow Y$: **$X$ is SK** OR **$Y$ is prime**.
  * **BCNF:** 3NF + for every non-trivial $X \rightarrow Y$: **$X$ MUST be SK**. *(Always lossless; not always dependency-preserving.)*
  * **4NF:** BCNF + no non-trivial **MVDs** ($A \twoheadrightarrow B$).
  * **5NF (PJNF):** 4NF + no non-trivial **Join Dependencies**.
* **Decomposition Properties:**
  * **Lossless:** Rejoining gives exact original $R$ (no spurious tuples). Binary test: $(R_1 \cap R_2) \rightarrow R_1$ or $R_2$.
  * **Dependency Preserving:** $(F_1 \cup F_2 \cup \dots \cup F_n)^+ = F^+$.

---

## Unit 4: Transaction Processing *(5 min)*

* **Transaction:** Logical unit of work (`Read`, `Write`, `Commit`, `Rollback`).
* **6 Transaction States:** `Active → Partially Committed → Committed → Terminated` (on failure: `Failed → Aborted [Kill/Restart] → Terminated`).
* **ACID Properties:**
  * **Atomicity:** All-or-nothing *(Transaction Mgr)*
  * **Consistency:** Valid DB state *(App Programmer)*
  * **Isolation:** Independent execution *(Concurrency Control Mgr)*
  * **Durability:** Committed data survives crashes *(Recovery Mgr)*
* **Schedules:**
  * **Serial:** No interleaving; $n!$ possible for $n$ transactions.
  * **Non-Serial:** Interleaved; total possible = $\frac{(n_1+n_2+\dots+n_k)!}{n_1!n_2!\dots n_k!}$.
* **5 Concurrency Problems:** Temporary Update (Dirty Read), Incorrect Summary, Lost Update, Unrepeatable Read, Phantom Read.
* **Recoverability Hierarchy (`Serial ⊂ Strict ⊂ Cascadeless ⊂ Recoverable`):**
  * **Recoverable:** $T_j$ commits *after* $T_i$ (whose write it read).
  * **Cascadeless:** Read **only committed** data.
  * **Strict:** Neither read **nor write** item written by $T_i$ until $T_i$ commits/aborts.
* **Serializability:**
  * **Conflict:** Ops conflict if diff transactions, same item, $\ge 1$ `Write`. Build **Precedence Graph** ($T_i \rightarrow T_j$). **No cycle = Conflict Serializable.**
  * **View:** Same (1) Initial Read, (2) Updated Read (Reads-From), (3) Final Write. *(Conflict $\implies$ View; reverse needs blind writes.)*
* **Locking:** **Shared (S)** = read-only (compatible with S). **Exclusive (X)** = read+write (incompatible with all).
* **Two-Phase Locking (2PL):**
  * **Growing Phase:** Acquire locks (upgrade `S → X`); no releases.
  * **Shrinking Phase:** Release locks (downgrade `X → S`); no acquires.
  * **Strict 2PL:** Hold X-locks until commit. **Rigorous 2PL:** Hold all locks until commit.
* **Timestamp Ordering (TO):** Deadlock-free; tracks $R\text{-}ts(Q)$ & $W\text{-}ts(Q)$:
  * **`Read(Q)`:** If $TS(T_i) < W\text{-}ts(Q)$ → Rollback. Else update $R\text{-}ts(Q)$.
  * **`Write(Q)`:** If $TS(T_i) < R\text{-}ts(Q)$ or $W\text{-}ts(Q)$ → Rollback. Else update $W\text{-}ts(Q)$.
  * **Thomas Write Rule:** If $TS(T_i) < W\text{-}ts(Q)$, **ignore** obsolete write instead of rolling back.

---

## Unit 5: Database Recovery Techniques & PL/SQL *(5 min)*

* **Failures:** Transaction, System crash (RAM lost), Media/Disk, Communication, Catastrophic.
* **UNDO vs REDO:** **UNDO** restores **old value** (incomplete txns); **REDO** applies **new value** (committed txns).
* **Log-Based Recovery & WAL:**
  * Log records: `<START T>`, `<T, X, old, new>`, `<COMMIT T>`, `<ABORT T>`, `<CHECKPOINT>`.
  * **WAL (Write-Ahead Logging):** Write log to stable storage **before** writing dirty page to disk.
  * **Deferred:** Apply writes after commit → **REDO only**.
  * **Immediate:** Apply writes before commit → **UNDO + REDO**.
* **Checkpoints:** Reduce log scan on crash. **Quiescent** (pauses new txns) vs **Fuzzy** (keeps running — used by ARIES).
* **Shadow Paging:** Shadow table (original) + Current table (edits). Commit = atomic root-pointer switch. Crash = revert to shadow table.
* **ARIES (3 Phases):**
  1. **Analysis:** Scan forward from checkpoint → rebuild Transaction Table & Dirty Page Table.
  2. **REDO:** Repeat history from smallest `recLSN` (check `PageLSN`).
  3. **UNDO:** Scan backward, reverse active txns, write **CLRs** (restartable).
* **Deadlock:**
  * **4 Conditions:** Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait.
  * **Wait-For Graph:** Cycle = deadlock.
  * **Wait-Die (Non-Preemptive):** Older waits; younger dies. **Wound-Wait (Preemptive):** Older wounds (aborts) younger; younger waits.
* **PL/SQL:**
  * Block: `DECLARE` (opt) → `BEGIN` (req) → `EXCEPTION` (opt) → `END;` (req).
  * **DDL** requires `EXECUTE IMMEDIATE`; **DML** (`INSERT`/`UPDATE`/`DELETE`/`SELECT INTO`) runs directly.
  * **Cursors:** Implicit (auto, DML/single-row) vs Explicit (manual: `DECLARE → OPEN → FETCH → CLOSE`).
  * **Procedure vs Function:** Procedure = `OUT` params, can't use in `SELECT`. Function = mandatory `RETURN`, *can* use in `SELECT`.
  * **Triggers:** Auto-fire `BEFORE`/`AFTER` on `INSERT`/`UPDATE`/`DELETE` (`FOR EACH ROW` gives `:OLD`/`:NEW`).
* **Indexing:** B-Tree (default, high cardinality), Bitmap (low cardinality), Unique (PK/UNIQUE), Composite (multi-column). Speeds `SELECT`, slightly slows writes.
* **Microsoft Azure SQL Case Study:**
  * **Models:** SQL Database (PaaS), Managed Instance (PaaS lift-and-shift), SQL Server on Azure VMs (IaaS).
  * **Tiers:** General Purpose (compute-storage split), Business Critical (4-node Always On, `RPO=0`), Hyperscale (128 TB, 4 decoupled layers).
  * **Key Features:** **ADR** ($O(1)$ rollbacks via PVS), RCSI, Query Store auto-tuning, PITR (7–35 days), TDE / Always Encrypted / Defender.