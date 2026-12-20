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