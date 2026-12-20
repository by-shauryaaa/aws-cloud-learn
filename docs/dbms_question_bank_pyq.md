# Database Systems — Solved Question Bank & Previous Year Question Paper

---

# Unit 1: Introduction to Database System

## Section A (Short Answer Questions)

### 1. What is Data Independence in DBMS? `[Topic 1.3]`
* **Definition:** Data independence is the ability to modify the schema at one level of the database system without having to change the schema at the next higher level.
* **Purpose:** Insulates applications and user views from changes in physical storage or logical structure.
* **Types:** Physical Data Independence and Logical Data Independence.

### 2. What is the significance of Physical Data Independence? `[Topic 1.3]`
* Allows Database Administrators (DBAs) to optimize storage and performance (e.g., adding indexes, switching from HDD to SSD, changing hashing/file organization) **without rewriting application programs** or altering the conceptual schema.
* Reduces maintenance cost and improves system flexibility.

### 3. Write the difference between Physical Data Independence and Logical Data Independence. `[Topic 1.3]`

| Feature | Physical Data Independence | Logical Data Independence |
| :--- | :--- | :--- |
| **Level Modified** | Internal (Physical) schema. | Conceptual (Logical) schema. |
| **Level Protected** | Conceptual schema. | External (View) schema & applications. |
| **Examples** | Adding/removing indexes, changing storage devices, compression. | Adding/deleting attributes, splitting or merging tables. |
| **Ease of Achieving** | Easier to achieve. | Harder to achieve (apps depend heavily on logical structure). |

### 4. Write the difference between the traditional file system and DBMS. `[Topic 1.1]`

| Feature | Traditional File System | DBMS |
| :--- | :--- | :--- |
| **Data Redundancy** | High (data duplicated across files). | Low (centralized storage). |
| **Consistency** | Poor (inconsistent updates possible). | High (updates propagate consistently). |
| **Querying / Access** | Requires custom application code. | Standard query language (SQL). |
| **Concurrency Control** | Poor / manual. | Built-in (locks & transactions). |
| **Security** | Basic OS file permissions. | Fine-grained roles & privileges. |
| **Backup & Recovery** | Manual and error-prone. | Automated via logs & checkpoints. |

### 5. Write the advantages of DBMS. `[Topic 1.1]`
* Controls data redundancy and ensures consistency.
* Enables easy multi-user data sharing via SQL.
* Enforces integrity constraints automatically.
* Provides strong security and authorization.
* Supports safe concurrent access.
* Offers automated backup, crash recovery, and data abstraction.

### 6. List the four functions of DBA. `[Topic 1.2]`
1. **Schema Definition:** Designs and creates the database schema using DDL.
2. **Storage Structure & Access Methods:** Decides physical storage and indexing strategies.
3. **Granting Authorization:** Manages user accounts, roles, and privileges (`GRANT`/`REVOKE`).
4. **Routine Maintenance:** Performs regular backups, monitors performance, tunes queries, and manages recovery.

### 7. Write the difference between DDL and DML. `[Topic 2.5]`

| Feature | DDL (Data Definition Language) | DML (Data Manipulation Language) |
| :--- | :--- | :--- |
| **Purpose** | Defines/modifies database **structure**. | Manipulates **data** inside tables. |
| **Operates On** | Schema / tables / views. | Rows / tuples. |
| **Commands** | `CREATE`, `ALTER`, `DROP`, `TRUNCATE`. | `SELECT`, `INSERT`, `UPDATE`, `DELETE`. |
| **Rollback** | Generally cannot be rolled back. | Can be rolled back (before `COMMIT`). |

### 8. What are different Integrity Constraints? `[Topic 2.2]`
1. **Domain Constraint:** Ensures values belong to the valid data type, format, and range.
2. **Key Constraint:** Ensures Primary Key values are unique across all rows.
3. **Entity Integrity Constraint:** Ensures no part of a Primary Key is `NULL`.
4. **Referential Integrity Constraint:** Ensures a Foreign Key value matches an existing Primary Key in the parent table or is `NULL`.

### 9. Differentiate the cardinality and degree of the relationship. `[Topic 2.1 / 1.5]`

| Feature | Degree | Cardinality |
| :--- | :--- | :--- |
| **In a Table (Relation)** | Number of **columns (attributes)**. | Number of **rows (tuples)**. |
| **In an ER Relationship** | Number of participating **entity sets** (unary, binary, ternary). | Maximum number of entity instances linked (1:1, 1:N, N:1, M:N). |

### 10. Write the difference between truncate and delete, grant and revoke. `[Topic 2.5]`

**`TRUNCATE` vs `DELETE`:**
* `DELETE` is **DML**; removes specific rows (supports `WHERE`), logs each row deletion, and can be rolled back.
* `TRUNCATE` is **DDL**; removes **all** rows at once (no `WHERE`), keeps table structure, is faster, and usually cannot be rolled back.

**`GRANT` vs `REVOKE`:**
* `GRANT` gives specific privileges (`SELECT`, `INSERT`, etc.) to a user/role.
* `REVOKE` takes back previously granted privileges from a user/role.

### 11. Write the difference between rollback and commit. `[Topic 2.5]`
* **`COMMIT`:** Permanently saves all changes made by the current transaction to the database.
* **`ROLLBACK`:** Undoes all uncommitted changes made since the last `COMMIT` or `SAVEPOINT`, restoring the database to its previous consistent state.

### 12. Write the difference between delete and drop. `[Topic 2.5]`

| Feature | `DELETE` | `DROP` |
| :--- | :--- | :--- |
| **Category** | DML | DDL |
| **What it removes** | Specific or all **rows** (data only). | Both **data and the entire table structure**. |
| **`WHERE` clause** | Supported. | Not supported. |
| **Rollback** | Can be rolled back. | Permanently deleted (cannot be rolled back). |

### 13. What are the different types of attributes and their symbols in ER Diagram? `[Topic 1.4]`
* **Simple (Atomic) Attribute:** Single oval — `( Age )`.
* **Key Attribute:** Oval with underlined text — `( _RollNo_ )`.
* **Composite Attribute:** Oval connected to sub-ovals — `( Name )` → `( FName )`, `( LName )`.
* **Multivalued Attribute:** Double oval — `(( Phone_No ))`.
* **Derived Attribute:** Dashed oval — `( - - Age - - )`.

### 14. What are the different types of entities in ER Model? `[Topic 1.4]`
1. **Strong Entity:** Has its own primary key and exists independently (single rectangle).
2. **Weak Entity:** Lacks a sufficient primary key and depends on an owner strong entity (double rectangle).

### 15. Describe the criteria when entities are called weak and strong. `[Topic 1.4]`
* An entity is **Strong** if its attributes alone can form a **Primary Key** that uniquely identifies every instance.
* An entity is **Weak** if it **cannot** be uniquely identified by its own attributes alone and requires the **Primary Key of an owner strong entity** combined with its own **Partial Key (Discriminator)**, along with total participation in an identifying relationship.

---

## Section B (Long Answer Questions)

### 1. What is ER Diagram? Explain different Components of an ER Diagram with their Notation. Also make an ER Diagram for Employee Project Management System. `[Topic 1.4 / 1.7]`
* **Definition:** An Entity-Relationship (ER) diagram is a high-level conceptual visual representation of database entities, their attributes, and the relationships among them.
* **Components & Notations:**
  * **Entity:** Single rectangle `[ Entity ]`
  * **Weak Entity:** Double rectangle `[[ Weak Entity ]]`
  * **Relationship:** Single diamond `< Works_On >`
  * **Identifying Relationship:** Double diamond `<< Has >>`
  * **Attribute / Key / Multivalued / Derived:** Oval, underlined oval, double oval, dashed oval.
  * **Lines:** Single line (partial participation), Double line (total participation).

