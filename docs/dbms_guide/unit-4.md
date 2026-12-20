# Unit 4: Transaction Processing

## 4.1 Transaction, Operations & Transaction States *(Lectures 20 & 22)*

> [!DEF] Transaction
> A **transaction** is a **sequence of operations (read/write) performed as a single logical unit of work**. Either **all** its operations are applied (commit) or **none** (rollback), taking the database from one consistent state to another.

*Example — transfer ₹500 from A to B:*
```
T1: read(A); A := A - 500; write(A);
    read(B); B := B + 500; write(B); commit;
```

### Operations

```tiles
read(X) :: Copy X from the database into a buffer/local variable {blue}
write(X) :: Write the updated value from the buffer back to the database {blue}
commit :: Make all changes permanent — transaction succeeded {green}
rollback / abort :: Undo all changes — restore the last consistent state {pink}
```

### Transaction states

{{DIAGRAM:tx-states-6}}

| State | What happens |
|---|---|
| **Active** | Initial state; operations are executing (changes are in the buffer) |
| **Partially committed** | Final statement executed, but changes not yet permanently saved |
| **Committed** | All changes permanently saved after a successful commit |
| **Failed** | An error occurred — execution can't continue normally |
| **Aborted** | Rolled back; database restored to the state before the transaction. Then **restart** (if hardware/software error) or **kill** (if a logical error) |
| **Terminated** | Transaction leaves the system (after commit or abort) |

**Flow:** Active → Partially committed → Committed → Terminated; Active/Partially committed → Failed → Aborted → Terminated.

> [!EXAM] "States of a transaction with diagram"
> Draw the 6-state diagram with labelled arrows (*read/write*, *end of transaction*, *commit*, *failure*, *rollback*) — the diagram alone carries most of the marks. Then 1–2 lines per state, using the money-transfer example.

### When is a transaction rolled back?

- A **logical error** (invalid input, divide by zero, constraint violation, insufficient balance).
- A **system error** — **deadlock** victim, or the concurrency-control scheme aborts it (timestamp violation).
- A **system crash** before commit (power failure) → undone during recovery.
- The **user/application issues ROLLBACK**.


## 4.2 ACID Properties *(Lecture 20)*

| Property | Meaning | Ensured by |
|---|---|---|
| **A**tomicity | **All or nothing** — if any part fails, the whole transaction is rolled back | Transaction manager (recovery: UNDO using the log) |
| **C**onsistency | DB moves from one **valid state to another**; all constraints hold before and after | Application programmer + integrity constraints |
| **I**solation | Concurrent transactions don't interfere; result is the same as some **serial** execution; changes invisible until commit | Concurrency-control manager (locks, timestamps) |
| **D**urability | Once committed, changes **survive any failure** | Recovery manager (log, REDO, backups) |

### One example for all four — transfer ₹100 from X (500) to Y (200)

- **Atomicity:** if the system fails after debiting X but before crediting Y, the debit is undone.
- **Consistency:** total before = 500 + 200 = **700**; after = 400 + 300 = **700**.
- **Isolation:** another transaction computing X + Y during the transfer must not see X = 400 and Y = 200 (sum 600); it sees either the before or the after state.
- **Durability:** after commit, a power cut doesn't undo the transfer — the log is used to REDO it.

> [!TIP] Who is responsible?
> **A**tomicity – **T**ransaction manager · **C**onsistency – **P**rogrammer · **I**solation – **C**oncurrency control · **D**urability – **R**ecovery manager.

### Importance of the log

The **log** records `<Ti start>`, `<Ti, X, old, new>`, `<Ti commit>`. The old value allows **UNDO** (atomicity) and the new value allows **REDO** (durability) after a crash. Without a log, neither property can be guaranteed (details in topic 5.3).


## 4.3 Schedules & Concurrency Problems *(Lectures 21 & 22)*

> [!DEF] Schedule
> A **schedule** is the **chronological order in which the operations of concurrent transactions are executed**. It must contain all operations of the transactions and preserve the order of operations **within** each transaction.

**Concurrent transactions** = several transactions executing at the same time with interleaved operations, for better throughput, resource use and response time.

### Types of schedules

| Type | Definition |
|---|---|
| **Serial** | Transactions run **one after another**, no interleaving. Always consistent. n transactions ⇒ **n!** serial schedules |
| **Non-serial** | Operations of transactions **interleaved** (concurrent). May or may not be correct |
| **Serializable** | A non-serial schedule **equivalent to some serial schedule** — conflict serializable or view serializable |
| **Recoverable** | Tj reads a value written by Ti ⇒ **Ti commits before Tj** |
| **Cascadeless** | Transactions read only **committed** data — no cascading rollback |
| **Strict** | No read **or write** of X until the last writer of X commits/aborts |

| Serial schedule | Non-serial schedule |
|---|---|
| No interleaving | Interleaved operations |
| No concurrency — poor throughput | Concurrency — better throughput |
| Always consistent / serializable | Must be checked for serializability |
| n! possible schedules | Many more possibilities |
| e.g. T1 fully, then T2 | e.g. R1(A) R2(B) W1(A) W2(B) |

