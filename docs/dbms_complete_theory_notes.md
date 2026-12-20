# Database Systems — Complete Theory Notes

---

# Unit 1: Introduction to Database System

## 1.1 Database System vs File System

* **File System (Traditional):** Stores data in separate flat files (text, CSV, OS folders) managed directly by the operating system. Each application writes its own custom code to read/write files.
* **Database Management System (DBMS):** A centralized software system that stores, manages, retrieves, and secures interrelated data while hiding storage complexity from users.

| Feature | Traditional File System | DBMS |
| :--- | :--- | :--- |
| **Data Redundancy & Inconsistency** | High — same data duplicated across files, leading to conflicting updates. | Low — centralized control minimizes duplication and keeps data consistent. |
| **Data Access & Sharing** | Difficult — requires custom programs for every new query or report. | Easy — standard query languages (SQL) allow flexible, multi-user access. |
| **Concurrency Control** | Poor — simultaneous edits can overwrite or corrupt data. | Built-in — locks and transaction protocols ensure safe concurrent access. |
| **Integrity Constraints** | Hard-coded inside each application program. | Enforced automatically by the DBMS (e.g., `NOT NULL`, `UNIQUE`, ranges). |
| **Security** | Basic OS-level file permissions only. | Fine-grained access control (roles, table/column-level privileges). |
| **Backup & Recovery** | Manual and error-prone; crashes leave data half-updated. | Automated via transaction logs, checkpoints, and rollback mechanisms. |
| **Cost & Complexity** | Cheap and simple for tiny datasets. | Higher hardware, software, and administrative overhead. |

### Key Advantages of DBMS
* Controls redundancy and ensures data consistency.
* Enables easy data sharing across multiple users and applications.
* Enforces data integrity and business rules centrally.
* Provides strong security and authorization controls.
* Supports concurrent access safely.
* Offers automated backup, crash recovery, and data abstraction.

---

## 1.2 Database System Concept, Architecture (3-Level) & Overall Database Structure

### Data Abstraction & Three-Level (ANSI-SPARC) Architecture
The goal of the three-level architecture is to separate the user's view of data from the physical storage details.

```text
+-----------------------+  +-----------------------+  +-----------------------+
|   External View 1     |  |   External View 2     |  |   External View N     |  <- External (View) Level
+-----------------------+  +-----------------------+  +-----------------------+
            \                          |                          /
             +-------------------------+-------------------------+
                                       |  (External / Conceptual Mapping)
                                       v
+-----------------------------------------------------------------------------+
|                          Conceptual (Logical) Schema                        |  <- Logical Level
|   (Describes WHAT data is stored: tables, attributes, types, constraints)   |
+-----------------------------------------------------------------------------+
                                       |  (Conceptual / Internal Mapping)
                                       v
+-----------------------------------------------------------------------------+
|                          Internal (Physical) Schema                         |  <- Physical Level
|    (Describes HOW data is stored: files, B-trees, hashing, compression)     |
+-----------------------------------------------------------------------------+
                                       |
                                       v
                                [ Physical Disk ]
```

* **External / View Level:** Highest level; shows only the subset of data relevant to a specific user or application (e.g., a student sees only their own grades). Enhances security and simplicity.
* **Conceptual / Logical Level:** Middle level; defines *what* data is stored and the relationships among data across the entire database (tables, columns, data types, integrity constraints).
* **Internal / Physical Level:** Lowest level; defines *how* data is actually stored on disk (file organization, indexes, hashing, block sizes, compression).

### Overall Database Structure (Core Components)
```text
   Naive Users   App Programmers   Sophisticated Users   DBA
        |               |                  |              |
        v               v                  v              v
   [ App Interfaces ] [ DML Precomp ] [ Query Tools ] [ Admin Tools ]
        |               |                  |              |
        +---------------+------------------+--------------+
                                |
                                v
+-------------------------------------------------------------------+
|                        QUERY PROCESSOR                            |
|  DDL Interpreter | DML Compiler | Query Evaluation Engine         |
+-------------------------------------------------------------------+
                                |
                                v
+-------------------------------------------------------------------+
|                        STORAGE MANAGER                            |
|  Authorization & Integrity Mgr | Transaction Mgr | File Mgr |     |
|  Buffer Mgr                                                       |
+-------------------------------------------------------------------+
                                |
                                v
+-------------------------------------------------------------------+
|                         DISK STORAGE                              |
|  Data Files | Data Dictionary | Indices | Statistical Data        |
+-------------------------------------------------------------------+
```

* **Query Processor:**
  * **DDL Interpreter:** Translates DDL statements and stores metadata in the Data Dictionary.
  * **DML Compiler:** Converts DML queries into low-level execution plans and optimizes them.
  * **Query Evaluation Engine:** Executes the low-level instructions generated by the DML compiler.
* **Storage Manager:**
  * **Authorization & Integrity Manager:** Checks user privileges and integrity constraints.
  * **Transaction Manager:** Ensures ACID properties and safe concurrent execution.
  * **File Manager:** Manages disk space allocation and data structures for files.
  * **Buffer Manager:** Fetches data from disk into main memory (RAM) and caches it.
* **Disk Storage:**
  * **Data Files:** Store the actual database records.
  * **Data Dictionary (System Catalog):** Stores *metadata* (data about data)—table names, column types, constraints, views, indexes, and user permissions.
  * **Indices:** Auxiliary structures that speed up data retrieval.
  * **Statistical Data:** Metadata used by the query optimizer (e.g., row counts, value distributions).

### Database Administrator (DBA) — Roles & Responsibilities
* **Schema Definition:** Designs and creates the original database schema using DDL.
* **Storage Structure & Access Methods:** Decides how data is physically stored and indexed.
* **Schema & Physical Organization Modification:** Alters the database structure as business needs evolve.
* **Granting Authorization:** Manages user accounts, roles, and access privileges (`GRANT`/`REVOKE`).
* **Routine Maintenance:** Performs periodic backups, ensures enough disk space, monitors performance, and handles tuning/recovery.
* **Integrity Constraint Specification:** Ensures all business rules and constraints are properly enforced.

---

