# Unit 5: Database Recovery, Deadlocks & PL/SQL

## 5.1 Recovery Concepts, Failure Types & Backup *(Lecture 26)*

> [!DEF] Database recovery
> **Recovery** is the process of **restoring the database to the most recent consistent state** after a failure, so that **atomicity** (undo incomplete transactions) and **durability** (redo committed ones) are preserved. It is done by the **recovery manager** using the **log** and **backups**.

### Types of failures

| Failure | Cause | Example | Recovery |
|---|---|---|---|
| **Transaction failure** | Logical error (bad input, constraint violation, overflow) or system error (deadlock victim) | Withdrawal with insufficient balance | UNDO that transaction |
| **System crash** | Power failure, OS/hardware bug — **main memory lost, disk intact** | Server shuts down mid-transaction | UNDO uncommitted, REDO committed (using the log) |
| **Disk (media) failure** | Head crash, bad sectors — **disk data lost** | Hard disk damaged | Restore from **backup** + REDO from the archived log |
| (Others) | Communication failure, natural disaster, sabotage | | Remote backup |

### Storage types

```tiles
@cols 3
Volatile :: Main memory, cache — lost on crash {pink}
Non-volatile :: Disk, SSD — survives a crash, can fail {yellow}
Stable :: Replicated on several disks/sites — treated as never lost; the log lives here {green}
```

### UNDO and REDO

- **UNDO(T)** — restore all items updated by T to their **old values** (go **backward** through the log). For transactions **without** a commit record.
- **REDO(T)** — set all items updated by T to their **new values** (go **forward**). For transactions **with** a commit record.

> [!TIP] The recovery rule in one line
> **Commit in the log ⇒ REDO. No commit ⇒ UNDO.**

### Recovery techniques (ways to recover)

1. **Log-based recovery** — deferred update and immediate update (topic 5.3).
2. **Checkpoints** — limit the log that must be scanned.
3. **Shadow paging** — no log; keep a shadow copy of the page table (topic 5.4).
4. **ARIES** — industrial algorithm: analysis, redo, undo (topic 5.5).
5. **Backup and restore** — for media failures.

### Backup

A **backup** is a copy of the database kept on separate storage so the data can be **restored after a media failure, corruption or disaster**.

| Type | Copies | Restore needs |
|---|---|---|
| **Full** | Entire database | Just this backup — slowest to take |
| **Incremental** | Changes since the **last backup of any type** | Full + every incremental — fastest to take |
| **Differential** | Changes since the **last full backup** | Full + latest differential |
| *Hot / cold* | Taken while the DB is online / offline | |


## 5.2 Recoverability of Schedules *(Lecture 26)*

| Schedule | Rule | Problem it prevents |
|---|---|---|
| **Recoverable** | If $T_j$ reads data written by $T_i$, then **$T_i$ commits before $T_j$ commits** | Committed transaction depending on an aborted one |
| **Cascadeless** | Transactions read **only committed** data | Cascading rollback |
| **Strict** | No read **or write** of X until the transaction that last wrote X **commits or aborts** | Simplest recovery (UNDO by restoring the before-image) |

$$\text{Strict} \subset \text{Cascadeless} \subset \text{Recoverable}$$

**Non-recoverable example:** T1: W(A) … T2: R(A), **commit** … T1: **abort**. T2 has committed a value that never officially existed and can't be undone ⇒ non-recoverable.

> [!DEF] Cascading rollback
> The abort of one transaction forces the rollback of **several dependent transactions** that read its uncommitted data. T1 writes A → T2 reads A → T3 reads T2's value; if T1 fails, T2 and T3 must also roll back. Avoided by **cascadeless schedules** (strict 2PL).


## 5.3 Log-Based Recovery & Checkpoints *(Lecture 26)*

> [!DEF] Log
> A **sequential file on stable storage** recording every database update. Records:
> `<Ti start>` · `<Ti, X, old_value, new_value>` · `<Ti commit>` · `<Ti abort>` · `<checkpoint L>`

**Write-Ahead Logging (WAL) rule:** the log record of an update must be written to stable storage **before** the data item itself is written to disk, and all log records of T before `<T commit>` is written.

### Deferred vs immediate database modification

| Deferred update (NO-UNDO/REDO) | Immediate update (UNDO/REDO) |
|---|---|
| Writes go to the log only; DB updated **after commit** | DB may be updated **before commit** |
| Log stores only **new values** `<T, X, new>` | Log stores **old and new** `<T, X, old, new>` |
| Crash ⇒ **REDO** committed transactions; uncommitted ones just ignored | Crash ⇒ **UNDO** uncommitted, **REDO** committed |
| No UNDO needed | Needs both |

