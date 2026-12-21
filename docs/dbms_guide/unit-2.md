# Unit 2: Relational Data Model

## 2.1 Relational Data Model Concepts *(Lectures 10 & 11)*

> [!DEF] Relational model
> Proposed by **E.F. Codd (IBM, 1970)**. Data is stored in **relations (tables)** made of rows and columns. A relation is a **subset of the Cartesian product of the domains** of its attributes: $r \subseteq D_1 \times D_2 \times \dots \times D_n$.

### Terminology

```tiles
@cols 3
Relation :: Table {green}
Tuple :: Row / record {green}
Attribute :: Column / field {green}
Domain :: Set of allowed values of an attribute {blue}
Degree (arity) :: Number of **attributes** (columns) {yellow}
Cardinality :: Number of **tuples** (rows) {yellow}
Relation schema :: Name + attributes — `R(A1, A2, …, An)` {violet}
Relation instance :: Set of tuples at a given moment {violet}
Relational database :: Collection of related relations {pink}
```

*Example:* `STUDENT(Roll_No, Name, Age)` with 4 rows → **degree 3, cardinality 4**.

### Properties of a relation

1. Each relation has a **distinct name**.
2. Each attribute has a **distinct name**.
3. Values are **atomic** (single-valued) — this is 1NF.
4. All values of an attribute come from the **same domain**.
5. **No duplicate tuples** (a relation is a set).
6. The **order of tuples and of attributes does not matter**.
7. **NULL** is a member of every domain (means unknown / not applicable).

### Codd's 12 rules (Rule 0 – Rule 12)

A DBMS is truly relational (an **RDBMS**) if it satisfies Codd's rules. No product satisfies all of them; Oracle satisfies about 8.5.

| # | Rule | One line |
|---|---|---|
| 0 | Foundation | Manage the DB entirely through relational capabilities |
| 1 | Information | All data stored as **values in tables** |
| 2 | Guaranteed access | Every value reachable by **table + PK + column** |
| 3 | Systematic NULLs | NULL handled uniformly; PK never NULL |
| 4 | Active online catalog | Metadata stored in tables, queried with the same language |
| 5 | Comprehensive data sublanguage | One language (SQL) for DDL, DML, security, transactions |
| 6 | View updating | Theoretically updatable views must be updatable |
| 7 | High-level insert/update/delete | Set-at-a-time operations, incl. union, intersect, minus |
| 8 | Physical data independence | Storage changes don't affect apps |
| 9 | Logical data independence | Table-structure changes don't affect apps (hardest) |
| 10 | Integrity independence | Constraints stored in the catalog, not in programs |
| 11 | Distribution independence | Works the same if data is distributed |
| 12 | Non-subversion | Low-level access can't bypass integrity rules |


## 2.2 Types of Keys *(Lecture 6)*

Use this table for all examples. Assume `Student_ID`, `Email` and `Phone` are each unique.

| Student_ID | Name | Email | Phone |
|---|---|---|---|
| 101 | Rahul | rahul@gmail.com | 98760 |
| 102 | Priya | priya@gmail.com | 98761 |

| Key | Definition | Example |
|---|---|---|
| **Super key** | Any set of attributes that uniquely identifies a tuple (may contain extra attributes) | {Student_ID}, {Email}, {Student_ID, Name}, {Email, Phone} |
| **Candidate key** | A **minimal** super key — no proper subset is a super key | {Student_ID}, {Email}, {Phone} |
| **Primary key** | The candidate key **chosen** by the designer; unique + **NOT NULL**; one per table | Student_ID |
| **Alternate key** | Candidate keys **not** chosen as PK | Email, Phone |
| **Composite key** | A key made of **two or more** attributes | (Student_ID, Course_ID) in Enrollment |
| **Foreign key** | Attribute that refers to the **PK of another (or the same) table**; links tables | `Marks.Student_ID → Student.Student_ID` |
| **Unique key** | Values must be unique but **one NULL allowed**; many per table | Email UNIQUE |
| **Surrogate key** | An artificial, system-generated key with no business meaning | Auto-increment `ID` |

> [!TIP] The containment chain
> **Super key ⊇ Candidate key ⊇ Primary key.** Every candidate key is a super key, but not every super key is a candidate key. *Candidate = minimal super.*

> [!TRAP] Primary key vs unique key
> A PK cannot be NULL and there is only **one** per table. UNIQUE allows NULL, and there can be **many**.

```sql
CREATE TABLE Enrollment (
  Student_ID INT REFERENCES Student(Student_ID),   -- foreign key
  Course_ID  VARCHAR(5),
  Grade      CHAR(1),
  PRIMARY KEY (Student_ID, Course_ID)               -- composite key
);
```


## 2.3 Integrity Constraints *(Lecture 11)*

> [!DEF] Integrity constraints
> Rules applied to the schema to keep data **correct and consistent**. They are checked before every insert, update and delete; an operation that violates one is rejected.

### 1. Domain constraints

Value must belong to the attribute's domain.

| Constraint | SQL |
|---|---|
| Data type | `RollNo INT, DOB DATE` |
| NOT NULL | `Name VARCHAR(50) NOT NULL` |
| CHECK | `Age INT CHECK (Age >= 18)` |
| DEFAULT | `City VARCHAR(30) DEFAULT 'Delhi'` |

### 2. Key constraints

- **PRIMARY KEY** — unique + not null, one per table.
- **UNIQUE** — no duplicates (NULL allowed).

### 3. Entity integrity constraint

**No attribute of the primary key can be NULL.** If the PK were NULL, the tuple could not be identified.

### 4. Referential integrity constraint