Number of non-serial schedules for transactions with $n_1, n_2, \dots$ operations: $\dfrac{(n_1 + n_2 + \dots)!}{n_1!\, n_2! \cdots}$ (includes the serial ones).

### Concurrency problems (why we need control)

| Problem | What happens | Example |
|---|---|---|
| **Lost update** (W–W) | Two transactions read X, both update; the later write **overwrites** the earlier | T1 and T2 both read X = 100; T1 writes 150, T2 writes 120 — T1's update is lost |
| **Dirty read / temporary update** (W–R) | T2 reads a value written by T1 that **is later rolled back** | T1 writes X = 50, T2 reads 50, T1 aborts |
| **Unrepeatable read** (R–W) | T2 reads X twice and gets **different values** because T1 changed it in between | |
| **Incorrect summary** | An aggregate is computed while another transaction is updating the rows | SUM reads some old, some new balances |
| **Phantom read** | Re-running a query returns **new/missing rows** inserted or deleted by another transaction | |

**Solutions:** locking (2PL), timestamp ordering, optimistic (validation) concurrency control.


## 4.4 Conflict Serializability & Precedence Graph *(Lectures 21, 22 & 23)*

> [!DEF] Serializability
> A schedule is **serializable** if its result is the same as some **serial** schedule of the same transactions. Types: **conflict serializability** and **view serializability**.

### Conflicting operations

Two operations **conflict** if **all three** hold:
1. They belong to **different transactions**,
2. They access the **same data item**,
3. **At least one is a write.**

| Pair | Conflict? |
|---|---|
| R1(X), R2(X) | ✗ (both reads) |
| R1(X), W2(X) | ✓ R–W |
| W1(X), R2(X) | ✓ W–R |
| W1(X), W2(X) | ✓ W–W |
| W1(X), W2(Y) | ✗ (different items) |

**Conflict equivalent:** two schedules are conflict equivalent if one can be turned into the other by **swapping adjacent non-conflicting operations** — i.e. every conflicting pair is in the same order in both.
**Conflict serializable:** conflict equivalent to some serial schedule.

> [!METHOD] Testing conflict serializability (precedence graph)
> 1. Draw **one node per transaction**.
> 2. Scan the schedule left to right. For every operation, look **later** in the schedule for a conflicting operation of **another** transaction on the same item:
>    - $W_i(X) \dots R_j(X)$ ⇒ edge $T_i \to T_j$
>    - $R_i(X) \dots W_j(X)$ ⇒ edge $T_i \to T_j$
>    - $W_i(X) \dots W_j(X)$ ⇒ edge $T_i \to T_j$
> 3. **No cycle ⇒ conflict serializable.** The equivalent serial order = **topological order** of the graph.
> 4. **Cycle ⇒ not conflict serializable** (then test view serializability).
>
> Tip: write a small table *item → list of operations in order*; it makes spotting the pairs easy.

**Worked example:** S: R1(X), R2(X), R2(Y), W2(Y), R1(Y), W1(X)

| Pair | Edge |
|---|---|
| R2(X) … W1(X) | T2 → T1 |
| W2(Y) … R1(Y) | T2 → T1 |
| R1(X), R2(X) | read–read, no edge |

{{DIAGRAM:precedence-t2-t1}}

Only $T_2 \to T_1$, no cycle ⇒ **conflict serializable**, equivalent to **T2 → T1**.

> [!TRAP] Edges only go forward in time
> Draw an edge from the transaction whose operation comes **earlier** to the one whose operation comes **later**. Don't add edges for read–read pairs or for operations of the same transaction.


## 4.5 View Serializability *(Lecture 23)*

> [!DEF] View equivalence
> Schedules S and S' (same transactions) are **view equivalent** if:
> 1. **Initial read** — if $T_i$ reads the **initial** value of X in S, it reads the initial value of X in S'.
> 2. **Updated read (reads-from)** — if $T_i$ reads X **written by $T_j$** in S, it reads X written by $T_j$ in S'.
> 3. **Final write** — the transaction that does the **last write** of X in S also does it in S'.
>
> A schedule is **view serializable** if it is view equivalent to some serial schedule.

**Relationship:** every conflict-serializable schedule is view serializable, but not the reverse. A view-serializable schedule that is **not** conflict serializable always contains a **blind write** (a write without a prior read of that item in the same transaction).

$$\text{Serial} \subset \text{Conflict serializable} \subset \text{View serializable}$$

> [!METHOD] Testing view serializability
> 1. If it is conflict serializable ⇒ it is view serializable — done.
> 2. If not, check for **blind writes**. **No blind write ⇒ NOT view serializable.**
> 3. If there are blind writes, build the three tables:
>    - **Initial reads:** which transaction reads each item first, before any write.
>    - **Reads-from:** for each read after a write, which transaction wrote the value.
>    - **Final writes:** last writer of each item.
> 4. Derive ordering constraints: an initial reader of X comes **before** every writer of X; if $T_i$ reads from $T_j$ then $T_j$ comes before $T_i$; the final writer of X comes **after** all other writers of X.
> 5. Find a serial order satisfying all of them ⇒ view serializable (name it). If none exists ⇒ not view serializable.

