# Database Systems — Complete Theory Notes (Lectures 1–28)

---

# Unit 1: Introduction to Database System

## 1.1 Data, DBMS Concepts & Database System vs File System *(Lecture 1)*

### Data vs Information
* **Data:** Raw, unprocessed facts and statistics that may be stored or transmitted over a network (e.g., IP address, cookies, name, age, address).
* **Information:** Processed and analyzed data transformed into something meaningful (e.g., discovering from visitor logs that ages 20–25 visit a website most frequently).

### Types of Data
| Type | Structure | Examples | Storage |
| :--- | :--- | :--- | :--- |
| **Structured Data** | Organized in rows and columns with a predefined schema. | Student tables, employee records, bank accounts. | Relational DBMS (e.g., MySQL). |
| **Semi-Structured Data** | No strict tabular layout, but uses tags, keys, or markers; flexible schema. | JSON, XML (API payloads). | Document stores / flexible parsers. |
| **Unstructured Data** | No predefined structure or fixed schema. | Images, audio, video, PDFs, Word files, social media posts. | Object / file storage. |

### Database & DBMS
* **Database:** An organized collection of related data designed to be easily accessed, managed, and updated (analogy: a library is the database; books are the data).
* **DBMS (`Database + Management System`):** Software that allows users to create, define, store, manipulate, secure, and manage databases while maintaining consistency and integrity under concurrent access.
* **Popular DBMSs:** MySQL, Oracle Database, Microsoft SQL Server, IBM Db2, PostgreSQL, Amazon SimpleDB.

### Need for a DBMS
1. **Optimized Storage:** Minimizes unnecessary duplication (redundancy) through proper design and normalization.
2. **Fast Retrieval:** Uses indexing and query optimization to fetch data efficiently.

### Characteristics of a DBMS
1. **Data Stored in Tables:** Connected via relationships.
2. **Reduced Redundancy:** Minimized via normalization.
3. **Data Consistency:** Maintained through constraints, transactions, and concurrency control.
4. **Multi-User & Concurrent Access:** Managed safely via concurrency-control mechanisms.
5. **Query Language:** Standard interface such as SQL.
6. **Security:** User accounts and granular access permissions.
7. **Transaction Support:** Enforces **ACID** (Atomicity, Consistency, Isolation, Durability).

### Advantages & Disadvantages of DBMS
* **Advantages:** Separation of programs and data; minimal redundancy; easy SQL retrieval; reduced development/maintenance effort; scalability; easy application integration; improved security; data integrity and consistency.
* **Disadvantages:** Complexity; licensing/cost (for commercial systems); large resource requirements (memory/storage/CPU); ongoing maintenance/administration; higher failure impact if centralized DB fails without backups.

### DBMS vs File System
| Feature | DBMS | File System |
| :--- | :--- | :--- |
| **Definition** | Software managing a collection of related data. | Method of organizing/managing files on storage devices. |
| **Abstraction** | Provides abstract view; hides physical storage details. | Exposes more physical file/storage details. |
| **Backup & Recovery** | Built-in backup, crash recovery, and transaction management. | Lacks database-oriented crash recovery and transactions. |
| **Security** | Sophisticated access control and permissions. | Limited; depends on OS and applications. |
| **Storage & Retrieval** | Query optimization, indexing, relational management. | Basic file access; lacks advanced optimization. |
| **Concurrency** | Safe concurrent access via locking and transactions. | Risk of conflicts when multiple processes edit simultaneously. |
| **Integrity** | Enforced via constraints and transactions. | Relies on application code to enforce rules. |
| **Query Language** | Supports SQL. | No built-in structured query language. |
| **Relationships** | Links related data across tables inherently. | No inherent relational links between files. |

---

## 1.2 Database System Components, Architecture (1/2/3-Tier & 3-Level) & Overall Structure *(Lectures 2, 3 & 4)*

### Five Major Components of a DBMS *(Lecture 2)*
1. **Hardware:** Physical components (computer, hard disks, I/O channels, keyboard, RAM, ROM).
2. **Software:** The DBMS program acting as a wrapper around the physical DB; interprets the Database Access Language into execution commands.
3. **Data:** Both user-saved data and **metadata** (*data about data*, e.g., size, creation time, relationships).
4. **Procedures:** Instructions/rules to install, set up, log in/out, manage, back up, and generate reports.
5. **Database Access Language:** Commands used to create tables, insert, fetch, update, and delete data (e.g., SQL).

### DBMS Architecture: 1-Tier, 2-Tier & 3-Tier *(Lecture 2)*
Describes how users connect to the database across machines:

* **1-Tier Architecture:** Database is directly available to the user on the **same machine**. Used for local application development where programmers talk straight to the DB for quick response.
* **2-Tier Architecture (Client–Server):** Client-side applications/UI communicate **directly** with the server-side DBMS (query processing, transaction management) using APIs like **ODBC / JDBC**.
* **3-Tier Architecture:** Adds an **Application Server** layer between the client and database. Client talks to the Application Server, which talks to the DB. End users have no direct awareness/access to the DB. Used for large web applications.

```text
  2-Tier Architecture                       3-Tier Architecture
+---------------------+                   +---------------------+
|   Database System   |  [Server]         |      Database       |  [Server]
+---------------------+                   |  Application Server |
           | (ODBC/JDBC)                  +---------------------+
+---------------------+                              |
|     Application     |  [Client]         +---------------------+
|        User         |                   | Application Client  |  [Client]
+---------------------+                   |        User         |
                                          +---------------------+
```

### Data Abstraction & Three-Level (3-Schema) Architecture *(Lectures 2 & 3)*
Hides irrelevant internal storage details from users:

```text
         [ End Users ]                       [ End Users ]
               |                                   |
       +---------------+                   +---------------+
       | External View |       . . .       | External View |   <- External (View) Level
       +---------------+                   +---------------+
               \       (External/Conceptual        /
                +----------- Mapping -------------+
                                |
                    +-----------------------+
                    |   Conceptual Schema   |                  <- Conceptual (Logical) Level
                    +-----------------------+
                        (Conceptual/Internal
                              Mapping)
                                |
                    +-----------------------+
                    |    Internal Schema    |                  <- Internal (Physical) Level
                    +-----------------------+
                                |
                       [ Stored Database ]
```

* **External / View Level:** Highest level; describes specific user interaction and shows only relevant subsets of data.
* **Conceptual / Logical Level:** Middle level; describes *what* data is stored and relationships among data.
* **Internal / Physical Level:** Lowest level; describes *how* data is actually stored on disk (files, indexes, complex data structures).

### Overall Database Structure *(Lecture 4)*
A DBMS consists of modular components working together like an airport behind the scenes:

```text
      DBA                   Users            Application Programs
       |                      |                       |
[Database Schema]         [Queries]         [Application Programs]
       |                      |                       |
 [DDL Compiler]       [Query Processor] <--->   [DML Compiler]
       |                      |
       v                      v
[Data Dictionary] <---> [Authorization]
[   Manager     ]       [   Control   ]         (Database Manager)
                              |
[Query Optimizer] <---> [Command Proc.] <---> [Integrity Checker]
       ^                      |
       |                      v
  [Scheduler]     <---> [Transaction  ]
       ^                [   Manager   ]
       |                      |
 [Recovery Mgr]   <---> [Buffer Manager]        (Data Manager)
                              |
                              v
                  [ Data Files + Data Dictionary ] (Disk)
```

* **Three Access Paths:**
  * DBA's schema → **DDL Compiler** (stores metadata in **Data Dictionary**: table/column names, types, constraints, indexes, permissions).
  * User's SQL query → **Query Processor** (5 steps: scanning/parsing → validation → query optimization → code generation → runtime execution).
  * Application's embedded SQL → **DML Compiler** (extracts SQL from Java/Python and converts to host-language calls).
* **Database Manager:**
  * **Authorization Control** (checks user permissions via Data Dictionary).
  * **Data Dictionary Manager** (manages metadata access).
  * **Command Processor** (central coordinator calling other modules).
  * **Query Optimizer** (picks cheapest execution plan by disk I/O & CPU cost).
  * **Integrity Checker** (blocks changes violating domain or foreign-key rules).
* **Data Manager:**
  * **Transaction Manager** (handles start, commit, rollback; enforces ACID).
  * **Scheduler** (orders concurrent operations for concurrency control).
  * **Buffer Manager** (caches recently used disk pages in RAM buffer pool).
  * **Recovery Manager** (ensures committed data survives crashes).
* **Disk Storage:** Stores **Data Files** and **Data Dictionary**. Two-way movement between disk and buffer is called **flushing**.

---

## 1.3 Data Models, Schema, Instances & Data Independence *(Lectures 2 & 3)*

### Database Schema vs Instance *(Lecture 2)*
* **Database Schema:** The skeleton structure/blueprint defining tables, views, relationships, and constraints (contains *no data*; designed before DB operates; hard to change).
  * *Physical Database Schema:* Actual storage form (files, indices on secondary storage).
  * *Logical Database Schema:* Logical constraints, tables, views, and integrity rules.
* **Database Instance:** A snapshot of the actual data stored in the operational database at a given moment. Changes continuously while remaining valid.

### Data Independence *(Lecture 3)*
The property of a DBMS allowing schema changes at one level without altering the schema at the next higher level.

| Feature | Logical Data Independence | Physical Data Independence |
| :--- | :--- | :--- |
| **Concerned With** | Conceptual schema / logical structure & data definitions. | Internal schema / physical storage of data. |
| **Protects** | External views and external APIs/programs. | Conceptual schema and application programs. |
| **Examples** | Add/modify/delete attribute/entity/relationship; merge or split records. | New storage device, file organization, data structures, access methods, indexes, compression/hashing, moving drive (C: to D:). |
| **Ease of Achieving** | Difficult (retrieval depends heavily on logical structure). | Easy to achieve. |
| **App Program Impact** | Changes may be needed if fields are added/deleted. | Usually requires **no** change to application programs. |

* **Importance:** Improves data quality, reduces maintenance cost, enforces standards/security, avoids rewriting apps, lets developers focus on logical structure, reduces incompatibility, and allows easy physical performance tuning.

### Data Models *(Lecture 3)*
Define how logical structure, connections, processing, and storage are modeled:
* **Entity-Relationship (ER) Model:** Best for conceptual design; uses entities, attributes, and relationships with mapping cardinalities (1:1, 1:N, N:1, M:N).
* **Relational Model:** Most popular; based on first-order predicate logic; represents data as tables (*relations*) with rows (*tuples*), columns (*attributes*), atomic values in normalized relations, unique rows, and same-domain columns.

---

## 1.4 ER Model Concepts, Notations, Entity Types & Attributes *(Lecture 5)*

* **Entity:** Real-world object/concept/thing stored as data (e.g., `Student`, `Course`, `Employee`).
* **Entity Set:** Collection of all entities of a particular type (individual entities are *not* drawn in ER diagrams—only entity sets).
* **Attribute:** Properties describing an entity (e.g., `Roll_No`, `Name`, `DOB`).
* **Relationship:** Logical association among entities (e.g., `Student` *Enrolled in* `Course`).

### ER Diagram Symbols
| Figure | Symbol | Represents |
| :--- | :--- | :--- |
| **Rectangle** | `[ ]` | Strong Entity |
| **Double Rectangle** | `[[ ]]` | Weak Entity |
| **Ellipse (Oval)** | `( )` | Attribute |
| **Underlined Ellipse** | `( _attr_ )` | Key Attribute |
| **Double Ellipse** | `(( ))` | Multivalued Attribute |
| **Dashed Ellipse** | `( - - - )` | Derived Attribute |
| **Diamond** | `< >` | Relationship |
| **Double Diamond** | `<< >>` | Identifying Relationship |
| **Line / Double Line** | `—` / `===` | Partial / Total Participation |