A **foreign key value must either match an existing primary key value in the referenced (parent) table, or be NULL**.

- You cannot **insert** a child row whose FK value doesn't exist in the parent.
- You cannot **delete/update** a parent row that child rows still reference — unless an action is specified:

| Action | On DELETE/UPDATE of a parent row |
|---|---|
| **NO ACTION / RESTRICT** | Rejected if child rows refer to it |
| **CASCADE** | Child rows are also deleted / updated |
| **SET NULL** | Child FK values set to NULL |

```sql
CREATE TABLE STUDENT (
  Roll_No INT PRIMARY KEY,
  Name    VARCHAR(30) NOT NULL,
  Dept_ID VARCHAR(5),
  FOREIGN KEY (Dept_ID) REFERENCES DEPARTMENT(Dept_ID) ON DELETE CASCADE
);
```

> [!TIP] Remember four constraints
> **D-K-E-R** — Domain, Key, Entity integrity, Referential integrity.


## 2.4 Relational Algebra: Unary & Set Operations *(Lecture 12)*

> [!DEF] Relational algebra
> A **procedural** query language. It takes relations as input and gives a relation as output, using operators. It is the theoretical foundation of SQL.

| Category | Operations |
|---|---|
| Unary (one relation) | **SELECT σ**, **PROJECT π**, RENAME ρ |
| Set (two union-compatible relations) | **UNION ∪**, **INTERSECTION ∩**, **DIFFERENCE −** |
| Binary | **CROSS PRODUCT ×**, **JOIN ⋈**, **DIVISION ÷** |

### SELECT (σ) — picks rows

$$\sigma_{\text{condition}}(R)$$

Conditions may use $=, \neq, <, >, \le, \ge$ combined with $\land$ (AND), $\lor$ (OR), $\lnot$ (NOT).

- Students with marks > 80: $\sigma_{Marks>80}(STUDENT)$
- BCA students with marks > 80: $\sigma_{Marks>80 \land Course='BCA'}(STUDENT)$

### PROJECT (π) — picks columns (removes duplicates)

$$\pi_{A_1, A_2}(R)$$

- Names and courses: $\pi_{Name, Course}(STUDENT)$
- **Combined:** names of students with marks > 80: $\pi_{Name}(\sigma_{Marks>80}(STUDENT))$

| SELECT σ | PROJECT π |
|---|---|
| Selects **rows** | Selects **columns** |
| Needs a condition | Needs an attribute list |
| Degree unchanged | Degree reduced |
| Like SQL `WHERE` | Like SQL `SELECT col` |

### RENAME (ρ)

$\rho_{S}(R)$ renames relation R to S — needed when joining a table **with itself**.

### Set operations (need union compatibility)

$R$ and $S$ must have the **same number of attributes with the same domains**.

- $R \cup S$ — tuples in R **or** S (duplicates removed)
- $R \cap S$ — tuples in **both**
- $R - S$ — tuples in R but **not** in S

*Example:* $\pi_{Name}(CSE) \cup \pi_{Name}(ECE)$.


## 2.5 Relational Algebra: Cross Product, Joins & Division *(Lecture 12)*

### Cross product (×)

Combines **every** tuple of R with **every** tuple of S.
- $|R \times S| = m \times n$ rows
- degree $= p + q$ columns

*Example:* STUDENT (2 rows) × COURSE (2 rows) = 4 rows.

### Join (⋈) = cross product + select

$$R \bowtie_{\theta} S \;=\; \sigma_{\theta}(R \times S)$$

| Join | Definition | Example |
|---|---|---|
| **Theta join** | Condition with any operator $=, <, >, \le, \ge, \neq$ | $A \bowtie_{A.S < B.T} B$ |
| **Equi join** | Theta join using only **=**; common column appears twice | $STUDENT \bowtie_{S.Dept\_ID = D.Dept\_ID} DEPT$ |
| **Natural join** | Equi join on **all same-named attributes**; common column appears **once**; no condition written | $STUDENT \bowtie DEPT$ |
| **Left outer join** ⟕ | All tuples of the **left** + matching right; no match → NULL | |
| **Right outer join** ⟖ | All tuples of the **right** + matching left | |
| **Full outer join** ⟗ | All tuples of **both**; NULLs where no match | |
| **Self join** | A table joined with **itself** using rename | employees and their managers |

### Worked join example (use this in answers)

**A**

| Number | Square |
|---|---|
| 2 | 4 |
| 3 | 9 |
| 4 | 16 |

**B**

| Number | Cube |
|---|---|
| 2 | 8 |
| 3 | 27 |
| 5 | 125 |

| Join | Result rows |
|---|---|
| Natural $A \bowtie B$ | (2,4,8), (3,9,27) |
| Left $A$ ⟕ $B$ | (2,4,8), (3,9,27), **(4,16,NULL)** |
| Right $A$ ⟖ $B$ | (2,4,8), (3,9,27), **(5,NULL,125)** |
| Full $A$ ⟗ $B$ | (2,4,8), (3,9,27), (4,16,NULL), (5,NULL,125) |
| Cross $A \times B$ | 3 × 3 = **9 rows** |

### Division (÷) — for "ALL" queries

$R(A, B) \div S(B)$ returns the values of A that are paired with **every** value of B in S.

**ENROLL(Student, Course)**: (Rahul, DBMS), (Rahul, OS), (Priya, DBMS), (Priya, OS), (Aman, DBMS)
**REQ(Course)**: DBMS, OS

$ENROLL \div REQ = \{Rahul, Priya\}$ — Aman has not taken OS.