**Classic example:** S: R1(A), W2(A), W1(A), W3(A)
- Precedence: R1(A)…W2(A) ⇒ T1 → T2; W2(A)…W1(A) ⇒ T2 → T1 ⇒ **cycle** ⇒ not conflict serializable.
- Blind writes: W2(A), W3(A).
- Initial read of A: T1 ⇒ T1 first. Final write of A: T3 ⇒ T3 last.
- Serial T1 → T2 → T3 satisfies everything ⇒ **view serializable**, equivalent to **T1 → T2 → T3**.


## 4.6 Concurrency Control & Locking Techniques *(Lecture 24)*

> [!DEF] Concurrency control
> The DBMS mechanism that **coordinates concurrent transactions** so that isolation and consistency are preserved, i.e. the schedules produced are **serializable** (and recoverable).

**Protocols to achieve serializability:**
1. **Lock-based protocols** — 2PL, strict 2PL, rigorous 2PL.
2. **Timestamp-ordering protocol** (+ Thomas' write rule).
3. **Validation-based (optimistic)** protocol.
4. **Graph-based (tree) protocol** and **multiversion** schemes.

### Locks

> [!DEF] Lock
> A **lock** is a variable associated with a data item that **controls concurrent access** to it. A transaction must hold an appropriate lock before reading or writing the item.

```tiles
Shared lock — S / lock-S(X) :: Read only. **Many** transactions can hold S on the same item {blue}
Exclusive lock — X / lock-X(X) :: Read **and** write. Only **one** transaction; no other lock allowed {pink}
```

**Lock-compatibility matrix**

| Held \ Requested | S | X |
|---|---|---|
| **S** | ✓ grant | ✗ wait |
| **X** | ✗ wait | ✗ wait |

```
T2: lock-S(A); read(A); unlock(A);
    lock-S(B); read(B); unlock(B);
    display(A + B);
```

Locking alone (unlocking too early, as above) **does not guarantee serializability** — another transaction may change B between the two reads. Hence **locking protocols** such as 2PL.

### Levels (granularity) of locking

| Level | Locks | Concurrency | Overhead |
|---|---|---|---|
| Database | Whole database | Lowest | Lowest |
| Table (file) | A whole table | Low | Low |
| Page (block) | A disk page | Medium | Medium |
| Row (tuple) | A single record | High | High |
| Field (attribute) | One column value | Highest | Highest |

Coarse granularity means few locks and less concurrency; fine granularity means more concurrency and more overhead. **Multiple-granularity locking** uses intention locks (IS, IX, SIX) on ancestors.

### Problems with locking

- **Deadlock** — T1 holds A and waits for B; T2 holds B and waits for A.
- **Starvation** — a transaction waits indefinitely (e.g. always chosen as the deadlock victim, or X-lock requests repeatedly overtaken by S-locks).


## 4.7 Two-Phase Locking (2PL) *(Lecture 24)*

> [!DEF] Two-phase locking protocol
> Every transaction acquires and releases locks in **two phases**:
> 1. **Growing phase** — may **obtain** locks, may **not release** any.
> 2. **Shrinking phase** — may **release** locks, may **not obtain** any new lock.
>
> The point where the transaction gets its **last lock** is its **lock point**. 2PL guarantees **conflict serializability**; the equivalent serial order is the order of **lock points**.

**Example:**
```
T1: lock-X(A); read(A); A := A - 50; write(A);
    lock-X(B);                       ← lock point (growing phase ends)
    unlock(A);                       ← shrinking phase starts
    read(B); B := B + 50; write(B);
    unlock(B);
```

### Variants

| Variant | Rule | Gives |
|---|---|---|
| **Basic 2PL** | Growing then shrinking | Conflict serializability; but **deadlocks** and **cascading rollbacks** possible |
| **Strict 2PL** | Hold all **exclusive (X)** locks until **commit/abort** | No cascading rollback (cascadeless + strict schedules) |
| **Rigorous 2PL** | Hold **all** locks (S and X) until commit | Serial order = commit order; used by most DBMSs |
| **Conservative (static) 2PL** | Acquire **all** locks **before** starting | **Deadlock-free** |

### Lock conversion

- **Upgrade** (S → X) — allowed only in the **growing** phase.
- **Downgrade** (X → S) — allowed only in the **shrinking** phase.

> [!TRAP] 2PC ≠ 2PL
> The question bank says "2 phase commit (2PC) — growing and shrinking phases", but growing/shrinking describe **2-phase LOCKING**. *Two-phase commit* is a distributed commit protocol (phase 1: coordinator asks all sites to **prepare/vote**; phase 2: **commit** if all vote yes, else **abort**). Answer with 2PL, and add 2PC in two lines to be safe.


## 4.8 Timestamp-Based Protocols *(Lecture 25)*

> [!DEF] Timestamp ordering (TO) protocol
> Each transaction gets a unique **timestamp TS(Ti)** when it starts (older ⇒ smaller TS). Conflicting operations must execute in **timestamp order**, so the schedule is equivalent to the serial schedule **in order of age**. **No locks ⇒ no deadlock.**

Each data item Q keeps:
- **W-TS(Q)** — largest timestamp of any transaction that **wrote** Q successfully.
- **R-TS(Q)** — largest timestamp of any transaction that **read** Q successfully.

> [!METHOD] Basic TO rules (apply to each operation in order)
> **Ti issues read(Q):**
> - If **TS(Ti) < W-TS(Q)** ⇒ Ti would read a value already overwritten by a younger transaction ⇒ **reject, roll back Ti**.
> - Else ⇒ execute; **R-TS(Q) = max(R-TS(Q), TS(Ti))**.
>
> **Ti issues write(Q):**
> - If **TS(Ti) < R-TS(Q)** ⇒ a younger transaction already read the old value ⇒ **reject, roll back Ti**.
> - If **TS(Ti) < W-TS(Q)** ⇒ Ti's write is obsolete ⇒ **reject, roll back Ti** *(Thomas' rule: ignore it instead)*.
> - Else ⇒ execute; **W-TS(Q) = TS(Ti)**.
>
> A rolled-back transaction restarts with a **new, larger** timestamp.