### Entity Types: Strong vs Weak
* **Strong Entity:** Has a key attribute (primary key) that uniquely identifies every instance independently. Single rectangle.
* **Weak Entity:** Cannot be uniquely identified by its own attributes alone; depends on an identifying (strong) entity. Double rectangle, linked via a **double diamond** (*identifying relationship*) with **always total participation** (double line). Example: `Dependent` depends on `Employee`; `Loan` (in slide example) linked to `Customer`.

### Types of Attributes
1. **Key Attribute:** Uniquely identifies each entity in an entity set (underlined oval, e.g., `Roll_No`).
2. **Composite Attribute:** Made up of smaller sub-attributes (e.g., `Address` → `Street`, `City`, `State`, `Country`).
3. **Multivalued Attribute:** Holds more than one value per entity (double oval, e.g., `Phone_No`).
4. **Derived Attribute:** Computed from other attributes (dashed oval, e.g., `Age` from `DOB`).

---

## 1.5 Relationship Degree, Mapping Cardinalities & Participation Constraints *(Lecture 5)*

### Degree of a Relationship Set
Number of different entity sets participating in a relationship:
1. **Unary / Recursive:** 1 entity set (e.g., `Person` *Married to* `Person`).
2. **Binary:** 2 entity sets (e.g., `Student` *Enrolled in* `Course`).
3. **Ternary:** 3 entity sets (e.g., `STUDENT`, `COURSE`, `INSTRUCTOR` via `ENROLLED IN`).
4. **N-ary:** `N` entity sets (e.g., `PATIENT`, `DOCTOR`, `PRESCRIPTION`, `HOSPITAL` via `TREATS`).

### Mapping Cardinalities
Maximum number of times an entity can participate in a relationship set:
* **One-to-One (1:1):** Each entity participates at most once (e.g., `Person` *Issued to* `Passport`).
* **One-to-Many (1:M):** One entity links to many (e.g., `Surgeon Department` *Has* `Doctors`).
* **Many-to-One (M:1):** Many entities link to one (e.g., `Multiple Surgeries` *done by* `single surgeon`).
* **Many-to-Many (M:M):** Entities in both sets participate multiple times (e.g., `Employees` *Works on* `Multiple projects`).

### Participation Constraints
* **Total Participation (Double Line):** Every entity in the set *must* participate in the relationship (e.g., every `Student` enrolled in a `Course`).
* **Partial Participation (Single Line):** Some entities may not participate (e.g., a `Course` with zero students).

---

## 1.6 Extended ER Model: Generalization, Specialization, Inheritance & Aggregation *(Lecture 8)*

| Feature | Generalization | Specialization |
| :--- | :--- | :--- |
| **Direction** | **Bottom-Up** approach. | **Top-Down** approach. |
| **Process** | Combines subclasses with common properties into a superclass. | Splits a higher-level entity into distinct subclasses. |
| **Purpose** | Emphasizes similarities; hides differences. | Identifies subsets with distinguishing characteristics. |
| **Notation** | `ISA` triangle. | `ISA` triangle. |
| **Example** | `Car`, `Bus`, `Motorcycle` → `Vehicle`. | `Vehicle` → `Car`, `Bus`, `Motorcycle`. |

* **Inheritance:**
  * **Attribute Inheritance:** Lower-level subclasses inherit attributes of higher-level superclasses.
  * **Relationship Inheritance:** Subclasses inherit relationships of their superclass.
  * **Participation Inheritance:** Participation constraints of a higher-level entity are inherited by subclasses.
* **Table Formation (Leaf-Level Example):** For `person` → `employee` / `customer`, where `employee` → `officer` / `teller` / `secretary`, create 4 leaf tables, each carrying its own + inherited ancestor attributes:
  * `customer(name, street, city, credit_rating)`
  * `officer(name, street, city, salary, office_number)`
  * `teller(name, street, city, salary, station_number, hours_worked)`
  * `secretary(name, street, city, salary, hours_worked)`

### Aggregation
* Used to express a **relationship among relationships** without redundancy.
* Wraps a relationship set and its entities (e.g., ternary `employee — works-on — branch, job`) inside a rectangle so it is treated as an abstract higher-level entity that connects to `manages — manager`.

```text
+---------------------------------------+
|                [ job ]                |
|                   |                   |
| [ employee ] -- <works-on> -- [branch]|
+---------------------------------------+
                    |
                <manages>
                    |
                [ manager ]
```

---

## 1.7 Reduction of ER Diagrams to Tables *(Lecture 9)*

1. **Strong Entity Set:** Maps to 1 table; simple attributes become columns; key attribute becomes Primary Key.
2. **Composite Attribute:** Flatten into component simple columns only (e.g., `salary` → `basic`, `TA`, `DA`).
3. **Multivalued Attribute:** Requires **2 tables**:
   * Table 1: Entity PK + all simple attributes.
   * Table 2: Entity PK + multivalued attribute (1 row per value, e.g., `employee(E_id, E_name)` and `emp_city(E_id, city)`).
4. **Relationship Set:** Attributes = PKs of participating entities (as Foreign Keys) + descriptive attributes of the relationship.
5. **Cardinality-Based Table Count:**
   * **Many-to-One (M:1):** **2 tables** (`AR, B`) — merge relationship into the `many` side.
   * **One-to-Many (1:M):** **2 tables** (`A, BR`) — merge relationship into the `many` side.
   * **Many-to-Many (M:N):** **3 tables** (`A, B, R`) — relationship needs its own table.
   * **One-to-One (1:1):** **2 tables** (`AR, B` or `A, BR`) — merge into either side.