## 1.3 Data Models, Schema, Instances & Data Independence

### Data Models
A collection of conceptual tools for describing data, relationships, semantics, and consistency constraints.
* **Relational Model:** Organizes data into tables (relations) with rows (tuples) and columns (attributes). Most widely used.
* **Entity-Relationship (ER) Model:** High-level conceptual model using entities, attributes, and relationships; mainly used during database design.
* **Hierarchical Model:** Organizes data in a tree-like parent-child structure (1-to-many).
* **Network Model:** Organizes data as a graph allowing many-to-many relationships.
* **Object-Based / NoSQL Models:** Combines object-oriented concepts or flexible formats (document, key-value, column-family, graph) for unstructured/semi-structured data.

### Schema vs Instance
* **Database Schema:** The overall logical design or blueprint of the database (table names, columns, types, constraints). Changes *rarely*.
* **Database Instance:** The actual collection of data stored in the database at a particular moment in time. Changes *frequently* (every insert, update, delete).

### Data Independence
The capacity to change the schema at one level of the database system without having to change the schema at the next higher level.

| Feature | Physical Data Independence | Logical Data Independence |
| :--- | :--- | :--- |
| **Definition** | Ability to modify the **Internal (Physical)** schema without altering the Conceptual schema. | Ability to modify the **Conceptual (Logical)** schema without altering External schemas or apps. |
| **Examples** | Changing storage devices, adding/removing indexes, changing hashing or file organization. | Adding/deleting columns, splitting or merging tables, adding new entity sets. |
| **Difficulty** | Easier to achieve. | Harder to achieve (apps heavily depend on logical structure). |

---

## 1.4 ER Model Concepts, Notations, Entity Types & Attributes

### Core ER Concepts & Notations
* **Entity:** A real-world object distinguishable from other objects (e.g., a specific Student or Employee).
* **Entity Set:** A collection of entities of the same type sharing the same properties.
* **Relationship:** An association among two or more entities.
* **Relationship Set:** A collection of relationships of the same type.

```text
  [ Entity ]          [[ Weak Entity ]]
  < Relationship >    << Identifying Relationship >>
  ( Attribute )       ( _Key Attribute_ )       (( Multivalued ))
  ( - - Derived - - ) ( Composite )--->sub-attributes
```

### Strong vs Weak Entity Types
| Feature | Strong Entity | Weak Entity |
| :--- | :--- | :--- |
| **Primary Key** | Has its own complete Primary Key. | Does **not** have a sufficient primary key of its own. |
| **Existence** | Exists independently. | Depends on an identifying (owner) strong entity. |
| **Key Identifier** | Primary key (solid underline). | Partial key / Discriminator (dashed underline) + Owner's Primary Key. |
| **Symbol** | Single rectangle. | Double rectangle; linked via double diamond (total participation). |
| **Example** | `Employee` (with `Emp_ID`). | `Dependent` (identified by `Dependent_Name` + `Emp_ID`). |

### Types of Attributes
* **Simple (Atomic):** Cannot be divided further (e.g., `Age`, `Salary`).
* **Composite:** Can be broken into smaller sub-parts (e.g., `Name` → `FirstName`, `LastName`; `Address` → `City`, `State`, `Zip`).
* **Single-valued:** Holds only one value per entity (e.g., `DateOfBirth`).
* **Multivalued:** Can hold multiple values per entity (e.g., `PhoneNumbers`, `Email_IDs`). Shown with a **double oval**.
* **Derived:** Value is computed from other stored attributes (e.g., `Age` derived from `DateOfBirth`). Shown with a **dashed oval**.
* **Key Attribute:** Uniquely identifies each entity in an entity set (underlined).
* **NULL Value:** Represents an unknown, missing, or not-applicable value.

---

## 1.5 Mapping Constraints & Key Attributes

### Mapping Cardinalities
Expresses the number of entities to which another entity can be associated via a relationship set (for binary relationships `A` and `B`):

* **One-to-One (1:1):** An entity in `A` is associated with at most one entity in `B`, and vice versa.
  * *Example:* One `Person` has one `Passport`.
* **One-to-Many (1:N):** An entity in `A` can be associated with many entities in `B`, while an entity in `B` links to at most one in `A`.
  * *Example:* One `Department` has many `Employees`.
* **Many-to-One (N:1):** Many entities in `A` link to at most one entity in `B`.
  * *Example:* Many `Employees` work for one `Department`.
* **Many-to-Many (M:N):** An entity in `A` links to many entities in `B`, and vice versa.
  * *Example:* Many `Students` enroll in many `Courses`.

### Participation Constraints
* **Total Participation (Double Line):** Every entity in the entity set *must* participate in at least one relationship (e.g., every `Employee` must belong to a `Department`).
* **Partial Participation (Single Line):** Some entities may not participate in any relationship (e.g., not every `Employee` manages a `Department`).

### Degree of a Relationship
The number of entity sets participating in a relationship:
* **Unary (Recursive):** 1 entity set (e.g., `Employee` *manages* `Employee`).
* **Binary:** 2 entity sets (most common).
* **Ternary:** 3 entity sets (e.g., `Doctor`–`Patient`–`Medicine`).

### Key Attributes in ER Model
* **Super Key:** One or more attributes that collectively uniquely identify an entity.
* **Candidate Key:** A minimal super key (no redundant attributes).
* **Primary Key:** The candidate key chosen by the designer to uniquely identify entities.
* **Partial Key (Discriminator):** Attributes that distinguish weak entities belonging to the same owner entity.

---

## 1.6 Generalization, Specialization & Aggregation

| Feature | Generalization | Specialization |
| :--- | :--- | :--- |
| **Direction** | **Bottom-Up** approach. | **Top-Down** approach. |
| **Process** | Combines multiple lower-level entities with common features into one higher-level superclass. | Splits a single higher-level entity into distinct lower-level subclasses based on differences. |
| **Example** | `Car` + `Truck` → `Vehicle`. | `Employee` → `Manager`, `Engineer`, `Clerk`. |
| **Goal** | Reduce redundancy by factoring out shared attributes. | Highlight unique attributes/relationships specific to subgroups. |