**Worked example:** TS(T1) = 10, TS(T2) = 20; initially R-TS(Q) = W-TS(Q) = 0.

| Step | Operation | Check | Result | R-TS(Q) | W-TS(Q) |
|---|---|---|---|---|---|
| 1 | T1: read(Q) | 10 ≥ W-TS 0 | ✓ | 10 | 0 |
| 2 | T2: read(Q) | 20 ≥ 0 | ✓ | 20 | 0 |
| 3 | T2: write(Q) | 20 ≥ R-TS 20, 20 ≥ W-TS 0 | ✓ | 20 | 20 |
| 4 | T1: write(Q) | **10 < R-TS 20** | ✗ **T1 rolled back** | 20 | 20 |

### Thomas' write rule

Changes only the second write check: if **TS(Ti) < W-TS(Q)** (and TS(Ti) ≥ R-TS(Q)), **ignore the obsolete write** instead of rolling back. Fewer rollbacks; allows some schedules that are **view serializable but not conflict serializable**.

| Timestamp ordering | Two-phase locking |
|---|---|
| Uses timestamps | Uses locks |
| Serial order fixed **in advance** (age) | Order decided at run time (lock points) |
| **Deadlock-free** (no waiting) | Deadlock possible |
| Conflicts ⇒ **rollback** | Conflicts ⇒ **wait** |
| Starvation possible (repeated restarts) | Starvation possible (waiting) |
| Cascading rollback possible unless extended | Strict 2PL is cascadeless |
| Good for read-heavy, low-conflict loads | Good for high-conflict loads |

**Advantages:** conflict serializable, deadlock-free. **Disadvantages:** starvation, possibly non-recoverable/cascading schedules, many rollbacks.

<!-- QUESTION BANK -->

# Unit 4: Question Bank

## Section A (Short Answer Questions)

### 1. What are ACID properties of Transactions? `[Topic 4.2]`

1. **Atomicity** — a transaction executes completely or not at all; on failure, all its changes are undone.
2. **Consistency** — a transaction takes the database from one consistent state to another; all integrity constraints hold.
3. **Isolation** — concurrent transactions don't interfere; intermediate results are invisible to others; the result equals some serial execution.
4. **Durability** — once committed, changes are permanent even after system failure.

*Example:* transferring ₹100 from A to B — both debit and credit happen or neither (A); total stays the same (C); others don't see the half-done transfer (I); a crash after commit doesn't undo it (D).

### 2. What are Concurrent Transactions? `[Topic 4.3]`

**Concurrent transactions** are multiple transactions executing **at the same time**, with their operations **interleaved** in one schedule.

**Advantages:** higher throughput, better CPU/disk utilisation, reduced waiting/response time.
**Problems without control:** lost update, dirty read, unrepeatable read, incorrect summary, phantom read.
They are managed by **concurrency-control protocols** (locking, timestamps) so the schedule stays **serializable**.

### 3. What is Lock in Transaction Management? `[Topic 4.6]`

A **lock** is a variable associated with a data item that **controls concurrent access** to it. A transaction must lock an item before accessing it and unlock it afterwards.

- **Shared (S) lock** — for reading; many transactions can hold it together.
- **Exclusive (X) lock** — for reading and writing; only one transaction can hold it.

Compatibility: only S–S is compatible. Locks are managed by the **lock manager** and are used in protocols like **2PL** to ensure serializability.

### 4. When is a transaction Rolled Back? `[Topic 4.1]`