> [!METHOD] Recovering from a log (step-by-step answer)
> 1. Scan the log **backward** to the last `<checkpoint L>` (or to the start).
> 2. Make two lists:
>    - **REDO-list:** transactions with `<T start>` **and** `<T commit>`.
>    - **UNDO-list:** transactions with `<T start>` but **no** commit/abort (plus the active list L of the checkpoint).
> 3. **UNDO** the UNDO-list: scan **backward**, set each item to its **old value**; write `<T abort>`.
> 4. **REDO** the REDO-list: scan **forward** from the checkpoint, set each item to its **new value**.
> 5. Write the final values of each item.

**Worked example (immediate update):** A = 1000, B = 2000, C = 700 initially.

```
<T0 start>
<T0, A, 1000, 950>
<T0, B, 2000, 2050>
<T0 commit>
<T1 start>
<T1, C, 700, 600>
--- CRASH ---
```

- T0 has start and commit ⇒ **REDO T0**: A = 950, B = 2050.
- T1 has no commit ⇒ **UNDO T1**: C = 700.
- **Final: A = 950, B = 2050, C = 700.**

### Checkpoints

**Problem:** after a crash the whole log would have to be scanned, and many already-saved transactions would be redone unnecessarily.

**Checkpoint:** periodically the system
1. writes all log records in memory to stable storage,
2. writes all modified buffer blocks to disk,
3. writes `<checkpoint L>` (L = transactions active at that time).

During recovery, only transactions that **started after the checkpoint** or were **active at it** need to be considered. Transactions committed **before** the checkpoint are ignored.

*Example:* checkpoint at time tc, crash at tf. T1 committed before tc ⇒ ignore. T2 started before tc and committed before tf ⇒ REDO. T3 committed between tc and tf ⇒ REDO. T4 still active at tf ⇒ UNDO.


## 5.4 Shadow Paging *(Lecture 26)*

> [!DEF] Shadow paging
> A **log-free recovery technique**. The database is divided into pages. Two page tables are kept: a **shadow page table** (never changed during the transaction, on disk) and a **current page table** (in memory, used by the transaction).

```steps
@tint blue
Start: copy the shadow page table into the current page table
On write(X): copy the page to a NEW free page, update the copy, point the current page table to it — the old page is untouched
Commit: flush the modified pages, then atomically replace the shadow-table pointer with the current table (one disk write)
Failure before commit: discard the current table — the shadow table still points to the old, consistent pages
```

| Advantages | Disadvantages |
|---|---|
| No log, **no UNDO, no REDO** | **Copying** the page table is expensive for large DBs |
| Very fast recovery | **Data fragmentation** — related pages scatter on disk |
| No log overhead | **Garbage collection** needed for old pages |
| | Hard to extend to **concurrent** transactions |


## 5.5 ARIES Recovery Algorithm *(Lecture 26)*

**ARIES** = **A**lgorithms for **R**ecovery and **I**solation **E**xploiting **S**emantics (IBM). Used in DB2, SQL Server and others.

**Principles**
1. **Write-ahead logging** (WAL).
2. **Repeating history during redo** — redo **all** actions (even of losers) to bring the DB to the exact crash state, then undo the losers.
3. **Logging changes during undo** — **CLRs (Compensation Log Records)** so undo is never repeated if the system crashes again.

Each log record has an **LSN** (log sequence number); each page stores the **PageLSN** of its latest update. The **Dirty Page Table** and **Transaction Table** are kept.

```steps
@tint violet
Analysis — scan forward from the last checkpoint; find dirty pages and active (loser) transactions; find the RedoLSN
Redo — from RedoLSN, repeat history: redo every update whose LSN > PageLSN
Undo — roll back loser transactions backward, writing a CLR for each undone update
```


## 5.6 Deadlock Handling *(Lecture 25)*

> [!DEF] Deadlock
> A situation where **two or more transactions wait for each other indefinitely**, each holding a lock the other needs, so none can proceed.

*Example:* T1 locks A and requests B; T2 locks B and requests A ⇒ T1 waits for T2 and T2 waits for T1.

### Necessary conditions (Coffman) — all four must hold

```tiles
Mutual exclusion :: An item can be locked (X) by only one transaction {pink}
Hold and wait :: A transaction holds locks while waiting for more {pink}
No pre-emption :: Locks can't be taken away forcibly {pink}
Circular wait :: T1 → T2 → … → T1 waiting cycle {pink}
```

### 1. Deadlock prevention (timestamp-based schemes)

The older transaction has the **smaller** timestamp. When $T_i$ requests a lock held by $T_j$:

| Scheme | Ti **older** than Tj | Ti **younger** than Tj | Type |
|---|---|---|---|
| **Wait-die** | Ti **waits** | Ti **dies** (rolled back, restarts with the **same** TS) | Non-pre-emptive |
| **Wound-wait** | Ti **wounds** Tj (Tj rolled back) | Ti **waits** | Pre-emptive |