* **Inheritance:** Subclasses automatically inherit all attributes and relationships of their superclass.
* **Constraints:**
  * *Disjoint vs Overlapping:* Can an entity belong to only one subclass (disjoint) or multiple (overlapping)?
  * *Total vs Partial:* Must every superclass entity belong to a subclass (total) or not (partial)?

### Aggregation
* **Problem:** Standard ER models do not allow relationships between relationships.
* **Solution:** Treat a relationship set (along with its participating entity sets) as a single higher-level **abstract entity**, allowing another relationship to connect to it.
* *Example:* `(Employee —[Works_On]— Project)` wrapped in a box, which then connects to `[Managed_By] — Manager`.

```text
+-------------------------------------+
|  [Employee] --- <Works_On> --- [Project]  |
+-------------------------------------+
                    |
               <Managed_By>
                    |
                [Manager]
```

---

## 1.7 Reduction of ER Diagrams to Tables

### Standard Conversion Rules
1. **Strong Entity Set:** Create a table with all simple attributes (flatten composite attributes into separate columns). Entity's primary key becomes the table's primary key.
2. **Weak Entity Set:** Create a table containing all attributes of the weak entity **plus** the primary key of the owner strong entity as a Foreign Key. Primary Key = `(Owner PK + Partial Key)`.
3. **Multivalued Attribute:** Create a **separate table** with `(Owner PK, Multivalued Attribute)`. Primary Key = both columns combined.
4. **Derived Attribute:** Do **not** create a column; compute it dynamically when queried.
5. **Binary Relationships:**
   * **Many-to-Many (M:N):** Always create a **new table** containing the Primary Keys of both entities + any descriptive attributes of the relationship. Primary Key = `(PK1, PK2)`.
   * **One-to-Many (1:N) or Many-to-One (N:1):** Add the **1-side's Primary Key** as a Foreign Key inside the **N-side's table** (plus any relationship attributes). No extra table needed.
   * **One-to-One (1:1):** Merge the PK of one entity into the other as a Foreign Key (prefer placing it on the side with **total participation** to avoid NULLs). If both sides have total participation, both entities can be merged into a single table.

### Minimum Number of Tables Rule
* Every strong entity = 1 table (unless merged in 1:1 total participation).
* Every M:N relationship = +1 table.
* Every 1:N / N:1 relationship = 0 extra tables (merged into N-side).
* Every multivalued attribute = +1 table.

### Common Case Study Schemas (Highlights)
* **Banking System:** Strong entities (`Branch`, `Customer`, `Account`, `Loan`), Weak entity (`Payment` linked to `Loan`), M:N relationships (`Depositor`, `Borrower`).
* **National Hockey League (NHL):** Strong entities (`Team`, `Player`, `Game`), 1:N (`Team`–`Player`), 1:1 (`Captain` role of `Player` for `Team`), Multivalued attribute (`Injury_Records` on `Player`), Recursive/Dual binary roles (`host_team`, `guest_team` playing a `Game`).

---

# Unit 2: Relational Data Model

## 2.1 Relational Data Model Concepts & Types of Keys

### Core Terminology
* **Relation:** A table with columns and rows.
* **Tuple:** A single row (record) in a table.
* **Attribute:** A named column of a table.
* **Domain:** The set of permitted atomic values for an attribute.
* **Degree (Arity):** Total number of **columns (attributes)** in a relation.
* **Cardinality:** Total number of **rows (tuples)** in a relation at a given time.
* **Relational Schema:** Written as $R(A_1, A_2, \dots, A_n)$.

### Types of Keys
| Key Type | Definition | Allows NULL? | Duplicates Allowed? |
| :--- | :--- | :--- | :--- |
| **Super Key** | Any set of one or more attributes that uniquely identifies a tuple. | Yes (if not PK) | No (as a set) |
| **Candidate Key** | A **minimal** super key (removing any attribute breaks uniqueness). | Yes (if not PK) | No |
| **Primary Key** | The single candidate key chosen by the designer to identify tuples. | **No** | **No** |
| **Alternate Key** | Any candidate key that was **not** chosen as the primary key. | Yes | No |
| **Composite Key** | A key composed of **two or more** attributes together. | No (if PK) | No |
| **Foreign Key** | An attribute referencing the **Primary Key** of another (or same) table to link relations. | Yes | Yes |
| **Surrogate Key** | An artificial/system-generated unique ID (e.g., auto-increment integer) with no business meaning. | **No** | **No** |

---

## 2.2 Integrity Constraints

Rules enforced automatically by the DBMS to keep data accurate and valid:

1. **Domain Constraint:** Every attribute value must belong to the attribute's defined domain (correct data type, format, range, and atomic value).
2. **Key Constraint:** Every tuple in a relation must be uniquely identifiable by its Primary Key (no duplicate key values).
3. **Entity Integrity Constraint:** No part of a **Primary Key** can ever be `NULL` (since `NULL` means unknown and cannot uniquely identify a row).
4. **Referential Integrity Constraint:** A **Foreign Key** value in a referencing table must either:
   * Match an existing Primary Key value in the referenced parent table, **OR**
   * Be `NULL` (if allowed).
   * *Violation Handling on Parent Delete/Update:* `RESTRICT`/`NO ACTION` (block it), `CASCADE` (propagate delete/update to children), or `SET NULL`/`SET DEFAULT`.

---

## 2.3 Relational Algebra — Unary & Binary Operations

A **procedural** query language that takes one or two relations as input and produces a new relation as output.

### Unary Operations (Operate on 1 Relation)
* **Selection ($\sigma$):** Filters **rows (tuples)** satisfying a condition $p$.
  * Syntax: $\sigma_{p}(R)$
  * Example: $\sigma_{dept='CSE' \land sem=3}(Student)$
* **Projection ($\pi$):** Picks specific **columns (attributes)** and automatically eliminates duplicate rows.
  * Syntax: $\pi_{A_1, A_2}(R)$
  * Example: $\pi_{Name, RollNo}(Student)$
* **Rename ($\rho$):** Renames a relation or its attributes (useful for self-joins).
  * Syntax: $\rho_{S(B_1, B_2)}(R)$