**ER Diagram — Employee Project Management System:**
```
(_Emp_ID_)   (Name)   (Salary)               (_Dept_ID_)  (DName)
     \         |         /                        \          /
      +--------+--------+                          +--------+
               |                                        |
          [ Employee ] ===(N)=== <Belongs_To> ---(1)--- [ Department ]
               |                                        |
              (M)                                      (1)
               |                                        |
          < Works_On >  --- (Hours)                < Controls >
               |                                        |
              (N)                                      (N)
               |                                        |
          [ Project ]  ---------------------------------+
               |
        +------+------+
        |             |
   (_Proj_ID_)     (PName)
```

### 2. Draw ER Diagram for the Hospital management System, Banking System, Library Information System etc. `[Topic 1.7]`

**Banking System ER Diagram:**
```
(_Branch_Name_) (City)             (_Acc_No_) (Balance)
       \          /                     \         /
       [ Branch ]                       [ Account ]
        /      \                             |
   <Has_Acc>  <Has_Loan>                <Depositor> (M:N)
       |          |                          |
   [Account]   [ Loan ] --- <Borrower> --- [ Customer ] --- (_Cust_ID_), (Name), (Addr)
                  |
              <<Loan_Pay>>
                  |
             [[ Payment ]] --- (_Pay_No_ dashed), (Amount), (Date)
```

**Hospital Management System ER Diagram:**
```
(_Pat_ID_) (PName) (Age)          (_Doc_ID_) (DName) (Spec)
     \       |      /                  \       |      /
      [  Patient  ] ---(M)--- <Treats> ---(N)--- [ Doctor ]
            |
       <Admitted_In>
            |
        [ Room ] --- (_Room_No_), (Type)
```

**Library Information System ER Diagram:**
```
(_RollNo_) (SName) (Branch)          (_ISBN_) (Title) (Author)
     \        |       /                  \       |       /
      [   Student   ] ---(M)--- <Issues> ---(N)--- [ Book ]
                                   |
                            (Date_of_Issue)
```

### 3. Write the rules to convert ER model to relation model. `[Topic 1.7]`
1. **Strong Entity:** Create a table with all simple attributes (flatten composite attributes). Entity's key becomes the Primary Key.
2. **Weak Entity:** Create a table with all weak entity attributes + owner's Primary Key (as Foreign Key). `PK = (Owner PK + Partial Key)`.
3. **Multivalued Attribute:** Create a separate table `(Owner PK, Multivalued_Attribute)` with both columns forming the composite PK.
4. **Derived Attribute:** Do **not** store as a column; compute dynamically.
5. **Binary Relationships:**
   * **M:N:** Create a new table containing both entities' PKs + relationship attributes. `PK = (PK1, PK2)`.
   * **1:N or N:1:** Add the **1-side's PK** as a Foreign Key inside the **N-side's table** (+ relationship attributes).
   * **1:1:** Add the PK of one table as a Foreign Key in the other (prefer total-participation side). If both are total, merge into one table.

### 4 & 5. What are the different types of Data Models in DBMS? Explain them. `[Topic 1.3]`
1. **Relational Model:** Data organized into tables (relations) with rows (tuples) and columns (attributes). Most widely used (e.g., MySQL, Oracle, PostgreSQL).
2. **Entity-Relationship (ER) Model:** High-level conceptual model using entities, attributes, and relationships for database design.
3. **Hierarchical Model:** Tree-like parent-child structure (supports 1:N relationships only).
4. **Network Model:** Graph structure allowing records to have multiple parents (supports M:N relationships).
5. **Object-Oriented / NoSQL Models:** Stores data as objects, documents (JSON), key-value pairs, or graphs for semi-structured/unstructured data.

### 6. Differentiate a traditional file system and a database management system. `[Topic 1.1]`
*(Same comparison table as Section A Q4, expanded with examples:)*
* **Redundancy & Inconsistency:** File system duplicates student addresses across Fees and Library files; DBMS stores it once in `Student`.
* **Data Access:** File system needs a new C/Java program per report; DBMS uses declarative SQL.
* **Concurrency & Atomicity:** File system risks partial updates on crashes; DBMS enforces ACID transactions.
* **Security & Integrity:** File system relies on OS permissions and app code; DBMS enforces constraints and role-based access centrally.
* **Backup & Recovery:** File system requires manual copies; DBMS provides automated logs, checkpoints, and rollback.

### 7. What is Data Abstraction? How the Data Abstraction is achieved in DBMS? `[Topic 1.2]`
* **Definition:** Data abstraction is hiding complex physical storage details from users so they interact only with a simplified, relevant view of the data.
* **Achieved via the Three-Level (ANSI-SPARC) Architecture:**
  1. **Physical (Internal) Level:** Describes *how* data is stored (files, indexes, blocks, compression).
  2. **Logical (Conceptual) Level:** Describes *what* data is stored and relationships among data (tables, columns, constraints).
  3. **View (External) Level:** Shows only the subset of data needed by specific users (improves security and ease of use).

### 8. Explain the following with example: (i) Generalization (ii) Specialization (iii) Aggregation `[Topic 1.6]`
* **(i) Generalization (Bottom-Up):** Combines two or more lower-level entities with shared attributes into a higher-level superclass.
  * *Example:* `Car` and `Truck` generalized into `Vehicle`.
* **(ii) Specialization (Top-Down):** Splits a higher-level entity into distinct lower-level subclasses based on unique attributes.
  * *Example:* `Employee` specialized into `Manager`, `Engineer`, and `Clerk`.
* **(iii) Aggregation:** Treats a relationship set (and its participating entities) as a higher-level abstract entity so another relationship can connect to it.
  * *Example:* Wrapping `Employee — <Works_On> — Project` inside a box, and connecting it via `<Managed_By>` to `Manager`.

### 9. Draw the overall structure of DBMS and explain its various components. `[Topic 1.2]`

```
  Naive Users  App Programmers  Sophisticated Users   DBA
       |              |                 |              |
       v              v                 v              v
  [ App UI ]  [ DML Precomp ]   [ Query Tools ]  [ Admin Tools ]
       +--------------+-----------------+--------------+
                              |
                              v
+------------------------------------------------------------------+
|                        QUERY PROCESSOR                           |
|   DDL Interpreter  |  DML Compiler  |  Query Evaluation Engine   |
+------------------------------------------------------------------+
                              |
                              v
+------------------------------------------------------------------+
|                        STORAGE MANAGER                           |
| Auth & Integrity Mgr | Transaction Mgr | File Mgr | Buffer Mgr   |
+------------------------------------------------------------------+
                              |
                              v
+------------------------------------------------------------------+
|                         DISK STORAGE                             |
|    Data Files  |  Data Dictionary  |  Indices  |  Stats Data     |
+------------------------------------------------------------------+
```
* **Query Processor:** `DDL Interpreter` stores schema metadata; `DML Compiler` translates/optimizes queries; `Query Evaluation Engine` runs the execution plan.
* **Storage Manager:** `Authorization & Integrity Mgr` checks permissions & constraints; `Transaction Mgr` ensures ACID; `File Mgr` handles disk allocation; `Buffer Mgr` caches disk blocks in RAM.
* **Disk Storage:** `Data Files` hold records; `Data Dictionary` stores metadata; `Indices` speed lookups; `Statistical Data` aids query optimization.