6. **Weak Entity Set:** Carries owner strong entity's PK as Foreign Key; its Primary Key = `(Owner PK + Partial Key)` (e.g., `employee(E_id, E_name, Salary)` and `Dependent(E_id, D_name, age)`).

---

# Unit 2: Relational Data Model

## 2.1 Relational Concepts, Codd's Rules & Types of Keys *(Lectures 6, 10 & 11)*

### Relational Model Concepts *(Lecture 10)*
Proposed by **Dr. E.F. Codd** (IBM Research, 1970).
* **Mathematical Definition:** A relation is a subset of the Cartesian product of all attribute domains: $R \subseteq D_1 \times D_2 \times \dots \times D_n$.
* **Components:** Table (*Relation*), Row (*Tuple/Record*), Column (*Attribute/Field*), *Attribute Domain*, *Keys*.
* **Degree (Arity):** Number of attributes (columns).
* **Cardinality:** Number of tuples (rows).
* **Properties of a Relation:** Distinct relation names; distinct attribute names; order of tuples/attributes is insignificant; same-domain column values; atomic values; `NULL` is a member of every domain.
* **Relation Schema:** $R(A_1, A_2, \dots, A_n)$.
* **Relation Instance:** Finite set of tuples at a given moment (no duplicate tuples).

### Codd's 13 Rules for RDBMS (Rules 0–12) *(Lecture 11)*
* **Rule 0 (Foundation Rule):** Must manage DB entirely through relational capabilities.
* **Rule 1 (Information Rule):** All info represented as values in table cells.
* **Rule 2 (Guaranteed Access):** Every atomic value accessible by `Table Name + Primary Key + Attribute`.
* **Rule 3 (Systematic Treatment of NULL):** Consistent handling; PK cannot be `NULL`.
* **Rule 4 (Active Online Catalog):** Metadata stored in data dictionary, queried using the same language.
* **Rule 5 (Powerful Language):** One well-defined language (e.g., SQL) for all data access.
* **Rule 6 (View Updation Rule):** All theoretically updatable views must be updatable.
* **Rule 7 (Relational Level Operation):** Support set-level `INSERT`, `UPDATE`, `DELETE`, `UNION`, `INTERSECT`, `MINUS`.
* **Rule 8 (Physical Data Independence):** Physical storage changes don't affect applications.
* **Rule 9 (Logical Data Independence):** Logical structure changes don't affect user views (hardest rule).
* **Rule 10 (Integrity Independence):** Integrity rules stored in data dictionary, not front-end code.
* **Rule 11 (Distribution Independence):** Works seamlessly even when distributed over a network.
* **Rule 12 (Nonsubversion Rule):** Low-level access cannot bypass integrity rules.

### Types of Keys *(Lecture 6)*
* **Super Key:** One or more attributes that uniquely identify a row (may include extra attributes).
* **Candidate Key:** A **minimal** super key (no unnecessary attributes). A table can have multiple.
* **Primary Key:** The candidate key chosen by the designer to uniquely identify rows (unique, **no `NULL`s**, one per table).
* **Alternate Key:** Any candidate key *not* chosen as the Primary Key.
* **Foreign Key:** An attribute referencing the Primary Key of another (or same) table to create a link.
* **Composite Key:** A key composed of **two or more** attributes together (e.g., `(Student_ID, Course_ID)`).
* **Unique Key:** Ensures no duplicate values in a column (unlike PK, may allow `NULL`).

---

## 2.2 Integrity Constraints *(Lecture 11)*

1. **Entity Integrity Constraint (Primary Key):** No duplicate rows; **no attribute of a Primary Key can be `NULL`**.
2. **Referential Integrity Constraint (Foreign Key):** A FK in a child (referencing) table must match an existing PK in the parent (referenced) table, or be `NULL`.
   * *Actions on Violation:*
     | DML Operation | `NO ACTION` | `CASCADE` | `SET NULL` |
     | :--- | :--- | :--- | :--- |
     | **INSERT (Child)** | Rejected if FK missing in parent. | N/A | N/A |
     | **DELETE (Parent)** | Rejected if child rows exist. | Deletes matching child rows too. | Sets child FK values to `NULL`. |
     | **UPDATE (Parent Key)** | Rejected if references break. | Updates child FK values too. | Sets child FK values to `NULL`. |
3. **Key Constraints:** `PRIMARY KEY` (unique + `NOT NULL`) and `UNIQUE` (unique, allows `NULL`).
4. **Domain Constraints:** `DATATYPE`, `NOT NULL`, `CHECK` (condition), `DEFAULT` (auto-assigned value).

---

## 2.3 Relational Algebra & Joins *(Lecture 12)*

A **procedural** formal query language serving as the theoretical foundation for SQL.

| Category | Operation | Symbol | Purpose |
| :--- | :--- | :---: | :--- |
| **Unary** | `SELECT` | $\sigma$ | Filters **rows** matching a condition (`AND` $\land$, `OR` $\lor$, `NOT` $\neg$). |
| **Unary** | `PROJECT` | $\pi$ | Picks specific **columns** (changes attributes; removes duplicates). |
| **Binary** | `CROSS PRODUCT` | $\times$ | Combines every row of $R$ with every row of $S$. $\|R \times S\| = m \times n$, $\text{deg} = p + q$. |
| **Binary** | `JOIN` | $\bowtie$ | Combines matching/related rows ($\sigma_{\text{cond}}(R \times S)$). |
| **Binary** | `DIVISION` | $\div$ | Finds records related to **ALL** records in another relation. |

### Types of Joins
* **Inner Joins (Matching rows only):**
  * **Conditional / Theta Join:** Uses $=, <, >, \le, \ge, \neq$.
  * **Equi Join:** Theta join using only equality ($=$).
  * **Natural Join ($R \bowtie S$):** Matches common attribute names/domains automatically and removes duplicate column.