### Set Operations (Binary — Require **Union Compatibility**)
*Two relations $R$ and $S$ are **union compatible** if they have the **exact same degree** (number of columns) and matching **domains** for each corresponding column.*
* **Union ($R \cup S$):** All tuples in $R$, $S$, or both (duplicates removed).
* **Intersection ($R \cap S$):** Only tuples present in **both** $R$ and $S$.
* **Set Difference ($R - S$):** Tuples in $R$ that are **not** in $S$.

### Binary Operations
* **Cartesian Product / Cross Join ($R \times S$):** Combines every tuple of $R$ with every tuple of $S$.
  * Result Degree = $\text{deg}(R) + \text{deg}(S)$
  * Result Cardinality = $|R| \times |S|$
* **Theta Join ($R \bowtie_{\theta} S$):** Cartesian product followed by selection on condition $\theta$ ($\sigma_{\theta}(R \times S)$).
* **Equi-Join:** A theta join where the condition uses only equality ($=$).
* **Natural Join ($R \bowtie S$):** Automatically joins on all **common attribute names** with equal values, keeping only one copy of the common column(s).
* **Outer Joins:** Preserve unmatched tuples by padding missing values with `NULL`:
  * **Left Outer Join ($R \mathrel{⟕} S$):** Keeps all tuples of $R$; unmatched columns from $S$ get `NULL`.
  * **Right Outer Join ($R \mathrel{⟖} S$):** Keeps all tuples of $S$; unmatched columns from $R$ get `NULL`.
  * **Full Outer Join ($R \mathrel{⟗} S$):** Keeps all tuples of both $R$ and $S$.
* **Division ($R \div S$):** Used for **"for all"** queries (e.g., *find students enrolled in ALL courses*). Returns attributes in $R - S$ whose tuples in $R$ match **every** tuple in $S$.
  * Formula: $R \div S = \pi_{X}(R) - \pi_{X}((\pi_{X}(R) \times S) - R)$, where $X = R - S$.

---

## 2.4 Relational Algebra Queries (Structure & Patterns)

```text
1. Filter rows & pick columns:
   π_Name ( σ_City='Mumbai' ∧ Salary=50000 (Emp) )

2. Range filter:
   π_D# ( σ_Budget≥100000 ∧ Budget≤500000 (Dep) )

3. OR condition:
   π_D# ( σ_Location='DELHI' ∨ Location='CHENNAI' (Dep) )

4. Join + Filter + Project:
   π_S.Name ( σ_B.Publisher='ABC' (Student ⋈ Issue ⋈ Book) )

5. Maximum value (without aggregates):
   π_DNAME ( Dep ) − π_D1.DNAME ( σ_D1.Budget < D2.Budget ( ρ_D1(Dep) × ρ_D2(Dep) ) )

6. Grouping / Aggregation (Extended RA):
   _{E#} G_{SUM(Hours)} (Emp_Dep)
```

---

## 2.5 SQL Basics — Features, Data Types & Command Categories

### Key Features of SQL (Structured Query Language)
* **Non-procedural (Declarative):** You specify *what* you want, not *how* to fetch it.
* Standardized (ANSI/ISO), portable, and supports DDL, DML, DCL, and TCL.
* Allows defining views, triggers, procedures, and integrity constraints directly.

### Common SQL Data Types
* **Numeric:** `INT`, `INTEGER`, `DECIMAL(p, s)`, `NUMERIC(p, s)`, `FLOAT`, `DOUBLE`.
* **String/Character:** `CHAR(n)` (fixed-length), `VARCHAR(n)` (variable-length), `TEXT`.
* **Date & Time:** `DATE`, `TIME`, `DATETIME`, `TIMESTAMP`.
* **Boolean / Binary:** `BOOLEAN`, `BLOB`.

### SQL Command Categories
| Category | Full Form | Purpose | Commands |
| :--- | :--- | :--- | :--- |
| **DDL** | Data Definition Language | Defines/modifies database **structure**. | `CREATE`, `ALTER`, `DROP`, `TRUNCATE`, `RENAME` |
| **DML** | Data Manipulation Language | Manipulates **data** inside tables. | `SELECT`, `INSERT`, `UPDATE`, `DELETE` |
| **DCL** | Data Control Language | Controls user **permissions/security**. | `GRANT`, `REVOKE` |
| **TCL** | Transaction Control Language | Manages **transactions**. | `COMMIT`, `ROLLBACK`, `SAVEPOINT` |

### Key Command Differences
* **`DELETE` vs `TRUNCATE` vs `DROP`:**
  * `DELETE`: DML; removes specific rows (`WHERE` allowed); logs row deletions; can be rolled back.
  * `TRUNCATE`: DDL; removes *all* rows instantly; keeps table structure; usually cannot be rolled back.
  * `DROP`: DDL; deletes both the data *and* the entire table definition permanently.
* **`COMMIT` vs `ROLLBACK`:**
  * `COMMIT`: Permanently saves all changes made in the current transaction.
  * `ROLLBACK`: Undoes all uncommitted changes since the last `COMMIT` or `SAVEPOINT`.
* **`GRANT` vs `REVOKE`:**
  * `GRANT`: Gives specific privileges to a user/role.
  * `REVOKE`: Takes away previously granted privileges.

### Basic SQL Syntax
```sql
CREATE TABLE Student (
    RollNo INT PRIMARY KEY,
    Name VARCHAR(50) NOT NULL,
    Branch VARCHAR(20)
);

INSERT INTO Student (RollNo, Name, Branch) VALUES (101, 'Ayesha', 'CSE');

SELECT Name, Branch FROM Student WHERE Branch = 'CSE';

UPDATE Student SET Branch = 'IT' WHERE RollNo = 101;

DELETE FROM Student WHERE RollNo = 101;
```

---

## 2.6 SQL Advanced — Clauses, Aggregates, Subqueries, Joins, Set Ops & Views

### Logical Execution Order of Clauses
`FROM` → `WHERE` → `GROUP BY` → `HAVING` → `SELECT` → `DISTINCT` → `ORDER BY`