A transaction is rolled back (aborted) when:
1. A **logical error** occurs — wrong input, divide by zero, constraint violation, insufficient balance.
2. It is chosen as a **deadlock victim**.
3. The **concurrency-control protocol** rejects an operation (e.g. timestamp-order violation).
4. The **system crashes** before it commits — it is undone during recovery.
5. The **user/program explicitly issues ROLLBACK**.

On rollback, all its changes are undone using the log and the DB returns to the last consistent state.

### 5. List the various levels of locking? `[Topic 4.6]`

Locking granularity, from coarse to fine:
1. **Database-level** — the whole database is locked.
2. **Table (file)-level** — an entire table.
3. **Page (block)-level** — one disk page.
4. **Row (tuple)-level** — one record.
5. **Field (attribute)-level** — one column value of a row.

Finer granularity ⇒ **more concurrency but more overhead**; coarser ⇒ less overhead but less concurrency.

### 6. What are the different states of transactions? Explain each. `[Topic 4.1]`

{{DIAGRAM:tx-states-6}}

1. **Active** — the transaction is executing its read/write operations.
2. **Partially committed** — the last operation has executed, but changes are still in main memory (not yet permanent).
3. **Committed** — changes permanently saved; transaction successful.
4. **Failed** — an error stops normal execution.
5. **Aborted** — the transaction is rolled back and the DB restored to its previous state; then restarted or killed.
6. **Terminated** — the transaction leaves the system.

### 7. What are the different types of schedules? `[Topic 4.3]`

1. **Serial schedule** — transactions execute one after another, no interleaving.
2. **Non-serial schedule** — operations of transactions are interleaved.
   - **Serializable** — equivalent to a serial schedule: **conflict serializable** or **view serializable**.
   - **Non-serializable.**
3. Based on recoverability: **recoverable**, **cascadeless**, **strict**, and **non-recoverable** schedules.

### 8. What do you mean by serializability and its types (Conflict, View)? `[Topic 4.4 / 4.5]`

**Serializability:** a non-serial schedule is serializable if it produces the same result as some serial schedule of the same transactions; it ensures consistency under concurrency.

1. **Conflict serializability** — the schedule can be transformed into a serial schedule by swapping adjacent **non-conflicting** operations. Test: the **precedence graph** has **no cycle**.
2. **View serializability** — the schedule is **view equivalent** to a serial schedule: same **initial reads**, same **reads-from (updated reads)** and same **final writes**.

Every conflict-serializable schedule is view serializable, not vice versa (view-only schedules contain blind writes).

### 9. What are the different protocols to achieve serializability? `[Topic 4.6]`

1. **Lock-based protocols** — **two-phase locking** (growing/shrinking); strict 2PL; rigorous 2PL; conservative 2PL.
2. **Timestamp-ordering protocol** — operations executed in timestamp order using R-TS and W-TS; **Thomas' write rule**.
3. **Validation-based (optimistic) protocol** — read, validate, write phases; checks conflicts at commit.
4. **Graph-based (tree) protocol** — locks follow a partial order on data items.
5. **Multiversion schemes** — keep several versions of an item.

### 10. What are various reasons for transaction failure? `[Topic 4.1 / 5.1]`

1. **Logical errors** — bad input, data not found, overflow, constraint violation.
2. **System errors** — the system aborts the transaction (deadlock, concurrency-control violation).
3. **System crash** — power failure, OS/hardware failure; main-memory contents lost.
4. **Disk (media) failure** — head crash, bad sectors.
5. **User abort** — explicit ROLLBACK or cancellation.
6. **Communication failure** — in distributed databases.

### 11. Differentiate serial schedule and non-serial schedule. `[Topic 4.3]`

| Serial schedule | Non-serial schedule |
|---|---|
| Transactions execute one after another | Operations of transactions are interleaved |
| No concurrency | Concurrent execution |
| Always consistent (serializable) | May or may not be consistent |
| Lower throughput, more waiting | Higher throughput, better resource use |
| No need to test | Must be tested for serializability |
| n transactions ⇒ n! serial schedules | Many more possible schedules |
| e.g. R1(A) W1(A) R2(A) W2(A) | e.g. R1(A) R2(A) W1(A) W2(A) |

## Section B (Long Answer Questions)

### 1 & 2. Explain the method of testing serializability. S1: R1(A), R2(B), W1(A), W2(B) and S2: R2(B), R1(A), W2(B), W1(A). Check whether S1 and S2 are conflict equivalent or not. `[Topic 4.4]`

**Method (precedence graph):** one node per transaction; edge $T_i \to T_j$ for each conflicting pair (different transactions, same item, at least one write) where $T_i$'s operation comes first; no cycle ⇒ conflict serializable.

**Step 1 — list operations per item.**
- Item A: only T1 (R1(A), W1(A)).
- Item B: only T2 (R2(B), W2(B)).

**Step 2 — conflicting pairs.** A conflict needs **two different transactions on the same item**. T1 uses only A and T2 uses only B ⇒ **no conflicting pairs** in S1 or S2.

