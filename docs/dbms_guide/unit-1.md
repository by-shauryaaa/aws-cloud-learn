# Unit 1: Introduction to Database System

## 1.1 Database System vs File System *(Lecture 1)*

> [!DEF] Data, Database, DBMS
> - **Data** — raw, unprocessed facts (e.g. a student's name, age, marks). Data becomes **information** when it is processed into something meaningful.
> - **Database** — a collection of *related* data, organised so it is easy to access, manage and update.
> - **DBMS (Database Management System)** — software that lets users **create, define, store, manipulate and manage** databases, while providing security, integrity and concurrent access. *DBMS = Database + set of programs to manage it.* Examples: MySQL, Oracle, SQL Server, PostgreSQL, IBM Db2.

### Types of data

```tiles
@cols 3
Structured :: Fixed schema, rows and columns — e.g. a MySQL student table {green}
Semi-structured :: Tags/keys give some order, no fixed schema — e.g. JSON, XML {yellow}
Unstructured :: No predefined structure — images, audio, video, PDFs {pink}
```

### Why do we need a DBMS?

Two jobs get hard as data grows: **storing** it without duplication and **retrieving** it fast. A DBMS reduces redundancy (normalization) and speeds retrieval (indexing, query optimization).

### Characteristics of a DBMS

1. Data stored in **tables** with relationships between them.
2. **Reduced redundancy** through normalization.
3. **Consistency** via constraints, transactions and concurrency control.
4. **Multi-user concurrent access**.
5. A **query language** (SQL).
6. **Security** — user accounts and permissions.
7. **Transaction support** with ACID properties.

### Advantages and disadvantages

| Advantages | Disadvantages |
|---|---|
| Programs separated from data (data independence) | Complex to design and manage |
| Minimal redundancy, so less inconsistency | Costly licences, hardware and staff |
| Easy retrieval using SQL | Needs large memory/CPU resources |
| Data sharing among many users | Needs regular administration and backups |
| Integrity via constraints | Failure of a central DB affects everyone |
| Security via access control | |
| Backup and crash recovery | |

### DBMS vs File System (most-asked comparison)

| Basis | File System | DBMS |
|---|---|---|
| Redundancy | High — same data in many files | Controlled through normalization |
| Consistency | Copies go out of sync | Maintained by constraints |
| Data access | Write a new program for each query | Any query using SQL |
| Abstraction | Exposes storage details | Hides storage details (3 levels) |
| Concurrency | Problems when two programs write the same file | Locking + transactions |
| Security | Only OS-level file permissions | User/table/column-level privileges |
| Integrity | Coded inside each application | Declared once as constraints |
| Crash recovery | Not provided | Backup, logs, recovery manager |
| Relationships | No links between files | Tables related using keys |
| Example | Notepad files, Excel sheets | MySQL, Oracle |

> [!EXAM] Writing a "differentiate" answer
> Draw a **2-column table with a "Basis" column**. For 3 marks write **5–6 rows**; for 7.5 marks write 8–10 rows plus a one-line definition of each side above the table. Always add one example row at the end.

### Database Administrator (DBA) — functions

The **DBA** is the person who has central control over the database and its programs.

1. **Schema definition** — creates the original database schema using DDL.
2. **Storage structure and access-method definition** — decides file organisation and indexes.
3. **Schema and physical-organisation modification** — alters the schema as needs change.
4. **Granting authorisation** — controls who can access what (GRANT/REVOKE).
5. **Routine maintenance** — backups, monitoring performance, managing disk space, upgrades.

> [!TIP] DBA functions
> **"S-S-M-G-R"** — Schema, Storage, Modify, Grant, Routine maintenance.


## 1.2 Database Architecture & Data Abstraction *(Lectures 2 & 3)*

### Components of a DBMS (5)

```tiles
@cols 3
Hardware :: Computer, disks, RAM, I/O channels
Software :: The DBMS itself — interprets the access language
Data :: User data + **metadata** (data about data)
Procedures :: Instructions to install, log in, back up, generate reports
Database access language :: SQL — commands to create, insert, update, delete, fetch
```

### Tier architecture (how users connect)

- **1-tier** — the user works directly on the DBMS (same machine). Used for local development.
- **2-tier** — client–server. The client application talks **directly** to the DB server through APIs like **ODBC/JDBC**. The server does query processing and transaction management.
- **3-tier** — an **application server** sits between client and DB. The client never sees the database. Used for large web apps (more secure, scalable).

{{DIAGRAM:two-tier-three-tier}}

### Data abstraction and the three-level (ANSI-SPARC) architecture

> [!DEF] Data abstraction
> Hiding the complex storage details from users and showing only what they need. It is achieved through **three levels of abstraction**.

| Level | Also called | Describes | Who uses it |
|---|---|---|---|
| **Physical / Internal** | Internal schema | **How** data is stored — files, indexes, blocks, compression | DBA, system |
| **Logical / Conceptual** | Conceptual schema | **What** data is stored and relationships between it — tables, keys, constraints | DBA, designers |
| **View / External** | External schema | **Part** of the database a user sees | End users, applications |

{{DIAGRAM:ansi-sparc}}

**Example (college database)**
- *Physical:* `Student` records stored in blocks on disk with a B-tree index on `Roll_No`.
- *Logical:* `Student(Roll_No, Name, Branch, DOB, Fee)`.
- *View:* the library sees only `(Roll_No, Name)`; accounts sees `(Roll_No, Fee)`.

Between the levels there are two **mappings** — external/conceptual and conceptual/internal. Because of these mappings we get **data independence** (topic 1.4).

> [!EXAM] "Explain three-level architecture with example" (asked last year, 3 marks)
> 1. One-line definition of data abstraction.
> 2. Draw the 3-box diagram (View → Logical → Physical, mappings in between).
> 3. One line per level saying **how / what / which part**.
> 4. The college example above.


## 1.3 Data Models, Schema & Instances *(Lecture 3)*

> [!DEF] Data model
> A collection of concepts that describes **how the logical structure of a database is modelled**: how data is connected, processed and stored.

### Types of data models

| Model | Idea | Example |
|---|---|---|
| **Hierarchical** | Tree — each child has exactly one parent (1:N) | Organisation chart, IBM IMS |
| **Network** | Graph — a child can have many parents (M:N) | IDMS |
| **Entity-Relationship (ER)** | Entities, attributes and relationships drawn as a diagram; used for **conceptual design** | ER diagram of a college |
| **Relational** | Data in **tables (relations)**; based on set theory and predicate logic (Codd, 1970) | MySQL, Oracle |
| **Object-oriented** | Data stored as objects with attributes and methods | db4o |
| **Semi-structured** | Self-describing data with tags | XML, JSON |

> [!TIP] Remember
> Hierarchical = **tree**, Network = **graph**, Relational = **table**, ER = **diagram**.

### Schema vs Instance

| Schema | Instance |
|---|---|
| **Skeleton / design** of the database | **Data** in the database at a particular moment |
| Defined once, when designing | Changes with every insert/update/delete |
| Rarely changes | Changes frequently |
| Like a variable's **type** declaration | Like the variable's current **value** |
| e.g. `Student(Roll_No, Name, Age)` | e.g. rows `(1, Rahul, 20)`, `(2, Priya, 21)` |

Schema types: **physical schema** (storage — files, indices) and **logical schema** (tables, views, constraints).


## 1.4 Data Independence & its Types *(Lecture 3)*

> [!DEF] Data independence
> The ability to **change the schema at one level without having to change the schema at the next higher level**. It keeps data separate from the programs that use it, and is made possible by the mappings of the three-level architecture.

### Two types

**1. Physical data independence** — change the **internal (physical) schema** without changing the conceptual schema. The change is absorbed by the conceptual/internal mapping.
*Examples:* moving to a new storage device or from C: to D: drive, changing file organisation, adding or modifying indexes, changing compression or hashing algorithms.

**2. Logical data independence** — change the **conceptual schema** without changing external views or application programs. The change is absorbed by the external/conceptual mapping.
*Examples:* adding/removing an attribute, splitting one table into two, merging two records into one.

### Difference

| Basis | Physical DI | Logical DI |
|---|---|---|
| Change made at | Internal level | Conceptual level |
| Protects | Conceptual schema | External views / application programs |
| Mapping that absorbs it | Conceptual ↔ Internal | External ↔ Conceptual |
| Ease | **Easy** to achieve | **Hard** to achieve |
| Example | Add an index, change the storage device | Add a column, split a table |

> [!TIP] Which is harder?
> **Logical** DI is harder, because applications depend directly on table structure. Codd's Rule 9 (logical DI) is "the most difficult rule to satisfy".

**Significance / importance of data independence:** easier and cheaper maintenance, better performance tuning (indexes can change freely), application programs don't need rewriting, improved security and standards.


## 1.5 Overall Database Structure *(Lecture 4)*

A DBMS is a set of modules. Input (schema/query/program) → compiler/processor → **Database Manager** → **Data Manager** → **Disk**.

{{DIAGRAM:dbms-structure-l4}}

### Users and their entry points

| User | Writes | Processed by |
|---|---|---|
| DBA | Schema (DDL) | **DDL compiler** → metadata in the Data Dictionary |
| Naive/casual users | Queries (SQL) | **Query processor** |
| Application programmers | Programs with embedded SQL | **DML compiler** (pre-compiler) |

### Components to explain

**A. Query processor**
1. **DDL compiler** — converts schema definitions into metadata stored in the **data dictionary**.
2. **DML compiler / pre-compiler** — extracts embedded SQL from host programs and turns it into function calls.
3. **Query evaluation**: parsing → validation (against the data dictionary) → **query optimization** (picks the cheapest plan) → code generation → execution.

**B. Database manager (storage manager)**
1. **Authorization control** — checks the user has permission.
2. **Data dictionary manager** — manages metadata access.
3. **Command processor** — coordinates execution of the plan.
4. **Integrity checker** — rejects changes that violate constraints.
5. **Query optimizer** — chooses the plan using statistics.

**C. Data manager**
1. **Transaction manager** — begin, commit and rollback; ensures ACID.
2. **Scheduler / concurrency-control manager** — orders operations of concurrent transactions.
3. **Buffer manager** — keeps frequently used pages in RAM (buffer pool).
4. **Recovery manager** — restores a consistent state after a crash (durability).
5. **File manager** — allocates disk space.

**D. Disk storage**
- **Data files** — the actual records.
- **Data dictionary** — metadata (tables, columns, types, constraints, users).
- **Indices** — fast access paths.
- **Statistical data** — used by the optimizer.

> [!EXAM] 15-mark answer plan: "Draw the overall structure of DBMS and explain its components"
> 1. Draw the layered diagram first (users at the top, disk at the bottom) — about a third of the marks.
> 2. Write headings **Query Processor / Database Manager / Data Manager / Disk Storage**, with 2–3 lines per component.
> 3. End with the flow: *query → parse → validate → optimize → execute → buffer → disk*.


## 1.6 ER Model Concepts & Notation *(Lecture 5)*

> [!DEF] ER model
> The **Entity–Relationship model** is a high-level **conceptual** data model that represents the real world as **entities**, their **attributes**, and the **relationships** among them. Its graphical form is the **ER diagram**.

### Notation (draw these in the exam)

| Symbol | Meaning |
|---|---|
| Rectangle | Strong entity set |
| Double rectangle | Weak entity set |
| Diamond | Relationship set |
| Double diamond | Identifying relationship (of a weak entity) |
| Ellipse (oval) | Attribute |
| Underlined name in an ellipse | Key attribute |
| Dashed underline | Partial key (discriminator) of a weak entity |
| Double ellipse | Multivalued attribute |
| Dashed ellipse | Derived attribute |
| Ellipse with smaller ellipses attached | Composite attribute |
| Single line | Partial participation |
| Double line | Total participation |
| Triangle labelled ISA | Generalization/specialization |

{{DIAGRAM:er-notations}}

### Entity, entity set

- **Entity** — a real-world object with an independent existence (a particular student).
- **Entity type** — the structure (Student with Roll_No, Name…). **Entity set** — all entities of that type at a moment.
- ER diagrams show entity **sets/types**, never individual rows.

### Strong vs weak entity (asked last year)

| Strong entity | Weak entity |
|---|---|
| Has its own **primary key** | No primary key of its own — only a **partial key** |
| Exists independently | Depends on an **owner (identifying)** strong entity |
| Single rectangle | Double rectangle |
| Relationship: single diamond | **Identifying relationship**: double diamond |
| Participation may be partial | Participation is always **total** (double line) |
| e.g. `Employee(Emp_ID)` | e.g. `Dependent(Name)` of an employee |

Key of a weak entity = **owner's PK + its partial key**, e.g. `(Emp_ID, Dep_Name)`.

### Types of attributes

```tiles
Simple :: Cannot be divided — e.g. Roll_No, Age {green}
Composite :: Made of sub-parts — Name → First, Last; Address → Street, City {green}
Single-valued :: One value per entity — DOB {blue}
Multivalued :: Many values — Phone_No, Email_id (double ellipse) {blue}
Stored :: Physically stored — DOB {yellow}
Derived :: Computed from others — Age from DOB (dashed ellipse) {yellow}
Key :: Uniquely identifies the entity — Roll_No (underlined) {pink}
Complex :: Composite + multivalued — several addresses {pink}
```

> [!TRAP] Composite vs multivalued
> *Composite* = **one value split into parts** (Address = street + city). *Multivalued* = **several values of the same kind** (two phone numbers). Don't mix them up.


## 1.7 Relationships, Mapping Constraints & Keys in ER *(Lecture 5)*

- **Relationship** — an association among entities, e.g. *Student enrolls in Course*.
- **Relationship set** — a set of relationships of the same type.
- A relationship can have **descriptive attributes**, e.g. `Since` on *Works_In*.

### Degree of a relationship = number of entity sets participating

| Degree | Name | Example |
|---|---|---|
| 1 | Unary / recursive | Employee *manages* Employee; Person *married to* Person |
| 2 | Binary (most common) | Student *enrolls* Course |
| 3 | Ternary | Employee *works on* Job at Branch |
| n | n-ary | n entity sets |

### Mapping cardinality (cardinality ratio) = max number of entities associated

| Type | Meaning | Example |
|---|---|---|
| **1 : 1** | One A ↔ one B | Person – Passport |
| **1 : N** | One A ↔ many B | Department – Doctors |
| **N : 1** | Many A ↔ one B | Surgeries – Surgeon |
| **M : N** | Many ↔ many | Employee – Project, Student – Course |

### Participation constraint (minimum participation)

- **Total** (double line) — **every** entity must participate. *Every loan must belong to a customer.*
- **Partial** (single line) — **some** may not participate. *Not every course has students.*

> [!TRAP] Degree vs cardinality — two different meanings
> - In the **ER model**: *degree* = number of entity sets in a relationship; *cardinality* = mapping ratio (1:1, 1:N, M:N).
> - For a **relation (table)**: *degree* = number of **columns**; *cardinality* = number of **rows**.
>
> When asked "cardinality and degree of a relation type", define the ER meaning and add the table meaning in one line.

### Keys in ER

Key attribute = attribute(s) that uniquely identify an entity. Super key, candidate key and primary key apply to entity sets the same way as to tables (full detail in Unit 2, topic 2.2).


## 1.8 Generalization, Specialization & Aggregation *(Lecture 8)*

The **Extended ER (EER)** model added these concepts to handle complex applications.

### Generalization — bottom-up

Combine **common attributes** of several lower-level entities into one **higher-level (super-class)** entity.
*Example:* `Car`, `Bus`, `Motorcycle` all have `Reg_No, Model` → generalize to **Vehicle**.

### Specialization — top-down

Split a higher-level entity into **sub-classes** based on distinguishing characteristics. Drawn with an **ISA triangle**.
*Example:* `Employee` → `Permanent` (salary) and `Contract` (hourly_rate); `Person` → `Customer`, `Employee`.

{{DIAGRAM:gen-spec}}

| Generalization | Specialization |
|---|---|
| Bottom-up | Top-down |
| Many sub-classes → one super-class | One super-class → many sub-classes |
| Emphasises **similarities** | Emphasises **differences** |
| Reduces schema size | Increases schema size |

### Inheritance

Sub-classes **inherit all attributes and relationships** of the super-class (attribute inheritance, relationship inheritance, participation inheritance).
*Tables:* each leaf gets its own attributes **plus** the inherited ones, e.g. `officer(name, street, city, salary, office_no)`.

### Aggregation

Used when we need a **relationship among relationships**. A relationship set together with its entity sets is treated as a **higher-level abstract entity**, which can then take part in another relationship.

*Example:* `Employee — works_on — Project` is one relationship. A `Manager` manages each (employee, project) work assignment. Without aggregation we would need a redundant ternary relationship. With aggregation we draw a box around `works_on` and connect it to `Manager` through `manages`.

{{DIAGRAM:aggregation-l8}}

> [!EXAM] 7.5-mark "Explain Generalization, Specialization and Aggregation with example and diagram"
> For each: **definition (2 lines) + approach (bottom-up/top-down/relationship-of-relationship) + small diagram + example**. Finish with the Gen vs Spec table — it is easy marks.


## 1.9 Reduction of ER Diagrams to Tables *(Lecture 9)*

> [!METHOD] Rules to convert an ER diagram into tables
> 1. **Strong entity** → a table; simple attributes → columns; key attribute → **primary key**.
> 2. **Composite attribute** → keep only its **component** attributes as columns (`Name` → `First_Name, Last_Name`).
> 3. **Multivalued attribute** → a **separate table** `(PK of entity, attribute)`; the PK of the new table is **both** columns.
> 4. **Derived attribute** → usually **not stored** (compute it when needed).
> 5. **Weak entity** → a table with its attributes **+ owner's PK as FK**; PK = owner PK + partial key.
> 6. **1:1 relationship** → no new table; put the PK of either side as FK in the other (prefer the side with total participation).
> 7. **1:N relationship** → no new table; put the PK of the **"1" side as FK in the "N" side** (plus relationship attributes).
> 8. **M:N relationship** → a **new table** with the PKs of both entities (as FKs) + relationship attributes; PK = both FKs together.
> 9. **n-ary relationship** → new table with the PKs of all participating entities.
> 10. **Unary relationship** → FK referring to the same table (e.g. `Manager_ID` in `Employee`).
> 11. **Specialization** → a table for each sub-class with the super-class PK (or one table per leaf with all inherited attributes).

> [!TIP] Number of tables for a binary relationship A–R–B
> **1:1 → 2 tables**, **1:N / N:1 → 2 tables** (merge R into the N side), **M:N → 3 tables**.

### Worked example — Employee with a multivalued attribute (last year's Q1 e)

{{DIAGRAM:pyq-q1e-employee}}

`Employee` has key `Emp_id`, simple `Name` and multivalued `Email_id`. A multivalued attribute needs its own table:

| EMPLOYEE |  |
|---|---|
| **Emp_id** (PK) | Name |

| EMPLOYEE_EMAIL |  |
|---|---|
| **Emp_id** (FK → Employee) | **Email_id** |

PK of `EMPLOYEE_EMAIL` = `(Emp_id, Email_id)`.

### Worked example — relationship with an attribute

`Employee(E_id, E_name)` —*Works_in (Since)*— `Department(D_id, D_name)`, M:N

- `Employee(E_id, E_name)`
- `Department(D_id, D_name)`
- `Works_in(E_id, D_id, Since)` with PK `(E_id, D_id)`

If it were **N:1** (each employee in one department): only 2 tables — `Employee(E_id, E_name, D_id, Since)`, `Department(D_id, D_name)`.


## 1.10 Use Cases: Banking System & National Hockey League *(Lecture 9 / Syllabus)*

> [!METHOD] Drawing any ER diagram in the exam ("Hospital / Library / Banking …")
> 1. **List the nouns** in the problem → entities (5–6 is enough).
> 2. For each, give a **key** (underline it) + 2–3 attributes; include at least one composite, one multivalued and one derived attribute to show you know them.
> 3. **List the verbs** → relationships; write the cardinality (1, N, M) on each line.
> 4. Use a **double line** where participation is total, and add one **weak entity** if it fits naturally (Payment of a Loan, Dependent of an Employee).
> 5. Below the diagram, write **2–3 assumptions** ("one account belongs to one branch").

### Case study 1 — Banking system

**Entities:** `Branch(Branch_Name, City, Assets)`, `Customer(Cust_ID, Name, Address, Phone*)`, `Account(Acc_No, Balance, Type)`, `Loan(Loan_No, Amount)`, `Payment(Pay_No, Date, Amount)` — **weak**, owned by Loan.

**Relationships:**
- Customer —*Depositor*— Account : **M:N**
- Customer —*Borrower*— Loan : **M:N**
- Account —*Has_Acc*— Branch : **N:1**
- Loan —*Loan_Branch*— Branch : **N:1**
- Loan —*Loan_Payment*— Payment : **1:N** (identifying)

{{DIAGRAM:er-banking}}

**Tables:** `Branch`, `Customer`, `Customer_Phone(Cust_ID, Phone)`, `Account(Acc_No, Balance, Type, Branch_Name)`, `Loan(Loan_No, Amount, Branch_Name)`, `Depositor(Cust_ID, Acc_No)`, `Borrower(Cust_ID, Loan_No)`, `Payment(Loan_No, Pay_No, Date, Amount)`.

### Case study 2 — National Hockey League (NHL)

**Requirements:** the league has many **teams**; each team has many **players** and one **coach**; each player plays for one team; two teams play **games** against each other — one is the home team and one the visitor — with a score.

**Entities:** `Team(Team_ID, Name, City)`, `Player(Player_ID, Name, Position, Skill_Level)`, `Coach(Coach_ID, Name, Experience)`, `Game(Game_ID, Date, Home_Score, Visitor_Score)`.

**Relationships:**
- Team —*Has_Player*— Player : **1:N** (every player must belong to a team → total)
- Team —*Coached_By*— Coach : **1:1**
- Team —*Home*— Game : **1:N**, and Team —*Visitor*— Game : **1:N** (two roles of the same entity)
- Optional: Player —*Plays_In (goals)*— Game : **M:N**

**Tables:**
- `Team(Team_ID, Name, City, Coach_ID)`
- `Coach(Coach_ID, Name, Experience)`
- `Player(Player_ID, Name, Position, Skill_Level, Team_ID)`
- `Game(Game_ID, Date, Home_Team_ID, Visitor_Team_ID, Home_Score, Visitor_Score)`
- `Plays_In(Player_ID, Game_ID, Goals)`

### Other ER diagrams from the question bank

**Library:** `Student(Roll_No, Name, Branch)`, `Book(ISBN, Title, Author*, Publisher)`, `Issues(Date_of_Issue, Return_Date)` M:N.

{{DIAGRAM:er-library}}

**Hospital:** `Patient(P_ID, Name, DOB, Age (derived))`, `Doctor(D_ID, Name, Specialization)`, `Room(Room_No, Type)`, `Treats` M:N, `Admitted_In` N:1, `Test` (weak, of Patient).

{{DIAGRAM:er-hospital}}

<!-- QUESTION BANK -->

# Unit 1: Question Bank

## Section A (Short Answer Questions)

### 1. What is Data independence in DBMS? `[Topic 1.4]`

**Data independence** is the ability to change the schema at one level of the database without changing the schema at the next higher level. It is achieved through the mappings between the three levels (external–conceptual–internal).

**Types:**
1. **Physical data independence** — change the internal schema (storage device, indexes, file organisation) without affecting the conceptual schema.
2. **Logical data independence** — change the conceptual schema (add/remove attributes, split tables) without affecting external views and application programs.

### 2. What is the significance of Physical Data Independence? `[Topic 1.4]`

Physical data independence lets the DBA change **how** data is stored without changing **what** the users and the logical schema see.

**Significance:**
- Storage devices, file organisation, indexes and compression can be changed to **improve performance** without rewriting the conceptual schema or programs.
- Data can be moved (e.g. C: → D: drive, or to a new disk) without affecting users.
- It reduces **maintenance cost** and makes **tuning** easy.

*Example:* adding a B-tree index on `Roll_No` speeds up searches, but the `Student` table and every query stay exactly the same.

### 3. Write the difference between Physical data independence and logical data independence. `[Topic 1.4]`

| Basis | Physical DI | Logical DI |
|---|---|---|
| Definition | Change the **internal** schema without changing the conceptual schema | Change the **conceptual** schema without changing external views/programs |
| Concerned with | Storage of data | Structure / definition of data |
| Mapping used | Conceptual–internal | External–conceptual |
| Difficulty | Easy to achieve | Difficult to achieve |
| Effect on programs | None | May need changes if not achieved |
| Example | New storage device, new index, change hashing | Add/delete an attribute, split a table |

### 4. Write the difference between the traditional file system and DBMS. `[Topic 1.1]`

| Basis | File System | DBMS |
|---|---|---|
| Redundancy | High duplication across files | Controlled by normalization |
| Consistency | Data inconsistency is common | Maintained by constraints |
| Query | New program for each requirement | Ad-hoc queries using SQL |
| Security | Only OS-level | Fine-grained user privileges |
| Concurrency | No proper control | Locking, transactions |
| Backup and recovery | Not provided | Built-in |
| Data independence | None | Physical and logical |
| Relationships | No links between files | Tables linked by keys |

### 5. Write the advantages of DBMS. `[Topic 1.1]`

1. **Controls redundancy** — data stored once and shared.
2. **Avoids inconsistency** — single copy, so no conflicting values.
3. **Data sharing** — many users and applications use the same data.
4. **Integrity** — constraints keep data valid.
5. **Security** — authorization limits access.
6. **Easy access** — ad-hoc queries using SQL.
7. **Concurrent access** — locking and transactions.
8. **Backup and recovery** after failures.
9. **Data independence** — programs isolated from storage changes.

### 6. List the four functions of DBA. `[Topic 1.1]`

The **Database Administrator (DBA)** has central control of the database. Functions:
1. **Schema definition** — designs and creates the database schema using DDL.
2. **Storage structure and access-method definition** — decides how data is stored and indexed.
3. **Granting authorization** — creates users and controls access using GRANT/REVOKE.
4. **Routine maintenance** — periodic backups, performance monitoring, disk space management, applying upgrades.

*(A fifth, if asked:* schema and physical-organisation modification.)*

### 7. Write the difference between DDL and DML. `[Topic 2.7]`

| DDL (Data Definition Language) | DML (Data Manipulation Language) |
|---|---|
| Defines/changes the **structure** (schema) | Works on the **data** inside tables |
| CREATE, ALTER, DROP, TRUNCATE, RENAME | INSERT, UPDATE, DELETE (+ SELECT) |
| Auto-committed — cannot be rolled back (in Oracle) | Can be rolled back before COMMIT |
| Affects the whole table/object | Affects rows |
| No WHERE clause | WHERE clause filters rows |
| e.g. `CREATE TABLE Student(...)` | e.g. `INSERT INTO Student VALUES(...)` |

### 8. What are different Integrity Constraints? `[Topic 2.3]`

**Integrity constraints** are rules applied to the database schema so that only valid, consistent data is stored. They are checked on every insert, update and delete; a violating operation is rejected.

1. **Domain constraint** — value must belong to the attribute's domain (data type, NOT NULL, CHECK, DEFAULT). e.g. `Age INT CHECK (Age >= 18)`.
2. **Key constraint** — key values must be unique (PRIMARY KEY, UNIQUE).
3. **Entity integrity** — the primary key can **never be NULL**.
4. **Referential integrity** — a foreign key must match an existing primary key in the parent table, or be NULL.

### 9. Differentiate the cardinality and degree of the relationship. `[Topic 1.7]`

| Degree of a relationship | Cardinality of a relationship |
|---|---|
| **Number of entity sets** participating in the relationship | **Maximum number of entities** of one set that can be associated with an entity of the other set |
| Types: unary (1), binary (2), ternary (3), n-ary | Types: 1:1, 1:N, N:1, M:N |
| e.g. *Student enrolls Course* → degree 2 | e.g. Employee–Project → M:N |

*For a relation (table):* degree = number of attributes (columns); cardinality = number of tuples (rows).

### 10. Write the difference between truncate and delete, grant and revoke. `[Topic 2.7]`

**TRUNCATE vs DELETE**

| DELETE | TRUNCATE |
|---|---|
| DML command | DDL command |
| Removes selected rows using **WHERE** (or all) | Removes **all** rows; no WHERE |
| Can be rolled back | Cannot be rolled back (auto-commit) |
| Slower — logs each row, fires triggers | Faster — deallocates pages |
| `DELETE FROM Student WHERE Age < 18;` | `TRUNCATE TABLE Student;` |

**GRANT vs REVOKE** (both DCL)

| GRANT | REVOKE |
|---|---|
| **Gives** privileges to a user | **Takes back** privileges given earlier |
| `GRANT SELECT, INSERT ON Student TO user1;` | `REVOKE INSERT ON Student FROM user1;` |

### 11. Write the difference between rollback and commit. `[Topic 2.7]`

| COMMIT | ROLLBACK |
|---|---|
| **Saves** all changes of the current transaction permanently | **Undoes** all uncommitted changes of the current transaction |
| After commit, changes cannot be undone | Restores the last committed (or SAVEPOINT) state |
| Ends the transaction successfully | Ends the transaction by aborting it |
| Ensures **durability** | Ensures **atomicity** |
| `COMMIT;` | `ROLLBACK;` or `ROLLBACK TO S1;` |

### 12. Write the difference between delete and drop. `[Topic 2.7]`

| DELETE | DROP |
|---|---|
| DML | DDL |
| Removes **rows** (data) only | Removes the **whole table** — data, structure, indexes, constraints |
| Table structure remains | Table no longer exists |
| Can use WHERE | No WHERE |
| Can be rolled back | Cannot be rolled back |
| `DELETE FROM Student;` | `DROP TABLE Student;` |

### 13. What are the different types of attributes and their symbols in ER Diagram? `[Topic 1.6]`

| Attribute | Meaning | Symbol | Example |
|---|---|---|---|
| Simple | Cannot be divided | Ellipse | Age |
| Composite | Divided into sub-parts | Ellipse joined to smaller ellipses | Name → First, Last |
| Single-valued | One value | Ellipse | DOB |
| Multivalued | Many values | **Double ellipse** | Phone_No |
| Derived | Computed from another attribute | **Dashed ellipse** | Age (from DOB) |
| Key | Uniquely identifies | Ellipse with **underlined** name | Roll_No |
| Partial key | Identifies a weak entity within its owner | Dashed underline | Dependent_Name |

### 14. What are the different types of entities in ER Model? `[Topic 1.6]`

1. **Strong entity** — has its own primary key; exists independently. Symbol: rectangle. e.g. `Employee(Emp_ID)`.
2. **Weak entity** — has no primary key of its own, only a partial key; depends on an owner strong entity through an identifying relationship. Symbol: **double rectangle** (identifying relationship: double diamond). e.g. `Dependent` of Employee.

Also: **entity type** (the structure/schema) and **entity set** (collection of all entities of that type at a point in time).

### 15. Describe the criteria when entities are called weak and strong. `[Topic 1.6]`

An entity set is **strong** when:
- it has a **key attribute (primary key)** that uniquely identifies every entity, and
- its existence **does not depend** on another entity.

An entity set is **weak** when:
- it **does not have sufficient attributes to form a primary key** (it only has a partial key/discriminator),
- its existence depends on an **owner/identifying strong entity**,
- it is linked through an **identifying relationship** (double diamond) with **total participation**.

Its key = owner's PK + partial key. *Example:* `Payment(Pay_No)` of a `Loan` — Payment no. 1 exists for many loans, so `(Loan_No, Pay_No)` is the key.

## Section B (Long Answer Questions)

### 1. What is ER Diagram? Explain different Components of an ER Diagram with their Notation. Also make an ER Diagram for Employee Project Management System. `[Topic 1.6 / 1.10]`

**ER diagram:** a graphical representation of the ER model showing **entities, attributes and relationships** of a database. It is used for **conceptual design** and can be converted directly into tables.

**Components with notation:**
1. **Entity** — real-world object. *Strong:* rectangle; *weak:* double rectangle.
2. **Attribute** — property of an entity. Ellipse; key: underlined; multivalued: double ellipse; derived: dashed ellipse; composite: ellipse with sub-ellipses.
3. **Relationship** — association among entities. Diamond; identifying relationship: double diamond.
4. **Cardinality** — 1:1, 1:N, M:N written on the lines.
5. **Participation** — total: double line; partial: single line.

{{DIAGRAM:er-notations}}

**ER diagram — Employee Project Management System**

*Assumptions:* each employee belongs to one department; a department controls many projects; an employee works on many projects and a project has many employees (with hours); each department is managed by one employee.

- `Department(Dept_No, D_Name, Location)`
- `Employee(Emp_ID, Name{First, Last}, Phone*, DOB, Age (derived), Salary)`
- `Project(Proj_ID, P_Name, Budget)`
- `Dependent(Dep_Name, Relation)` — weak, owned by Employee
- *Belongs_To:* Employee N : 1 Department
- *Manages:* Employee 1 : 1 Department
- *Controls:* Department 1 : N Project
- *Works_On (Hours):* Employee M : N Project

{{DIAGRAM:er-employee-project}}

### 2. Draw ER Diagram for the Hospital management System, Banking System, Library Information System etc. `[Topic 1.10]`

> [!METHOD] Method
> Entities from nouns → keys + attributes → relationships from verbs with cardinality → total participation and a weak entity → state assumptions.

**(a) Banking system** — Customer, Account, Branch, Loan, Payment (weak). Depositor (M:N), Borrower (M:N), Has_Acc (N:1), Loan_Branch (N:1), Loan_Payment (identifying, 1:N).

{{DIAGRAM:er-banking}}

**(b) Hospital management** — Patient(P_ID, Name, DOB, Age-derived, Phone*), Doctor(D_ID, Name, Specialization), Room(Room_No, Type), Test (weak). Treats: Doctor M:N Patient; Admitted_In: Patient N:1 Room; Undergoes: Patient 1:N Test.

{{DIAGRAM:er-hospital}}

**(c) Library information system** — Student(Roll_No, Name, Branch), Book(ISBN, Title, Author*, Publisher). Issues (Date_of_Issue, Return_Date): Student M:N Book. Optional: Publisher entity, Book N:1 Publisher.

{{DIAGRAM:er-library}}

### 3. Write the rules to convert ER model to relation model. `[Topic 1.9]`

1. **Strong entity set** → table; attributes → columns; key → primary key.
2. **Composite attribute** → only the component attributes become columns.
3. **Multivalued attribute** → new table (entity PK, attribute); PK = both.
4. **Derived attribute** → not stored.
5. **Weak entity set** → table with its attributes + owner's PK (FK); PK = owner PK + partial key.
6. **1:1 relationship** → add the PK of one side as FK in the other (prefer the total-participation side).
7. **1:N relationship** → add the PK of the 1-side as FK in the N-side table, with any relationship attributes.
8. **M:N relationship** → new table with both PKs (as FKs) + relationship attributes; PK = combination.
9. **n-ary relationship** → new table with the PKs of all entities.
10. **Unary (recursive)** → self-referencing FK.
11. **Generalization/specialization** → super-class table + one table per sub-class containing the super-class PK.

*Example:* Employee(E_id, E_name) M:N Department via Works_in(Since) → `Employee(E_id, E_name)`, `Department(D_id, D_name)`, `Works_in(E_id, D_id, Since)`.

### 4 & 5. What are the different types of Data Models in DBMS? Explain them. `[Topic 1.3]`

A **data model** is a set of concepts used to describe the structure of a database — the data, the relationships, and the constraints.

1. **Hierarchical model** — data in a **tree**; each child has exactly one parent (1:N). Fast for one-to-many data but cannot represent M:N easily. *e.g. IBM IMS, a company organisation chart.*
2. **Network model** — data as a **graph** of records and links; a child can have many parents, so M:N is possible. Complex to design. *e.g. IDMS.*
3. **Entity–Relationship model** — real world as entities, attributes and relationships, drawn as an ER diagram. Used for **conceptual design**.
4. **Relational model** — data in **tables (relations)** of rows and columns; relationships via keys; based on set theory (E.F. Codd, 1970). Most popular. *e.g. MySQL, Oracle.*
5. **Object-oriented model** — data and methods stored together as objects; supports inheritance.
6. **Semi-structured model** — self-describing data with tags; no fixed schema. *e.g. XML, JSON.*

*(Draw one small sketch each: tree, graph, ER boxes, table.)*

### 6. Differentiate a traditional file system and a database management system. `[Topic 1.1]`

**File system:** data stored in separate files managed by the OS, with application programs written to read/write each file.
**DBMS:** software that stores related data centrally and provides controlled access through a query language.

| Basis | File System | DBMS |
|---|---|---|
| Data redundancy | High | Minimal (normalization) |
| Data inconsistency | Common | Avoided |
| Data access | Program for each task | SQL ad-hoc queries |
| Data isolation | Data scattered in many formats | Integrated |
| Integrity | Hard-coded in programs | Declared as constraints |
| Atomicity | Not guaranteed | Transactions (ACID) |
| Concurrency | Anomalies possible | Locking/scheduling |
| Security | OS file permissions | Users, roles, privileges |
| Backup/recovery | Manual | Automatic |
| Data independence | No | Yes |
| Cost | Cheap | Costly |
| Suitable for | Small, simple data | Large, shared data |

*Example:* a college keeping fee and exam data in separate Excel files (file system) vs one MySQL database shared by all departments (DBMS).

### 7. What is Data Abstraction? How the Data Abstraction is achieved in DBMS? `[Topic 1.2]`

**Data abstraction** is hiding the irrelevant, complex details of how data is stored and showing users only what they need.

It is achieved using the **three-level architecture**:

{{DIAGRAM:ansi-sparc}}

1. **Physical (internal) level** — lowest level; **how** data is stored (files, blocks, indexes, compression).
2. **Logical (conceptual) level** — **what** data is stored and the relationships (tables, attributes, constraints). Used by the DBA.
3. **View (external) level** — highest level; shows only a **part** of the database to each user group, hiding the rest (also gives security).

**Mappings** (external/conceptual and conceptual/internal) connect the levels and provide **logical and physical data independence**.

*Example:* `Student(Roll_No, Name, Fee, Marks)` is the logical level; on disk it is blocks with a B-tree index (physical); the accounts office views only `(Roll_No, Fee)` (view).

### 8. Explain the following with example: (i) Generalization (ii) Specialization (iii) Aggregation `[Topic 1.8]`

**(i) Generalization** — a **bottom-up** process that combines the common attributes of two or more lower-level entities into a single higher-level entity (super-class).
*Example:* `Car(Reg_No, Model, Seats)` and `Bus(Reg_No, Model, Capacity)` → super-class `Vehicle(Reg_No, Model)`.

**(ii) Specialization** — a **top-down** process that divides a higher-level entity into lower-level sub-classes based on distinguishing features, drawn with an **ISA** triangle. Sub-classes **inherit** the super-class attributes.
*Example:* `Employee(Emp_ID, Name)` → `Permanent(Salary)`, `Contract(Hourly_Rate)`.

{{DIAGRAM:gen-spec}}

**(iii) Aggregation** — an abstraction in which a **relationship together with its entities is treated as a higher-level entity**, so it can take part in another relationship (a relationship among relationships).
*Example:* `Employee —works_on— Project`; a `Manager` manages each work assignment → box around works_on and relate it to Manager via `manages`. This avoids a redundant ternary relationship.

{{DIAGRAM:aggregation-l8}}

| Generalization | Specialization |
|---|---|
| Bottom-up | Top-down |
| Highlights similarities | Highlights differences |
| Sub-classes → super-class | Super-class → sub-classes |

### 9. Draw the overall structure of DBMS and explain its various components. `[Topic 1.5]`

{{DIAGRAM:dbms-structure-l4}}

**1. Users:** naive users (use application interfaces), application programmers (write programs with embedded SQL), sophisticated users (write queries), DBA (writes the schema).

**2. Query processor**
- **DDL compiler** — processes schema definitions and stores the metadata in the data dictionary.
- **DML compiler / pre-compiler** — converts embedded DML into procedure calls in the host language.
- **Query evaluation engine** — parses and validates the query, **optimizes** it (chooses the cheapest plan) and executes it.

**3. Database (storage) manager**
- **Authorization and integrity manager** — checks permissions and constraints.
- **Transaction manager** — ensures ACID; commit/rollback.
- **Concurrency-control manager (scheduler)** — orders concurrent operations.
- **Buffer manager** — moves pages between disk and main memory (buffer pool).
- **File manager** — allocates disk space and data structures.
- **Recovery manager** — restores a consistent state after failures.

**4. Disk storage**
- **Data files** — the database itself.
- **Data dictionary** — metadata: schema, constraints, users.
- **Indices** — fast access paths.
- **Statistical data** — used by the optimizer.

*Flow:* query → parser → optimizer → execution → buffer manager → disk → result.

### 10. Which relational algebra operations require the participating tables to be union compatible? Give the Reason in detail. `[Topic 2.4]`

**Union (∪), Intersection (∩) and Set Difference (−)** require union compatibility.

Two relations $R$ and $S$ are **union compatible** if:
1. They have the **same degree** (same number of attributes), and
2. The **domains of corresponding attributes are the same** (i-th attribute of R and S have compatible types).

**Reason:** these operations compare **whole tuples** of R and S and put them into a single result relation. The result must be a valid relation with one schema, so every tuple must have the same number of columns of the same types. A tuple `(101, 'Rahul')` cannot be compared with or placed next to `(85.5)`.

*Example:* `CSE_Students(Roll, Name)` and `ECE_Students(Roll, Name)` are union compatible:
$$\pi_{Name}(CSE) \cup \pi_{Name}(ECE)$$
But `Student(Roll, Name)` ∪ `Course(C_ID, Title, Credits)` is invalid (degree 2 vs 3).

*Not required for:* Cartesian product, join, select, project (division needs S's attributes to be a subset of R's).

### PYQ Q1(a). Differentiate between traditional file system and DBMS. *(3 marks)* `[Topic 1.1]`

| Basis | File System | DBMS |
|---|---|---|
| Redundancy | High | Controlled |
| Consistency | Not ensured | Ensured by constraints |
| Access | Separate program for each query | SQL queries |
| Security | OS-level only | User-level privileges |
| Concurrency | Not handled | Locking and transactions |
| Recovery | No | Backup and recovery |

### PYQ Q1(b). Differentiate between a weak and a strong entity set with example. *(3 marks)* `[Topic 1.6]`

| Strong entity set | Weak entity set |
|---|---|
| Has a primary key | Has only a partial key |
| Independent existence | Depends on an owner entity |
| Rectangle | Double rectangle |
| Single diamond relationship | Identifying relationship — double diamond |
| Partial or total participation | Always total participation |

*Example:* `Loan(Loan_No, Amount)` is strong; `Payment(Pay_No, Date)` is weak — its key is `(Loan_No, Pay_No)`.

### PYQ Q1(c). Differentiate between physical and logical data independence with suitable example. *(3 marks)* `[Topic 1.4]`

| Physical DI | Logical DI |
|---|---|
| Change internal schema without changing conceptual schema | Change conceptual schema without changing external views/programs |
| Easy to achieve | Hard to achieve |
| Uses conceptual–internal mapping | Uses external–conceptual mapping |
| *e.g.* add an index on `Roll_No`; move DB to a new disk | *e.g.* add column `Email` to `Student`; split a table into two |

### PYQ Q1(d). Explain three level architecture with suitable example. *(3 marks)* `[Topic 1.2]`

The three-level (ANSI-SPARC) architecture separates the user's view from physical storage:
1. **External/View level** — what each user sees (e.g. library sees `Roll_No, Name`).
2. **Conceptual/Logical level** — what data is stored: `Student(Roll_No, Name, Fee, Marks)`.
3. **Internal/Physical level** — how it is stored: files, blocks, B-tree index on `Roll_No`.

Mappings between levels give logical and physical data independence. *(Draw the 3-level diagram.)*

{{DIAGRAM:ansi-sparc}}

### PYQ Q1(e). Convert the ER diagram (Employee: Emp_id key, Name, Email_id multivalued) into tables. *(3 marks)* `[Topic 1.9]`

{{DIAGRAM:pyq-q1e-employee}}

The multivalued attribute `Email_id` cannot be stored in one column (1NF), so it gets its own table.

**EMPLOYEE**(__Emp_id__, Name)

**EMPLOYEE_EMAIL**(__Emp_id__, __Email_id__) — Emp_id is FK → EMPLOYEE.

| Emp_id | Name |
|---|---|
| E1 | Rahul |

| Emp_id | Email_id |
|---|---|
| E1 | rahul@gmail.com |
| E1 | rahul@kiet.edu |

### PYQ Q2(b). Explain the terms Generalization, Specialization and Aggregation with suitable example and diagram. *(7.5 marks)* `[Topic 1.8]`

See Long Q8 above — write: definitions, bottom-up / top-down, ISA diagram for Vehicle → Car/Bus, aggregation diagram (works_on box + Manager), and the Gen vs Spec table.

### PYQ Q2(c). Explain: Derived attribute, Multivalued attribute, cardinality of a relation type, degree of a relation type, composite attribute. *(7.5 marks)* `[Topic 1.6 / 1.7]`

1. **Derived attribute** — value is computed from other attributes, not stored. Dashed ellipse. *e.g. Age derived from DOB.*
2. **Multivalued attribute** — can hold more than one value for one entity. Double ellipse. *e.g. Phone_No, Email_id.* In tables it becomes a separate relation.
3. **Cardinality of a relationship type** — the maximum number of relationship instances an entity can participate in: **1:1** (Person–Passport), **1:N** (Department–Employee), **N:1**, **M:N** (Student–Course).
4. **Degree of a relationship type** — number of entity types participating: **unary** (Employee manages Employee), **binary** (Student enrolls Course), **ternary** (Employee–Job–Branch), n-ary.
5. **Composite attribute** — made of smaller sub-attributes. Ellipse connected to sub-ellipses. *e.g. Name → First_Name, Last_Name; Address → Street, City, PIN.*

*(Draw a Student entity showing all five on one diagram — that earns the "diagram" marks quickly.)*