* **Aggregate Functions:** `COUNT()`, `SUM()`, `AVG()`, `MAX()`, `MIN()`.
* **`WHERE` vs `HAVING`:**
  * `WHERE` filters **individual rows** *before* grouping (cannot use aggregates).
  * `HAVING` filters **groups** *after* `GROUP BY` (used with aggregates).
* **`ORDER BY`:** Sorts output ascending (`ASC`, default) or descending (`DESC`).
* **Subqueries (Nested Queries):** A `SELECT` inside another query's `WHERE`, `FROM`, or `SELECT` clause. Uses operators like `IN`, `NOT IN`, `EXISTS`, `NOT EXISTS`, `ANY`, `ALL`.
* **Joins:** `INNER JOIN`, `LEFT JOIN`, `RIGHT JOIN`, `FULL OUTER JOIN`, `CROSS JOIN`, `NATURAL JOIN`, and **Self Join** (joining a table to itself using aliases).
* **Set Operators:** `UNION` (unique combined rows), `UNION ALL` (keeps duplicates), `INTERSECT` (common rows), `MINUS` / `EXCEPT` (rows in first query not in second).
* **Views:** Virtual tables defined by a stored `SELECT` query (`CREATE VIEW v AS SELECT ...`). They save no duplicate data, simplify complex queries, and provide column/row-level security.

```sql
SELECT Branch, COUNT(*) AS TotalStudents
FROM Student
WHERE Semester >= 3
GROUP BY Branch
HAVING COUNT(*) > 10
ORDER BY TotalStudents DESC;
```

---

# Unit 3: Database Design and Normalization

## 3.1 Functional Dependencies, Armstrong's Inference Rules & Closure

### Functional Dependency (FD)
For attributes $X$ and $Y$ in a relation $R$, **$X \rightarrow Y$** ($X$ functionally determines $Y$) means: whenever two tuples have the same value for $X$, they **must** have the same value for $Y$.
* **Trivial FD:** $X \rightarrow Y$ where $Y \subseteq X$ (always holds, e.g., $AB \rightarrow A$).
* **Non-Trivial FD:** $X \rightarrow Y$ where $Y \not\subseteq X$.
* **Full FD:** $Y$ depends on the *entire* $X$, not on any proper subset of $X$.
* **Partial FD:** $Y$ depends on only a *proper subset* of a composite candidate key.
* **Transitive FD:** If $X \rightarrow Y$ and $Y \rightarrow Z$ (where $Y$ is not a candidate key and $Z$ is non-prime), then $X \rightarrow Z$.

### Armstrong's Axioms (Inference Rules)
**Primary Rules (Sound & Complete):**
1. **Reflexivity:** If $Y \subseteq X$, then $X \rightarrow Y$.
2. **Augmentation:** If $X \rightarrow Y$, then $XZ \rightarrow YZ$.
3. **Transitivity:** If $X \rightarrow Y$ and $Y \rightarrow Z$, then $X \rightarrow Z$.

**Secondary (Derived) Rules:**
4. **Union:** If $X \rightarrow Y$ and $X \rightarrow Z$, then $X \rightarrow YZ$.
5. **Decomposition:** If $X \rightarrow YZ$, then $X \rightarrow Y$ and $X \rightarrow Z$.
6. **Pseudo-Transitivity:** If $X \rightarrow Y$ and $WY \rightarrow Z$, then $WX \rightarrow Z$.

### Attribute Closure ($X^+$)
The set of **all attributes** functionally determined by $X$ under a given FD set $F$.
```text
Algorithm to compute X+:
1. Initialize result = X
2. Repeat until no change:
   For each FD (A -> B) in F:
     If A is a subset of result:
       result = result ∪ B
3. Return result
```

---

## 3.2 Candidate Keys, FD Equivalence & Minimal (Canonical) Cover

### Finding Candidate Keys Using Closure
* If $X^+ = R$ (all attributes of the relation), then $X$ is a **Super Key**.
* If no proper subset of $X$ also determines all attributes, then $X$ is a **Candidate Key**.
* **Shortcut Tip:** Any attribute that **never appears on the RHS** of any FD *must* be included in every candidate key.

### FD Equivalence ($F \equiv G$)
Two FD sets $F$ and $G$ are equivalent if $F^+ = G^+$:
1. Check **$F$ covers $G$:** For every FD $X \rightarrow Y \in G$, compute $X^+$ using $F$. Confirm $Y \subseteq X^+$.
2. Check **$G$ covers $F$:** For every FD $X \rightarrow Y \in F$, compute $X^+$ using $G$. Confirm $Y \subseteq X^+$.
3. If both hold, $F$ and $G$ are equivalent.

### Minimal (Canonical) Cover ($F_c$)
A simplified, irredundant set of FDs equivalent to $F$:
```text
Steps to find Canonical Cover:
1. Singleton RHS: Split FDs with multiple attributes on RHS using Decomposition
   (e.g., A -> BC becomes A -> B and A -> C).
2. Remove Extraneous LHS Attributes: For each FD (AB -> C), check if C is in A+
   (or B+). If yes, drop the redundant attribute from LHS.
3. Remove Redundant FDs: For each remaining FD (X -> Y), temporarily remove it
   and compute X+ using the remaining FDs. If Y ∈ X+, permanently delete it.
```

---

## 3.3 Normalization — 1NF, 2NF, 3NF & BCNF

### Why Normalize? (Database Anomalies)
Badly designed tables cause **redundancy**, leading to three anomalies:
* **Insertion Anomaly:** Cannot add a new record because unrelated data is missing (e.g., cannot add a new department without having an employee).
* **Deletion Anomaly:** Deleting one record accidentally wipes out valuable unrelated data.
* **Update Anomaly:** Updating a single fact requires modifying multiple rows; missing one causes inconsistency.

* **Prime Attribute:** An attribute that is part of **at least one** Candidate Key.
* **Non-Prime Attribute:** An attribute that is **not** part of any Candidate Key.