**Step 3 — precedence graphs.** Both graphs are two nodes T1, T2 with **no edges** ⇒ no cycle ⇒ both are conflict serializable (equivalent to T1→T2 as well as T2→T1).

**Step 4 — conflict equivalence.** S2 is obtained from S1 by swapping adjacent non-conflicting operations:
S1: R1(A), **R2(B)**, W1(A), W2(B) → swap R1(A) and R2(B) → R2(B), R1(A), W1(A), W2(B) → swap W1(A) and W2(B) → R2(B), R1(A), W2(B), W1(A) = **S2**.

⇒ **S1 and S2 are conflict equivalent** (same set of conflicting pairs, which is empty, in the same order).

### 3, 6 & 7. What is Conflict Serializable Schedule? Check S1: R1(X), R2(X), R2(Y), W2(Y), R1(Y), W1(X) is conflict serializable or not, and whether it is equivalent to a serial schedule. `[Topic 4.4]`

**Conflict-serializable schedule:** a schedule that is conflict equivalent to some serial schedule, i.e. can be turned into a serial schedule by swapping adjacent non-conflicting operations.

**Step 1 — operations per item**
- X: R1(X)₁, R2(X)₂, W1(X)₆
- Y: R2(Y)₃, W2(Y)₄, R1(Y)₅

**Step 2 — conflicting pairs → edges**

| Earlier | Later | Type | Edge |
|---|---|---|---|
| R2(X) | W1(X) | R–W | T2 → T1 |
| W2(Y) | R1(Y) | W–R | T2 → T1 |
| R2(Y) | — | (no later write by T1 on Y) | — |
| R1(X), R2(X) | | R–R | no edge |

**Step 3 — precedence graph:** T2 → T1 only.

{{DIAGRAM:precedence-t2-t1}}

**Step 4 — no cycle ⇒ conflict serializable**, equivalent serial schedule **T2 → T1**:
R2(X), R2(Y), W2(Y), R1(X), R1(Y), W1(X).

*Swapping check:* R1(X) conflicts with nothing in T2, so it can move right past R2(X), R2(Y), W2(Y) ⇒ the serial order T2 T1 is obtained.

### 4. Describe serializable schedule. Discuss conflict serializability with suitable example. `[Topic 4.4]`

**Serializable schedule:** a non-serial (concurrent) schedule whose effect on the database is the same as some serial schedule of the same transactions. It gives the benefit of concurrency while keeping consistency.

**Conflict serializability**
- Two operations **conflict** if they are from different transactions, on the same item, and at least one is a write (R–W, W–R, W–W).
- **Conflict equivalent:** one schedule can be obtained from the other by swapping adjacent non-conflicting operations.
- **Conflict serializable:** conflict equivalent to a serial schedule.
- **Test:** precedence graph — acyclic ⇔ conflict serializable.

**Example 1 (serializable):** S: R1(A), W1(A), R2(A), W2(A), R1(B), W1(B), R2(B), W2(B)
Edges: W1(A)…R2(A) T1→T2; W1(B)…R2(B) T1→T2 ⇒ acyclic ⇒ equivalent to **T1 → T2**.

**Example 2 (not serializable):** S: R1(A), R2(A), W1(A), W2(A)
Edges: R1(A)…W2(A) T1→T2; R2(A)…W1(A) T2→T1 ⇒ **cycle** ⇒ not conflict serializable (lost-update situation).

### 5. Explain different states of transaction with the help of a diagram and ACID properties. `[Topic 4.1 / 4.2]`

**States** *(draw the diagram)*:

{{DIAGRAM:tx-states-6}}

1. **Active** — executing read/write operations.
2. **Partially committed** — final operation done; changes still in the buffer.
3. **Committed** — changes permanently written; successful end.
4. **Failed** — normal execution can't continue due to an error.
5. **Aborted** — rolled back to the state before the transaction; restart or kill.
6. **Terminated** — leaves the system.

**ACID properties** (example: transfer ₹100 from A = 500 to B = 200):
- **Atomicity** — both debit and credit or neither (transaction manager, UNDO).
- **Consistency** — A + B = 700 before and after (constraints/programmer).
- **Isolation** — other transactions can't see A = 400, B = 200 midway (concurrency control).
- **Durability** — after commit the new balances survive crashes (recovery manager, REDO).

### 8, 11 & 15. Explain Time Stamp Based Concurrency Control technique with a suitable example. Define locking technique. `[Topic 4.8 / 4.6]`

**Locking technique (definition):** concurrency control in which a transaction must obtain a **lock** (shared for read, exclusive for write) on a data item before accessing it; incompatible requests wait. 2PL on top of locking guarantees serializability.

**Timestamp-ordering protocol**
- Each transaction gets a unique timestamp **TS(Ti)** at start (older = smaller).
- Each item Q keeps **R-TS(Q)** and **W-TS(Q)** — largest timestamps that read/wrote it.
- Conflicting operations must follow timestamp order, so the schedule ≡ serial schedule in order of age.