> [!TIP] Spotting division
> If the question says **"…all…"** (who took *all* courses, supplies *all* parts), the answer uses **÷**.
> Division in basic operators: $\pi_A(R) - \pi_A\big((\pi_A(R) \times S) - R\big)$.


## 2.6 Writing Queries in Relational Algebra *(Lecture 12)*

> [!METHOD] Turning an English query into RA
> 1. **Which tables** hold the needed columns? More than one → **join** them ($\bowtie$ on the common key).
> 2. **Which rows?** Put every condition in one $\sigma$ (AND = $\land$, OR = $\lor$, "between" = $\ge \land \le$).
> 3. **Which columns are asked?** Wrap everything in $\pi$. "All details" → **no π**.
> 4. Write from the **inside out**: $\pi_{cols}(\sigma_{cond}(R \bowtie S))$.
> 5. Special words: **"all"** → ÷; **"not / never"** → set difference −; **"maximum/minimum"** → self-join trick or the aggregate $\mathcal{G}$; **"total / count / average per X"** → ${}_{X}\mathcal{G}_{SUM(col)}(R)$.

### Pattern: maximum without aggregates

Find the department with the maximum budget. Remove every budget that is **smaller than some other** budget:

$$\pi_{DNAME}(Dep) - \pi_{D1.DNAME}\big(\sigma_{D1.BUDGET < D2.BUDGET}(\rho_{D1}(Dep) \times \rho_{D2}(Dep))\big)$$

With extended RA: $\pi_{DNAME}\big(Dep \bowtie {}_{}\mathcal{G}_{MAX(BUDGET)\,\to\, BUDGET}(Dep)\big)$.

### Pattern: grouping / aggregation (extended RA)

$${}_{\text{group-by attrs}}\,\mathcal{G}_{\text{func(attr)}}(R)$$