### Normal Forms Comparison
| Normal Form | Requirement / Condition | Eliminates |
| :--- | :--- | :--- |
| **1NF** | All attribute values must be **atomic** (single-valued); no repeating groups or multi-valued cells. | Repeating groups, nested tables. |
| **2NF** | Must be in **1NF** + **No Partial Dependency** (no non-prime attribute depends on a *proper subset* of any candidate key). | Partial dependencies. |
| **3NF** | Must be in **2NF** + For every non-trivial FD $X \rightarrow Y$: either **$X$ is a Super Key** OR **$Y$ is a Prime Attribute** (no transitive dependency of non-prime on key). | Transitive dependencies. |
| **BCNF** | Must be in **3NF** + For every non-trivial FD $X \rightarrow Y$: **$X$ MUST be a Super Key**. | All redundancy caused by FDs. |

* **Why BCNF is stronger than 3NF:** 3NF allows $X \rightarrow Y$ even when $X$ is not a super key if $Y$ is a prime attribute. BCNF removes that exception—*every* determinant must be a super key.
* Every BCNF relation is guaranteed to be in 3NF, but not every 3NF relation is in BCNF.

---

## 3.4 Lossless Join Decomposition & Dependency Preservation

When splitting a relation $R$ into $R_1, R_2, \dots, R_k$, two properties are desired:

### 1. Lossless Join Decomposition
Joining the decomposed tables back ($R_1 \bowtie R_2 \bowtie \dots \bowtie R_k$) must yield **exactly** the original relation $R$ with **no extra (spurious) tuples**.

* **Binary Split Test ($R$ split into $R_1, R_2$):** Lossless **if and only if** the common attribute(s) form a super key in at least one of the two tables:
  $$(R_1 \cap R_2) \rightarrow R_1 \quad \text{OR} \quad (R_1 \cap R_2) \rightarrow R_2$$
* **Heath's Theorem:** A decomposition of $R(A, B, C)$ into $R_1(A, B)$ and $R_2(A, C)$ is lossless if $A \rightarrow B$ or $A \rightarrow C$.
* **Chase / ABU Algorithm (for $k > 2$ tables):**
  1. Create a matrix with rows = decomposed tables $R_i$ and columns = all attributes of $R$.
  2. Put $a_j$ in cell $(i, j)$ if attribute $j$ belongs to table $R_i$; otherwise put $b_{ij}$.
  3. Apply FDs from $F$: whenever two rows share the same symbols on the LHS of an FD, equate their RHS symbols (always prefer $a_j$ over $b_{ij}$).
  4. If **any single row becomes all $a_j$ values**, the decomposition is **Lossless**; otherwise it is **Lossy**.

### 2. Dependency Preservation
Every FD in $F$ should be enforceable within individual decomposed tables without needing to perform a join:
$$(F_1 \cup F_2 \cup \dots \cup F_k)^+ = F^+$$
* **3NF Decomposition:** Always possible to be **both** lossless **and** dependency-preserving.
* **BCNF Decomposition:** Always lossless, but **not always** dependency-preserving.

---

## 3.5 Multi-Valued Dependencies (4NF) & Join Dependencies (5NF)

* **Multi-Valued Dependency (MVD — $X \twoheadrightarrow Y$):** For a single value of $X$, there is a set of values for $Y$ that is completely independent of another set of attributes $Z$ in $R(X, Y, Z)$.
* **Fourth Normal Form (4NF):** A relation is in 4NF if it is in **BCNF** and contains **no non-trivial MVDs** (for every non-trivial $X \twoheadrightarrow Y$, $X$ must be a super key).
* **Join Dependency (JD):** A relation $R$ has a join dependency $\bowtie(R_1, R_2, \dots, R_n)$ if it can always be losslessly reconstructed by joining $R_1, R_2, \dots, R_n$.
* **Fifth Normal Form (5NF / PJNF — Project-Join Normal Form):** A relation is in 5NF if it is in **4NF** and every non-trivial join dependency is implied by the **candidate keys**.

---

## 3.6 Normalization Case Studies (Workflow)

To normalize any given table or schema $R$ with FD set $F$:
1. **Find all Candidate Keys** using attribute closure. Identify **Prime** vs **Non-Prime** attributes.
2. **Test Current Normal Form** (check 1NF → 2NF → 3NF → BCNF in order).
3. **Decompose to target NF:**
   * *For 2NF:* Isolate every partial dependency into its own table.
   * *For 3NF (Lossless + Dep-Preserving):* Use the canonical cover $F_c$; make one table per FD group with the same LHS; if no table contains a candidate key of $R$, add one table with the candidate key.
   * *For BCNF:* For each violating FD $X \rightarrow Y$ (where $X$ is not a super key), split $R$ into $R_1(X, Y)$ and $R_2(R - Y)$. Repeat until all tables satisfy BCNF.

---

# Unit 4: Transaction Processing

## 4.1 Transaction, States & ACID Properties

A **Transaction** is a single logical unit of work consisting of one or more read/write database operations. It must either complete entirely or have no effect at all.

### Transaction States Diagram
```text
                  +-----------+
                  |  Active   |
                  +-----------+
                   /         \
       (last op   /           \ (failure during
        done)    v             v  execution)
     +-------------------+  +-----------+
     | Partially Committed|  |  Failed   |
     +-------------------+  +-----------+
          /         \             |
(saved to/           \ (failure)  | (rollback)
  disk) v             +---------->+
   +-----------+                  v
   | Committed |            +-----------+
   +-----------+            |  Aborted  |
                            +-----------+
```

* **Active:** Initial state; transaction is executing reads/writes.
* **Partially Committed:** Final statement executed, but results are not yet permanently written to disk.
* **Committed:** All changes are permanently saved to the database.
* **Failed:** Normal execution can no longer proceed (error, crash, constraint violation).
* **Aborted:** Changes have been rolled back; the database is restored to its state prior to the transaction.

### ACID Properties
* **Atomicity (All-or-Nothing):** Either all operations of the transaction succeed, or none are reflected in the database (managed by Recovery Manager).
* **Consistency:** Executing a transaction in isolation preserves all database integrity constraints (moves DB from one valid state to another).
* **Isolation:** Concurrent transactions execute without interfering with each other; intermediate states are hidden (managed by Concurrency Control).
* **Durability:** Once a transaction commits, its changes persist permanently even after a system crash or power failure.

---

## 4.2 Transaction Scheduling & Serializability