### 10. Which relational algebra operations require the participating tables to be union compatible? Give the Reason in detail. `[Topic 2.3]`
* **Operations requiring Union Compatibility:**
  1. **Union ($R \cup S$)**
  2. **Intersection ($R \cap S$)**
  3. **Set Difference ($R - S$)**
* **Reason:** These are binary set operations that combine or compare **entire tuples row-by-row** into a single result table. Therefore, both relations must have:
  1. The **same degree** (equal number of columns), AND
  2. **Matching domains** for each corresponding column pair (e.g., comparing `RollNo` with `Name` or merging a 3-column row with a 4-column row is meaningless and violates relational schema structure).

---

# Unit 2: Relational Data Model

## Section A (Short Answer Questions)

### 1. Explain different Features of SQL. `[Topic 2.5]`
* **Declarative (Non-procedural):** Specify *what* data you want, not *how* to fetch it.
* **Standardized & Portable:** ANSI/ISO standard supported across DBMSs (MySQL, Oracle, PostgreSQL, SQL Server).
* **Complete Language:** Includes DDL, DML, DCL, and TCL.
* **Built-in Security & Integrity:** Supports views, roles, primary/foreign keys, and triggers.

### 2. What is a CLAUSE in terms of SQL? `[Topic 2.5 / 2.6]`
* A **clause** is a built-in component/keyword in an SQL statement that modifies, filters, groups, or sorts the query result.
* *Examples:* `WHERE` (filter rows), `GROUP BY` (group rows), `HAVING` (filter groups), `ORDER BY` (sort output).

### 3. Write the different types of SQL Commands like DDL, DML and DCL. `[Topic 2.5]`
* **DDL (Data Definition Language):** `CREATE`, `ALTER`, `DROP`, `TRUNCATE`, `RENAME`.
* **DML (Data Manipulation Language):** `SELECT`, `INSERT`, `UPDATE`, `DELETE`.
* **DCL (Data Control Language):** `GRANT`, `REVOKE`.
* *(Also TCL — Transaction Control Language: `COMMIT`, `ROLLBACK`, `SAVEPOINT`.)*

### 4. Write the difference between the candidate key and the super key. `[Topic 2.1]`

| Feature | Super Key | Candidate Key |
| :--- | :--- | :--- |
| **Definition** | Any set of attributes that uniquely identifies a row. | A **minimal** super key (no unnecessary attributes). |
| **Redundant Attributes** | May contain extra/redundant attributes. | Contains **no** redundant attributes. |
| **Count** | Can be many (all supersets of a candidate key). | Fewer; every candidate key is a super key. |

### 5. What are the different types of data types in SQL? `[Topic 2.5]`
* **Numeric:** `INT`, `INTEGER`, `DECIMAL(p, s)`, `FLOAT`, `DOUBLE`.
* **Character/String:** `CHAR(n)` (fixed), `VARCHAR(n)` (variable), `TEXT`.
* **Date & Time:** `DATE`, `TIME`, `DATETIME`, `TIMESTAMP`.
* **Boolean / Binary:** `BOOLEAN`, `BLOB`.

---

## Section B (Long Answer Questions)

### 1. What is Relational Algebra? Explain relational Algebra with Example. `[Topic 2.3]`
* **Definition:** A procedural query language that takes one or two relations as input and produces a new relation as output using algebraic operators.
* **Core Operations with Examples** (on `Student(RollNo, Name, Branch, Sem)`):
  * **Selection ($\sigma$):** Filters rows. $\sigma_{\text{Branch}='CSE'}(\text{Student})$
  * **Projection ($\pi$):** Picks columns (removes duplicates). $\pi_{\text{Name, Branch}}(\text{Student})$
  * **Rename ($\rho$):** Renames relation/attributes. $\rho_{S}(\text{Student})$
  * **Set Ops ($\cup, \cap, -$):** Union, Intersection, Difference (require union compatibility).
  * **Cartesian Product ($\times$):** Combines every tuple of $R$ with every tuple of $S$.
  * **Natural Join ($\bowtie$):** Joins on common attributes with equal values.
  * **Division ($\div$):** Used for "for all" queries.

### 2, 3 & 4. Institute Library Schema — SQL and Relational Algebra Queries `[Topic 2.4 / 2.6]`
**Schema:**
* `Student (RollNo, Name, Father_Name, Branch)`
* `Book (ISBN, Title, Author, Publisher)`
* `Issue (RollNo, ISBN, Date_of_Issue)`

**(i) List roll number and name of all students of the branch 'CSE'.**
* **RA:** $\pi_{\text{RollNo, Name}}(\sigma_{\text{Branch}='CSE'}(\text{Student}))$
* **SQL:** `SELECT RollNo, Name FROM Student WHERE Branch = 'CSE';`

**(ii) Find the name of student who has issued a book published by 'ABC' publisher.**
* **RA:** $\pi_{\text{Name}}(\sigma_{\text{Publisher}='ABC'}(\text{Student} \bowtie \text{Issue} \bowtie \text{Book}))$
* **SQL:**
  ```sql
  SELECT S.Name
  FROM Student S
  JOIN Issue I ON S.RollNo = I.RollNo
  JOIN Book B ON I.ISBN = B.ISBN
  WHERE B.Publisher = 'ABC';
  ```

**(iii) List title of all books and their authors issued to a student 'RAM'.**
* **RA:** $\pi_{\text{Title, Author}}(\sigma_{\text{Name}='RAM'}(\text{Student} \bowtie \text{Issue} \bowtie \text{Book}))$
* **SQL:**
  ```sql
  SELECT B.Title, B.Author
  FROM Student S
  JOIN Issue I ON S.RollNo = I.RollNo
  JOIN Book B ON I.ISBN = B.ISBN
  WHERE S.Name = 'RAM';
  ```

**(iv) List title of all books issued on or before December 1, 2020.**
* **RA:** $\pi_{\text{Title}}(\sigma_{\text{Date\_of\_Issue} \le '2020\text{-}12\text{-}01'}(\text{Book} \bowtie \text{Issue}))$
* **SQL:**
  ```sql
  SELECT B.Title
  FROM Book B
  JOIN Issue I ON B.ISBN = I.ISBN
  WHERE I.Date_of_Issue <= '2020-12-01';
  ```

**(v) List all books published by publisher 'ABC'.**
* **RA:** $\sigma_{\text{Publisher}='ABC'}(\text{Book})$
* **SQL:** `SELECT * FROM Book WHERE Publisher = 'ABC';`

### 5 & 6. Write about the different types of keys: Super Keys, Candidate Keys, Primary Key, Foreign Key, Alternate Key, Composite Key, Surrogate Key `[Topic 2.1]`
* **Super Key:** Any attribute set that uniquely identifies a tuple (may include extra attributes). E.g., `{RollNo, Name}`.
* **Candidate Key:** A minimal super key with no redundant attributes. E.g., `{RollNo}` or `{Email}`.
* **Primary Key:** The single candidate key chosen to uniquely identify tuples; **never `NULL`**, no duplicates.
* **Alternate Key:** Any candidate key not selected as the Primary Key. E.g., `{Email}` if `{RollNo}` is PK.
* **Composite Key:** A key formed by combining two or more attributes. E.g., `{RollNo, CourseID}`.
* **Foreign Key:** An attribute referencing the Primary Key of another table to maintain referential integrity.
* **Surrogate Key:** An artificial, system-generated unique key (e.g., auto-increment integer `ID`) with no business meaning.