* **Outer Joins (Preserves unmatched rows with `NULL`):**
  * **Left Outer Join:** All rows from left + matching from right.
  * **Right Outer Join:** All rows from right + matching from left.
  * **Full Outer Join:** Combines Left and Right Outer Joins.

---

## 2.4 Relational Algebra Query Patterns *(Lecture 12)*
```text
Select rows:              σ_{Marks>80}(STUDENT)
Select with AND:          σ_{Marks>80 ∧ Course='BCA'}(STUDENT)
Project columns:          π_{Name, Course}(STUDENT)
Combine Select + Project: π_{Name}(σ_{Marks>80}(STUDENT))
Join + Select + Project:  π_{Name}(σ_{Dept_Name='Computer'}(STUDENT ⋈_{STUDENT.Dept_ID=DEPARTMENT.Dept_ID} DEPARTMENT))
Division ("ALL" queries): ENROLLMENT ÷ REQUIRED_COURSE
```

---

## 2.5 Database Languages / SQL Basics *(Lecture 7)*

| Category | Full Form | Purpose | Commands |
| :--- | :--- | :--- | :--- |
| **DDL** | Data Definition Language | Defines/modifies structure. | `CREATE`, `ALTER`, `DROP`, `TRUNCATE` |
| **DML** | Data Manipulation Language | Inserts, updates, deletes data. | `INSERT`, `UPDATE`, `DELETE` |
| **DQL** | Data Query Language | Retrieves data. | `SELECT` |
| **DCL** | Data Control Language | Controls user access/permissions. | `GRANT`, `REVOKE` |
| **TCL** | Transaction Control Language | Manages transactions. | `COMMIT`, `ROLLBACK`, `SAVEPOINT` |

---

## 2.6 Advanced SQL: Clauses, Aggregates, Set Ops, Subqueries & Views *(Lectures 13 & 14)*

### Clauses & Execution Order
* **Logical Execution Order:** `FROM` → `JOIN` → `WHERE` → `GROUP BY` → `HAVING` → `SELECT` → `DISTINCT` → `ORDER BY` → `LIMIT`.
* **`GROUP BY`:** Groups rows with equal values for aggregate calculation.
* **`HAVING` vs `WHERE`:** `WHERE` filters *individual rows* before grouping (no aggregates); `HAVING` filters *groups* after `GROUP BY` (with aggregates).
* **`ORDER BY`:** Sorts output (`ASC` default, `DESC`).
* **Aliases (`AS`):** Temporary readable names for columns or tables.

### Aggregate Functions
`COUNT(*)` (counts all rows including `NULL`s), `COUNT(col)` (ignores `NULL`s), `SUM()`, `AVG()`, `MAX()`, `MIN()`.

### Set Operations
* **`UNION`:** Combines results, removes duplicates.
* **`UNION ALL`:** Combines results, keeps duplicates (faster).
* **`INTERSECT`:** Common rows ($A \cap B$).
* **`MINUS` (Oracle) / `EXCEPT` (PostgreSQL, SQL Server):** Rows in first query not in second ($A - B$).

### Subqueries *(Lecture 14)*
A query inside another query:
* **Single-Row Subquery:** Returns 1 value (`=`, `>`, `<`, `>=`, `<=`, `<>`).
* **Multi-Row Operators:** `IN`, `NOT IN`, `ANY` (true for at least one), `ALL` (true for every value).
* **Correlated Subquery:** Inner query references a column from the outer query (evaluated per row).
* **`EXISTS` / `NOT EXISTS`:** Tests whether subquery returns at least one row / zero rows.
* **Subquery in `FROM`:** Derived table. **Subquery in `SELECT`:** Scalar subquery.

### Views *(Lecture 14)*
* Virtual table created from a stored `SELECT` query (`CREATE VIEW v AS SELECT ...`).
* **Advantages:** Security (hide sensitive columns/rows), simplicity, reusability, data abstraction.
* **Limitations:** Complex views may not be updatable; depends on base tables; performance impact on complex views.
* `DROP VIEW v;` removes the view definition without deleting underlying table data.

---

# Unit 3: Database Design and Normalization

## 3.1 Functional Dependencies, Armstrong's Rules & Closures *(Lecture 15)*

* **Functional Dependency ($A \rightarrow B$):** Introduced by E.F. Codd. `A` is the *determinant*, `B` is the *dependent attribute*.
* **Types:**
  * **Trivial FD:** $A \rightarrow B$ where $B \subseteq A$ (e.g., $\{ID, Name\} \rightarrow ID$).
  * **Non-Trivial FD:** $A \rightarrow B$ where $B \not\subseteq A$. (**Completely Non-Trivial:** $A \cap B = \emptyset$.)
  * **Partial Dependency:** Non-prime attribute depends on *part* of a composite candidate key (violates 2NF).
  * **Transitive Dependency:** $X \rightarrow Y$, $Y \not\rightarrow X$, and $Y \rightarrow Z \implies X \rightarrow Z$ (violates 3NF).

### Armstrong's 6 Inference Rules
1. **Reflexive ($IR_1$):** If $X \supseteq Y$, then $X \rightarrow Y$.
2. **Augmentation ($IR_2$):** If $X \rightarrow Y$, then $XZ \rightarrow YZ$.
3. **Transitive ($IR_3$):** If $X \rightarrow Y$ and $Y \rightarrow Z$, then $X \rightarrow Z$.
4. **Union ($IR_4$):** If $X \rightarrow Y$ and $X \rightarrow Z$, then $X \rightarrow YZ$.
5. **Decomposition / Project ($IR_5$):** If $X \rightarrow YZ$, then $X \rightarrow Y$ and $X \rightarrow Z$.
6. **Pseudo-Transitive ($IR_6$):** If $X \rightarrow Y$ and $WY \rightarrow Z$, then $WX \rightarrow Z$.

### Closure Algorithm ($X^+$)
```text
1. X+ = X
2. Repeat until no change:
   For each FD (Y -> Z) in F:
     If Y ⊆ X+ then X+ = X+ ∪ Z
3. Return X+
```

