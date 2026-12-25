import { createFundamentalsLessons } from '@/content/cs-fundamentals/lessonFactory';

export const lessons = createFundamentalsLessons('dbms', [
  {
    slug: 'data-models-and-relational-design',
    title: 'Data Models and Relational Design',
    category: 'Foundations',
    description: 'Understand database systems, relational tables, keys, constraints, and how to model real entities.',
    difficulty: 'beginner',
    estimatedTime: 30,
    content: `## What is a DBMS?

A **database management system (DBMS)** is software that defines, stores, queries, protects, and recovers data. The database is the organized data; the DBMS is the system managing it. PostgreSQL, MySQL, SQLite, and SQL Server are relational DBMS products.

Databases solve problems plain files handle poorly: safe concurrent access, efficient search, integrity rules, access control, and transactions. The application asks for data declaratively; the DBMS chooses how to execute the request.

## The relational model

In a relational database, a **table** represents a relation, a row represents a record, and a column represents an attribute with a type. A **primary key** uniquely identifies a row. A **foreign key** references a key in another table and can enforce referential integrity.

\`\`\`sql
CREATE TABLE customers (
  id BIGINT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE
);

CREATE TABLE orders (
  id BIGINT PRIMARY KEY,
  customer_id BIGINT NOT NULL REFERENCES customers(id),
  total_cents INTEGER NOT NULL CHECK (total_cents >= 0)
);
\`\`\`

The customer-order relationship is one-to-many: one customer can have many orders; each order belongs to one customer. Constraints keep invalid states out of storage, even if multiple application code paths write to the database.

## Model from requirements

Start by identifying entities, their stable identifiers, attributes, and relationships. Ask which fields are required, which values must be unique, how deletes should behave, and which queries the product must support. Translate these into constraints and indexes, rather than relying only on application-level validation.

Normalization reduces duplicated facts: if a customer's email is copied into every order, changing it requires updating many rows and risks inconsistent values. Store a fact once when practical, then join related tables. Denormalization can be appropriate for measured read performance, but comes with update complexity.

## SQL and relational thinking

SQL describes the desired result, not a loop over physical rows. A join combines rows based on a relationship; aggregation summarizes groups. \`NULL\` means unknown or absent and does not behave like an ordinary value in comparisons.

## Common mistakes

- Confusing the DBMS product with the database data it manages.
- Omitting primary keys or treating a display name as a reliable identifier.
- Assuming a foreign key is automatically indexed in every DBMS.
- Storing money as floating-point values instead of an exact representation such as integer minor units or decimal types.
- Comparing a value to \`NULL\` using \`= NULL\` instead of \`IS NULL\`.`,
    commonMistakes: ['Putting all validation only in application code when multiple writers exist.', 'Using natural identifiers that can change as primary keys without considering consequences.', 'Assuming normalization means never joining tables.', 'Ignoring NULL semantics and relationship cardinality.'],
    keyTakeaways: ['A DBMS manages structured data and provides safe access and recovery.', 'Keys identify rows and connect related tables.', 'Constraints preserve data validity close to storage.', 'Design from entities, relationships, constraints, and actual query requirements.'],
    questions: [
      { question: 'What is the difference between a database and a DBMS?', answer: 'A database is the stored, organized data; the DBMS is the software that manages its structure, queries, access, concurrency, and recovery.', difficulty: 'beginner' },
      { question: 'Why use a foreign key?', answer: 'A foreign key expresses a relationship and allows the database to reject references to missing parent rows, preserving referential integrity across writers.', difficulty: 'beginner' },
    ],
    exercise: {
      title: 'Model a course enrollment system',
      description: 'Design tables for students, courses, and enrollments. Identify primary keys, foreign keys, uniqueness rules, and one important constraint. Explain why enrollment is a separate table.',
      starterCode: `-- students:\n-- courses:\n-- enrollments:\n-- Keys and constraints:\n-- Why a join table is needed:`,
      solution: `-- students(student_id PRIMARY KEY, name, email UNIQUE NOT NULL)\n-- courses(course_id PRIMARY KEY, title)\n-- enrollments(student_id REFERENCES students, course_id REFERENCES courses, enrolled_at, PRIMARY KEY(student_id, course_id))\n-- The join table represents the many-to-many relationship and prevents duplicate enrollment for the same student/course pair.`,
      hints: ['A student can take many courses and a course can have many students.', 'A composite key can enforce one enrollment per pair.'],
    },
  },
  {
    slug: 'normalization-and-sql-queries',
    title: 'Normalization and SQL Querying',
    category: 'Modeling and SQL',
    description: 'Use functional dependencies and normal forms to reduce anomalies, then query data with joins and aggregation.',
    difficulty: 'intermediate',
    estimatedTime: 35,
    content: `## Why normalize?

Normalization organizes facts to reduce unwanted duplication. Consider a table that stores order ID, customer email, product ID, product name, and quantity for every order line. The product name repeats; changing it requires multiple updates. If one row is missed, the database disagrees with itself.

These are **update**, **insert**, and **delete anomalies**. Normalization decomposes data into related tables while preserving the facts and their relationships.

## Functional dependencies and normal forms

A functional dependency \`A → B\` means a value of A determines one value of B. A candidate key uniquely determines all attributes. **First normal form (1NF)** uses atomic values rather than repeating groups. **Second normal form (2NF)** removes dependencies on only part of a composite candidate key. **Third normal form (3NF)** removes non-key attributes that depend transitively on a key.

The practical goal is not memorizing labels; it is asking: what fact does this row represent, what determines each attribute, and where will updates create inconsistency?

## Query building

\`\`\`sql
SELECT c.id, c.email, COUNT(o.id) AS order_count
FROM customers AS c
LEFT JOIN orders AS o ON o.customer_id = c.id
GROUP BY c.id, c.email
HAVING COUNT(o.id) >= 2
ORDER BY order_count DESC;
\`\`\`

\`FROM\` and \`JOIN\` define input rows, \`WHERE\` filters rows before grouping, \`GROUP BY\` forms groups, aggregate functions summarize, and \`HAVING\` filters groups. \`LEFT JOIN\` keeps unmatched customers and fills order columns with \`NULL\`; \`INNER JOIN\` keeps only matching rows.

## When denormalization is useful

Read-heavy systems may duplicate calculated or frequently accessed values to reduce joins. That is a deliberate performance trade-off: updates must maintain consistency, possibly through transactions, events, or rebuildable projections. Measure the query before denormalizing.

## Common mistakes

- Using \`WHERE\` for aggregate conditions that belong in \`HAVING\`.
- Assuming row order without \`ORDER BY\`.
- Turning a \`LEFT JOIN\` into an accidental inner join by filtering the nullable side in \`WHERE\`.
- Normalizing mechanically without understanding access patterns or consistency requirements.`,
    commonMistakes: ['Claiming 3NF means no repeated value can appear anywhere.', 'Writing queries without explicit join keys and creating accidental Cartesian products.', 'Assuming SQL result order is stable without ORDER BY.', 'Filtering NULL-extended rows and unintentionally discarding left-join results.'],
    keyTakeaways: ['Normalization is about dependencies and update anomalies, not a rule against every duplicate.', 'Use joins to reconstruct normalized relationships.', 'Filtering, grouping, and aggregate filtering happen at different query stages.', 'Denormalize intentionally and measure the consistency cost.'],
    questions: [
      { question: 'What anomalies does normalization help prevent?', answer: 'Update anomalies (one fact must be changed in many rows), insertion anomalies (a fact cannot be stored without unrelated data), and deletion anomalies (removing one row accidentally removes another fact).', difficulty: 'intermediate' },
      { question: 'What is the difference between WHERE and HAVING?', answer: 'WHERE filters individual input rows before grouping; HAVING filters groups after aggregation, often using aggregate results such as COUNT or SUM.', difficulty: 'intermediate' },
    ],
    exercise: {
      title: 'Normalize a repeating order table',
      description: 'A spreadsheet stores customer email, order ID, product name, product price, and quantity on each line. Propose a normalized schema and show a query for each order’s total.',
      starterCode: `-- Proposed tables and keys:\n\n-- How to calculate an order total:\nSELECT ...;`,
      solution: `-- customers(customer_id, email UNIQUE)\n-- orders(order_id, customer_id REFERENCES customers)\n-- products(product_id, name, current_price)\n-- order_items(order_id, product_id, quantity, unit_price_at_purchase, PRIMARY KEY(order_id, product_id))\n-- Store unit_price_at_purchase to preserve historical price.\nSELECT order_id, SUM(quantity * unit_price_at_purchase) AS total\nFROM order_items GROUP BY order_id;`,
      hints: ['An order can contain many products; products appear on many orders.', 'A historical order should not silently change when the current product price changes.'],
    },
  },
  {
    slug: 'indexes-and-query-planning',
    title: 'Indexes and Query Planning',
    category: 'Performance',
    description: 'Learn how indexes trade storage and write cost for faster lookups, and how a DBMS plans queries.',
    difficulty: 'intermediate',
    estimatedTime: 35,
    content: `## What an index does

An **index** is an auxiliary data structure that helps the DBMS find rows without scanning every row. A B-tree index keeps keys ordered and supports equality and range searches; hash indexes are generally suited to equality lookups, with engine-specific behavior. The table remains the source of truth; the index must be maintained when data changes.

\`\`\`sql
CREATE INDEX orders_customer_created_idx
  ON orders (customer_id, created_at DESC);
\`\`\`

This composite index can help queries that filter by \`customer_id\` and sort or range-filter by \`created_at\`. Column order matters: a composite B-tree commonly helps with its leading columns, so an index on \`(customer_id, created_at)\` is not automatically ideal for filtering only by \`created_at\`.

## Costs and selectivity

Indexes consume disk and memory and make inserts, updates, and deletes more expensive. An index on a low-selectivity column such as a boolean may not help much if most rows match. A query that returns a large fraction of a table may be faster with a sequential scan.

## Query planner

The **query planner** estimates candidate execution plans using table statistics and chooses an approach: scan type, join algorithm, and operation order. \`EXPLAIN\` reveals the estimated plan; \`EXPLAIN ANALYZE\` executes the query and reports observed work in supported engines. Compare estimates with actual row counts, and be careful running analyze on expensive or mutating statements.

## Reliable optimization workflow

1. Capture the slow query and representative parameters.
2. Measure latency, rows scanned/returned, and plan estimates versus actuals.
3. Find the expensive operation; don't assume it is the missing index.
4. Add or change one index, then measure read and write behavior.
5. Recheck after data volume and distribution change.

Indexes do not replace pagination, query limits, or selecting only needed columns. A covering index can avoid table lookups in some cases, but enlarges the index and couples it to query shape.

## Common mistakes

- Adding an index to every column.
- Ignoring leading-column rules on composite indexes.
- Testing with tiny data that cannot reveal a scan bottleneck.
- Treating one \`EXPLAIN\` plan as a permanent guarantee across changed data distributions.`,
    commonMistakes: ['Assuming every index improves every query.', 'Ignoring write amplification and index storage costs.', 'Confusing estimated rows with actual rows.', 'Creating an index whose leading columns do not match useful predicates.'],
    keyTakeaways: ['Indexes accelerate selected access paths by spending storage and write work.', 'Index column order matters, especially for composite indexes.', 'Use query plans and representative data to find actual bottlenecks.', 'Optimization is a measure-change-measure loop.'],
    questions: [
      { question: 'Why can adding an index make writes slower?', answer: 'Each insert, delete, or indexed-column update must also maintain the index structure. More indexes add storage, cache pressure, and write work.', difficulty: 'beginner' },
      { question: 'How would you investigate a slow query?', answer: 'Capture representative parameters, inspect the execution plan and actual row counts, identify scans/joins/sorts with excessive work, then make one targeted change and measure again under realistic data and load.', difficulty: 'intermediate' },
    ],
    exercise: {
      title: 'Design an access-path index',
      description: 'An endpoint returns the latest 20 orders for one customer. It filters by customer_id and orders by created_at descending. Propose an index and list what you would measure before and after adding it.',
      starterCode: `-- Query shape:\n-- SELECT ... WHERE ... ORDER BY ... LIMIT 20\n\n-- Candidate index:\n\n-- Evidence to collect before/after:`,
      solution: `-- CREATE INDEX orders_customer_created_idx ON orders (customer_id, created_at DESC);\n-- Compare execution plan, rows examined, latency distribution, index size, and write latency on representative data. Verify the chosen plan and pagination behavior.`,
      hints: ['Put the equality-filter column before the ordered/range column.', 'Measure write performance as well as the endpoint read.'],
    },
  },
  {
    slug: 'transactions-and-concurrency',
    title: 'Transactions and Concurrency Control',
    category: 'Transactions',
    description: 'Use ACID transactions, understand isolation anomalies, and select safe strategies for concurrent updates.',
    difficulty: 'advanced',
    estimatedTime: 40,
    content: `## Transaction and ACID

A **transaction** groups operations into a logical unit. **Atomicity** means all or none of the unit is applied; **consistency** means declared invariants remain valid; **isolation** controls how concurrent transactions interact; **durability** means committed results survive failures according to the system's guarantees.

\`\`\`sql
BEGIN;
UPDATE accounts SET balance = balance - 500 WHERE id = 10;
UPDATE accounts SET balance = balance + 500 WHERE id = 20;
COMMIT;
\`\`\`

If a required update fails, the application should roll back rather than leave a partial transfer. The database can enforce checks such as nonnegative balances, but application logic must still handle missing rows, insufficient funds, and retryable errors.

## Isolation anomalies

Concurrent transactions can observe inconsistent behavior:

- **Dirty read:** read another transaction's uncommitted change.
- **Non-repeatable read:** the same row changes between reads.
- **Phantom:** a repeated range query sees newly matching rows.
- **Lost update:** one write overwrites another based on stale data.

Isolation levels vary by DBMS. Serializable isolation aims to produce an outcome equivalent to some serial order, but may abort transactions that must be retried. Snapshot/MVCC-based implementations often allow readers to see a consistent snapshot while writers proceed, with engine-specific constraints.

## Locks, MVCC, and optimistic control

Locks coordinate conflicting operations. **MVCC** keeps versions so readers can often proceed without blocking writers. Optimistic approaches allow work to proceed and detect conflicts at commit; pessimistic locking reserves access earlier. Choose based on conflict rate and correctness needs.

## Production transaction design

Keep transactions short. Do not hold database locks while calling a slow external payment service. Use idempotency keys and durable workflow/outbox patterns when one business operation spans a database and another service; a normal SQL transaction cannot atomically commit an unrelated remote API call.

## Common mistakes

- Believing ACID automatically enforces business rules not declared in schema or code.
- Assuming all databases implement isolation levels identically.
- Retrying every failure without ensuring the operation is idempotent.
- Keeping locks open during user interaction or network calls.`,
    commonMistakes: ['Assuming a multi-statement operation is atomic without an explicit transaction.', 'Treating all isolation levels as identical across vendors.', 'Calling a remote service while holding a long-running transaction.', 'Retrying non-idempotent transactions after uncertain outcomes.'],
    keyTakeaways: ['Transactions protect groups of changes and their invariants.', 'Isolation levels define what concurrent work can observe.', 'MVCC and locks are implementation techniques with different behavior.', 'External side effects need idempotency and workflow design beyond a local DB transaction.'],
    questions: [
      { question: 'What does ACID stand for?', answer: 'Atomicity, Consistency, Isolation, and Durability. Together these describe important transaction guarantees, with exact behavior depending on DBMS configuration and failure model.', difficulty: 'beginner' },
      { question: 'Why might a serializable transaction need to be retried?', answer: 'The database may detect that concurrent execution cannot be safely serialized and abort one transaction. The application should retry only when it can safely repeat the whole operation, typically with bounded retries and idempotent behavior.', difficulty: 'advanced' },
    ],
    exercise: {
      title: 'Make a transfer safe',
      description: 'Design a transaction for transferring money between accounts. State how you prevent a negative balance, what you do if the destination account is missing, and how you avoid duplicate transfers after a client retry.',
      starterCode: `-- Transaction outline:\n-- 1. Validate/debit:\n-- 2. Credit:\n-- 3. Commit/rollback:\n-- Retry/idempotency strategy:`,
      solution: `-- Use a transaction; conditionally debit only when balance >= amount and verify one row changed; credit the destination and verify it exists; commit only if both succeed, otherwise roll back. Record a unique idempotency/transfer key in the same transaction so a client retry returns the prior result instead of charging twice.`,
      hints: ['Use a conditional update or appropriate row lock for the balance check.', 'The idempotency record must be coordinated transactionally with the transfer.'],
    },
  },
  {
    slug: 'recovery-replication-and-nosql',
    title: 'Recovery, Replication, and NoSQL Trade-offs',
    category: 'Reliability and Scale',
    description: 'Connect write-ahead logging and backups to recovery, then compare replication and relational/NoSQL choices.',
    difficulty: 'advanced',
    estimatedTime: 40,
    content: `## Crash recovery and backups

Databases use logs to recover from failures. In **write-ahead logging (WAL)** systems, required log records are persisted before corresponding data pages are considered safely written. After a crash, recovery can redo committed work and undo or ignore incomplete work according to the engine's design.

A **backup** is a recoverable copy of data. A backup is useful only if it can be restored within the required recovery time and to an acceptable recovery point. Test restores, protect backup credentials, and keep copies isolated from the failure or attack that could affect production.

## Replication

Replication copies changes from one database node to others. A primary may accept writes while replicas serve reads. **Synchronous replication** can wait for replicas and reduce acknowledged-data loss risk at a latency/availability cost; **asynchronous replication** is faster but replicas can lag and recent acknowledged writes may not yet be copied.

Read-after-write consistency is not guaranteed when a read is routed to a lagging replica. Applications may route a user's immediate follow-up read to the primary or use a consistency mechanism.

## Relational and non-relational systems

Relational databases provide structured schemas, joins, constraints, and transactions across related records. NoSQL is a broad family: document, key-value, wide-column, and graph databases have different models and query patterns. Choose around access patterns, consistency, operational needs, and data relationships—not a slogan that one category always scales better.

An application may use more than one storage system, but each extra system adds backups, monitoring, failure modes, and data consistency work.

## CAP as a failure-mode lens

During a network partition, a distributed system cannot always provide both linearizable consistency and availability for every request. CAP is about behavior under partitions, not a simple permanent choice of only two properties. Real designs make decisions per operation and may reject or delay some requests to preserve correctness.

## Common mistakes

- Treating replicas as backups; replication can copy accidental deletes or corruption.
- Assuming a successful async-replicated write is present on every replica.
- Choosing NoSQL before writing down query and consistency requirements.
- Quoting CAP as a reason to ignore normal latency, durability, or availability trade-offs.`,
    commonMistakes: ['Never testing restore procedures.', 'Sending latency-sensitive reads to replicas without considering lag.', 'Treating replication as disaster recovery.', 'Treating all NoSQL databases as one data model.'],
    keyTakeaways: ['Logs help make recovery deterministic; backups provide a separate recovery source.', 'Replication improves read capacity or availability but introduces lag and consistency choices.', 'Choose data models from relationships and access patterns.', 'CAP describes trade-offs under a partition, not every everyday database decision.'],
    questions: [
      { question: 'Why is replication not a substitute for backups?', answer: 'Replication copies changes, including accidental deletion, corruption, or malicious writes. Backups provide independent historical recovery points and must be tested by restoring them.', difficulty: 'intermediate' },
      { question: 'What is replica lag, and how can it affect an application?', answer: 'Replica lag is delay between a primary commit and its appearance on a replica. A user may write successfully and then read stale data if the next read goes to a lagging replica.', difficulty: 'advanced' },
    ],
    exercise: {
      title: 'Choose a read-after-write strategy',
      description: 'An application writes a user profile to a primary and immediately reads it back. Reads are usually served by replicas. Describe the stale-read risk and give two ways to meet the user expectation.',
      starterCode: `// Why can the read be stale?\n\n// Strategy 1:\n// Trade-off:\n\n// Strategy 2:\n// Trade-off:`,
      solution: `// An asynchronous replica may not have received/applied the committed update yet.\n// Strategy 1: route this user's immediate read to the primary; this adds primary read load.\n// Strategy 2: use a consistency token/session mechanism and wait until a replica has applied the relevant position; this adds implementation complexity and possibly latency.`,
      hints: ['The primary commit and replica application are separate events.', 'Distinguish consistency guarantees from load balancing.'],
    },
  },
]);