### 7. Define constraint and its types. `[Topic 2.2]`
* **Constraint:** A rule enforced by the DBMS on table data to ensure accuracy, reliability, and consistency.
* **Types:**
  1. **Domain Constraint:** Restricts column values to valid type/range (e.g., `CHECK (Age >= 18)`).
  2. **Key Constraint:** Ensures Primary Key values are unique (`UNIQUE`).
  3. **Entity Integrity Constraint:** Ensures Primary Key cannot be `NULL` (`NOT NULL`).
  4. **Referential Integrity Constraint:** Foreign Key must match an existing Primary Key in the referenced table or be `NULL`.

### 8. Explain Joining and its different types (Natural, Cross, Left Outer, Right Outer and Self) with example of each. `[Topic 2.3 / 2.6]`
Assume `Emp(EID, Name, DID)` and `Dept(DID, DName)`:
* **Cross Join ($R \times S$):** Pairs every row of `Emp` with every row of `Dept` (Cartesian product).
  * `SELECT * FROM Emp CROSS JOIN Dept;`
* **Natural Join ($R \bowtie S$):** Joins automatically on all common column names (`DID`) and keeps one copy of `DID`.
  * `SELECT * FROM Emp NATURAL JOIN Dept;`
* **Left Outer Join ($R \mathrel{⟕} S$):** Returns all rows from `Emp` + matching rows from `Dept` (`NULL` if no match).
  * `SELECT * FROM Emp LEFT OUTER JOIN Dept ON Emp.DID = Dept.DID;`
* **Right Outer Join ($R \mathrel{⟖} S$):** Returns all rows from `Dept` + matching rows from `Emp` (`NULL` if no match).
  * `SELECT * FROM Emp RIGHT OUTER JOIN Dept ON Emp.DID = Dept.DID;`