---

## 3.2 Candidate Keys, FD Equivalence & Minimal Cover *(Lectures 16 & 17)*

* **Finding Keys via Closure:** If $X^+ = R$, $X$ is a **Super Key**. If no proper subset does, $X$ is a **Candidate Key**.
* **Prime vs Non-Prime Attributes:** Attributes belonging to *any* candidate key are **prime**; all others are **non-prime**.
* **Equivalence of FD Sets ($FD1 \equiv FD2$):** $FD1$ and $FD2$ are equivalent if every FD of $FD1$ can be derived from $FD2$ ($FD2 \supset FD1$) **AND** every FD of $FD2$ can be derived from $FD1$ ($FD1 \supset FD2$).
* **Minimal (Canonical) Cover *(Lecture 17)*:** Simplified equivalent FD set with:
  1. **Single attribute** on every RHS (decompose multi-attribute RHS).
  2. **No redundant FDs** (temporarily remove FD; check if RHS is still in LHS closure).
  3. **Minimal LHS** (drop extraneous attributes on LHS if closure still determines RHS).

---

## 3.3 Normalization: 1NF, 2NF, 3NF & BCNF *(Lectures 18 & 19)*

### Anomalies Prevented by Normalization
* **Insertion Anomaly:** Cannot add a new fact without unrelated data.
* **Update Anomaly:** Updating repeated data across many rows risks inconsistency.
* **Deletion Anomaly:** Deleting a row wipes out unrelated valuable data.

### Normal Forms Comparison & Inclusion Hierarchy
`5NF ⊂ 4NF ⊂ BCNF ⊂ 3NF ⊂ 2NF ⊂ 1NF`

| Normal Form | Condition | Eliminates |
| :--- | :--- | :--- |
| **1NF** | Atomic (single-valued) cells; unique column names; single type per column; no repeating groups. | Repeating groups / multivalued cells. |
| **2NF** | In 1NF + **no partial dependency** (every non-prime attribute depends on the *whole* CK). | Partial dependencies. |
| **3NF** | In 2NF + for every non-trivial $X \rightarrow Y$: **$X$ is a superkey** OR **$Y$ is a prime attribute**. | Transitive dependencies. |
| **BCNF** | In 3NF + for every non-trivial $X \rightarrow Y$: **$X$ must be a superkey**. | All FD-based redundancy. |
| **4NF** | In BCNF + **no non-trivial multivalued dependencies (MVDs)**. | Independent 1:M combinations. |
| **5NF (PJNF)** | In 4NF + **no non-trivial join dependencies** requiring further lossless split. | Join-dependency redundancy. |

* **Trade-off:** BCNF decomposition is always **lossless**, but **not always dependency-preserving**.

---

## 3.4 Decomposition: Lossless Join & Dependency Preservation *(Lecture 19)*

* **Lossless Decomposition:** Rejoining decomposed tables returns the **exact** original relation with no missing or extra rows.
* **Lossy Decomposition:** Rejoining produces extra unwanted **spurious tuples**.
* **Dependency Preserving Decomposition:** $(F_1 \cup F_2 \cup \dots \cup F_n)^+ = F^+$. Allows enforcing constraints without expensive joins.

---

## 3.5 Multivalued Dependencies (4NF) & Join Dependencies (5NF) *(Lecture 19)*

* **Multivalued Dependency ($A \twoheadrightarrow B$):** Requires at least 3 attributes ($A, B, C$) where $B$ and $C$ are independent of each other for a given $A$ (e.g., `Course ↠ Instructor` and `Course ↠ TextBook_Author`). Resolved in **4NF** by splitting into two tables (`Course–Instructor`, `Course–TextBook_Author`).
* **Join Dependency & 5NF (PJNF):** A table is in 5NF if it is in 4NF and cannot be split into smaller tables without loss—i.e., $R = R_1 \bowtie R_2 \bowtie \dots \bowtie R_n$ holds cleanly with no spurious tuples.

---

# Unit 4: Transaction Processing

## 4.1 Transactions, Operations, States & ACID Properties *(Lectures 20 & 22)*

* **Transaction:** A sequence of read/write operations executed as a single logical unit of work (`Read(X)`, `Write(X)`, `Commit`, `Rollback`).

### Transaction State Diagram *(Lecture 20)*
```text
              Read/Write         Permanent Store
  [ Active ] -----------> [ Partially Committed ] ---------> [ Committed ]
      |                             |                              |
      | Failure                     | Failure                      |
      +-------------->+-------------+                              v
                      v                                     [ Terminated ]
                 [ Failed ] --------> [ Aborted ] ---------------> ^
                             Rollback
```
*(6 states: Active, Partially Committed, Committed, Failed, Aborted [Kill or Restart], Terminated.)*

### ACID Properties & Responsibility
| Property | Meaning | Responsible Component |
| :--- | :--- | :--- |
| **Atomicity** | All-or-nothing execution. | Transaction Manager |
| **Consistency** | Moves DB from one valid state to another. | Application Programmer |
| **Isolation** | Concurrent transactions don't interfere. | Concurrency Control Manager |
| **Durability** | Committed changes survive crashes permanently. | Recovery Manager |

---

## 4.2 Scheduling, Concurrency Problems & Serializability *(Lectures 21, 22 & 23)*

* **Schedule Counting:**
  * Serial schedules for $n$ transactions: $n!$
  * Total possible schedules (with $n_1, n_2, \dots, n_k$ ops): $\frac{(n_1 + n_2 + \dots + n_k)!}{n_1! \times n_2! \times \dots \times n_k!}$

### Five Concurrency Problems *(Lecture 21)*
1. **Temporary Update (Dirty Read):** Reading an uncommitted update from a transaction that later fails.
2. **Incorrect Summary:** Aggregate computes sum while another transaction is mid-update.
3. **Lost Update:** One transaction's update is overwritten by another's.
4. **Unrepeatable Read:** Two reads in the same transaction get different values.
5. **Phantom Read:** A row read earlier is deleted/inserted by another transaction mid-execution.