**Rules**
1. **Read(Q) by Ti:** if TS(Ti) < W-TS(Q) ⇒ roll back Ti; else read and set R-TS(Q) = max(R-TS(Q), TS(Ti)).
2. **Write(Q) by Ti:** if TS(Ti) < R-TS(Q) ⇒ roll back Ti; if TS(Ti) < W-TS(Q) ⇒ roll back Ti (Thomas' rule: ignore the write); else write and set W-TS(Q) = TS(Ti).

**Example:** TS(T1) = 10, TS(T2) = 20; R-TS(Q) = W-TS(Q) = 0.

| Op | Check | Result | R-TS | W-TS |
|---|---|---|---|---|
| T1 read(Q) | 10 ≥ 0 | OK | 10 | 0 |
| T2 read(Q) | 20 ≥ 0 | OK | 20 | 0 |
| T2 write(Q) | 20 ≥ 20, 20 ≥ 0 | OK | 20 | 20 |
| T1 write(Q) | 10 < R-TS 20 | **T1 rolled back**, restarts with a new TS | 20 | 20 |

**Advantages:** conflict serializable; **deadlock-free** (no waiting). **Disadvantages:** starvation (repeated restarts), cascading rollbacks unless extended, more rollbacks.

### 9. What do you understand by transitive dependencies? Explain with an example any two problems that can arise in the database if transitive dependencies are present. `[Topic 3.1 / 3.6]`

**Transitive dependency:** $X \to Z$ is transitive if $X \to Y$ and $Y \to Z$ hold, with $Y \not\to X$ and Y not a key — a non-prime attribute depends on the key **through another non-prime attribute**. Its presence violates **3NF**.

*Example:* `STUDENT(Roll, Name, Dept_ID, Dept_Name, HOD)` with `Roll → Dept_ID` and `Dept_ID → Dept_Name, HOD` ⇒ `Roll → HOD` is transitive.

| Roll | Name | Dept_ID | Dept_Name | HOD |
|---|---|---|---|---|
| 1 | Rahul | D1 | CSE | Dr. Rao |
| 2 | Priya | D1 | CSE | Dr. Rao |
| 3 | Aman | D2 | ECE | Dr. Sen |

**Problems:**
1. **Update anomaly** — if CSE's HOD changes, every CSE student row must be updated; missing one makes the data inconsistent.
2. **Insertion anomaly** — a new department (D3, ME, Dr. Kapoor) can't be stored until a student joins (Roll can't be NULL).
3. **Deletion anomaly** — deleting Aman (the only ECE student) loses ECE's HOD.
4. **Redundancy** — Dept_Name and HOD are repeated for every student.

**Solution (3NF):** STUDENT(Roll, Name, Dept_ID), DEPARTMENT(Dept_ID, Dept_Name, HOD).

### 10. List ACID properties of transaction. Explain the usefulness of each. What is the importance of log? `[Topic 4.2 / 5.3]`

| Property | Meaning | Usefulness |
|---|---|---|
| Atomicity | All or nothing | No half-done transfers after failures |
| Consistency | Valid state → valid state | Business rules and constraints always hold |
| Isolation | No interference between transactions | Prevents lost updates and dirty reads; correct concurrent results |
| Durability | Committed changes are permanent | Users can trust a confirmed transaction survives crashes |

**Importance of the log**
- The log is a sequential file on **stable storage** recording every change: `<Ti start>`, `<Ti, X, old, new>`, `<Ti commit>`, `<Ti abort>`.
- **UNDO** uses the **old values** to roll back uncommitted transactions ⇒ **atomicity**.
- **REDO** uses the **new values** to re-apply committed transactions after a crash ⇒ **durability**.
- **Write-ahead logging** — the log record is written before the data page — ensures recovery is always possible.
- **Checkpoints** in the log limit how much must be scanned during recovery.
- It also provides an **audit trail**.

### 12 & 13. Discuss 2-phase locking (growing and shrinking phases) and time-stamp based protocol with example. Demonstrate any locking protocol with suitable example. `[Topic 4.7 / 4.8]`

**Two-phase locking (2PL)** — each transaction locks and unlocks in two phases:
1. **Growing phase** — acquires locks (S/X), releases none.
2. **Shrinking phase** — releases locks, acquires none.

The point of the last lock acquisition is the **lock point**; 2PL guarantees **conflict serializability** (serial order = order of lock points).

**Example (transfer ₹50 from A to B):**
```
T1:  lock-X(A)            -- growing
     read(A); A := A-50; write(A)
     lock-X(B)            -- lock point
     unlock(A)            -- shrinking begins
     read(B); B := B+50; write(B)
     unlock(B)
```
If T2 wants A, it waits until T1 releases A ⇒ T2 sees the consistent value.

**Variants:** strict 2PL (hold X-locks until commit ⇒ no cascading rollback), rigorous 2PL (hold all locks until commit), conservative 2PL (lock everything first ⇒ no deadlock).
**Drawbacks:** deadlock possible; cascading rollback in basic 2PL.

