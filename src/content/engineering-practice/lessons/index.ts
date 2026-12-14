import type { Lesson } from '@/types';

export const lessons: Lesson[] = [
  {
    id: 'engineering-practice-foundations',
    slug: 'engineering-practice-foundations',
    title: 'Engineering Practice: From Fundamentals to Team Work',
    description: 'Turn programming basics into a repeatable workflow for solving, debugging, documenting, and collaborating on real problems.',
    category: 'Engineering Foundations',
    order: 1,
    difficulty: 'beginner',
    estimatedTime: 35,
    content: `## Why engineering practice matters

Knowing syntax is only one part of building software. Engineers also break down unclear problems, choose data structures, verify assumptions, diagnose failures, explain decisions, and work through changes with other people.

## Start with the smallest useful model

Before writing code, state:

1. What input arrives?
2. What output or side effect is expected?
3. What rules must always hold?
4. What invalid or boundary inputs might occur?
5. How will you verify the result?

For example, an expense tracker accepts an amount, date, and category; validates them; stores a record; and can summarize totals. A small object can model one expense. An array can hold a list. A map can group totals by category. Loops let the program visit every record to calculate those totals.

Variables name values that change or describe a concept. Conditions select a behavior. Loops repeat work over collections. Functions name a unit of behavior and help isolate decisions. Arrays preserve ordered collections; objects represent related fields; maps associate keys with values; sets maintain unique membership.

## A small implementation example

\`\`\`ts
type Expense = { category: string; amountCents: number };

function totalByCategory(expenses: Expense[]): Map<string, number> {
  const totals = new Map<string, number>();

  for (const expense of expenses) {
    const current = totals.get(expense.category) ?? 0;
    totals.set(expense.category, current + expense.amountCents);
  }

  return totals;
}
\`\`\`

The \`Expense\` type names the data model. The function receives an array and returns a map. The loop visits each expense once. The map stores one running sum per category. Integer cents avoid common floating-point currency rounding problems.

## Debugging as a method

Do not begin by changing random lines. Reproduce the issue, write down expected and observed behavior, minimize the input, locate the boundary where values diverge, and test one hypothesis at a time. Use a debugger or focused logs to inspect state. Remove sensitive values from logs. Add a regression test after fixing a reproducible bug.

## Handling disagreements and merge conflicts

A code conflict is not automatically a personal conflict. Read both changes, understand the behavior each branch intended, identify shared invariants, and integrate the intended behavior. Discuss trade-offs using examples and evidence rather than style preferences alone. If intent is unclear, ask the authors before deleting one side. After resolution, run focused tests and inspect the resulting diff.

## Read official documentation effectively

Start with the exact API or concept you need. Check the version and runtime assumptions, then read the definition, parameters, return value, errors, examples, and compatibility notes. Build a minimal experiment and compare observed behavior to the documentation. Use tutorials for orientation, but verify important behavior against the official reference and release notes.

## Professional checklist

- Name assumptions and constraints before coding.
- Prefer a direct data model over clever abstraction.
- Handle empty, malformed, duplicate, and boundary cases deliberately.
- Keep changes small enough to review.
- Explain the reason for a change and how it was verified.
- Treat tests, documentation, and communication as part of implementation.`,
    codeExamples: [
      {
        title: 'Aggregate values with a map',
        code: `type Expense = { category: string; amountCents: number };

function totalByCategory(expenses: Expense[]): Map<string, number> {
  const totals = new Map<string, number>();
  for (const expense of expenses) {
    totals.set(
      expense.category,
      (totals.get(expense.category) ?? 0) + expense.amountCents,
    );
  }
  return totals;
}`,
        explanation: 'A loop processes each record once; a map keeps one running total for each category.',
      },
    ],
    commonMistakes: [
      'Starting implementation before clarifying expected behavior and edge cases.',
      'Changing several things at once while debugging, so the cause stays unknown.',
      'Resolving a merge conflict by keeping one side without understanding its intent.',
      'Following an old tutorial without checking the official documentation for the installed version.',
    ],
    interviewQuestions: [
      {
        question: 'How do you approach a bug you cannot immediately explain?',
        answer: 'Reproduce it, record expected and observed behavior, minimize the case, inspect state at boundaries, test one hypothesis at a time, and add a regression test after the fix.',
        difficulty: 'beginner',
      },
      {
        question: 'How should a team resolve a code review disagreement?',
        answer: 'Compare the alternatives against requirements, examples, maintainability, and measurable behavior. Ask about unclear intent, document the decision, and avoid treating technical disagreement as personal criticism.',
        difficulty: 'intermediate',
      },
    ],
    exercises: [
      {
        id: 'engineering-breakdown',
        title: 'Break a small feature into steps',
        description: 'Plan an expense summary before coding: define input, output, invariants, invalid cases, and tests.',
        starterCode: '',
        solution: 'Input: expenses with category and amount in cents. Output: totals by category. Invariant: each valid expense contributes exactly once. Invalid cases: negative or malformed amount, empty category, empty input. Tests: empty list, one expense, repeated categories, multiple categories, invalid amount.',
        hints: ['Write examples before implementation.', 'Use integer minor currency units.'],
      },
    ],
    keyTakeaways: [
      'Programming fundamentals become engineering when paired with clear requirements and verification.',
      'Debugging should test a hypothesis against a reproducible case.',
      'Conflict resolution means preserving intended behavior, not blindly choosing a side.',
      'Use official documentation to confirm version-specific behavior.',
    ],
    nextLesson: 'engineering-practice-networking',
  },
  {
    id: 'engineering-practice-networking',
    slug: 'engineering-practice-networking',
    title: 'Engineering Practice: Internet, TCP/IP, DNS, and Firewalls',
    description: 'Trace how requests cross networks, resolve names, reach services, and pass through routing and firewall controls.',
    category: 'Networking and Web',
    order: 2,
    difficulty: 'beginner',
    estimatedTime: 35,
    content: `## The mental model

When an application calls an API, several layers cooperate. DNS maps a human-readable name to an address. IP routes packets toward a destination. TCP provides a reliable ordered byte stream between endpoints. TLS protects the connection. HTTP gives meaning to the application messages.

\`\`\`
Browser / API client
       | HTTP
       | TLS
       | TCP connection
       | IP packets
       v
Router / firewall / load balancer
       |
       v
Backend service : port
\`\`\`

This is a conceptual view; real networks may use additional tunnels, proxies, and transport versions.

## DNS, IP, ports, and routing

DNS resolves names such as \`api.example.com\` to one or more records. IP addresses identify network endpoints. Routers use destination addresses and routing tables to forward packets between networks. A port identifies a service endpoint on a host, such as a web server listening on 443 for HTTPS.

An application does not usually choose the full physical route. The operating system and network routers use routing tables and protocols to forward packets. Firewalls apply rules about which traffic may enter or leave a network or host.

## TCP and HTTP

TCP establishes a connection and provides ordered, retransmitted bytes while the connection remains healthy. HTTP messages are carried over a transport. HTTP/1.1 and HTTP/2 commonly use TCP; HTTP/3 uses QUIC over UDP while keeping HTTP semantics.

TCP does not know that bytes represent a JSON request or a database query. The application protocol defines that meaning. A port number is not a security boundary by itself; firewalls, authentication, and service configuration still matter.

## Practical diagnostic sequence

When a service is unreachable, work through layers:

1. Is the hostname spelled correctly and does DNS resolve?
2. Is the destination address reachable from this environment?
3. Is the expected port open and is the service listening?
4. Do firewall or network policies allow the connection?
5. Does TLS validate the hostname and certificate?
6. Does the HTTP request reach the expected route and return a status?

Avoid posting credentials, private hostnames, or customer data in shared logs and tickets.

## Firewalls and production boundaries

Firewalls use rules to reduce which network paths are reachable. A default-deny approach exposes only necessary ports and sources. Application authorization remains necessary even behind a firewall: internal networks can contain compromised clients or services.

Production services need timeouts and explicit connection error handling. DNS records can change, existing connections can fail, and a successful TCP connection does not guarantee that the application is healthy.

## Practice

- **Beginner:** Explain the roles of DNS, IP, TCP, port, TLS, and HTTP.
- **Intermediate:** Diagnose a case where DNS works but a service refuses the TCP connection.
- **Advanced:** Design inbound and outbound firewall rules for a public API, a private database, and a monitoring endpoint.`,
    codeExamples: [
      {
        title: 'Inspect the response from a service',
        code: `const response = await fetch("https://api.example.com/health", {
  signal: AbortSignal.timeout(3_000),
});

console.log(response.status);`,
        explanation: 'The timeout bounds how long the client waits. A successful connection still needs an HTTP status check and appropriate application behavior.',
      },
    ],
    commonMistakes: [
      'Treating DNS, routing, TCP, TLS, and HTTP as the same layer.',
      'Assuming a successful TCP connection proves an application is healthy.',
      'Assuming a firewall replaces service authentication and authorization.',
    ],
    interviewQuestions: [
      {
        question: 'What does TCP provide that IP alone does not?',
        answer: 'TCP provides an ordered reliable byte stream with retransmission and connection behavior. IP routes packets but does not itself provide application-level delivery guarantees.',
        difficulty: 'beginner',
      },
      {
        question: 'What is the difference between a port and an IP address?',
        answer: 'An IP address identifies a network endpoint; a port identifies a service endpoint on that host.',
        difficulty: 'beginner',
      },
    ],
    exercises: [
      {
        id: 'network-layer-diagnosis',
        title: 'Trace a connection failure',
        description: 'For each symptom—DNS lookup fails, connection refused, TLS certificate error, HTTP 404—identify the layer and next diagnostic.',
        starterCode: '',
        solution: 'DNS lookup fails: verify name/records/resolver. Connection refused: check address, port, listener, firewall. TLS error: validate certificate chain, hostname, clock, and configuration. HTTP 404: transport succeeded; inspect host, path, and route configuration.',
        hints: ['A 404 means the client received an HTTP response.', 'Connection refused usually happens before HTTP exists.'],
      },
    ],
    keyTakeaways: [
      'DNS resolves names; IP routes packets; ports identify services; TCP provides a reliable stream.',
      'TLS protects transport and HTTP defines application semantics.',
      'Diagnose connectivity layer by layer and bound network waits with timeouts.',
    ],
    prevLesson: 'engineering-practice-foundations',
    nextLesson: 'engineering-practice-data-quality',
  },
  {
    id: 'engineering-practice-data-quality',
    slug: 'engineering-practice-data-quality',
    title: 'Engineering Practice: Databases, Testing, and Defensive Security',
    description: 'Practise reliable data access, PostgreSQL and Redis fundamentals, automated tests, and defensive XSS and SQL injection prevention.',
    category: 'Data, Testing, and Security',
    order: 3,
    difficulty: 'intermediate',
    estimatedTime: 45,
    content: `## Persist data with explicit rules

A database stores data beyond the lifetime of one process. A relational database such as PostgreSQL models related records using tables, keys, constraints, and transactions. Redis is an in-memory data store commonly used for short-lived cache entries, counters, and coordination; it should not be treated as a durable source of truth unless its persistence and failure guarantees match the product's needs.

Use schema constraints to preserve invariants even if application code has a bug. Use transactions when multiple database changes must succeed or fail together. Parameterized queries keep values separate from SQL syntax. Indexes accelerate selected access patterns at the cost of storage and write work.

## Test behavior at useful boundaries

- **Unit tests:** check one small function or module with controlled dependencies.
- **Integration tests:** exercise multiple real components, such as an API route and a test database.
- **End-to-end tests:** verify a user-visible flow through the running system.

Write tests for successful behavior, invalid inputs, boundary values, authorization boundaries, and regressions. Use edge cases to clarify the contract rather than maximizing a coverage percentage without meaningful assertions.

## Defensive security: XSS and SQL injection

Cross-site scripting (XSS) is a class of bug where untrusted content is interpreted as executable browser content. Prevent it by using framework-safe text rendering, context-appropriate output encoding, careful sanitization only when rich HTML is required, restrictive Content Security Policy as defense in depth, and avoiding unsafe DOM sinks. Security tests should verify that untrusted input is displayed as data and cannot change the intended page behavior.

SQL injection occurs when untrusted values alter the meaning of a SQL statement. Use parameterized query APIs or a well-configured query builder; never construct SQL by concatenating user-controlled values. Database permissions should also be limited. A defensive lab should inspect code and verify parameter binding in an isolated test fixture; do not test against systems you do not own.

## Authentication and authorization are distinct

Authentication establishes who is making a request. Authorization checks whether that identity can perform this operation on this resource. A valid session or JWT is not proof that the caller may access every record. Test both authentication failures and per-resource access rules.

## Safe test checklist

- Test that each API input has bounds and expected types.
- Verify queries bind values separately from SQL text.
- Verify user-generated text is rendered as text by default.
- Check that session state is protected and sensitive tokens are not logged.
- Assert that unauthorized access is denied without exposing private data.
- Keep security tests local or within systems you are explicitly authorized to test.`,
    codeExamples: [
      {
        title: 'Parameterized database query',
        code: `const result = await db.query(
  "SELECT id, title FROM notes WHERE owner_id = $1 AND id = $2",
  [authenticatedUser.id, noteId],
);`,
        explanation: 'The database driver binds values separately from the query text, preserving the intended SQL structure.',
      },
      {
        title: 'Use Redis as a short-lived cache',
        code: `const key = \`profile:\${userId}\`;
const cached = await redis.get(key);
if (cached) return JSON.parse(cached);

const profile = await repository.findProfile(userId);
await redis.set(key, JSON.stringify(profile), { EX: 60 });
return profile;`,
        explanation: 'The database remains the source of truth. A short TTL limits how long stale cached data can remain.',
      },
    ],
    commonMistakes: [
      'Building SQL strings with untrusted values.',
      'Treating a valid login as authorization to every resource.',
      'Relying on a cache as the only copy of important data without explicit durability guarantees.',
      'Testing security controls only on the happy path.',
      'Treating CSP as a replacement for safe output handling.',
    ],
    interviewQuestions: [
      {
        question: 'Why use both database constraints and application validation?',
        answer: 'Application validation gives useful errors and enforces business rules at the API boundary. Database constraints protect persistent invariants across all writers and catch races or missed validation.',
        difficulty: 'intermediate',
      },
      {
        question: 'How are XSS and SQL injection prevented at a high level?',
        answer: 'For XSS, treat untrusted content as text, use context-aware encoding, carefully sanitize intentional rich HTML, and add CSP as defense in depth. For SQL injection, use parameterized queries and restrict database privileges.',
        difficulty: 'intermediate',
      },
    ],
    exercises: [
      {
        id: 'secure-data-access-review',
        title: 'Review a data access boundary',
        description: 'Inspect a local sample API design and list its validation, query parameterization, ownership checks, cache TTL, and test coverage.',
        starterCode: '',
        solution: 'The review should confirm bounded schema validation; parameter binding; authenticated owner scoping; a cache key containing the owner/resource identity; explicit TTL and invalidation; tests for invalid input and cross-owner denial; and no sensitive values in logs.',
        hints: ['Check both data shape and caller permissions.', 'Cache keys must separate users and resources.'],
      },
    ],
    keyTakeaways: [
      'PostgreSQL constraints and transactions protect persistent data invariants.',
      'Redis is useful for ephemeral fast access but requires a clear source-of-truth and invalidation plan.',
      'Automated tests should cover boundaries, regressions, and authorization.',
      'Defend against XSS with safe output handling and SQL injection with parameterized queries.',
    ],
    prevLesson: 'engineering-practice-networking',
    nextLesson: 'engineering-practice-measure-and-optimize',
  },
  {
    id: 'engineering-practice-measure-and-optimize',
    slug: 'engineering-practice-measure-and-optimize',
    title: 'Engineering Practice: Benchmark, Profile, and Improve',
    description: 'Measure database, network, API, cache, serialization, rendering, and AI pipeline latency before optimizing algorithms or infrastructure.',
    category: 'Performance and Measurement',
    order: 4,
    difficulty: 'intermediate',
    estimatedTime: 40,
    content: `## Optimize from evidence

Performance work begins by defining a user-visible target and measuring the current system. A benchmark is useful only when its workload resembles real usage and its environment is recorded. Keep a baseline so a change can be compared rather than judged by intuition.

## Measure the whole request

Record duration at meaningful boundaries:

- **Network latency:** client-to-service and service-to-service time.
- **API latency:** request duration, including server work; examine p50, p95, and p99 rather than only averages.
- **Database latency:** query time, lock waits, pool waits, and rows scanned.
- **Serialization:** time and payload size for encoding/decoding.
- **Cache hit rate:** fraction of lookups served without the backing store.
- **Frontend rendering:** route load, JavaScript work, and user-perceived interaction.
- **AI pipeline latency:** only where an AI feature exists; split model call time from retrieval, prompt work, network wait, and post-processing.
- **Resource use:** CPU, memory, event-loop delay, connection pools, and queue depth.

Use traces to see where one request spends time. Use metrics for trends and saturation. Use structured logs for individual events and errors without recording secrets.

## Improve the actual bottleneck

Start by profiling a reproducible workload. If the database dominates, inspect query plans and indexes. If a network call dominates, consider caching, batching, or an asynchronous workflow. If serialization dominates, reduce redundant fields or payload size. If rendering dominates, profile the browser and defer non-critical work. If an algorithm dominates, choose a better data structure or complexity before micro-optimizing syntax.

## DSA as a performance tool

Arrays and sliding windows are useful for contiguous ranges. Hash maps help trade memory for faster lookup. Graph representations affect traversal cost. Before selecting an algorithm, state input size and required output; estimate time and space complexity; compare simple and optimized approaches; then test edge cases such as empty, duplicate, sorted, and large inputs.

Benchmark algorithm alternatives with the same generated input, warm-up, and repeated runs. Report distributions and input sizes. Do not claim a faster algorithm from one noisy timing sample.

## Performance report format

1. Target and workload.
2. Baseline environment and measurements.
3. Bottleneck evidence.
4. Change and expected mechanism.
5. Repeated result and trade-offs.
6. Regression tests and rollback condition.

## Practice

- **Beginner:** Record a baseline for one API endpoint.
- **Intermediate:** Attribute time among network, database, serialization, and rendering stages.
- **Advanced:** Compare two algorithms across small and large inputs and explain where the complexity crossover occurs.`,
    codeExamples: [
      {
        title: 'Measure repeated operations',
        code: `const samples: number[] = [];

for (let run = 0; run < 20; run += 1) {
  const started = performance.now();
  await runWorkload();
  samples.push(performance.now() - started);
}

samples.sort((a, b) => a - b);
console.log({ medianMs: samples[10], p95Ms: samples[18] });`,
        explanation: 'Repeated samples and percentiles show timing variation more clearly than a single run. A production benchmark should also control workload and environment.',
      },
    ],
    commonMistakes: [
      'Optimizing before measuring and changing multiple bottlenecks at once.',
      'Reporting only average latency, which hides slow tail requests.',
      'Comparing algorithm timings with different inputs or environments.',
      'Ignoring cache hit rate, connection pool waits, or queue buildup.',
      'Logging prompts, credentials, or personal data while measuring AI or API latency.',
    ],
    interviewQuestions: [
      {
        question: 'Why are p95 and p99 latency useful in addition to an average?',
        answer: 'Averages can hide a slow tail that affects a meaningful share of users. Percentiles show the latency below which a specified fraction of requests completed.',
        difficulty: 'beginner',
      },
      {
        question: 'How do you decide whether to optimize an algorithm or a database query?',
        answer: 'Measure and profile the relevant workload first. Compare time spent in application computation, queries, waits, and network operations; then improve the stage that dominates against the target.',
        difficulty: 'intermediate',
      },
    ],
    exercises: [
      {
        id: 'write-performance-baseline',
        title: 'Write a small performance report',
        description: 'Choose a workload and record environment, input size, repeated latency samples, a bottleneck hypothesis, and a measurable improvement target.',
        starterCode: '',
        solution: 'A useful report records runtime and machine, input shape and size, warm-up and repetitions, median/p95/p99, CPU/memory where relevant, the suspected bottleneck, the proposed change, and a regression guard.',
        hints: ['Keep the baseline and changed build comparable.', 'State the workload before reporting a number.'],
      },
    ],
    keyTakeaways: [
      'Measure representative workloads before changing code.',
      'Use percentiles and traces to find user-visible tail latency and bottlenecks.',
      'Include database, network, serialization, cache, rendering, and resource waits in the analysis.',
      'Algorithmic improvements should be benchmarked with controlled input and complexity reasoning.',
    ],
    prevLesson: 'engineering-practice-data-quality',
  },
];