* **Self Join:** Joins a table to itself using aliases (e.g., finding each employee's manager).
  * `SELECT E.Name, M.Name AS Manager FROM Emp E JOIN Emp M ON E.MgrID = M.EID;`

---

# Unit 3: Database Design and Normalization

## Section A (Short Answer Questions)

### 1. Define the closure of an attribute set. `[Topic 3.1]`
* The **closure** of an attribute set $X$ under FD set $F$, denoted $X^+$, is the set of **all attributes** functionally determined by $X$ using the FDs in $F$ and Armstrong's axioms.

### 2. What are advantages of normalization? `[Topic 3.3]`
* Eliminates redundant data and saves storage space.
* Removes **insertion, deletion, and update anomalies**.
* Ensures logical data consistency and easier maintenance.

### 3. Define functional dependency with a suitable example. `[Topic 3.1]`
* For attribute sets $X$ and $Y$ in relation $R$, $X \rightarrow Y$ means whenever two tuples have the same value for $X$, they **must** have the same value for $Y$.
* *Example:* In `Student(RollNo, Name, Branch)`, `RollNo → Name` (same roll number always gives the same student name).

### 4. Write about the different anomalies in the data. `[Topic 3.3]`
1. **Insertion Anomaly:** Unable to insert new data because other unrelated data is missing.
2. **Deletion Anomaly:** Deleting a row unintentionally loses other valuable information.
3. **Update Anomaly:** Changing one fact requires updating multiple rows; missing one leaves inconsistent data.

### 5. Write different Inference Rule for Functional Dependency? `[Topic 3.1]`
**Primary (Armstrong's Axioms):**
1. **Reflexivity:** If $Y \subseteq X$, then $X \rightarrow Y$.
2. **Augmentation:** If $X \rightarrow Y$, then $XZ \rightarrow YZ$.
3. **Transitivity:** If $X \rightarrow Y$ and $Y \rightarrow Z$, then $X \rightarrow Z$.

**Derived Rules:**
4. **Union:** $X \rightarrow Y$ and $X \rightarrow Z \implies X \rightarrow YZ$.
5. **Decomposition:** $X \rightarrow YZ \implies X \rightarrow Y$ and $X \rightarrow Z$.
6. **Pseudo-Transitivity:** $X \rightarrow Y$ and $WY \rightarrow Z \implies WX \rightarrow Z$.

### 6. `R(A,B,C,D)`, $F: \{A \rightarrow B, B \rightarrow C\}$ Find the candidate key. `[Topic 3.2]`
* **Step 1:** Check attributes missing from the RHS of all FDs: `A` and `D` never appear on the RHS, so **every** candidate key must contain `AD`.
* **Step 2:** Compute $(AD)^+$:
  * Start: `{A, D}`
  * Using $A \rightarrow B$: `{A, B, D}`
  * Using $B \rightarrow C$: `{A, B, C, D}` $= R$
* **Answer:** The **Candidate Key is `AD`**.

### 7. Define canonical or minimal cover of FDs. `[Topic 3.2]`
* A **Canonical (Minimal) Cover** $F_c$ is the simplest, smallest, irredundant set of FDs equivalent to $F$ such that:
  1. Every FD has a **single attribute** on the RHS.
  2. No FD has **extraneous attributes** on the LHS.
  3. No FD is **redundant** (removing any FD changes $F^+$).

---

## Section B (Long Answer Questions)

### 1. Describe Armstrong's axioms in detail. What is the role of these rules in database development process? `[Topic 3.1]`
* **Armstrong's Axioms:**
  * **Reflexivity:** $Y \subseteq X \implies X \rightarrow Y$.
  * **Augmentation:** $X \rightarrow Y \implies XZ \rightarrow YZ$.
  * **Transitivity:** $X \rightarrow Y, Y \rightarrow Z \implies X \rightarrow Z$.
  * **Derived Rules:** Union, Decomposition, Pseudo-transitivity.
* **Properties:** They are **sound** (generate only valid FDs) and **complete** (generate *all* logically implied FDs in $F^+$).
* **Role:** Used to compute attribute closures, find candidate keys, check FD equivalence, compute minimal cover, and verify lossless/dependency-preserving decompositions during normalization.

### 2. What is highest normal form of the Relation `R(W,X,Y,Z)` with the set $F=\{WY \rightarrow XZ, X \rightarrow Y\}$ `[Topic 3.3]`
* **Step 1 (Candidate Keys):**
  * `W` is not on RHS $\implies$ `W` must be in every CK.
  * $(WY)^+ = \{W, Y, X, Z\} = R \implies$ **`WY` is a CK**.
  * $(WX)^+ = \{W, X, Y, Z\} = R \implies$ **`WX` is a CK**.
  * **Prime attributes:** `{W, X, Y}`. **Non-prime:** `{Z}`.
* **Step 2 (Check Normal Forms):**
  * **1NF:** Assumed atomic $\implies$ **Yes**.
  * **2NF:** Check partial dependencies on non-prime `Z`. `Z` depends on `WY` (full CK). No proper subset determines `Z` $\implies$ **Yes**.
  * **3NF:** Check every non-trivial FD:
    * $WY \rightarrow XZ$: `WY` is a super key (OK).
    * $X \rightarrow Y$: `Y` is a **prime attribute** (OK). $\implies$ **Yes, in 3NF**.
  * **BCNF:** In $X \rightarrow Y$, `X` is **not** a super key $\implies$ **Not in BCNF**.
* **Answer:** Highest Normal Form is **3NF**.

### 3. Consider a relation `R(A,B,C,D,E)` with set `F= { A→CD, C→B, B→AE }`. What are the prime attributes of this Relation, and Decompose the given relation in 3NF. `[Topic 3.3 / 3.6]`
* **Candidate Keys:**
  * $(A)^+ = \{A, C, D, B, E\} = R \implies$ CK = `A`.
  * $(B)^+ = \{B, A, E, C, D\} = R \implies$ CK = `B`.
  * $(C)^+ = \{C, B, A, E, D\} = R \implies$ CK = `C`.
* **Prime Attributes:** **`A, B, C`** (Non-prime: `D, E`).
* **Check 3NF:**
  * $A \rightarrow CD$ (`A` is super key — OK)
  * $C \rightarrow B$ (`C` is super key — OK)
  * $B \rightarrow AE$ (`B` is super key — OK)
* **Answer:** `R` is **already in 3NF** (and in fact BCNF), so no further decomposition is required.

### 4. Describe the term MVD in the context of DBMS by giving an example. Discuss 4NF and 5NF also. `[Topic 3.5]`
* **Multi-Valued Dependency (MVD — $X \twoheadrightarrow Y$):** Occurs when for a single value of $X$, there is a set of values for $Y$ independent of another attribute set $Z$ in $R(X, Y, Z)$.
  * *Example:* `Course(CourseID, Instructor, Textbook)` — a course has multiple instructors and multiple textbooks independently (`CourseID ↠ Instructor` and `CourseID ↠ Textbook`), causing duplicate combinations.
* **4NF:** A relation is in 4NF if it is in **BCNF** and has **no non-trivial MVDs** (for every non-trivial $X \twoheadrightarrow Y$, $X$ must be a super key). Fix the example by splitting into `Course_Inst(CourseID, Instructor)` and `Course_Book(CourseID, Textbook)`.
* **5NF (PJNF):** A relation is in 5NF if it is in **4NF** and has **no non-trivial Join Dependencies** not implied by candidate keys (cannot be decomposed further into smaller tables without losing information).

### 5. Compare 1NF, 2NF, 3NF and BCNF. `[Topic 3.3]`

| Normal Form | Condition | Eliminates |
| :--- | :--- | :--- |
| **1NF** | Atomic (single-valued) cells only. | Repeating groups / multivalued cells. |
| **2NF** | 1NF + no partial dependency of non-prime on CK. | Partial dependencies. |
| **3NF** | 2NF + for $X \rightarrow Y$, $X$ is SK **or** $Y$ is prime. | Transitive dependencies. |
| **BCNF** | 3NF + for every non-trivial $X \rightarrow Y$, $X$ is SK. | All FD-based redundancy. |

### 6. Compare 3NF and BCNF and explain why BCNF is stronger than 3NF. `[Topic 3.3]`
* **3NF** permits a non-trivial FD $X \rightarrow Y$ when $X$ is not a super key, **as long as $Y$ is a prime attribute**.
* **BCNF** removes this exception: **every** determinant $X$ in a non-trivial FD must be a super key.
* **Why BCNF is stronger:** Every relation in BCNF is automatically in 3NF, eliminating even redundancies involving prime attributes (though 3NF guarantees dependency preservation whereas BCNF may not).

### 7. Explain the Loss Less Decomposition with example. `[Topic 3.4]`
* **Definition:** Splitting relation $R$ into $R_1, R_2$ is **lossless** if joining them back ($R_1 \bowtie R_2$) reproduces the **exact** original relation $R$ with no spurious (extra) tuples.
* **Condition:** $(R_1 \cap R_2) \rightarrow R_1$ OR $(R_1 \cap R_2) \rightarrow R_2$.
* *Example:* $R(A, B, C)$ with $F = \{A \rightarrow B\}$ decomposed into $R_1(A, B)$ and $R_2(A, C)$. Common attribute is `A`, and $A \rightarrow AB$ holds in $R_1$, so the decomposition is **lossless**.

### 8. What is Functional Dependency? Explain the procedure of calculating the Canonical Cover of a given Functional Dependency Set with suitable example. `[Topic 3.1 / 3.2]`
* **FD:** $X \rightarrow Y$ means equal $X$ values imply equal $Y$ values.
* **Canonical Cover Procedure:**
  1. **Singleton RHS:** Split multi-attribute RHS (`A → BC` becomes `A → B`, `A → C`).
  2. **Remove Extraneous LHS Attributes:** If `AB → C` and $C \in A^+$, replace with `A → C`.
  3. **Remove Redundant FDs:** Temporarily remove an FD `X → Y`; if $Y \in X^+$ using the remaining FDs, permanently delete it.
* *Example:* $F = \{A \rightarrow BC, B \rightarrow C, A \rightarrow B, AB \rightarrow C\}$.
  1. Split: $\{A \rightarrow B, A \rightarrow C, B \rightarrow C, AB \rightarrow C\}$.
  2. In $AB \rightarrow C$, $C \in A^+$ (via $A \rightarrow B \rightarrow C$), so drop $B$ → $A \rightarrow C$ (duplicate removed).
  3. Drop redundant $A \rightarrow C$ (since $A \rightarrow B$ and $B \rightarrow C$ imply $A \rightarrow C$).
  4. **Final $F_c = \{A \rightarrow B, B \rightarrow C\}$.**

### 9. Consider the relation `R(a,b,c,d)` with Set $F=\{a \rightarrow c, b \rightarrow d\}$. Decompose this relation in 2NF. `[Topic 3.3 / 3.6]`
* **Candidate Key:** `ab` (neither `a` nor `b` is on RHS, and $(ab)^+ = \{a,b,c,d\}$).
* **Partial Dependencies:** $a \rightarrow c$ and $b \rightarrow d$ (non-prime attributes depend on proper subsets of `ab`).
* **2NF Decomposition:**
  * $R_1(a, c)$ with $a \rightarrow c$
  * $R_2(b, d)$ with $b \rightarrow d$
  * $R_3(a, b)$ (keeps the candidate key so the join is lossless).

### 10. Suppose a relation `R(A, B, C, D, E)` is decomposed into `R1(B,C,D)` and `R2(A,C,E)` where $F = \{AB \rightarrow C, C \rightarrow E, B \rightarrow D, E \rightarrow A\}$. Prove that decomposition is lossless and find its normal form also. `[Topic 3.4 / 3.3]`
* **Lossless Test:**
  * Common attribute: $R_1 \cap R_2 = \{C\}$.
  * Compute $C^+$: $\{C, E, A\} \supseteq R_2(A, C, E)$.
  * Therefore $C \rightarrow R_2$ holds $\implies$ **Lossless Decomposition**.
* **Normal Forms:**
  * For **$R_1(B, C, D)$:** FD is $B \rightarrow D$. CK is `BC`. Since $B \rightarrow D$ is a partial dependency, **$R_1$ is in 1NF** (highest).
  * For **$R_2(A, C, E)$:** FDs are $C \rightarrow E, E \rightarrow A$. CK is `C`. Since $E \rightarrow A$ has non-prime `A` depending on non-key `E` (transitive), **$R_2$ is in 2NF** (highest).

### 11. Explain the concept of the minimal cover using an example. Find the Minimal Cover of Relation `R(A,B,C,D)` having the following FD Sets. Are the sets equivalent? `F: { A→BC, B→C, A→B, AB→C }`, `G: { A→B, B→C }`. `[Topic 3.2]`
* **Minimal Cover of $F$:**
  1. Singleton RHS: $\{A \rightarrow B, A \rightarrow C, B \rightarrow C, AB \rightarrow C\}$.
  2. Remove extraneous LHS in $AB \rightarrow C$: since $C \in A^+$, drop `B` → duplicate $A \rightarrow C$.
  3. Remove redundant $A \rightarrow C$: implied by $A \rightarrow B$ and $B \rightarrow C$.
  4. **$F_c = \{A \rightarrow B, B \rightarrow C\}$.**
* **Equivalence Check:** Since $F_c = G = \{A \rightarrow B, B \rightarrow C\}$, **$F$ and $G$ are equivalent**.

### 12. `R(A,B,C)` has $F=\{A \rightarrow B, B \rightarrow C\}$. Decomposed into `R1(A,B)`, `R2(A,C)`. Examine whether dependency preserving or not. `[Topic 3.4]`
* FDs preserved in $R_1(A, B)$: $\{A \rightarrow B\}$.
* FDs preserved in $R_2(A, C)$: $\{A \rightarrow C\}$ (transitive).
* Check $F_1 \cup F_2 = \{A \rightarrow B, A \rightarrow C\}$. Can we derive $B \rightarrow C$?
  * Using $F_1 \cup F_2$, $B^+ = \{B\}$ (does **not** contain `C`).
* **Answer:** **NOT dependency preserving**.

### 13. `R(A,B,C)` has $F=\{A \rightarrow B, B \rightarrow C\}$. Decomposed into `R1(A,B)`, `R2(B,C)`. Examine whether dependency preserving or not. `[Topic 3.4]`
* FDs preserved in $R_1(A, B)$: $\{A \rightarrow B\}$.
* FDs preserved in $R_2(B, C)$: $\{B \rightarrow C\}$.
* $F_1 \cup F_2 = \{A \rightarrow B, B \rightarrow C\} = F$.
* **Answer:** **YES, dependency preserving**.

---

# Unit 4: Transaction Processing

## Section A (Short Answer Questions)

### 1. What are ACID properties of Transactions? `[Topic 4.1]`
* **Atomicity:** All-or-nothing execution.
* **Consistency:** Preserves all database integrity constraints.
* **Isolation:** Concurrent transactions do not interfere with each other.
* **Durability:** Committed changes survive crashes permanently.

### 2. What are Concurrent Transactions? `[Topic 4.2]`
* Multiple transactions executing **simultaneously (interleaved)** in a multi-user DBMS to improve CPU utilization, resource sharing, and overall throughput.

### 3. What is Lock in Transaction Management? `[Topic 4.3]`
* A synchronization variable associated with a data item that controls whether a transaction can read (**Shared/S-Lock**) or write (**Exclusive/X-Lock**) that item, preventing conflicting access.

### 4. When is a transaction Rolled Back? `[Topic 4.1]`
* When a transaction fails due to a logical error, integrity violation, deadlock abort, concurrency conflict (timestamp rollback), or system crash **before committing**.

### 5. List the various levels of locking? `[Topic 4.3]`
1. Database level
2. Table level
3. Page / Block level
4. Row / Tuple level
5. Field / Attribute level

### 6. What are the different states of transactions? Explain each. `[Topic 4.1]`
1. **Active:** Executing read/write operations.
2. **Partially Committed:** Last statement executed; not yet flushed to disk.
3. **Committed:** Changes permanently written to disk.
4. **Failed:** Error/crash stopped normal execution.
5. **Aborted:** Rolled back to pre-transaction state.

### 7. What are the different types of schedules? `[Topic 4.2]`
* **Serial Schedule** (no interleaving) vs **Non-Serial Schedule** (interleaved).
* **Serializable** (Conflict Serializable, View Serializable).
* **Recoverable**, **Cascadeless**, and **Strict** schedules.

### 8. What do you mean by serializability and its types (Conflict, View)? `[Topic 4.2]`
* **Serializability:** Property of a non-serial schedule that produces the same final result as some serial schedule.
* **Conflict Serializability:** Tested by building a precedence graph (acyclic = serializable).
* **View Serializability:** Two schedules have the same Initial Read, Reads-From, and Final Write for every data item.

### 9. What are the different protocols to achieve serializability? `[Topic 4.4]`
1. **Lock-Based Protocols:** Two-Phase Locking (2PL), Strict 2PL, Rigorous 2PL, Conservative 2PL.
2. **Timestamp-Based Ordering Protocol.**

### 10. What are various reasons for transaction failure? `[Topic 4.3]`
* Logical errors / bad input, constraint violations, deadlock aborts, system crashes / power loss, and disk/media failure.

### 11. Differentiate serial schedule and non-serial schedule. `[Topic 4.2]`
* **Serial Schedule:** Transactions run one by one without interleaving; always consistent, low throughput.
* **Non-Serial Schedule:** Operations are interleaved; high concurrency/throughput, requires serializability check to guarantee consistency.

---

## Section B (Long Answer Questions)

### 1 & 2. Testing Serializability & Conflict Equivalence of `S1` and `S2` `[Topic 4.2]`
* `S1: R1(A), R2(B), W1(A), W2(B)`
* `S2: R2(B), R1(A), W2(B), W1(A)`
* **Method:** Check if `S1` can be transformed into `S2` by swapping adjacent **non-conflicting** operations.
* Notice `T1` accesses only **`A`**, and `T2` accesses only **`B`**. Since they touch completely different data items, **there are zero conflicting pairs**.
* **Answer:** **YES**, `S1` and `S2` are **Conflict Equivalent** (and both are conflict serializable).

### 3, 6 & 7. Check if `S1: R1(X), R2(X), R2(Y), W2(Y), R1(Y), W1(X)` is Conflict Serializable `[Topic 4.2]`
* **Conflicting Pairs:**
  * On `X`: `R2(X)` precedes `W1(X)` $\implies$ Edge **`T2 → T1`**.
  * On `Y`: `W2(Y)` precedes `R1(Y)` $\implies$ Edge **`T2 → T1`**.
* **Precedence Graph:** `T2 ───→ T1` (**No cycle!**)
* **Answer:** **YES**, `S1` is **Conflict Serializable**, equivalent to the serial schedule **`T2 → T1`**.

### 4. Describe serializable schedule. Discuss conflict serializability with suitable example. `[Topic 4.2]`
* A non-serial schedule equivalent in effect to some serial execution.
* **Conflict Serializability:** Two operations conflict if they belong to different transactions, touch the same item, and at least one is a `Write`. Draw directed edges $T_i \rightarrow T_j$ for conflicting pairs. If the graph has **no cycles**, it is conflict serializable. *(Use `S1` above as the example.)*

### 5. Explain different states of transaction with the help of a diagram and ACID properties. `[Topic 4.1]`
```
                 [ Active ]
                 /        \
        [Partially]      [ Failed ]
        [Committed]          |
          /     \            v
    [Committed]  +-----> [ Aborted ]
```
* *(Include definitions of the 5 states and the 4 ACID properties: Atomicity, Consistency, Isolation, Durability.)*

### 8, 11 & 15. Explain Timestamp-Based Concurrency Control Protocol with example. `[Topic 4.4]`
* Each transaction gets a unique timestamp $TS(T_i)$ (older = smaller). Each item $Q$ tracks $R\text{-}TS(Q)$ and $W\text{-}TS(Q)$.
* **`Read(Q)`:** If $TS(T_i) < W\text{-}TS(Q)$ → Rollback $T_i$. Else execute & set $R\text{-}TS(Q) = \max(R\text{-}TS(Q), TS(T_i))$.
* **`Write(Q)`:** If $TS(T_i) < R\text{-}TS(Q)$ or $TS(T_i) < W\text{-}TS(Q)$ → Rollback $T_i$. Else execute & set $W\text{-}TS(Q) = TS(T_i)$.
* **Example:** If $T_1(TS=1)$ updates `A`, $W\text{-}TS(A)=1$. If $T_2(TS=2)$ updates `A`, $W\text{-}TS(A)=2$. Now if an older transaction $T_1$ tries to read `A`, $TS(T_1)=1 < W\text{-}TS(A)=2$, so $T_1$ is rolled back.

### 9. What do you understand by transitive dependencies? Explain with an example any two problems that can arise in the database if transitive dependencies are present in the database. `[Topic 3.1 / 3.3]`
* **Transitive Dependency:** In `R`, if $X \rightarrow Y$ and $Y \rightarrow Z$ (where $Y$ is non-key and $Z$ is non-prime), then $X \rightarrow Z$ transitively.
* *Example:* `Emp(EID, DeptID, DeptLoc)` where `EID → DeptID` and `DeptID → DeptLoc`.
* **Two Problems:**
  1. **Update Anomaly:** Changing a department's location requires updating every employee row in that department.
  2. **Deletion Anomaly:** Deleting the last employee in a department loses the department's location.

### 10. List ACID properties of transaction. Explain the usefulness of each. What is the importance of log? `[Topic 4.1 / 5.2]`
* *(Explain Atomicity, Consistency, Isolation, Durability with usefulness.)*
* **Importance of Log:** Stored on stable storage, the log records `<T_i, start>`, `<T_i, X, V_old, V_new>`, and `<T_i, commit>`. It enables **UNDO** (rolling back uncommitted transactions) and **REDO** (reapplying committed transactions) after crashes, guaranteeing Atomicity and Durability.

### 12 & 13. Discuss Two-Phase Locking (Growing and Shrinking phases) and Locking Protocols with examples. `[Topic 4.4]`
* **Two-Phase Locking (2PL):** Guarantees conflict serializability:
  1. **Growing Phase:** Acquire S/X locks; cannot release any lock.
  2. **Shrinking Phase:** Release locks; cannot acquire any new lock.
* **Variants:**
  * **Strict 2PL:** Hold all **X-locks** until commit/abort (prevents cascading rollback).
  * **Rigorous 2PL:** Hold **all locks (S & X)** until commit/abort.
  * **Conservative 2PL:** Acquire all locks before starting (deadlock-free).

### 14. Illustrate the concept of view serializable and conflict serializable schedules using a proper example of each. `[Topic 4.2]`
* **Conflict Serializable:** Acyclic precedence graph. Example: `R1(X), W1(X), R2(X), W2(X)` (order `T1 → T2`).
* **View Serializable (not conflict serializable):** Has blind writes. Example: `R1(X), W2(X), W1(X), W3(X)` — matches serial order `T1 → T2 → T3` (same Initial Read `T1`, same Final Write `T3`, no Reads-From conflicts), even though its precedence graph has a cycle `T1 ↔ T2`.

---

# Unit 5: Database Recovery Techniques

## Section A (Short Answer Questions)

### Q1. What are the different types of failure in the database system? `[Topic 5.1]`
1. **Transaction Failure:** Logical errors or system errors (e.g., deadlock abort).
2. **System Crash:** Power failure or OS crash causing loss of volatile RAM.
3. **Disk (Media) Failure:** Physical head crash or corrupted disk sectors.

### Q2. What are the different ways to recover the system? `[Topic 5.1 / 5.2]`
* Log-based recovery (`UNDO`/`REDO`), Checkpoints, Shadow Paging, ARIES algorithm, and restoring from periodic Database Backups.

### Q3. Define the backup in the database. `[Topic 5.1]`
* A **Backup** is a copy of the database files and transaction logs stored safely on separate/offline media to recover from catastrophic disk failures.

### Q4. What are the different techniques to recover the system? `[Topic 5.2 / 5.3]`
* **Deferred Database Modification**, **Immediate Database Modification**, **Checkpointing**, **Shadow Paging**, and **ARIES Recovery**.

### Q5. What is indexing and why it is required? `[Topic 5.5]`
* **Indexing** is a disk-based auxiliary data structure (typically B-Tree / B+ Tree or Hashing) that maps search keys to record locations. It drastically speeds up query retrieval by avoiding full table scans.

### Q6. What are the different types of indexing? Explain each. `[Topic 5.5]`
* **Primary Index:** Built on an ordered primary key (sparse).
* **Clustering Index:** Built on an ordered non-key field (groups matching rows).
* **Secondary Index:** Built on an unordered field (dense — one entry per record).
* **Dense vs Sparse:** Dense indexes every search key; Sparse indexes only selected keys (e.g., one per block).

### Q7. Define trigger and its advantages. `[Topic 5.5]`
* **Trigger:** A stored PL/SQL block that fires automatically on `INSERT`, `UPDATE`, or `DELETE` events on a table.
* **Advantages:** Automates auditing, enforces complex business rules, prevents invalid data changes.

### Q8. Define the role of cursor. `[Topic 5.5]`
* A **Cursor** is a pointer to a private SQL context area holding a query's result set, allowing **row-by-row processing** inside PL/SQL.

### Q9. What are the different types of cursor? `[Topic 5.5]`
1. **Implicit Cursor:** Created automatically by Oracle for single-row `SELECT INTO` and DML statements.
2. **Explicit Cursor:** Declared and managed manually by the programmer (`DECLARE` → `OPEN` → `FETCH` → `CLOSE`) for multi-row queries.

### Q10. Define the shadow paging. `[Topic 5.3]`
* A recovery technique using two page tables: a **Shadow Page Table** (unchanged snapshot) and a **Current Page Table** (active edits). On commit, Shadow becomes Current; on crash, discard Current and revert to Shadow.

---

## Section B (Long Answer Questions)

### Q1. Define the deadlock and its handling in the Database System. `[Topic 5.4]`
* **Deadlock:** A state where two or more transactions wait indefinitely for locks held by each other (forms a cycle in the Wait-For Graph).
* **Handling Strategies:**
  1. **Prevention:** **Wait-Die** (non-preemptive: older waits, younger aborts) and **Wound-Wait** (preemptive: older aborts younger, younger waits).
  2. **Detection & Recovery:** Build a **Wait-For Graph**; if a cycle exists, pick a lowest-cost victim transaction and roll it back.
  3. **Timeout:** Abort a transaction if it waits longer than a threshold.

### Q2 & Q7. Write the process of recovery of the system using any technique (with example). `[Topic 5.2]`
**Immediate Log-Based Recovery Example:**
Suppose the log contains:
```
<T1, start>
<T1, A, 100, 150>
<T2, start>
<T1, commit>
<T2, B, 200, 300>
<Crash>
```
* **Recovery Steps:**
  1. **REDO list:** Transactions with both `start` and `commit` → **`T1`**. Reapply new value: **`A = 150`**.
  2. **UNDO list:** Transactions with `start` but **no** `commit` → **`T2`**. Restore old value: **`B = 200`**.
* **Final DB State:** `A = 150`, `B = 200`.

### Q3. Write the difference between SQL and PL/SQL. `[Topic 5.5]`

| Feature | SQL | PL/SQL |
| :--- | :--- | :--- |
| **Type** | Declarative query language. | Procedural language (Oracle extension). |
| **Execution** | One statement at a time. | Entire block of statements at once (faster). |
| **Control Structures** | No loops or `IF-ELSE`. | Supports variables, loops, `IF-ELSE`, exceptions. |
| **Objects** | Queries, DDL, DML, views. | Procedures, functions, cursors, triggers. |

### Q4. What are the different types of data in PL/SQL (Oracle)? `[Topic 5.5]`
* **Scalar:** `NUMBER`, `VARCHAR2(n)`, `CHAR(n)`, `DATE`, `BOOLEAN`, `%TYPE`.
* **Composite:** `RECORD`, `%ROWTYPE`.
* **Reference / LOB:** `REF CURSOR`, `BLOB`, `CLOB`.

### Q5. Write PL/SQL programs: `[Topic 5.5]`

**(i) Add three numbers and show their sum and average:**
```sql
DECLARE
    a NUMBER := 10;
    b NUMBER := 20;
    c NUMBER := 30;
    total NUMBER;
    avg_val NUMBER;
BEGIN
    total := a + b + c;
    avg_val := total / 3;
    DBMS_OUTPUT.PUT_LINE('Sum = ' || total);
    DBMS_OUTPUT.PUT_LINE('Average = ' || avg_val);
END;
/
```

**(ii) Add even numbers between 3 to 150:**
```sql
DECLARE
    i NUMBER;
    s NUMBER := 0;
BEGIN
    FOR i IN 4..150 LOOP
        IF MOD(i, 2) = 0 THEN
            s := s + i;
        END IF;
    END LOOP;
    DBMS_OUTPUT.PUT_LINE('Sum of even numbers = ' || s);
END;
/
```

**(iii) Generate numbers between 2 to 50 using loop:**
```sql
DECLARE
    i NUMBER := 2;
BEGIN
    WHILE i <= 50 LOOP
        DBMS_OUTPUT.PUT_LINE(i);
        i := i + 1;
    END LOOP;
END;
/
```

### Q6. Write the PL/SQL to create the trigger on the particular table for update event. `[Topic 5.5]`
```sql
CREATE OR REPLACE TRIGGER emp_salary_audit
BEFORE UPDATE OF salary ON Employee
FOR EACH ROW
BEGIN
    INSERT INTO Emp_Audit(emp_id, old_salary, new_salary, changed_on)
    VALUES (:OLD.emp_id, :OLD.salary, :NEW.salary, SYSDATE);
END;
/
```

---

# Previous Year Question Paper

**END SEMESTER EXAMINATION, THEORY EVEN SEM - 2025-26**  
**IT301L - DATABASE SYSTEMS**  
**Programme Name:** B.Tech-ECE | **Semester:** 4  
**Max. Marks:** 75 | **Max. Time:** 3 hours  
**Question Paper ID:** 001731  

**Instructions:**
* All questions are compulsory.
* Assume suitable data wherever necessary and mention it clearly.

---

## Section 1 $(5 \times 15 = 75\text{ Marks})$

**Q1.**
* **a)** Differentiate between traditional file system and DBMS. *(3 Marks, CO1, BL2)*
* **b)** Differentiate between a weak and a strong entity set with example. *(3 Marks, CO1, BL2)*
* **c)** Differentiate between physical and logical data independence with suitable example. *(3 Marks, CO1, BL2)*
* **d)** Explain three level architecture with suitable example. *(3 Marks, CO1, BL2)*
* **e)** Convert the following ER Diagram into Table. *(3 Marks, CO1, BL2)*  
  `[ER Diagram showing Entity: Employee with attributes Emp_id (key), Name, Email_id (multivalued)]`