**Timestamp protocol** — see Long Q8 (R-TS/W-TS rules + the table example).

*Note — Two-phase **commit** (2PC), for distributed transactions:* Phase 1 (**prepare/voting**): the coordinator asks all participants to prepare; each votes YES/NO. Phase 2 (**decision**): if all vote YES ⇒ global COMMIT, else ⇒ global ABORT.

### 14. Illustrate the concept of view serializable and conflict serializable schedules using a proper example of each. `[Topic 4.4 / 4.5]`

**Conflict-serializable example:** S1: R1(A), W1(A), R2(A), W2(A), R1(B), W1(B)
- Conflicts: W1(A)…R2(A), W1(A)…W2(A), R1(A)…W2(A) ⇒ all T1 → T2.
- Acyclic ⇒ conflict serializable ≡ **T1 → T2** (hence also view serializable).

**View-serializable but not conflict-serializable example:** S2: R1(A), W2(A), W1(A), W3(A)
- Precedence: R1(A)…W2(A) ⇒ T1→T2; W2(A)…W1(A) ⇒ T2→T1 ⇒ **cycle** ⇒ not conflict serializable.
- View test against serial **T1 → T2 → T3**:
  - Initial read of A: T1 in both ✓
  - Reads-from: no other reads ✓
  - Final write of A: T3 in both ✓
- ⇒ **View serializable** ≡ T1 → T2 → T3. Possible because of the **blind writes** W2(A), W3(A).

**Relation:** Serial ⊂ Conflict serializable ⊂ View serializable.

### PYQ Q5(b). Explain ACID properties with example and the states of a transaction. For the schedule r1(A), w2(A), r3(A), w1(B), w2(A), w3(B), r1(C), w2(C), w3(A): construct the precedence graph, test conflict and view serializability, and decide whether starvation, deadlock and cascading rollback are possible. *(15 marks)* `[Topic 4.4 / 4.5 / 5.2]`

**(i) ACID + states** — write Long Q5 above (ACID table with the transfer example + 6-state diagram).

**(ii) Precedence graph.** Number the operations:
1 r1(A) · 2 w2(A) · 3 r3(A) · 4 w1(B) · 5 w2(A) · 6 w3(B) · 7 r1(C) · 8 w2(C) · 9 w3(A)

| Item | Operations in order |
|---|---|
| A | r1 (1), w2 (2), r3 (3), w2 (5), w3 (9) |
| B | w1 (4), w3 (6) |
| C | r1 (7), w2 (8) |

| Conflicting pair | Edge |
|---|---|
| r1(A)₁ – w2(A)₂ | T1 → T2 |
| r1(A)₁ – w3(A)₉ | T1 → T3 |
| w2(A)₂ – r3(A)₃ | T2 → T3 |
| r3(A)₃ – w2(A)₅ | **T3 → T2** |
| w2(A)₅ – w3(A)₉ | T2 → T3 |
| w1(B)₄ – w3(B)₆ | T1 → T3 |
| r1(C)₇ – w2(C)₈ | T1 → T2 |

Edges: **T1→T2, T1→T3, T2→T3, T3→T2.**

**(iii) Conflict serializability:** T2 → T3 → T2 is a **cycle** ⇒ **NOT conflict serializable.**

**(iv) View serializability:** blind writes exist (w1(B), w3(B), w2(C)), so check the three conditions.

| Condition | In S |
|---|---|
| Initial reads | A read first by **T1**; C read by **T1** (before w2(C)) |
| Reads-from | r3(A) reads the value written by **T2** |
| Final writes | A → **T3**, B → **T3**, C → **T2** |

Constraints: T1 reads the initial A and C ⇒ T1 before T2 and T3. T3 reads A from T2 ⇒ T2 before T3. Final writer of A and B is T3 ⇒ T3 last. ⇒ **T1 → T2 → T3**.
In serial T1, T2, T3: T1 reads the initial A and C ✓; T3 reads A written by T2 ✓; final writes A: T3, B: T3, C: T2 ✓.
⇒ **View serializable, equivalent to T1 → T2 → T3** (view-serializable but not conflict-serializable, due to blind writes).

**(v) Starvation, deadlock, cascading rollback**
- **Cascading rollback — possible.** T3 reads A written by T2 (step 3) before T2 commits (no commits appear in the schedule). If T2 aborts, T3 must also roll back ⇒ cascading rollback (the schedule is not cascadeless).
- **Deadlock — possible under locking.** T2 and T3 conflict on A in both directions (T2→T3 and T3→T2). Under 2PL, T3 would hold a lock on A while T2 needs A again (step 5) and T3 needs A later (step 9) — each can end up waiting for a lock held by the other ⇒ a wait-for cycle ⇒ deadlock.
- **Starvation — possible.** If deadlocks are resolved by repeatedly picking the same victim (e.g. T3), or under timestamp ordering where a transaction is restarted again and again, that transaction may never complete.