> [!TIP] Remembering the two
> Read the scheme name from the **requester's** point of view, as "if older / if younger": **wait-die** = older **waits**, younger **dies**. **Wound-wait** = older **wounds**, younger **waits**. In both, the **older one always wins**, so no starvation (a restarted transaction keeps its old timestamp).

Other prevention: **conservative 2PL** (lock everything in advance), **ordering of data items**, **timeouts**.

### 2. Deadlock detection — wait-for graph (WFG)

- One node per transaction; edge **$T_i \to T_j$** if $T_i$ waits for a lock held by $T_j$.
- **Cycle in the WFG ⇔ deadlock.** The system checks periodically.

### 3. Recovery from deadlock

1. **Select a victim** — minimum cost (least work done, fewest locks, closest to start, fewest rollbacks so far).
2. **Rollback** — total (abort and restart) or partial (to a savepoint that breaks the deadlock).
3. **Avoid starvation** — include the number of rollbacks in the cost so the same transaction isn't always picked.

### 4. Deadlock avoidance

Grant a lock only if the system stays in a **safe state** (e.g. Banker's-style) — rarely used in DBMSs.


## 5.7 PL/SQL: Introduction, Block Structure, Data Types & Loops *(Lectures 27 & 28)*

> [!DEF] PL/SQL
> **Procedural Language extension to SQL** (Oracle). It combines SQL with procedural constructs — variables, conditions, loops, exception handling, procedures, functions, cursors and triggers. A **whole block is sent to the server at once**, reducing network traffic.

### Features

1. **Block-structured** — code organised into blocks.
2. **Procedural constructs** — IF, CASE, LOOP, WHILE, FOR.
3. **Tight SQL integration** — SQL statements used directly inside blocks.
4. **Exception handling** — errors handled in the EXCEPTION section.
5. **Better performance** — the whole block goes to the server in one call.
6. **Modularity and reuse** — procedures, functions, packages, triggers.
7. **Portability** — runs wherever Oracle runs.
8. **Security** — grant EXECUTE on procedures instead of table access.

### SQL vs PL/SQL

| SQL | PL/SQL |
|---|---|
| Declarative / non-procedural ("what") | Procedural ("how") |
| One statement at a time | A whole block at a time |
| No variables, loops, conditions | Variables, IF, loops |
| No exception handling | EXCEPTION section |
| Used for DDL, DML, queries | Used for programs, procedures, functions, triggers |
| Can be embedded in PL/SQL | Can't be embedded in SQL (functions can be called) |
| More network traffic | Less network traffic |

### Block structure

```plsql
DECLARE            -- optional: variables, constants, cursors
   v_name  VARCHAR2(20);
BEGIN              -- mandatory: executable statements
   SELECT name INTO v_name FROM student WHERE roll = 1;
   DBMS_OUTPUT.PUT_LINE('Name: ' || v_name);
EXCEPTION          -- optional: error handlers
   WHEN NO_DATA_FOUND THEN
      DBMS_OUTPUT.PUT_LINE('No such student');
END;               -- mandatory
/
```

Types of blocks: **anonymous** (no name, not stored), **named** — procedures, functions, triggers, packages (stored in the DB).
`SET SERVEROUTPUT ON;` is needed to see `DBMS_OUTPUT` text. `:=` is assignment, `||` is concatenation.

### PL/SQL data types

| Category | Types |
|---|---|
| **Scalar** — numeric | `NUMBER(p,s)`, `INTEGER`, `BINARY_INTEGER`, `PLS_INTEGER`, `FLOAT` |
| **Scalar** — character | `CHAR(n)`, `VARCHAR2(n)`, `NCHAR`, `NVARCHAR2`, `LONG` |
| **Scalar** — date/boolean | `DATE`, `TIMESTAMP`, `INTERVAL`; `BOOLEAN` (TRUE/FALSE/NULL) |
| **Composite** | `RECORD`, collections (`TABLE` / associative array, `VARRAY`, nested table) |
| **Reference** | `REF CURSOR`, `REF` |
| **LOB** | `BLOB`, `CLOB`, `NCLOB`, `BFILE` |
| **Anchored** | `%TYPE` (type of a column), `%ROWTYPE` (a whole row) |

```plsql
v_sal   emp.salary%TYPE;     -- same type as emp.salary
v_emp   emp%ROWTYPE;         -- a whole row of emp
```

### Control structures

```plsql
IF marks >= 75 THEN grade := 'A';
ELSIF marks >= 60 THEN grade := 'B';
ELSE grade := 'C';
END IF;

LOOP ... EXIT WHEN i > 10; END LOOP;          -- basic loop
WHILE i <= 10 LOOP ... END LOOP;              -- while loop
FOR i IN 1..10 LOOP ... END LOOP;             -- for loop (i auto-declared)
FOR i IN REVERSE 1..10 LOOP ... END LOOP;
```

### DDL and DML in PL/SQL

DML (`INSERT`, `UPDATE`, `DELETE`, `SELECT INTO`) is written directly. **DDL cannot be written directly** — use `EXECUTE IMMEDIATE`:

```plsql
BEGIN
   EXECUTE IMMEDIATE 'CREATE TABLE temp_t (id NUMBER)';
   INSERT INTO temp_t VALUES (1);
   UPDATE emp SET salary = salary * 1.1 WHERE dept_id = 10;
   DBMS_OUTPUT.PUT_LINE(SQL%ROWCOUNT || ' rows updated');
   COMMIT;
END;
/
```

> [!EXAM] Writing a PL/SQL program in the exam
> Write: (1) `SET SERVEROUTPUT ON;`, (2) a DECLARE section with every variable and its type, (3) BEGIN … logic … `DBMS_OUTPUT.PUT_LINE`, (4) `END;` and `/`. Then show **sample output**. Comment the loop line — examiners look for the loop syntax.


## 5.8 Cursors *(Lecture 28)*

> [!DEF] Cursor
> A **pointer to the context area** (private memory area) that Oracle creates to process a SQL statement. It holds the rows returned by a query (the **active set**) and lets PL/SQL **process them one row at a time**.

**Role:** a `SELECT INTO` can return only one row; a cursor lets a program handle **multi-row results row by row**.

### Types

| Implicit cursor | Explicit cursor |
|---|---|
| Created **automatically** by Oracle for every DML and single-row SELECT | **Declared by the programmer** for a multi-row SELECT |
| Name: `SQL` | User-given name |
| No open/fetch/close by the user | DECLARE → OPEN → FETCH → CLOSE |
| Attributes: `SQL%FOUND`, `SQL%NOTFOUND`, `SQL%ROWCOUNT`, `SQL%ISOPEN` (always FALSE) | `c%FOUND`, `c%NOTFOUND`, `c%ROWCOUNT`, `c%ISOPEN` |

### Explicit cursor — 4 steps

```plsql
DECLARE
   CURSOR c_emp IS SELECT name, salary FROM emp WHERE dept_id = 10;  -- 1. declare
   v_name emp.name%TYPE;
   v_sal  emp.salary%TYPE;
BEGIN
   OPEN c_emp;                                   -- 2. open (runs the query)
   LOOP
      FETCH c_emp INTO v_name, v_sal;            -- 3. fetch one row
      EXIT WHEN c_emp%NOTFOUND;
      DBMS_OUTPUT.PUT_LINE(v_name || ' ' || v_sal);
   END LOOP;
   CLOSE c_emp;                                  -- 4. close (frees memory)
END;
/
```

**Cursor FOR loop** (opens, fetches and closes automatically):
```plsql
BEGIN
   FOR r IN (SELECT name, salary FROM emp) LOOP
      DBMS_OUTPUT.PUT_LINE(r.name || ' ' || r.salary);
   END LOOP;
END;
/
```

**Implicit cursor example:**
```plsql
BEGIN
   UPDATE emp SET salary = salary + 1000 WHERE dept_id = 20;
   IF SQL%FOUND THEN
      DBMS_OUTPUT.PUT_LINE(SQL%ROWCOUNT || ' employees updated');
   END IF;
END;
/
```


## 5.9 Stored Procedures & Functions *(Lecture 28)*

> [!DEF] Stored procedure
> A **named PL/SQL block stored in the database** that performs a task. It can take **IN, OUT, IN OUT** parameters and is called by name. It **may or may not return** values (through OUT parameters).

```plsql
CREATE OR REPLACE PROCEDURE raise_salary (p_id IN NUMBER, p_amt IN NUMBER) AS
BEGIN
   UPDATE emp SET salary = salary + p_amt WHERE emp_id = p_id;
   COMMIT;
END;
/
EXEC raise_salary(101, 5000);
```

> [!DEF] Function
> A named PL/SQL block that **must return exactly one value** using `RETURN`; it can be used **inside SQL statements**.

```plsql
CREATE OR REPLACE FUNCTION get_bonus (p_sal NUMBER) RETURN NUMBER AS
BEGIN
   RETURN p_sal * 0.10;
END;
/
SELECT name, get_bonus(salary) FROM emp;
```

| Procedure | Function |
|---|---|
| Performs an action | Computes a value |
| Returns 0 or many values (OUT params) | **Must return exactly one** value |
| Called with `EXEC` / from a block | Can be called **inside SELECT** |
| Can't be used in SQL expressions | Can be used in SQL expressions |
| DML allowed freely | DML not allowed when called from SELECT |

**Parameter modes:** `IN` (default, read-only input), `OUT` (returns a value), `IN OUT` (input and output).
**Advantages:** reusability, modularity, better performance (compiled and stored), less network traffic, security.


## 5.10 Triggers *(Lecture 28)*

> [!DEF] Trigger
> A **stored PL/SQL block that executes automatically** when a specified **event** (INSERT, UPDATE, DELETE, or DDL/system event) occurs on a table or view. It can't be called explicitly.

**Parts — ECA:** **E**vent (what fires it), **C**ondition (optional WHEN), **A**ction (the PL/SQL body).

### Types

| Basis | Types |
|---|---|
| Timing | **BEFORE**, **AFTER**, **INSTEAD OF** (on views) |
| Level | **Row-level** (`FOR EACH ROW`, fires once per affected row) and **statement-level** (once per statement) |
| Event | DML triggers, DDL triggers, system/database triggers (LOGON, STARTUP) |

Inside a row trigger, `:OLD` holds the row before the change and `:NEW` the row after it.

```plsql
CREATE [OR REPLACE] TRIGGER trigger_name
{BEFORE | AFTER} {INSERT | UPDATE [OF col] | DELETE} ON table_name
[FOR EACH ROW]
[WHEN (condition)]
BEGIN
   -- action
END;
/
```

**Uses:** auditing/logging changes, enforcing complex business rules, auto-generating values, maintaining derived/summary data, preventing invalid transactions.
**Disadvantages:** hidden logic (hard to debug), performance overhead, cascading triggers.


## 5.11 Indexing *(Lecture 27)*

> [!DEF] Index
> A **data structure (search key + pointer)** that **speeds up retrieval** of records, like the index of a book, at the cost of extra storage and slower inserts/updates.

```sql
CREATE INDEX idx_emp_name ON Employee(Name);
CREATE UNIQUE INDEX idx_email ON Employee(Email);
DROP INDEX idx_emp_name;
```

### Types of indexes

| Type | Description |
|---|---|
| **Primary index** | On the **ordering key field** (usually PK) of a sorted file; one entry per block |
| **Clustering index** | On a **non-key ordering field** — records with the same value are stored together; one per table |
| **Secondary index** | On a **non-ordering** field; file not sorted on it; many allowed |
| **Dense index** | An entry for **every search-key value / record** — faster lookup, more space |
| **Sparse index** | Entries for **only some** records (one per block) — less space; file must be sorted |
| **Single-level / multilevel** | Multilevel = index on the index (B-tree, B+ tree) for very large files |
| **B+ tree index** | Balanced tree; all data pointers in **linked leaves**; good for range queries |
| **Hash index** | Hash function on the key; best for **equality** search |

**Advantages:** faster SELECT/WHERE/JOIN/ORDER BY, enforces uniqueness. **Disadvantages:** extra storage, slower INSERT/UPDATE/DELETE (the index must be maintained).


## 5.12 Case Study: Azure SQL Database *(Syllabus)*

**Azure SQL Database** is Microsoft's fully managed **cloud relational DBaaS** (Database-as-a-Service) built on the SQL Server engine.

```tiles
Fully managed :: Patching, backups, upgrades and monitoring handled by Microsoft {blue}
Automatic backups :: Full, differential and log backups; **point-in-time restore** {green}
High availability :: Replicas and automatic failover; geo-replication across regions {green}
Scalability :: Scale compute/storage up or down; serverless and Hyperscale tiers {violet}
Security :: Encryption (TDE), firewall rules, Azure AD auth, auditing, threat detection {pink}
Intelligent performance :: Automatic tuning — suggests/creates indexes, fixes plans {yellow}
```

**Deployment options:** single database, elastic pool (several DBs share resources), managed instance.
**Relation to this unit:** transactions follow **ACID**; recovery uses **write-ahead logging** and backups (point-in-time restore); concurrency via locking/row versioning; **T-SQL** stored procedures, functions, triggers and indexes are supported.

<!-- QUESTION BANK -->

# Unit 5: Question Bank

## Section A (Short Answer Questions)

### 1. What are the different types of failures? `[Topic 5.1]`

1. **Transaction failure**
   - *Logical error* — bad input, data not found, overflow, constraint violation.
   - *System error* — the DBMS aborts the transaction (deadlock, concurrency violation).
2. **System crash** — power failure, hardware or OS fault; **main memory is lost**, the disk is intact. Recovered using the log (UNDO/REDO).
3. **Disk (media) failure** — head crash or bad sectors; **data on disk is lost**. Recovered from **backups** and the archived log.
4. *(Communication failure / natural disasters — handled by remote backups.)*

### 2. List the ways to recover a database. `[Topic 5.1]`

1. **Log-based recovery** — UNDO uncommitted, REDO committed transactions using the log.
   - Deferred database modification.
   - Immediate database modification.
2. **Checkpointing** — limits the portion of the log scanned.
3. **Shadow paging** — maintain shadow and current page tables; no log.
4. **ARIES algorithm** — analysis, redo, undo phases.
5. **Backup and restore** — full / incremental / differential backups for media failure.
6. **Remote backup / replication** — a standby copy at another site.

### 3. What do you understand by database backup? `[Topic 5.1]`

A **database backup** is a **copy of the database (data, schema, logs) stored separately** so it can be **restored after a media failure, corruption, accidental deletion or disaster**.

**Types:**
- **Full** — the whole database.
- **Incremental** — changes since the last backup.
- **Differential** — changes since the last full backup.

Backups can be **hot** (DB online) or **cold** (DB offline). Restoring = load the last backup, then **REDO** from the archived log.

### 4. Explain indexing in DBMS. `[Topic 5.11]`

**Indexing** is a technique that creates a **data structure of (search key, pointer) pairs** so records can be located **without scanning the whole table**, like the index at the back of a book.

`CREATE INDEX idx_name ON Student(Name);`

- **Advantages:** fast searching, sorting and joins; can enforce uniqueness.
- **Disadvantages:** extra storage; slower insert/update/delete because the index must be maintained.
- **Common structures:** B+ tree (range queries), hash (equality).

### 5. Write about the different types of indexes. `[Topic 5.11]`

1. **Primary index** — on the primary/ordering key of a sorted file.
2. **Clustering index** — on a non-key field by which the file is ordered; groups equal values together.
3. **Secondary index** — on a non-ordering field; many per table.
4. **Dense index** — an index entry for every record.
5. **Sparse index** — entries for only some records (one per block).
6. **Multilevel index** — an index on an index (B-tree / B+ tree).
7. **Hash index** — uses a hash function; best for equality queries.

### 6. What is a trigger? `[Topic 5.10]`

A **trigger** is a **stored PL/SQL program that executes automatically** when a specified event — INSERT, UPDATE or DELETE (or a DDL/system event) — occurs on a table or view.
- **Parts:** event, (condition), action.
- **Types:** BEFORE/AFTER/INSTEAD OF; row-level/statement-level.
- **Used for** auditing, enforcing business rules and validation.

```plsql
CREATE OR REPLACE TRIGGER trg_check_sal
BEFORE INSERT ON emp FOR EACH ROW
BEGIN
   IF :NEW.salary < 0 THEN
      RAISE_APPLICATION_ERROR(-20001, 'Salary cannot be negative');
   END IF;
END;
/
```

### 7. What is the role of cursor in PL/SQL? Explain different types of cursors in PL/SQL. `[Topic 5.8]`

**Role:** a cursor is a pointer to the **context area** holding the result of a SQL statement. It lets PL/SQL **process a multi-row query result one row at a time** and gives status through attributes (`%FOUND`, `%NOTFOUND`, `%ROWCOUNT`, `%ISOPEN`).

**Types:**
1. **Implicit cursor** — created automatically by Oracle for DML and single-row SELECT INTO; accessed as `SQL%ROWCOUNT` etc.
2. **Explicit cursor** — declared by the programmer for multi-row queries; steps: **DECLARE → OPEN → FETCH → CLOSE**.

```plsql
DECLARE CURSOR c IS SELECT name FROM emp; v emp.name%TYPE;
BEGIN OPEN c;
  LOOP FETCH c INTO v; EXIT WHEN c%NOTFOUND; DBMS_OUTPUT.PUT_LINE(v); END LOOP;
CLOSE c; END;
/
```

### 8. Explain shadow paging. `[Topic 5.4]`

**Shadow paging** is a **recovery technique without a log**. Two page tables are kept:
- **Shadow page table** — on disk, unchanged during the transaction.
- **Current page table** — used by the transaction.

On a write, the page is copied to a new location and the current table points to the copy. **Commit** = atomically make the current table the new shadow table. **Failure** = discard the current table; the shadow table still points to the consistent old pages ⇒ **no UNDO/REDO**.

- **Advantages:** no log overhead, fast recovery.
- **Disadvantages:** copying overhead, data fragmentation, garbage collection, hard with concurrency.

## Section B (Long Answer Questions)

### 1 & 2. What is a deadlock? How can deadlocks be avoided? Explain deadlock detection and prevention in detail. `[Topic 5.6]`

**Deadlock:** a state in which two or more transactions wait **indefinitely** for each other to release locks.

*Example:*

| Time | T1 | T2 |
|---|---|---|
| 1 | lock-X(A) | |
| 2 | | lock-X(B) |
| 3 | request lock-X(B) — **waits** | |
| 4 | | request lock-X(A) — **waits** |

**Necessary conditions:** mutual exclusion, hold and wait, no pre-emption, circular wait.

**1. Prevention** (ensure a deadlock can never occur):
- **Conservative 2PL** — lock all items before starting.
- **Ordering** of data items — lock in a fixed order.
- **Timestamp schemes** (older = smaller TS):
  - **Wait-die (non-pre-emptive):** older requester **waits**; younger requester **dies** (rolls back, restarts with the same timestamp).
  - **Wound-wait (pre-emptive):** older requester **wounds** (rolls back) the younger holder; younger requester **waits**.
- **Timeout** — abort if waiting longer than a limit.

**2. Avoidance** — grant a lock only if the resulting state is safe (resource-allocation checking); rarely used in DBMSs.

**3. Detection — wait-for graph:**
- Nodes = transactions; edge $T_i \to T_j$ when $T_i$ waits for an item locked by $T_j$.
- A **cycle ⇒ deadlock**. The DBMS checks the graph periodically.
- *Example:* T1 → T2 and T2 → T1 ⇒ cycle ⇒ deadlock.

**4. Recovery:**
- **Victim selection** (least cost: least work done, fewest locks, fewest restarts).
- **Rollback** — total or partial.
- **Avoid starvation** by counting rollbacks in the cost.

### 3. What is recovery? Explain the process of recovery with suitable example. `[Topic 5.1 / 5.3]`

**Recovery** restores the database to the **last consistent state** after a failure, ensuring atomicity and durability, using the **log**, **checkpoints** and **backups**.

**Process (log-based, immediate update):**
1. On restart, scan the log **backward** to the last checkpoint.
2. **REDO-list** = transactions with both `<T start>` and `<T commit>`. **UNDO-list** = transactions with `<T start>` but no commit.
3. **UNDO** the UNDO-list backward, restoring **old** values.
4. **REDO** the REDO-list forward, applying **new** values.

**Example:** initially A = 1000, B = 2000, C = 700.

```
<T0 start>
<T0, A, 1000, 950>
<T0, B, 2000, 2050>
<T0 commit>
<checkpoint {T1}>       -- if present
<T1 start>
<T1, C, 700, 600>
--- system crash ---
```

- T0 committed ⇒ **REDO**: A = 950, B = 2050.
- T1 not committed ⇒ **UNDO**: C = 700, and write `<T1 abort>`.
- **Database after recovery: A = 950, B = 2050, C = 700.**

*(Deferred update: T1's change was never written to the DB, so only REDO T0 is needed.)*

### 4. Differentiate between SQL and PL/SQL. `[Topic 5.7]`

| Basis | SQL | PL/SQL |
|---|---|---|
| Full form | Structured Query Language | Procedural Language / SQL |
| Nature | Declarative, non-procedural | Procedural (block-structured) |
| Execution | One statement at a time | A whole block at once |
| Variables / loops / IF | Not supported | Supported |
| Error handling | None | EXCEPTION section |
| Used for | DDL, DML, queries | Procedures, functions, triggers, cursors, packages |
| Network traffic | High (one call per statement) | Low (one call per block) |
| Embedding | Can be used inside PL/SQL | Can't be used inside SQL (functions can be called) |
| Returns | Data / result set | Can return values via functions/OUT params |
| Example | `SELECT * FROM emp;` | `BEGIN … LOOP … END LOOP; END;` |

### 5. Explain the data types in PL/SQL. `[Topic 5.7]`

1. **Scalar types** — hold a single value:
   - *Numeric:* `NUMBER(p,s)`, `INTEGER`, `BINARY_INTEGER`, `PLS_INTEGER`, `FLOAT`.
   - *Character:* `CHAR(n)`, `VARCHAR2(n)`, `NCHAR`, `NVARCHAR2`, `LONG`.
   - *Date/time:* `DATE`, `TIMESTAMP`, `INTERVAL`.
   - *Boolean:* `BOOLEAN` — TRUE, FALSE, NULL (PL/SQL only).
2. **Composite types** — hold multiple values: `RECORD`, collections (associative arrays / index-by tables, nested tables, `VARRAY`).
3. **Reference types** — pointers: `REF CURSOR`.
4. **LOB types** — large objects: `BLOB`, `CLOB`, `NCLOB`, `BFILE`.
5. **Anchored types** — `%TYPE` (same type as a column/variable), `%ROWTYPE` (a full row).

```plsql
DECLARE
   v_roll   NUMBER(5) := 101;
   v_name   VARCHAR2(30) := 'Rahul';
   v_dob    DATE := SYSDATE;
   v_pass   BOOLEAN := TRUE;
   v_sal    emp.salary%TYPE;
   v_row    emp%ROWTYPE;
BEGIN
   NULL;
END;
/
```

### 6. Write a PL/SQL program to find the sum and average of three numbers. `[Topic 5.7]`

```plsql
SET SERVEROUTPUT ON;
DECLARE
   a    NUMBER := 10;
   b    NUMBER := 20;
   c    NUMBER := 30;
   s    NUMBER;
   avg_ NUMBER(6,2);
BEGIN
   s    := a + b + c;          -- sum
   avg_ := s / 3;              -- average
   DBMS_OUTPUT.PUT_LINE('Sum = ' || s);
   DBMS_OUTPUT.PUT_LINE('Average = ' || avg_);
END;
/
```

**Output:**
```
Sum = 60
Average = 20
```

*(To take input: `a NUMBER := &a;` — substitution variables prompt for values.)*

### 7. Write a PL/SQL program to find the sum of even numbers between 3 and 150. `[Topic 5.7]`

Even numbers from 4 to 150: sum = 2 + 4 + … + 150 − 2 = $2 \cdot \frac{75 \cdot 76}{2} - 2 = 5700 - 2 = 5698$.

```plsql
SET SERVEROUTPUT ON;
DECLARE
   total NUMBER := 0;
BEGIN
   FOR i IN 3..150 LOOP
      IF MOD(i, 2) = 0 THEN        -- even number
         total := total + i;
      END IF;
   END LOOP;
   DBMS_OUTPUT.PUT_LINE('Sum of even numbers between 3 and 150 = ' || total);
END;
/
```

**Output:** `Sum of even numbers between 3 and 150 = 5698`

### 8. Write a PL/SQL program to print numbers from 2 to 50 using a loop. `[Topic 5.7]`

**Using a basic LOOP:**
```plsql
SET SERVEROUTPUT ON;
DECLARE
   i NUMBER := 2;
BEGIN
   LOOP
      DBMS_OUTPUT.PUT_LINE(i);
      i := i + 1;
      EXIT WHEN i > 50;
   END LOOP;
END;
/
```

**Using a FOR loop:**
```plsql
BEGIN
   FOR i IN 2..50 LOOP
      DBMS_OUTPUT.PUT_LINE(i);
   END LOOP;
END;
/
```

**Using a WHILE loop:**
```plsql
DECLARE i NUMBER := 2;
BEGIN
   WHILE i <= 50 LOOP
      DBMS_OUTPUT.PUT_LINE(i);
      i := i + 1;
   END LOOP;
END;
/
```

**Output:** 2, 3, 4, …, 50 (one per line).

### 9. Write a trigger which fires on update of a table. `[Topic 5.10]`

**Scenario:** whenever an employee's salary is updated, save the old and new salary in an audit table.

```plsql
-- audit table
CREATE TABLE salary_audit (
   emp_id      NUMBER,
   old_salary  NUMBER,
   new_salary  NUMBER,
   changed_on  DATE
);

-- trigger
CREATE OR REPLACE TRIGGER trg_salary_update
AFTER UPDATE OF salary ON emp
FOR EACH ROW
BEGIN
   INSERT INTO salary_audit
   VALUES (:OLD.emp_id, :OLD.salary, :NEW.salary, SYSDATE);
   DBMS_OUTPUT.PUT_LINE('Salary of ' || :OLD.emp_id || ' changed from '
                        || :OLD.salary || ' to ' || :NEW.salary);
END;
/

-- firing it
UPDATE emp SET salary = 60000 WHERE emp_id = 101;
```

**Explanation:**
- `AFTER UPDATE OF salary ON emp` — the event.
- `FOR EACH ROW` — a row-level trigger.
- `:OLD` / `:NEW` — values before and after the update.

The trigger runs automatically for every updated row and inserts an audit record.

### PYQ Q5(a). Explain indexing, trigger and cursor with suitable example. *(7.5 marks)* `[Topic 5.8 / 5.10 / 5.11]`

**1. Indexing** — a data structure (search key + pointer) that speeds up retrieval without a full table scan.
- **Types:** primary, clustering, secondary, dense, sparse, B+ tree, hash.
- *Example:* `CREATE INDEX idx_name ON Student(Name);` — `SELECT * FROM Student WHERE Name='Rahul'` now uses the index.
- **Trade-off:** faster reads, slower writes and extra storage.

**2. Trigger** — a stored PL/SQL block that fires automatically on INSERT/UPDATE/DELETE.
- **Types:** BEFORE/AFTER/INSTEAD OF, row/statement level.
- *Example:*
```plsql
CREATE OR REPLACE TRIGGER trg_no_neg
BEFORE INSERT OR UPDATE ON emp FOR EACH ROW
BEGIN
   IF :NEW.salary < 0 THEN
      RAISE_APPLICATION_ERROR(-20001, 'Negative salary not allowed');
   END IF;
END;
/
```

**3. Cursor** — a pointer to the context area that processes query rows one at a time.
- **Types:** implicit (`SQL%ROWCOUNT`) and explicit (DECLARE → OPEN → FETCH → CLOSE).
- *Example:*
```plsql
DECLARE
   CURSOR c IS SELECT name, salary FROM emp;
   r c%ROWTYPE;
BEGIN
   OPEN c;
   LOOP
      FETCH c INTO r;
      EXIT WHEN c%NOTFOUND;
      DBMS_OUTPUT.PUT_LINE(r.name || ' earns ' || r.salary);
   END LOOP;
   CLOSE c;
END;
/
```