**Q2.** *Answer any 2 Question(s)*
* **a)** Explain the distinctions among the terms super key, candidate key, composite key, primary key and foreign key with suitable example. *(7.5 Marks, CO2, BL2)*
* **b)** Explain the terms Generalization, Specialization and Aggregation with suitable example and diagram. *(7.5 Marks, CO2, BL2)*
* **c)** Explain the following: Derived Attribute, Multi valued attribute, cardinality of a relation type, degree of a relation type, composite attribute. *(7.5 Marks, CO2, BL2)*

**Q3.** *Answer any 2 Question(s)*
* **a)** Observe the following three relation schemas `Emp`, `Dep` and `Emp_Dep` in which `E#` is employee id, `D#` is department id and `hours` is number of working hours, and others carry their respective meanings:  
  `Emp(E#, ENAME, ECITY, SALARY)`  
  `Dep(D#, DNAME, LOCATION, BUDGET)`  
  `Emp_Dep(E#, D#, HOURS)`  
  Express the appropriate Relational Algebra (RA) statements for the following queries: *(7.5 Marks, CO3, BL3)*
  * Get all details of employees who live in MUMBAI with $SALARY = 50000$.
  * Get department numbers having BUDGET between 1,00,000 and 5,00,000.
  * Get the name of department having maximum budget.
  * Get the department numbers whose location is 'DELHI' or 'CHENNAI'.
  * Get the employee-wise total working hours on departments.