### Schedule Hierarchy & Recoverability *(Lectures 21 & 23)*
`Serial ⊂ Strict ⊂ Cascadeless ⊂ Recoverable`
* **Recoverable:** $T_j$ commits only after $T_i$ (whose write it read) commits.
* **Non-Recoverable / Irrecoverable:** $T_j$ commits before $T_i$; if $T_i$ aborts, $T_j$ cannot be rolled back.
* **Cascading Rollback:** Failure of $T_i$ forces dependent transactions ($T_j, T_k$) to abort.
* **Cascadeless:** Transactions read **only committed** data.
* **Strict:** Cannot read **or** write an item written by $T_i$ until $T_i$ commits/aborts.

### Conflict & View Serializability *(Lectures 21, 22 & 23)*
* **Conflict Serializability:** Two ops conflict if they are in *different* transactions, on the *same* item, and *at least one is a Write* (`R-W`, `W-R`, `W-W`).
  * **Precedence Graph Test:** Nodes = transactions; edge $T_i \rightarrow T_j$ if $T_i$ executes a conflicting op before $T_j$. **No cycle = Conflict Serializable.**
* **View Serializability:** Two schedules are view equivalent if they share the same: (1) **Initial Read**, (2) **Updated Read (Reads-From)**, and (3) **Final Write**.
  * Every conflict-serializable schedule is view-serializable; view-serializable schedules that aren't conflict-serializable contain **blind writes**.

---

## 4.3 Concurrency Control & Locking *(Lecture 24)*

* **Shared Lock (`lock-S`):** Read-only; compatible with other `S`-locks.
* **Exclusive Lock (`lock-X`):** Read + Write; incompatible with all other locks.

| Requested \ Held | Shared (S) | Exclusive (X) |
| :--- | :---: | :---: |
| **Shared (S)** | `true` | `false` |
| **Exclusive (X)** | `false` | `false` |

---

## 4.4 Two-Phase Locking (2PL) & Timestamp Ordering *(Lectures 24 & 25)*

### Two-Phase Locking (2PL)
* **Phase 1 — Growing Phase:** May acquire locks (or **upgrade** `S → X`); cannot release locks.
* **Phase 2 — Shrinking Phase:** May release locks (or **downgrade** `X → S`); cannot acquire locks.
* **Lock Point:** Moment final lock is acquired (determines equivalent serial order).
* **Strict 2PL:** Holds all **X-locks** until commit (prevents cascading rollback).
* **Rigorous 2PL:** Holds **all locks (S & X)** until commit (serializes in commit order).

### Timestamp Ordering (TO) Protocol *(Lecture 25)*
Each $T_i$ gets unique $TS(T_i)$. Each item $Q$ keeps $R\text{-}ts(Q)$ and $W\text{-}ts(Q)$.
* **`Read(Q)`:** If $TS(T_i) < W\text{-}ts(Q)$ → Rollback $T_i$. Else execute & set $R\text{-}ts(Q) = \max(R\text{-}ts(Q), TS(T_i))$.
* **`Write(Q)`:** If $TS(T_i) < R\text{-}ts(Q)$ or $TS(T_i) < W\text{-}ts(Q)$ → Rollback $T_i$. Else execute & set $W\text{-}ts(Q) = TS(T_i)$.
* **Thomas Write Rule:** Modifies Write rule only—if $TS(T_i) < W\text{-}ts(Q)$, **ignore** the obsolete write instead of rolling back (allows view-serializable schedules with fewer rollbacks).

### Timestamp Ordering vs 2PL
| Basis | Timestamp Ordering | 2PL |
| :--- | :--- | :--- |
| **Mechanism / Order** | Timestamps; fixed in advance. | Locks; decided at runtime by lock points. |
| **Deadlock** | Free from deadlock (no waiting). | Deadlock possible. |
| **Conflict Handling** | Rollback on conflict. | Blocking/waiting on conflict. |
| **Recoverability** | Not guaranteed by default. | Strict 2PL gives cascadeless schedules. |
| **Best For** | Read-heavy, few conflicts. | Write-heavy, many conflicts. |

---

# Unit 5: Database Recovery Techniques

## 5.1 Failures, UNDO/REDO & Recoverability *(Lecture 26)*

* **Failure Types:** Transaction failure (bad input, constraint error), System crash (volatile RAM lost), Media failure (disk crash), Communication failure (distributed network loss), Catastrophic failure (fire/flood).
* **UNDO vs REDO:**
  * **UNDO:** Reverses incomplete transaction updates using the **old value** (`<T1, X, 100, 150>` → restore `100`).
  * **REDO:** Reapplies committed transaction updates using the **new value** (`150`).

---

## 5.2 Log-Based Recovery, WAL & Checkpoints *(Lecture 26)*

* **Common Log Records:** `<START T1>`, `<T1, X, old, new>`, `<COMMIT T1>`, `<ABORT T1>`, `<CHECKPOINT>`.
* **Write-Ahead Logging (WAL):** Log record must reach stable storage *before* the modified database page is written to disk ("Log first; database page later").
* **Deferred vs Immediate Modification:**
  * **Deferred:** Writes applied only after commit → needs only **REDO** for committed transactions.
  * **Immediate:** Writes may reach disk before commit → needs **UNDO** (incomplete) and **REDO** (committed).
* **Checkpoints:** Reduce log scanning after a crash:
  * **Quiescent Checkpoint:** Temporarily pauses new transactions until active ones finish.
  * **Fuzzy Checkpoint:** Records checkpoint while transactions keep running (used by ARIES).

---

## 5.3 Shadow Paging & ARIES Recovery *(Lecture 26)*