* **Schedule:** The chronological ordering of operations from one or more transactions.
* **Serial Schedule:** Transactions execute one after another with **no interleaving**. Always consistent, but poor concurrency/throughput.
* **Non-Serial Schedule:** Operations from different transactions are **interleaved** for better performance, but risk anomalies unless serializable.
* **Serializable Schedule:** A non-serial schedule whose final outcome is guaranteed to match some serial schedule.

### Conflict Equivalence & Conflict Serializability
Two operations **conflict** if they:
1. Belong to **different transactions** ($T_i \neq T_j$),
2. Access the **same data item** ($X$), AND
3. **At least one** of them is a **Write** (`R-W`, `W-R`, or `W-W`). (`R-R` never conflicts.)

* **Precedence (Serialization) Graph:**
  1. Create a node for each transaction $T_i$.
  2. Draw a directed edge $T_i \rightarrow T_j$ whenever an operation in $T_i$ **precedes and conflicts** with an operation in $T_j$.
  3. **Rule:** If the graph is **acyclic (no cycles)**, the schedule is **Conflict Serializable** (topological sort gives the equivalent serial order). If it has a **cycle**, it is **not** conflict serializable.

### View Equivalence & View Serializability
Two schedules $S_1$ and $S_2$ are **view equivalent** if for every data item $Q$:
1. **Initial Read:** The same transaction performs the first `Read(Q)` in both schedules.
2. **Reads-From:** If $T_j$ reads the value of $Q$ written by $T_i$ in $S_1$, it reads from $T_i$ in $S_2$ too.
3. **Final Write:** The same transaction performs the last `Write(Q)` in both schedules.

* Every conflict-serializable schedule is also view-serializable.
* A view-serializable schedule that is *not* conflict-serializable must contain **blind writes** (writing a data item without reading it first).

---

## 4.3 Concurrency Control & Locking Techniques

### Common Reasons for Transaction Failure
* Logical/system errors (e.g., division by zero, bad input).
* Concurrency conflicts (deadlock abort).
* System crash / power failure (volatile memory lost).
* Disk failure (head crash, corrupted storage).

### Lock Types & Granularity
A **Lock** is a mechanism that controls concurrent access to a data item.
* **Shared Lock (S-Lock / Read Lock):** Multiple transactions can hold S-locks on the same item simultaneously to read, but none can write.
* **Exclusive Lock (X-Lock / Write Lock):** Only **one** transaction can hold an X-lock on an item; no other transaction can read or write it.

| Requested \ Current | None | Shared (S) | Exclusive (X) |
| :--- | :---: | :---: | :---: |
| **Shared (S)** | Granted | Granted | **Wait** |
| **Exclusive (X)** | Granted | **Wait** | **Wait** |

* **Locking Granularity (Levels):** Database → Table → Page/Block → Row/Tuple → Field/Attribute. (Coarser = less overhead, lower concurrency; Finer = higher concurrency, more overhead.)

---

## 4.4 Two-Phase Locking (2PL) & Time Stamping Protocols

### Two-Phase Locking (2PL)
Guarantees **conflict serializability** by dividing every transaction into two phases:
1. **Growing (Expanding) Phase:** Transaction may **acquire** locks, but **cannot release** any lock.
2. **Shrinking (Contracting) Phase:** Transaction may **release** locks, but **cannot acquire** any new lock.

* **Lock Point:** The moment when a transaction acquires its final lock (defines the equivalent serial order).
* **Variants of 2PL:**
  * **Strict 2PL:** Holds all **Exclusive (X)** locks until `COMMIT` or `ABORT` (prevents cascading rollbacks).
  * **Rigorous 2PL:** Holds **all locks (S and X)** until `COMMIT` or `ABORT`.
  * **Conservative (Static) 2PL:** Acquires all needed locks *before* starting execution (deadlock-free).

### Timestamp-Based Ordering Protocol
Assigns every transaction $T_i$ a unique timestamp $TS(T_i)$ upon entering the system (older transaction = smaller timestamp). Each data item $Q$ tracks:
* $R\text{-}timestamp(Q)$: Largest timestamp of any transaction that successfully executed `Read(Q)`.
* $W\text{-}timestamp(Q)$: Largest timestamp of any transaction that successfully executed `Write(Q)`.

**Rules:**
* **If $T_i$ issues `Read(Q)`:**
  * If $TS(T_i) < W\text{-}timestamp(Q)$ → **Reject & Rollback** $T_i$ (trying to read an overwritten value).
  * Otherwise → Execute read, and set $R\text{-}timestamp(Q) = \max(R\text{-}timestamp(Q), TS(T_i))$.
* **If $T_i$ issues `Write(Q)`:**
  * If $TS(T_i) < R\text{-}timestamp(Q)$ OR $TS(T_i) < W\text{-}timestamp(Q)$ → **Reject & Rollback** $T_i$.
  * Otherwise → Execute write, and set $W\text{-}timestamp(Q) = TS(T_i)$.
* **Pros/Cons:** Guaranteed **deadlock-free** and conflict-serializable, but **starvation** is possible for long transactions that keep getting rolled back.

---

# Unit 5: Database Recovery Techniques

## 5.1 Recovery Concepts, Failures & Recoverability

* **Recoverable Schedule:** A transaction $T_j$ that reads data written by $T_i$ must **commit only after** $T_i$ commits.
* **Cascading Rollback:** If $T_i$ fails, all transactions that read uncommitted data from $T_i$ must also be rolled back.
* **Cascadeless Schedule:** Transactions are allowed to read **only committed** data (prevents cascading rollbacks).
* **Strict Schedule:** A transaction cannot read **or** overwrite a data item written by $T_i$ until $T_i$ commits or aborts.
* **Database Backup:** Keeping periodic offline/online copies of data files and logs to recover from catastrophic disk failures.

---

## 5.2 Log-Based Recovery & Checkpoints

A **System Log** (on stable storage) records every database modification in sequence:
* `<T_i, start>` — Transaction starts.
* `<T_i, X, V_old, V_new>` — Transaction updates item $X$ from old value to new value.
* `<T_i, commit>` — Transaction commits.
* `<T_i, abort>` — Transaction aborts.