*Example:* employee-wise total hours: ${}_{E\#}\mathcal{G}_{SUM(HOURS)}(Emp\_Dep)$.

### Practice set (Student–Department)

`STUDENT(SID, Name, Dept_ID, Marks)`, `DEPARTMENT(Dept_ID, Dept_Name)`

| Query | RA |
|---|---|
| All students | $STUDENT$ |
| Marks > 80 | $\sigma_{Marks>80}(STUDENT)$ |
| Names of all students | $\pi_{Name}(STUDENT)$ |
| Names with marks > 80 | $\pi_{Name}(\sigma_{Marks>80}(STUDENT))$ |
| Names in Computer dept | $\pi_{Name}(\sigma_{Dept\_Name='Computer'}(STUDENT \bowtie DEPARTMENT))$ |
| Students in no department | $\pi_{SID}(STUDENT) - \pi_{SID}(STUDENT \bowtie DEPARTMENT)$ |

> [!EXAM] Writing RA in the exam
> Write the **schema first**. For each query give: the RA expression, then one line saying what each operator does. If σ/π symbols are hard to write, the question bank allows **S** for select and **P** for project — say so at the top.


## 2.7 Introduction to SQL: Characteristics, Data Types & Basic Queries *(Lecture 7)*

> [!DEF] SQL
> **Structured Query Language** — the standard **declarative, non-procedural** language for relational databases. You say **what** you want, not **how** to get it.

### Characteristics / features of SQL

1. **Declarative / non-procedural**; English-like keywords.
2. **Portable** — ANSI/ISO standard, works on all RDBMSs.
3. One language for definition (DDL), manipulation (DML), queries (DQL), control (DCL) and transactions (TCL).
4. **Set-at-a-time** — one statement acts on many rows.
5. Supports **views, constraints, joins, subqueries, aggregates**.
6. Can be **embedded** in Java, Python, C (and extended by PL/SQL).
7. **Case-insensitive** keywords; statements end with `;`.

### SQL command categories

| Type | Purpose | Commands |
|---|---|---|
| **DDL** | Define structure | CREATE, ALTER, DROP, TRUNCATE, RENAME |
| **DML** | Change data | INSERT, UPDATE, DELETE |
| **DQL** | Retrieve data | SELECT |
| **DCL** | Control access | GRANT, REVOKE |
| **TCL** | Control transactions | COMMIT, ROLLBACK, SAVEPOINT |

> [!TIP] Remember the five
> **"Define, Manipulate, Query, Control, Transact"** → DDL, DML, DQL, DCL, TCL.

### SQL data types

| Category | Types | Example |
|---|---|---|
| Numeric | `INT/INTEGER`, `SMALLINT`, `DECIMAL(p,s)`/`NUMERIC(p,s)`, `FLOAT`, `REAL`, Oracle `NUMBER(p,s)` | `Salary DECIMAL(10,2)` |
| Character | `CHAR(n)` (fixed length), `VARCHAR(n)` / `VARCHAR2(n)` (variable length), `TEXT`/`CLOB` | `Name VARCHAR(50)` |
| Date/time | `DATE`, `TIME`, `TIMESTAMP`, `INTERVAL` | `DOB DATE` |
| Boolean | `BOOLEAN` | `Is_Active BOOLEAN` |
| Binary | `BLOB`, `BINARY`, `VARBINARY` | photos |

> [!TRAP] CHAR vs VARCHAR
> `CHAR(10)` always uses 10 bytes (padded with spaces). `VARCHAR(10)` uses only the actual length — better for names.

### Basic queries

```sql
-- DDL
CREATE TABLE Student (
  Student_ID INT PRIMARY KEY,
  Name       VARCHAR(50) NOT NULL,
  Age        INT CHECK (Age > 16),
  Branch     VARCHAR(10) DEFAULT 'CSE'
);
ALTER TABLE Student ADD Email VARCHAR(100);
ALTER TABLE Student MODIFY Name VARCHAR(80);   -- Oracle / MySQL
ALTER TABLE Student DROP COLUMN Email;
TRUNCATE TABLE Student;   -- removes all rows, keeps structure
DROP TABLE Student;       -- removes the table itself

-- DML
INSERT INTO Student VALUES (101, 'Rahul', 20, 'CSE');
INSERT INTO Student (Student_ID, Name) VALUES (102, 'Priya');
UPDATE Student SET Age = 21 WHERE Student_ID = 101;
DELETE FROM Student WHERE Student_ID = 101;

-- DQL
SELECT * FROM Student;
SELECT DISTINCT Branch FROM Student;
SELECT Name FROM Student WHERE Age > 18 AND Branch = 'CSE';
SELECT * FROM Student WHERE Age BETWEEN 18 AND 22;
SELECT * FROM Student WHERE Branch IN ('CSE', 'ECE');
SELECT * FROM Student WHERE Name LIKE 'R%';   -- % = many chars, _ = one char
SELECT * FROM Student WHERE Email IS NULL;

-- DCL / TCL
GRANT SELECT, INSERT ON Student TO user1;
REVOKE INSERT ON Student FROM user1;
SAVEPOINT s1;  ROLLBACK TO s1;  COMMIT;
```

### Comparisons that keep getting asked

| DELETE | TRUNCATE | DROP |
|---|---|---|
| DML | DDL | DDL |
| Removes chosen rows (WHERE) | Removes all rows | Removes the table + structure |
| Can roll back | Cannot | Cannot |
| Slow (row by row, logs) | Fast | Fast |
| Structure stays | Structure stays | Structure gone |

> [!DEF] Clause
> A **clause** is a component of an SQL statement that does one specific job: `SELECT`, `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `ORDER BY`.


## 2.8 GROUP BY, HAVING, ORDER BY & Aggregate Functions *(Lectures 13 & 14)*

**EMPLOYEE**

| Emp_ID | Name | Dept_ID | Salary |
|---|---|---|---|
| 101 | Amit | 10 | 50000 |
| 102 | Ravi | 10 | 60000 |
| 103 | Neha | 20 | 55000 |
| 104 | Priya | 20 | 70000 |
| 105 | Karan | 30 | 65000 |

### Aggregate functions — many rows → one value

| Function | Result on the table |
|---|---|
| `COUNT(*)` | 5 (counts all rows, including NULLs) |
| `COUNT(col)` | non-NULL values only |
| `SUM(Salary)` | 300000 |
| `AVG(Salary)` | 60000 |
| `MAX(Salary)` / `MIN(Salary)` | 70000 / 50000 |

All except `COUNT(*)` **ignore NULLs**.

### GROUP BY — one result row per group

```sql
SELECT Dept_ID, COUNT(*) AS Total, AVG(Salary) AS Avg_Sal
FROM EMPLOYEE
GROUP BY Dept_ID;
-- 10 → 2, 55000 | 20 → 2, 62500 | 30 → 1, 65000
```

### HAVING — filters groups (after grouping)

```sql
SELECT Dept_ID, AVG(Salary) AS Avg_Sal
FROM EMPLOYEE
WHERE Salary > 50000          -- filters ROWS first
GROUP BY Dept_ID
HAVING COUNT(*) > 1           -- then filters GROUPS
ORDER BY Avg_Sal DESC;        -- then sorts
```

| WHERE | HAVING |
|---|---|
| Filters **rows** | Filters **groups** |
| Before GROUP BY | After GROUP BY |
| **Cannot** use aggregates | Usually uses aggregates |

### ORDER BY

`ORDER BY Salary DESC`; `ORDER BY Dept_ID ASC, Salary DESC`. ASC is the default.

> [!TIP] Order of execution (explains why WHERE can't use COUNT)
> **FROM → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY**
> Writing order: SELECT – FROM – WHERE – GROUP BY – HAVING – ORDER BY. *"**S**ome **F**rench **W**aiters **G**row **H**airy **O**ranges."*

> [!TRAP] Columns in SELECT with GROUP BY
> Every non-aggregated column in SELECT must appear in GROUP BY. `SELECT Name, Dept_ID, AVG(Salary) … GROUP BY Dept_ID` is an error.


## 2.9 SQL Joins, UNION, INTERSECT & MINUS *(Lecture 13)*

`EMPLOYEE(Emp_ID, Name, Dept_ID, Salary)` and `DEPARTMENT(Dept_ID, Dept_Name)` — departments 10 CSE, 20 ECE, 30 ME, **40 CE (no employees)**.

```sql
-- INNER JOIN: only matching rows (CE does not appear)
SELECT E.Name, D.Dept_Name
FROM EMPLOYEE E INNER JOIN DEPARTMENT D ON E.Dept_ID = D.Dept_ID;

-- Equi join (old syntax)
SELECT E.Name, D.Dept_Name FROM EMPLOYEE E, DEPARTMENT D
WHERE E.Dept_ID = D.Dept_ID;

-- NATURAL JOIN: on all same-named columns, common column once
SELECT * FROM EMPLOYEE NATURAL JOIN DEPARTMENT;

-- LEFT / RIGHT / FULL OUTER JOIN
SELECT E.Name, D.Dept_Name FROM EMPLOYEE E LEFT  JOIN DEPARTMENT D ON E.Dept_ID = D.Dept_ID;
SELECT E.Name, D.Dept_Name FROM EMPLOYEE E RIGHT JOIN DEPARTMENT D ON E.Dept_ID = D.Dept_ID;  -- CE with NULL name
SELECT E.Name, D.Dept_Name FROM EMPLOYEE E FULL OUTER JOIN DEPARTMENT D ON E.Dept_ID = D.Dept_ID;

-- CROSS JOIN: every combination (5 × 4 = 20 rows)
SELECT * FROM EMPLOYEE CROSS JOIN DEPARTMENT;

-- SELF JOIN: employee with their manager (EMPLOYEE has Manager_ID)
SELECT E.Name AS Employee, M.Name AS Manager
FROM EMPLOYEE E JOIN EMPLOYEE M ON E.Manager_ID = M.Emp_ID;
```

### Set operators

`CSE_STUDENTS` = {Amit, Ravi, Neha}, `ECE_STUDENTS` = {Neha, Priya, Karan}

| Operator | Result |
|---|---|
| `UNION` | Amit, Ravi, Neha, Priya, Karan (duplicates removed) |
| `UNION ALL` | … Neha appears **twice** (duplicates kept, faster) |
| `INTERSECT` | Neha |
| `MINUS` (Oracle) / `EXCEPT` | Amit, Ravi |

```sql
SELECT Name FROM CSE_STUDENTS
UNION
SELECT Name FROM ECE_STUDENTS;
```

Rule: both SELECTs must return the **same number of columns with compatible types** (union compatibility).


## 2.10 Subqueries & Views *(Lecture 14)*

### Subquery (nested query)

A query **inside** another query; the inner query runs first and its result is used by the outer query.

```sql
-- Single-row subquery: earn more than Amit
SELECT Name, Salary FROM Employee
WHERE Salary > (SELECT Salary FROM Employee WHERE Name = 'Amit');

-- IN / NOT IN: work in CSE or ECE
SELECT Name FROM Employee
WHERE Dept_ID IN (SELECT Dept_ID FROM Department WHERE Dept_Name IN ('CSE','ECE'));

-- ANY / ALL
SELECT Name FROM Employee WHERE Salary > ALL (SELECT Salary FROM Employee WHERE Dept_ID = 10);  -- more than the max of dept 10
SELECT Name FROM Employee WHERE Salary > ANY (SELECT Salary FROM Employee WHERE Dept_ID = 10);  -- more than the min of dept 10

-- Correlated subquery: earns more than their own department's average
SELECT E.Name FROM Employee E
WHERE E.Salary > (SELECT AVG(E2.Salary) FROM Employee E2 WHERE E2.Dept_ID = E.Dept_ID);

-- EXISTS / NOT EXISTS: departments with no employees
SELECT D.Dept_Name FROM Department D
WHERE NOT EXISTS (SELECT 1 FROM Employee E WHERE E.Dept_ID = D.Dept_ID);

-- Second-highest salary (classic)
SELECT MAX(Salary) FROM Employee WHERE Salary < (SELECT MAX(Salary) FROM Employee);
```

```tiles
Single-row :: Returns one value; use =, >, < {green}
Multi-row :: Returns many values; use IN, ANY, ALL {blue}
Correlated :: Inner query uses a column of the outer query; runs once per outer row {yellow}
Nested / derived table :: Subquery in FROM acts as a temporary table {violet}
```

### Views

> [!DEF] View
> A **virtual table** defined by a SELECT query. It does **not store data** (only the query definition); every access runs the query on the base tables.

```sql
CREATE VIEW CSE_Employees AS
SELECT Emp_ID, Name, Salary FROM Employee WHERE Dept_ID = 10;

SELECT * FROM CSE_Employees;
UPDATE CSE_Employees SET Salary = 65000 WHERE Emp_ID = 101;  -- simple views are updatable
DROP VIEW CSE_Employees;                                     -- base table untouched
```

**Advantages:** security (hide columns/rows), simplicity (hide complex joins), reusability, logical data independence.
**Limitations:** views with joins, GROUP BY, DISTINCT or aggregates usually **cannot be updated**; depend on base tables; complex views can be slow.

<!-- QUESTION BANK -->

# Unit 2: Question Bank

## Section A (Short Answer Questions)

### 1. Explain different Features of SQL. `[Topic 2.7]`

1. **Non-procedural/declarative** — specify *what* data is needed, not *how*.
2. **Standardised (ANSI/ISO)** and **portable** across RDBMSs (Oracle, MySQL, SQL Server).
3. **Complete language** — DDL, DML, DQL, DCL and TCL in one.
4. **Set-oriented** — one statement processes many rows.
5. **Easy to learn** — English-like keywords (SELECT, FROM, WHERE).
6. Supports **constraints, views, joins, subqueries and aggregate functions**.
7. **Embeddable** in host languages; extended procedurally by PL/SQL.
8. Provides **security** (GRANT/REVOKE) and **transaction control** (COMMIT/ROLLBACK).

### 2. What is a CLAUSE in terms of SQL? `[Topic 2.7 / 2.8]`

A **clause** is a built-in part of an SQL statement that performs a specific function. A query is built by combining clauses:

| Clause | Purpose |
|---|---|
| `SELECT` | Columns to display |
| `FROM` | Tables to read |
| `WHERE` | Filter rows |
| `GROUP BY` | Group rows with the same value |
| `HAVING` | Filter groups |
| `ORDER BY` | Sort the result |

```sql
SELECT Dept_ID, AVG(Salary) FROM Employee WHERE Salary > 30000
GROUP BY Dept_ID HAVING COUNT(*) > 1 ORDER BY Dept_ID;
```

### 3. Write the different types of SQL Commands like DDL, DML and DCL. `[Topic 2.7]`

1. **DDL (Data Definition Language)** — defines the structure. `CREATE`, `ALTER`, `DROP`, `TRUNCATE`, `RENAME`. e.g. `CREATE TABLE Student(Roll INT PRIMARY KEY, Name VARCHAR(30));`
2. **DML (Data Manipulation Language)** — modifies data. `INSERT`, `UPDATE`, `DELETE`. e.g. `UPDATE Student SET Name='Ravi' WHERE Roll=1;`
3. **DQL (Data Query Language)** — retrieves data. `SELECT`. e.g. `SELECT * FROM Student;`
4. **DCL (Data Control Language)** — permissions. `GRANT`, `REVOKE`. e.g. `GRANT SELECT ON Student TO u1;`
5. **TCL (Transaction Control Language)** — transactions. `COMMIT`, `ROLLBACK`, `SAVEPOINT`.

### 4. Write the difference between the candidate key and the super key. `[Topic 2.2]`

| Super key | Candidate key |
|---|---|
| Set of attributes that uniquely identifies a tuple | **Minimal** super key |
| May contain extra (unnecessary) attributes | No proper subset is a super key |
| Many super keys exist | Fewer; a subset of super keys |
| Every candidate key is a super key | Not every super key is a candidate key |
| e.g. {Roll_No, Name}, {Roll_No} | e.g. {Roll_No}, {Email} |

### 5. What are the different types of data types in SQL? `[Topic 2.7]`

1. **Numeric:** `INT`, `SMALLINT`, `BIGINT`, `DECIMAL(p,s)`/`NUMERIC(p,s)` (exact), `FLOAT`, `REAL`, `DOUBLE` (approximate), Oracle `NUMBER(p,s)`.
2. **Character/string:** `CHAR(n)` (fixed length), `VARCHAR(n)`/`VARCHAR2(n)` (variable length), `TEXT`/`CLOB` (large text).
3. **Date and time:** `DATE`, `TIME`, `DATETIME`/`TIMESTAMP`, `INTERVAL`.
4. **Boolean:** `BOOLEAN` (TRUE/FALSE).
5. **Binary/large object:** `BINARY`, `VARBINARY`, `BLOB` (images, files).

e.g. `CREATE TABLE Emp(ID INT, Name VARCHAR(40), Salary DECIMAL(10,2), DOJ DATE);`

## Section B (Long Answer Questions)

### 1. What is Relational Algebra? Explain relational Algebra with Example. `[Topic 2.4 / 2.5]`

**Relational algebra** is a **procedural query language** that takes one or two relations as input and produces a new relation as output. It is the theoretical basis of SQL and query optimization.

Use `STUDENT(Roll, Name, Course, Marks)` and `DEPT`:

| Operation | Symbol | Meaning | Example |
|---|---|---|---|
| Select | $\sigma$ | Rows satisfying a condition | $\sigma_{Marks>80}(STUDENT)$ |
| Project | $\pi$ | Chosen columns | $\pi_{Name}(STUDENT)$ |
| Rename | $\rho$ | Rename relation/attributes | $\rho_{S}(STUDENT)$ |
| Union | $\cup$ | Tuples in R or S | $\pi_{Name}(CSE) \cup \pi_{Name}(ECE)$ |
| Intersection | $\cap$ | Tuples in both | $\pi_{Name}(CSE) \cap \pi_{Name}(ECE)$ |
| Difference | $-$ | In R, not in S | $\pi_{Name}(CSE) - \pi_{Name}(ECE)$ |
| Cartesian product | $\times$ | All combinations; m·n rows | $STUDENT \times COURSE$ |
| Join | $\bowtie$ | Matching combinations | $STUDENT \bowtie DEPT$ |
| Division | $\div$ | Related to **all** values | $ENROLL \div REQ$ |

**Combined example:** names of students with marks > 80: $\pi_{Name}(\sigma_{Marks>80}(STUDENT))$ → Rahul, Aman.

Set operations need **union-compatible** relations; join = $\sigma(\times)$.

### 2, 3 & 4. Library schema — Student(RollNo, Name, Father_Name, Branch), Book(ISBN, Title, Author, Publisher), Issue(RollNo, ISBN, Date_of_Issue). Write the queries in SQL and RA. `[Topic 2.6 / 2.9]`

:::parts
- **(i)** Find the roll number and name of all students of branch 'CSE'.
- **(ii)** Find the names of students who have issued a book published by 'ABC'.
- **(iii)** List the title and author of all books issued to the student 'RAM'.
- **(iv)** List the titles of all books issued on or before 1 December 2020.
- **(v)** List all books published by 'ABC'.
:::

> [!METHOD] Approach
> Student ↔ Issue join on RollNo, Issue ↔ Book join on ISBN. Natural join works because the column names match.

**(i) Roll number and name of all students of branch 'CSE'**

$$\pi_{RollNo, Name}(\sigma_{Branch='CSE'}(Student))$$
```sql
SELECT RollNo, Name FROM Student WHERE Branch = 'CSE';
```

**(ii) Name of students who have issued a book published by 'ABC'**

$$\pi_{Name}(\sigma_{Publisher='ABC'}(Student \bowtie Issue \bowtie Book))$$
```sql
SELECT DISTINCT S.Name
FROM Student S JOIN Issue I ON S.RollNo = I.RollNo
               JOIN Book B  ON I.ISBN = B.ISBN
WHERE B.Publisher = 'ABC';
```

**(iii) Title and author of all books issued to student 'RAM'**

$$\pi_{Title, Author}(\sigma_{Name='RAM'}(Student \bowtie Issue \bowtie Book))$$
```sql
SELECT B.Title, B.Author
FROM Student S JOIN Issue I ON S.RollNo = I.RollNo
               JOIN Book B  ON I.ISBN = B.ISBN
WHERE S.Name = 'RAM';
```

**(iv) Titles of all books issued on or before 1 December 2020**

$$\pi_{Title}(\sigma_{Date\_of\_Issue \le '01\text{-}12\text{-}2020'}(Issue \bowtie Book))$$
```sql
SELECT B.Title FROM Issue I JOIN Book B ON I.ISBN = B.ISBN
WHERE I.Date_of_Issue <= DATE '2020-12-01';
```

**(v) All books published by 'ABC'**

$$\sigma_{Publisher='ABC'}(Book)$$
```sql
SELECT * FROM Book WHERE Publisher = 'ABC';
```

### 5 & 6. Write about the different types of keys: Super key, Candidate key, Primary key, Foreign key, Alternate key, Composite key, Surrogate key. `[Topic 2.2]`

Use `STUDENT(Student_ID, Name, Email, Phone)` (Student_ID, Email and Phone each unique) and `MARKS(Mark_ID, Student_ID, Subject, Marks)`.

1. **Super key** — any set of attributes that uniquely identifies each tuple. e.g. {Student_ID}, {Student_ID, Name}, {Email, Phone}.
2. **Candidate key** — a minimal super key (remove any attribute and it stops being unique). e.g. {Student_ID}, {Email}, {Phone}.
3. **Primary key** — the candidate key chosen to identify tuples; unique and NOT NULL; only one per table. e.g. Student_ID.
4. **Alternate key** — candidate keys not chosen as primary key. e.g. Email, Phone.
5. **Foreign key** — attribute in one table referring to the primary key of another (or the same) table; maintains referential integrity. e.g. `MARKS.Student_ID → STUDENT.Student_ID`.
6. **Composite key** — a key consisting of two or more attributes. e.g. (Student_ID, Course_ID) in ENROLLMENT.
7. **Surrogate key** — an artificial key generated by the system (auto-increment/sequence) with no business meaning, used when no natural key exists. e.g. `Order_No` 1, 2, 3…
8. *(Unique key)* — values unique, one NULL allowed.

**Relationship:** Super key ⊇ Candidate key ⊇ Primary key; Candidate − Primary = Alternate.

### 7. Define constraint and its types. `[Topic 2.3]`

A **constraint** is a rule enforced on table columns to restrict the type of data that can be stored, ensuring accuracy and integrity. Operations violating a constraint are rejected.

1. **Domain constraints** — values must come from the attribute's domain:
   - `NOT NULL` — column can't be empty.
   - `CHECK` — value must satisfy a condition: `Age INT CHECK (Age >= 18)`.
   - `DEFAULT` — default value if none given: `City VARCHAR(20) DEFAULT 'Delhi'`.
   - Data type — `INT`, `DATE`…
2. **Key constraints** — `PRIMARY KEY` (unique + not null), `UNIQUE` (no duplicates).
3. **Entity integrity constraint** — primary key cannot be NULL.
4. **Referential integrity constraint** — foreign key must match a primary key value in the parent table or be NULL; actions ON DELETE CASCADE / SET NULL / NO ACTION.

```sql
CREATE TABLE Student (
  Roll    INT PRIMARY KEY,
  Name    VARCHAR(30) NOT NULL,
  Email   VARCHAR(50) UNIQUE,
  Age     INT CHECK (Age >= 17),
  City    VARCHAR(20) DEFAULT 'Delhi',
  Dept_ID INT REFERENCES Department(Dept_ID) ON DELETE SET NULL
);
```

### 8. Explain Joining and its different types (Natural, Cross, Left outer, Right Outer and Self) with example of each. `[Topic 2.5 / 2.9]`

A **join** combines rows from two or more tables based on a related column. It is a Cartesian product followed by a selection: $R \bowtie_{\theta} S = \sigma_{\theta}(R \times S)$.

Tables: **A(Number, Square)** = (2,4), (3,9), (4,16); **B(Number, Cube)** = (2,8), (3,27), (5,125).

**1. Cross join (×)** — every row of A with every row of B: 3 × 3 = 9 rows. `SELECT * FROM A CROSS JOIN B;`

**2. Natural join (⋈)** — matches on the common column Number; it appears once.
`SELECT * FROM A NATURAL JOIN B;` → (2,4,8), (3,9,27)

**3. Left outer join (⟕)** — all rows of A + matching B; NULL where no match.
`SELECT * FROM A LEFT JOIN B ON A.Number = B.Number;` → (2,4,8), (3,9,27), (4,16,NULL)

**4. Right outer join (⟖)** — all rows of B + matching A.
→ (2,4,8), (3,9,27), (5,NULL,125)

*(Full outer join ⟗ — union of both: all four rows.)*

**5. Self join** — a table joined with itself using aliases. `EMP(Emp_ID, Name, Mgr_ID)`:
```sql
SELECT E.Name AS Employee, M.Name AS Manager
FROM EMP E JOIN EMP M ON E.Mgr_ID = M.Emp_ID;
```
RA: $\pi_{E.Name, M.Name}(\rho_E(EMP) \bowtie_{E.Mgr\_ID = M.Emp\_ID} \rho_M(EMP))$

*(Also mention: inner/equi join — only matching rows using = ; theta join — any comparison operator.)*

### PYQ Q2(a). Explain the distinctions among super key, candidate key, composite key, primary key and foreign key with suitable example. *(7.5 marks)* `[Topic 2.2]`

Example tables: `STUDENT(Roll_No, Name, Email, Phone)` and `ENROLL(Roll_No, Course_ID, Grade)`.

| Key | Definition | Example |
|---|---|---|
| Super key | Any attribute set that uniquely identifies a row | {Roll_No}, {Roll_No, Name}, {Email} |
| Candidate key | Minimal super key | {Roll_No}, {Email}, {Phone} |
| Primary key | Chosen candidate key; unique + not null | Roll_No |
| Composite key | Key of 2+ attributes | (Roll_No, Course_ID) in ENROLL |
| Foreign key | Refers to a PK of another table | ENROLL.Roll_No → STUDENT.Roll_No |

**Distinctions:**
- Super key may have extra attributes; candidate key has none (minimal).
- Primary key is one of the candidate keys (chosen); the rest are alternate keys.
- A composite key is about **size** (2+ columns); it can itself be a primary/candidate key.
- A foreign key is about **linking tables**; it need not be unique and may be NULL.

$$\text{Super} \supseteq \text{Candidate} \supseteq \text{Primary}$$

### PYQ Q3(a). Emp(E#, ENAME, ECITY, SALARY), Dep(D#, DNAME, LOCATION, BUDGET), Emp_Dep(E#, D#, HOURS) — write RA for the queries. *(7.5 marks)* `[Topic 2.6]`

:::parts
1. Get all details of employees who live in MUMBAI with SALARY = 50000.
2. Get department numbers having BUDGET between 1,00,000 and 5,00,000.
3. Get the name of the department having maximum budget.
4. Get the department numbers whose location is 'DELHI' or 'CHENNAI'.
5. Get the employee-wise total working hours on departments.
:::

**1. All details of employees who live in MUMBAI with SALARY = 50000** — "all details", so no π:

$$\sigma_{ECITY='MUMBAI' \land SALARY=50000}(Emp)$$

**2. Department numbers having BUDGET between 1,00,000 and 5,00,000**

$$\pi_{D\#}(\sigma_{BUDGET \ge 100000 \land BUDGET \le 500000}(Dep))$$

**3. Name of the department having maximum budget**
Departments whose budget is less than some other department's budget can't be the maximum, so subtract them:
$$\pi_{DNAME}(Dep) - \pi_{D1.DNAME}\big(\sigma_{D1.BUDGET < D2.BUDGET}(\rho_{D1}(Dep) \times \rho_{D2}(Dep))\big)$$
*(Alternative, extended RA:* $\pi_{DNAME}(Dep \bowtie \mathcal{G}_{MAX(BUDGET) \to BUDGET}(Dep))$*.)*

**4. Department numbers whose location is 'DELHI' or 'CHENNAI'**

$$\pi_{D\#}(\sigma_{LOCATION='DELHI' \lor LOCATION='CHENNAI'}(Dep))$$

**5. Employee-wise total working hours on departments** — aggregation is needed (extended RA, group by E#):

$${}_{E\#}\mathcal{G}_{SUM(HOURS)}(Emp\_Dep)$$
*(With names:* ${}_{E\#, ENAME}\mathcal{G}_{SUM(HOURS)}(Emp \bowtie Emp\_Dep)$*.)*

### PYQ Q3(b). Express Cross Join, Natural Join, left outer join and right outer join with suitable example of each. *(7.5 marks)* `[Topic 2.5]`

Take **STUDENT(Roll, Name, Dept_ID)** = (1, Amit, D1), (2, Ravi, D2), (3, Neha, D9) and **DEPT(Dept_ID, DName)** = (D1, CSE), (D2, ECE), (D3, ME).

**Cross join** $STUDENT \times DEPT$ — every student with every department: 3 × 3 = 9 rows, degree 3 + 2 = 5. *(Show the first 3 rows.)*

**Natural join** $STUDENT \bowtie DEPT$ — matches on Dept_ID (shown once):

| Roll | Name | Dept_ID | DName |
|---|---|---|---|
| 1 | Amit | D1 | CSE |
| 2 | Ravi | D2 | ECE |

**Left outer join** STUDENT ⟕ DEPT — all students; Neha has no matching department:

| Roll | Name | Dept_ID | DName |
|---|---|---|---|
| 1 | Amit | D1 | CSE |
| 2 | Ravi | D2 | ECE |
| 3 | Neha | D9 | NULL |

**Right outer join** STUDENT ⟖ DEPT — all departments; ME has no student:

| Roll | Name | Dept_ID | DName |
|---|---|---|---|
| 1 | Amit | D1 | CSE |
| 2 | Ravi | D2 | ECE |
| NULL | NULL | D3 | ME |

SQL: `SELECT * FROM STUDENT S LEFT JOIN DEPT D ON S.Dept_ID = D.Dept_ID;` (RIGHT JOIN for right).

### PYQ Q3(c). Relational algebra expression $\Pi_{M,N}(\sigma_{O=200}(U))$ — explain / write the SQL. *(7.5 marks; question partly cut off in the scan)* `[Topic 2.4 / 2.7]`

*Most likely asked: convert the RA to SQL / explain it.*

- $\sigma_{O=200}(U)$ — **select** the tuples of relation U whose attribute O equals 200.
- $\Pi_{M,N}(\dots)$ — **project** only attributes M and N of those tuples (duplicates removed).

**Equivalent SQL** (DISTINCT because π removes duplicates):
```sql
SELECT DISTINCT M, N
FROM U
WHERE O = 200;
```

*Example:* `U(M, N, O)` = (1, a, 200), (2, b, 100), (1, a, 200), (3, c, 200) → result: (1, a), (3, c).

> [!TIP] RA ↔ SQL mapping
> σ → WHERE, π → SELECT DISTINCT cols, × → FROM A, B, ⋈ → JOIN … ON, ∪/∩/− → UNION/INTERSECT/MINUS, ρ → AS.