### Shadow Paging
* Maintains **Shadow Page Table** (original snapshot, never modified) and **Current Page Table** (updated pages written to new locations).
* **On Commit:** Atomically switch root pointer to current page table.
* **On Crash:** Discard current page table; revert to shadow page table.
* *Trade-off:* Fast pointer-switch commit and no undo needed, but copying overhead, fragmentation, and concurrency complexity.

### ARIES (`Algorithms for Recovery and Isolation Exploiting Semantics`)
Uses WAL, **LSN** (Log Sequence Number), **PageLSN**, **Transaction Table**, **Dirty Page Table**, **recLSN**, and **CLR** (Compensation Log Record) across **3 phases**:
1. **Analysis:** Scans forward from last checkpoint to rebuild Transaction Table & Dirty Page Table and find active transactions + dirty pages.
2. **REDO ("Repeating History"):** Scans forward from smallest `recLSN` and reapplies logged updates (checking `PageLSN` to avoid duplicates) to restore DB state at crash time.
3. **UNDO:** Scans backward to reverse uncommitted transactions, writing **CLRs** so recovery is restartable if another crash occurs.

---

## 5.4 Deadlock Handling *(Lecture 26)*

* **Deadlock:** Two or more transactions wait indefinitely for resources held by each other.
* **4 Necessary Conditions:** Mutual Exclusion, Hold and Wait, No Preemption, Circular Wait.
* **Wait-For Graph (WFG):** Node = transaction; edge $T_i \rightarrow T_j$ if $T_i$ waits for $T_j$. A **cycle** indicates deadlock.
* **Handling Approaches:**
  1. **Prevention:** Eliminate hold-and-wait, allow preemption, or order resources. Timestamp schemes:
     * **Wait-Die (Non-Preemptive):** Older waits for younger; younger **dies** (rolls back).
     * **Wound-Wait (Preemptive):** Older **wounds** (aborts) younger; younger waits for older.
  2. **Avoidance:** Check for safe state (e.g., Banker's Algorithm).
  3. **Detection & Recovery:** Build WFG, find cycle, pick lowest-cost victim to roll back.

---

## 5.5 PL/SQL, Cursors, Procedures, Functions, Triggers, Indexing & Microsoft Azure SQL *(Lectures 27 & 28)*

### PL/SQL *(Lecture 27)*
Oracle's procedural extension to SQL—adds variables, loops, conditionals, and exceptions; executes an entire block in one network trip.
* **Block Structure:** `DECLARE` (optional) → `BEGIN` (mandatory) → `EXCEPTION` (optional) → `END;` (mandatory). (`SET SERVEROUTPUT ON;` to print output.)
* **DDL in PL/SQL:** Cannot run directly; must use dynamic SQL: `EXECUTE IMMEDIATE 'CREATE TABLE ...';`.
* **DML in PL/SQL:** `INSERT`, `UPDATE`, `DELETE`, `MERGE`, and `SELECT ... INTO` run directly.

### Cursors
Pointer to private memory (*context area*) for row-by-row processing:
* **Implicit Cursor:** Auto-created for DML and single-row `SELECT INTO` (`SQL%ROWCOUNT`, `SQL%FOUND`).
* **Explicit Cursor:** Programmer-controlled for multi-row queries (`DECLARE` → `OPEN` → `FETCH` → `CLOSE`, or Cursor `FOR` loop).

### Stored Procedures vs Stored Functions
| Feature | Stored Procedure | Stored Function |
| :--- | :--- | :--- |
| **Return Value** | Optional (`OUT` / `IN OUT` params). | **Mandatory** (`RETURN` clause). |
| **In `SELECT`** | Cannot be called inside `SELECT`. | Can be called directly inside `SELECT`. |
| **Purpose** | Business actions / DML. | Calculations returning a single result. |

### Database Triggers
Stored PL/SQL block that fires automatically on `INSERT`, `UPDATE`, or `DELETE`:
* **Timing:** `BEFORE` or `AFTER`.
* **Level:** `ROW`-level (`FOR EACH ROW`, accesses `:OLD` and `:NEW`) or `STATEMENT`-level (default).

### Indexing
Speeds up `SELECT`, `WHERE`, `JOIN`, `ORDER BY` by jumping directly to `ROWID`:
* **B-Tree Index (default):** High-cardinality columns (`emp_id`, `email`).
* **Bitmap Index:** Low-cardinality columns (`gender`, `status`).
* **Unique Index:** Auto-created on `PRIMARY KEY` / `UNIQUE`.
* **Composite Index:** Multi-column filters.
* *Trade-off:* Uses extra disk space and slightly slows `INSERT`/`UPDATE`/`DELETE`.

### Case Study: Microsoft Azure SQL *(Lecture 28)*
* **Deployment Models:**
  * *Azure SQL Database (PaaS, DB-scoped):* Cloud-native, Elastic Pools, serverless.
  * *Azure SQL Managed Instance (PaaS, Instance-scoped):* Lift-and-shift SQL Server migrations.
  * *SQL Server on Azure VMs (IaaS):* Full OS/DB control for legacy apps.
* **Service Tiers & HA Architecture:**
  * *General Purpose:* Compute–storage separation (stateless compute + Azure Premium Blob Storage).
  * *Business Critical:* Local NVMe SSD + 4-node Always On Quorum (`RPO = 0`, Read Scale-Out).
  * *Hyperscale:* 4 decoupled layers (Compute Replicas, Page Servers, Log Service, Azure Storage up to 128 TB).
* **Engine Enhancements:** **Accelerated Database Recovery (ADR)** (Persistent Version Store + in-memory `slog` for $O(1)$ rollbacks), RCSI, Intelligent Query Processing (Query Store auto-tuning).
* **BCDR & Security:** Automated PITR (7–35 days), Zone Redundancy, Active Geo-Replication/Failover Groups, Private Link, TLS 1.2+, TDE (at rest), Always Encrypted (in use), Microsoft Defender for SQL.