### Deferred vs Immediate Database Modification
| Technique | When DB is Updated | Operations Needed on Crash |
| :--- | :--- | :--- |
| **Deferred Modification** | Writes are deferred until **after** `<T_i, commit>`. | Only **REDO** committed transactions (no UNDO needed since uncommitted writes never reached DB). |
| **Immediate Modification** | Writes can reach DB **before** commit (Write-Ahead Logging required). | **UNDO** uncommitted transactions (restore $V_{old}$) and **REDO** committed transactions (apply $V_{new}$). |

### Checkpoints
Periodically, the DBMS writes a `<checkpoint L>` record to the log (flushing dirty buffers and log records to disk), where $L$ is the list of currently active transactions. On crash recovery, the system only needs to scan back to the **most recent checkpoint**, dramatically speeding up recovery.

---

## 5.3 Shadow Paging & ARIES Recovery

### Shadow Paging
An alternative to log-based recovery that maintains **two page tables**:
* **Current Page Table:** Points to active pages being modified by transactions.
* **Shadow Page Table:** An exact copy saved before the transaction begins (never modified during execution).
* **On Commit:** The shadow page table is replaced atomically by the current page table.
* **On Crash:** Discard the current page table and revert to the shadow page table (fast recovery, no log needed, but causes data fragmentation and garbage-collection overhead).

### ARIES Recovery Algorithm (Three Phases)
1. **Analysis Phase:** Scans forward from the last checkpoint to identify dirty pages in the buffer pool and active (uncommitted) transactions at the time of crash.
2. **Redo Phase ("Repeating History"):** Scans forward from the earliest dirty page's log record and **redoes all** logged updates (even from uncommitted transactions) to restore the DB to its exact state at crash time.
3. **Undo Phase:** Scans **backward** and undoes all updates of active/uncommitted transactions in reverse order, writing Compensation Log Records (CLRs) so recovery itself survives another crash.

---

## 5.4 Deadlock Handling

A **Deadlock** occurs when two or more transactions wait indefinitely for locks held by each other (a cycle in the Wait-For Graph).

### Deadlock Handling Strategies
1. **Deadlock Prevention:**
   * **Wait-Die (Non-Preemptive):** Older transaction waits for younger; younger dies (rolls back) if it requests a lock held by an older one.
   * **Wound-Wait (Preemptive):** Older transaction wounds (aborts) younger; younger waits for older.
2. **Deadlock Detection & Recovery:**
   * Periodically build a **Wait-For Graph** (edge $T_i \rightarrow T_j$ if $T_i$ waits for $T_j$). A **cycle** means deadlock.
   * **Recovery:** Pick a **victim** transaction (lowest cost), roll it back, and release its locks.
3. **Timeout Scheme:** If a transaction waits longer than a preset threshold, assume deadlock and abort it.

---

## 5.5 PL/SQL, Cursors, Procedures, Functions, Triggers, Indexing & Case Study

### SQL vs PL/SQL
* **SQL:** Declarative language; executes one query at a time; no loops, conditionals, or exception handling.
* **PL/SQL (Procedural Language/SQL):** Procedural extension (Oracle) adding **variables, `IF-ELSE`, loops, exception handling, cursors, triggers, procedures, and functions** inside a block structure.

```sql
DECLARE
    -- Variables, constants, cursors
BEGIN
    -- Executable SQL & procedural statements
EXCEPTION
    -- Error handling
END;
/
```

### PL/SQL Data Types
* **Scalar:** `NUMBER`, `VARCHAR2(n)`, `CHAR(n)`, `DATE`, `BOOLEAN`, `%TYPE` (inherits column type).
* **Composite:** `RECORD`, `%ROWTYPE` (inherits entire table row structure).
* **Reference / LOB:** `REF CURSOR`, `BLOB`, `CLOB`.

### Cursors
A pointer to a private SQL memory area (context area) that holds the result set of a query for **row-by-row processing**.
* **Implicit Cursor:** Created automatically by Oracle for single-row `SELECT INTO` and DML (`INSERT`, `UPDATE`, `DELETE`) statements.
* **Explicit Cursor:** Defined and controlled manually by the programmer (`DECLARE` → `OPEN` → `FETCH` → `CLOSE`) for multi-row queries.

### Stored Procedures vs Stored Functions
* **Stored Procedure:** A named PL/SQL block performing an action; may take `IN`, `OUT`, `IN OUT` parameters; returning a value is optional.
* **Stored Function:** A named PL/SQL block that **must return a single value** (`RETURN`) and can be called inside SQL queries.

### Database Triggers
A stored PL/SQL block that executes (**fires**) automatically in response to a specified database event (`INSERT`, `UPDATE`, `DELETE`) on a table.
* **Timing:** `BEFORE`, `AFTER`, or `INSTEAD OF` (for views).
* **Level:** `ROW`-level (`FOR EACH ROW`) or `STATEMENT`-level.
* **Advantages:** Enforces complex integrity rules, maintains audit logs, prevents invalid transactions automatically.

```sql
CREATE OR REPLACE TRIGGER audit_update
BEFORE UPDATE ON Employee
FOR EACH ROW
BEGIN
    INSERT INTO Emp_Audit(emp_id, old_sal, new_sal)
    VALUES (:OLD.emp_id, :OLD.salary, :NEW.salary);
END;
/
```

### Indexing
A disk-based data structure (typically **B-Tree / B+ Tree** or **Hashing**) that speeds up row lookup without scanning the whole table.
* **Primary Index:** Built on the **ordered** primary key field (sparse).
* **Clustering Index:** Built on an **ordered non-key** field (groups records with equal values together).
* **Secondary Index:** Built on an **unordered** field (dense — one entry per record).
* **Dense vs Sparse:** Dense has an index entry for every search key value; Sparse has entries only for some values (usually one per disk block).

### Case Study: Microsoft Azure SQL
* Cloud-based, fully managed relational database service (PaaS) built on the SQL Server engine.
* Provides built-in **high availability, automated backups, intelligent query optimization, auto-scaling, and enterprise security** (encryption at rest/in transit, Threat Protection) with zero hardware maintenance.