* **b)** Express Cross Join, Natural Join, left outer join and right outer join with suitable example of each. *(7.5 Marks, CO3, BL3)*
* **c)** *(Note: Top line truncated in scan; visible line:)* $\Pi_{M,N}(\sigma_{O=200}(U))$ *(7.5 Marks, CO3, BL3)*

**Q4.**
* **a)** Consider the relation $R(A,B,C,D,E,F,G,H)$ with the following functional dependencies:  
  $F: \{AB \rightarrow D;\; A \rightarrow CE;\; B \rightarrow C;\; C \rightarrow FG\}$  
  Consider the decomposition of the relation $R$ into the constituent relations according to the following two decomposition schemes:  
  $D1: R = [(A,B,C);\; (A,D,E);\; (B,C);\; (C,F,G,H)]$  
  $D2: R = [(A,B,D);\; (C,E);\; (B,C);\; (C,F,G)]$  
  Observe and find the lossless and lossy decomposition and justify your answer. *(7.5 Marks, CO4, BL2)*
* **b)** Explain Normalization and its different forms 1NF, 2NF, 3NF and BCNF with suitable example. *(7.5 Marks, CO4, BL2)*

**Q5.**
* **a)** Express the following with suitable example of each: *(15 Marks, CO5, BL3)*
  * Indexing and its types
  * Trigger and its types
  * Cursor and its types

**(OR)**

* **b)** Explain the ACID properties of a transaction with a suitable example. What are the different states of a transaction? A system executes the schedule:  
  $r_1(A),\; w_2(A),\; r_3(A),\; w_1(B),\; w_2(A),\; w_3(B),\; r_1(C),\; w_2(C),\; w_3(A)$  
  * Construct a precedence graph for the above mentioned schedule.
  * Test conflict serializability, view serializability.
  * Decide whether starvation, deadlock and cascading rollback is possible here. *(15 Marks, CO5, BL3)*

---

## Section 2 (HOT) $(1 \times 15 = 15\text{ Marks})$

**Q6. a)** Explain Armstrong's inference rules. Why Heath theorem is used explain with example? A relation $R(ABCDEG)$ having following FD's $F = \{AB \rightarrow C,\; BC \rightarrow A,\; AC \rightarrow B,\; B \rightarrow D,\; AC \rightarrow E,\; E \rightarrow G\}$ is decomposed into $D1(A,B,C),\; D2(B,D),\; D3(A,C,E,G)$. Analyze and Check whether this decomposition is lossless or lossy using ABU's Algorithm. *(15 Marks, CO4, BL4)*