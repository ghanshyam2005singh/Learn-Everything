import type { Lesson } from '@/types';

export const backendReferenceLessons19To27: Lesson[] = [
  {
    id: 'backend-ref-scaling-performance-2',
    slug: 'backend-ref-scaling-performance-2',
    title: 'Scaling and Performance Part 2',
    description: 'Design scalable backends with load balancing, caching, queues, backpressure, autoscaling, and observable capacity limits.',
    category: 'Backend Engineering Reference',
    order: 51,
    difficulty: 'advanced',
    estimatedTime: 55,
    content: `## Definition

Scaling changes a system's ability to serve more work without unacceptable latency or failure. Performance makes a unit of work consume fewer resources or complete sooner. Chapter 19 builds on basic optimization by focusing on distributed bottlenecks: traffic distribution, shared caches, queues, saturation, and capacity planning.

## Intuition: scale the constraint, not the whole system

A backend request usually crosses networking, application code, a cache, a database, and sometimes external APIs. The slowest constrained stage decides throughput. Adding replicas before identifying that constraint may leave the database or a lock as the limit. Measure latency and utilization, then change one bottleneck at a time.

## Source context

This lesson is an original study guide for the chapter: https://backend-from-first-principle.vercel.app/19-scaling-and-performance-part-2/

## Load balancing and horizontal scaling

A load balancer distributes requests across stateless application replicas. Shared state should live in a database or external cache, not local memory, because no replica should depend on earlier requests landing on it.

- **Vertical scaling:** more CPU or memory for one instance. Simple, but has an upper limit and downtime risk.
- **Horizontal scaling:** more instances. Better fault tolerance and capacity, but adds routing, consistency, and deployment complexity.
- **Autoscaling:** add capacity from measured demand. A CPU target is not always enough; queue depth or request latency can be better signals.

## Statelessness and traffic distribution

App replicas should not require the next request to reach the same pod. Keep sessions in signed tokens or shared stores, externalize uploaded files, and preserve idempotency for retries. Health checks distinguish process liveness from readiness: a live but database-blocked process should not receive traffic. Rolling or blue-green deployments should drain connections and preserve capacity during replica changes.

## Data and infrastructure scale-out

Replicas scale request handling, while data scale-out needs partitioning. Range or hash sharding spreads keys across databases but complicates cross-shard joins and hot-key balancing. A CDN offloads public cacheable responses close to users; origin shields and cache keys prevent a single regional cache miss from becoming a thundering herd. A queue absorbs bursts and decouples producers from consumers, but adds delay, duplicate delivery, retry policy, and an operational backlog. Microservices isolate ownership and deployment, but multiply network calls, observability, and distributed failure modes. Serverless scales rapidly and minimizes servers, yet cold starts, burst limits, and per-invocation cost constrain latency-sensitive or continuous workloads.

## Caching layers

Caches reduce repeated work, but introduce freshness and invalidation concerns.

| Cache type | Example | Main trade-off |
|---|---|---|
| Browser/CDN | Public image or page | Fast for users; stale data needs invalidation |
| Application | Computed profile | Fast but consistency and memory use are local concerns |
| Distributed | Redis response cache | Shared across replicas; network and failure behavior remain |
| Database | Buffer pool/query cache | Not a substitute for application-level cache choices |

## Backpressure and overload

At capacity, accepting every request creates longer queues and cascades. Backpressure means the producer slows or fails work instead of allowing unbounded accumulation. Node.js code can combine concurrency limits with bounded queues; it should return a recoverable 503 when the limit is exceeded rather than wait forever.

## Practical example: bounded concurrency

The following helper limits simultaneous outbound operations. The semaphore wrapper prevents an endpoint from opening thousands of database or API calls at once:

\`\`\`ts
async function runLimited<T>(
  tasks: (() => Promise<T>)[],
  limit: number,
): Promise<T[]> {
  const results = new Array<T>(tasks.length);
  let next = 0;

  async function worker() {
    while (true) {
      const index = next++;
      if (index >= tasks.length) return;
      results[index] = await tasks[index]!();
    }
  }

  await Promise.all(Array.from({ length: Math.min(limit, tasks.length) }, worker));
  return results;
}

const summaries = await runLimited(
  accountIds.map(id => () => fetchAccountSummary(id)),
  20,
);
\`\`\`

This pattern limits work inside one process. In distributed systems, enforce an overall limit at the gateway or a shared coordinator, because workers in separate instances otherwise multiply the same limit.

## Capacity and observability

Track p50/p95/p99 latency, throughput, error rate, queue depth, saturation, connection pool usage, cache hit rate, and database wait time. Load tests should resemble realistic traffic and include failure scenarios. Scaling a service with a 100 ms database delay may make its connection pool the next bottleneck.

## Production considerations

Use timeouts on every outbound call, retry only transient failures, and add jitter to retry schedules. Add circuit breakers for failing dependencies. Graceful shutdown should stop accepting work and drain in-flight requests. Capacity planning should test headroom, not just the busiest minute seen in production.

## Common mistakes

- Adding replicas without finding the actual bottleneck.
- Caching mutable data without a clear freshness policy.
- Retrying aggressively and multiplying traffic during an outage.
- Letting queues grow indefinitely instead of applying backpressure.
- Scaling from CPU averages while a queue or database pool is saturated.

## Implementation thinking

Begin with one measured endpoint. Identify latency stages, current saturation, and expected traffic. Set an error budget and load-test target. Add caching or concurrency limits only after proving the bottleneck and defining invalidation or release behavior. Verify under slow and failed dependencies.

## Practice

- **Beginner:** Explain the difference between latency, throughput, and utilization.
- **Intermediate:** Choose a cache key and invalidation rule for a frequently read, occasionally edited profile.
- **Advanced:** Design overload controls for a queue-based import service that must protect a database during a 10x traffic burst.`,
    codeExamples: [{
      title: 'Bound simultaneous async work',
      code: `async function runLimited<T>(tasks: (() => Promise<T>)[], limit: number): Promise<T[]> {
  const results = new Array<T>(tasks.length);
  let next = 0;
  async function worker() {
    while (next < tasks.length) {
      const index = next++;
      results[index] = await tasks[index]!();
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, tasks.length) }, worker));
  return results;
}`,
      output: 'At most limit tasks execute concurrently per process.',
      explanation: 'A shared next index distributes work among workers, while results preserve input order.',
    }],
    commonMistakes: ['Scaling before measuring','Using cache TTLs as a substitute for consistency requirements','Unbounded queues','Treating retries as guaranteed success'],
    interviewQuestions: [
      { question: 'What is the difference between horizontal and vertical scaling?', answer: 'Vertical scaling adds resources to one instance; horizontal scaling adds instances. Horizontal scaling improves fault tolerance and capacity ceilings but introduces routing and distributed-state challenges.', difficulty: 'beginner' },
      { question: 'How do you choose when to autoscale?', answer: 'Use a metric that reflects pressure and has capacity headroom. CPU, request latency, queue depth, and connection saturation may all be relevant; capacity should scale before latency becomes unacceptable.', difficulty: 'intermediate', followUp: ['Why is one replica not enough for availability?'] },
      { question: 'How does backpressure protect a distributed system?', answer: 'It prevents producers from submitting work faster than consumers can safely process it. The system rejects, delays, or sheds load before queues and dependencies become unbounded.', difficulty: 'advanced' }
    ],
    exercises: [{ id: 'capacity-plan', title: 'Create a capacity plan', description: 'Choose metrics and a load-test target for an API endpoint.', starterCode: 'Endpoint: /orders\nExpected peak: ...\nBottleneck hypothesis: ...', solution: 'State peak rate, p95/p99 targets, database and connection limits, cache hit assumptions, autoscaling signals, and graceful failure behavior.', hints: ['Separate throughput from latency.', 'Include dependency failure tests.'], testCases: [{ input: 'peak 1000 req/s, p99 target 300 ms', expected: 'Plan includes load test, saturation metric, and backpressure threshold' }] }],
    keyTakeaways: ['Measure the bottleneck before scaling','Stateless replicas simplify horizontal scaling','Caches trade freshness for speed','Bound queues and concurrency','Scale, test, and degrade gracefully'],
    prevLesson: 'backend-ref-scaling-performance-1',
    nextLesson: 'backend-ref-concurrency-parallelism',
  },
  {
    id: 'backend-ref-concurrency-parallelism',
    slug: 'backend-ref-concurrency-parallelism',
    title: 'Concurrency and Parallelism',
    description: 'Distinguish concurrency from parallelism and use async I/O, workers, locks, atomics, and queues safely in Node.js.',
    category: 'Backend Engineering Reference',
    order: 52,
    difficulty: 'intermediate',
    estimatedTime: 50,
    content: `## Definition

Concurrency means managing several tasks whose lifetimes overlap. Parallelism means executing multiple tasks simultaneously on different processors or cores. Concurrency is possible on one core; parallelism requires multiple execution units.

## Intuition: waiting and working are different

Node.js handles I/O concurrency because async operations do not occupy the JavaScript thread while a socket or database waits. A Promise represents work that may finish later. A worker thread or process executes JavaScript in parallel instead of only scheduling waits.

## Source context

This chapter: https://backend-from-first-principle.vercel.app/20-concurrency-and-parallelism/

## OS threads, runtimes, and scheduling

An operating system thread owns an execution stack and is scheduled by the kernel. Processes isolate address spaces and are usually stronger boundaries than threads. In Node.js, the event loop schedules JavaScript callbacks while libuv and the operating system complete I/O; that overlap is concurrency, not necessarily parallel computation. Go goroutines are lightweight logical tasks multiplexed by a runtime onto worker threads. Java virtual threads likewise add a lightweight concurrency abstraction, while platform threads remain used underneath. Each model still needs bounded pools: goroutines or virtual threads waiting on an external dependency can consume sockets and memory.

## Threads, processes, and Node.js

The main Node.js thread runs event callbacks and application JavaScript. libuv and the operating system handle many I/O operations. CPU-heavy JavaScript should usually be offloaded to worker threads or separate processes so it does not delay timers and HTTP callbacks.

| Mechanism | Suitable for | Coordination cost |
|---|---|---|
| Async I/O | HTTP, databases, files | Low; many overlapping requests |
| Worker threads | CPU work within one process | Shared memory, message passing, ownership |
| Child processes | Isolation and separate runtimes | IPC and process lifecycle |
| Cluster/process pool | Horizontal capacity | Load balancing and shared state |

## Races and synchronization

Race conditions occur when outcome depends on timing. A lock gives one execution unit mutually exclusive access to a critical section. It adds blocking and deadlock risk; lock ordering, deadlines, and TTLs are necessary. Channels communicate state and intent between concurrent units and can express ownership without shared mutation. Atomics provide narrow low-cost operations, but do not compose into a full transaction. The JavaScript \`Promise\` model does not make variables thread-safe across worker threads or processes.

## Race conditions and atomicity

A race occurs when outcome depends on task timing. In JavaScript, two async callbacks can both read a counter before either writes it. Per-process increments are not distributed locks. Database updates and reservations need atomic operations or transactions.

Use the SQL UPDATE ... SET remaining = remaining - 1 WHERE remaining > 0 RETURNING * statement for a resource sale rather than a read-check-write sequence. The database serializes or rejects conflicting updates according to its transaction isolation rules.

## Practical example: worker thread

The worker thread API keeps expensive computation out of the request loop:

\`\`\`ts
import { Worker } from 'node:worker_threads';

function hashInWorker(value: string): Promise<number> {
  return new Promise((resolve, reject) => {
    const worker = new Worker(new URL('./hash-worker.js', import.meta.url), {
      workerData: value,
    });
    worker.once('message', resolve);
    worker.once('error', reject);
  });
}

const result = await hashInWorker('report-2026-12');
\`\`\`

The main thread sends a copy of worker data and receives a result by message. Large ArrayBuffer values can be transferred where ownership rules are understood, but application objects should not be accidentally shared through mutations.

## Deadlocks, starvation, and backpressure

Locks can deadlock if two tasks acquire resources in opposite orders. Set lock TTLs and acquire in a consistent order. Starvation occurs when one class of work is continually delayed. Queue fairness and priorities need explicit design. Backpressure prevents jobs from outrunning their available workers.

## Production considerations

Node cluster replicas can share CPU, but shared state still belongs in external storage for correctness. Worker pools should have bounded sizes. Worker failure should be observable and recoverable. CPU work should avoid large synchronous JSON parsing on the event loop.

## Common mistakes

- Calling async code “parallel” without tracing execution units.
- Using Promise.all for thousands of unbounded tasks.
- Assuming JavaScript variables are automatically locked.
- Building distributed locks without renewal, TTL, or fencing.
- Blocking the event loop with synchronous crypto or parsing.

## Interview-ready comparison

- Promise: overlap waiting, not necessarily multiple execution units.
- Worker thread: separate JS thread in one process.
- Process: separate memory and lifecycle; IPC is required.
- Cluster: multiple processes serving traffic.

## Practice

- **Beginner:** Give one concurrency and one parallelism example.
- **Intermediate:** Convert a read-check-write inventory update to an atomic database operation.
- **Advanced:** Explain fencing for distributed workers and why TTL alone may not prevent an old worker from committing a write.`,
    codeExamples: [{ title: 'Atomic inventory update', code: `const result = await db.query(
  'UPDATE inventory SET quantity = quantity - $1 WHERE sku = $2 AND quantity >= $1 RETURNING quantity',
  [requested, sku],
);`, output: 'The update returns no row if insufficient quantity remains.', explanation: 'The database performs the check and mutation atomically instead of relying on a separate read.' }],
    commonMistakes: ['Confusing asynchronous and parallel','Unbounded Promise.all','Using local variables as distributed locks','Blocking the event loop'],
    interviewQuestions: [
      { question: 'Is Node.js single-threaded?', answer: 'Application JavaScript in the primary Node.js thread uses an event loop. Node and libuv can use pools and the system can have worker threads or processes, so the complete runtime is not limited to one thread.', difficulty: 'beginner' },
      { question: 'When should you use a worker thread?', answer: 'Use worker threads for CPU-heavy work that would block the event loop, when isolation and parallel execution are useful, and when message passing fits the workload.', difficulty: 'intermediate' },
      { question: 'Why is a read then write unsafe for inventory?', answer: 'Two concurrent requests can observe the same stock and both attempt to reserve it. The database update or transaction should enforce the quantity invariant atomically.', difficulty: 'advanced' }
    ],
    exercises: [{ id: 'race-scenario', title: 'Find the race', description: 'Explain every interleaving in a coupon redemption that reads usage and writes usage + 1.', starterCode: 'Read usage; if usage < limit, increment usage.', solution: 'Two requests may both read below the limit and update the same value. Use an atomic conditional update or transaction and audit the result.', hints: ['Consider concurrent callbacks.', 'Use a database rule, not an application-only counter.'] }],
    keyTakeaways: ['Concurrency is overlap; parallelism is simultaneous execution','Async I/O avoids waiting on the event loop','Use worker threads for blocking CPU work','Atomic database operations prevent common races','Bound pools and queues'],
    prevLesson: 'backend-ref-scaling-performance-2',
    nextLesson: 'backend-ref-docker-kubernetes-cicd',
  },
  {
    id: 'backend-ref-docker-kubernetes-cicd',
    slug: 'backend-ref-docker-kubernetes-cicd',
    title: 'Docker, Kubernetes, and CI/CD',
    description: 'Package services reproducibly, operate them on Kubernetes, and ship with observable, reversible CI/CD pipelines.',
    category: 'Backend Engineering Reference',
    order: 53,
    difficulty: 'advanced',
    estimatedTime: 60,
    content: `## Definition

A container packages an application and its dependencies into a runnable filesystem plus process configuration. Kubernetes schedules containers and maintains desired application behavior across a cluster. CI/CD automates verification and delivery from source control to environments.

## Intuition

A container solves “runs on the developer machine but differs in production” only after the image and configuration are designed consistently. Containers share the host kernel; they are isolation boundaries, not separate virtual machines. Kubernetes turns a cluster of machines into a scheduling and reconciliation system.

## Source context

https://backend-from-first-principle.vercel.app/21-docker-kubernetes-and-cicd/

## Linux isolation

Namespaced resources, including process IDs and network interfaces, control what a container process can see. Cgroups limit CPU and memory usage and can trigger eviction or throttling. Read-only filesystems, dropped capabilities, non-root users, and resource requests/limits reduce blast radius.

## Images and builds

An image is an immutable, layered artifact identified by a digest. Multistage Docker builds compile in a tool-heavy stage and copy only runtime output into a small final stage. Pin base images and dependencies, scan artifacts, and never bake credentials into layers.

\`\`\`dockerfile
FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY tsconfig.json src ./
RUN npm run build

FROM node:22-alpine
USER node
WORKDIR /app
COPY --from=build --chown=node:node /app/dist ./dist
COPY --from=build --chown=node:node /app/package*.json ./
RUN npm ci --omit=dev
CMD ["node", "dist/server.js"]
\`\`\`

The build stage has development tools and source; the final stage starts with a less exposed runtime layer. The digest, not only a mutable latest tag, should drive exact deployments.

## Kubernetes objects

A Pod is the smallest scheduling unit and can contain closely coupled containers. A Deployment declares replicas and replacement behavior for stateless applications. A Service provides stable network discovery and load balancing across selected Pods. Namespaces organize resources but are not a security boundary by themselves.

Probes have distinct jobs: startup reports that initialization is complete, liveness asks whether a restart may help, and readiness controls whether traffic reaches a Pod. A failing liveness check must not restart a temporarily slow dependency; readiness can remove traffic while recovery continues.

A HorizontalPodAutoscaler can add Pods from CPU or custom metrics. Vertical and cluster autoscalers address different resource levels. Autoscaling is not instant and must respect startup time and downstream capacity.

## CI/CD and delivery

CI verifies each proposed change with builds, tests, static analysis, security scans, and artifact creation. CD promotes the same immutable artifact through staged environments instead of rebuilding different binaries. A pipeline is the audit trail for code-to-release provenance.

Rollouts can use rolling updates, recreate, blue-green, or canary traffic. Rollbacks are useful, but a new process paired with an incompatible database migration can make rollback impossible. Use backward-compatible migrations and feature flags.

## Production considerations

Set CPU/memory requests and limits; alerts should distinguish saturation from Pod churn. Secret management, network policy, Pod security, image provenance, RBAC, and audit logs matter. Local Kubernetes is useful for learning, but managed control planes and operational ownership are not free.

## Common mistakes

- Running containers as root or copying secrets into images.
- Using latest for reproducible releases.
- Interpreting probe failures as proof of application bugs.
- Deploying a database migration without checking compatibility.
- Scaling Pods when the database or external dependency is the limiting resource.

## Practice

- **Beginner:** Create a multistage image for a compiled TypeScript service.
- **Intermediate:** Define deployment, service, readiness, and resource limits.
- **Advanced:** Plan a database-compatible canary rollout with automatic rollback and migration ownership.`,
    codeExamples: [{ title: 'Kubernetes probe configuration', code: `# Conceptual container probe settings
startupProbe:
  httpGet:
    path: /startup
  failureThreshold: 30
readinessProbe:
  httpGet:
    path: /ready
livenessProbe:
  httpGet:
    path: /live
  periodSeconds: 10`, output: 'Readiness removes unhealthy Pods from Service endpoints.', explanation: 'Startup, readiness, and liveness have separate purposes and thresholds.' }],
    commonMistakes: ['Using containers as the only security boundary','Tagging releases with latest','Restart-looping liveness probes','Unbounded resources','Deploying incompatible migrations'],
    interviewQuestions: [
      { question: 'What does a container isolate?', answer: 'Containers isolate process and resource views using kernel features such as namespaces and cgroups, while sharing the host kernel. They are not automatically a full VM security boundary.', difficulty: 'beginner' },
      { question: 'How do Deployment and Service differ?', answer: 'A Deployment declares desired replica behavior; a Service provides stable discovery and distributes traffic to selected Pods.', difficulty: 'intermediate' },
      { question: 'How should probes and rollouts be designed?', answer: 'Use startup for initialization, readiness to control traffic, and liveness only for restartable deadlocks. Rollouts should keep artifacts and schema backward-compatible and limit blast radius.', difficulty: 'advanced' }
    ],
    exercises: [{ id: 'release-plan', title: 'Design a safe deployment', description: 'Create a rollback and migration plan for an API schema change.', starterCode: 'Artifact: ...\nSchema change: ...\nRollback: ...', solution: 'Keep old and new readers/writers compatible, migrate in expand-and-contract stages, use a canary, monitor, and only roll back if application behavior remains compatible.', hints: ['Avoid dropping columns immediately.', 'Feature flags can decouple release from deployment.'] }],
    keyTakeaways: ['Images are immutable deployment artifacts','Namespaces and cgroups provide kernel-level isolation','Pods, Deployments, and Services serve different roles','Probes separate startup, traffic readiness, and restart needs','CI verifies; CD promotes one artifact'],
    prevLesson: 'backend-ref-concurrency-parallelism',
    nextLesson: 'backend-ref-automated-testing',
  },
  {
    id: 'backend-ref-automated-testing',
    slug: 'backend-ref-automated-testing',
    title: 'Automated Testing',
    description: 'Build a test strategy that verifies units, integrations, contracts, end-to-end behavior, performance, and safe releases.',
    category: 'Backend Engineering Reference',
    order: 54,
    difficulty: 'intermediate',
    estimatedTime: 55,
    content: `## Definition

Automated testing uses executable checks to verify behavior and expose regressions quickly. A test strategy chooses the smallest, fastest check that proves a requirement, not merely the largest possible suite.

## Intuition

Tests are executable specifications and failure detectors. A unit test isolates one behavior, an integration test proves collaboration across real boundaries, a contract test checks an agreed interface, and end-to-end testing exercises a user journey. More tests are not automatically better if they become slow or ambiguous.

## Source context

https://backend-from-first-principle.vercel.app/22-automated-testing/

## Test levels

| Level | Typical boundary | Main value |
|---|---|---|
| Unit | Function/class/module | Fast diagnosis of local logic |
| Integration | Database, broker, HTTP dependency | Real adapter behavior |
| Contract | Producer/consumer API | Interface compatibility |
| E2E | Browser/API/user workflow | Product journey and configuration |
| Load | Capacity and latency | Performance limits and resource behavior |

## Test doubles

A stub supplies a fixed answer. A fake implements an in-memory substitute with behavior. A spy records calls. A mock verifies interactions and is most useful for a small, stable protocol. Test doubles avoid cost and nondeterminism, but an over-mocked unit can pass while adapters fail in production.

## Practical example

Refactor logic to inject an interface and test success and failure without a real service:

\`\`\`ts
interface InvoiceStore {
  find(id: string): Promise<{ totalCents: number } | null>;
}

export async function invoiceLabel(store: InvoiceStore, id: string) {
  const invoice = await store.find(id);
  return invoice ? \${invoice.totalCents / 100} USD : 'missing';
}

// Unit test: fake store returns a known invoice.
// Integration test: replace fake with PostgreSQL and verify schema/query behavior.
\`\`\`

The first test proves formatting. It does not prove SQL or the database driver. Integration tests prove that boundary, while a contract test can verify another service's exact expectations.

## Coverage and quality

Coverage reports what executable code was reached; it does not prove behavior or edge coverage. Mutations, assertions, and meaningful branch tests may reveal stronger weaknesses. Flaky tests pass or fail without code changes, often because of shared state, wall-clock assumptions, external services, or unstable ordering. Quarantine flaky tests only with ownership and a repair deadline.

## TDD and engineering workflow

Test-driven development writes a failing behavioral check, makes the smallest implementation pass, and refactors with tests green. TDD is a feedback loop, not a requirement that every private line gets a test. Property-based tests can verify invariants across many generated inputs.

## Load and pipeline

Load tests establish throughput and latency under realistic traffic, including dependency slowdown and saturation. CI should run fast checks on pull requests and longer suites in controlled environments. The pipeline should publish artifacts once, scan dependencies, and require relevant contract or integration checks before deployment.

## Production considerations

Isolate test databases and credentials. Use deterministic clocks and IDs. Seed state explicitly and tear it down. Contract checks should run on producer and consumer changes. Synthetic monitoring complements tests because tests cannot know every production dependency.

## Common mistakes

- Calling a mocked HTTP call an integration test.
- Maximizing coverage without assertion quality.
- Sharing mutable state between tests.
- Sleeping in tests instead of synchronization.
- Releasing only because unit tests passed.

## Practice

- **Beginner:** Write unit cases for positive, zero, negative, and missing input.
- **Intermediate:** Replace a mock-only HTTP test with a consumer contract and testcontainer integration.
- **Advanced:** Build a pipeline that has fast feedback, contract checks, E2E smoke, and load gates with clear thresholds.`,
    codeExamples: [{ title: 'A small fake and unit test', code: `const fakeStore: InvoiceStore = {
  async find(id) { return id === 'A1' ? { totalCents: 1250 } : null; },
};

console.assert(await invoiceLabel(fakeStore, 'A1') === '12.5 USD');
console.assert(await invoiceLabel(fakeStore, 'none') === 'missing');`, output: 'Both assertions pass when behavior is implemented correctly.', explanation: 'The fake replaces the storage boundary while the function remains under test.' }],
    commonMistakes: ['Mocking every dependency','Using line coverage as a quality score','Sharing database state','Treating sleep as synchronization','Ignoring flaky tests'],
    interviewQuestions: [
      { question: 'What is the difference between unit and integration testing?', answer: 'A unit test isolates local behavior. An integration test exercises real collaboration across modules or external boundaries and finds adapter, configuration, and protocol defects.', difficulty: 'beginner' },
      { question: 'What does coverage measure?', answer: 'It measures whether executable code or branches were reached, not whether each requirement is correct or every meaningful scenario is asserted.', difficulty: 'intermediate' },
      { question: 'How should a test suite be designed?', answer: 'Use fast local tests for local logic, integration and contract tests for boundaries, focused E2E for critical journeys, and load tests for capacity. Keep each level deterministic and observable.', difficulty: 'advanced' }
    ],
    exercises: [{ id: 'test-plan', title: 'Plan an invoice checkout suite', description: 'Map one requirement to unit, integration, contract, E2E, and load checks.', starterCode: 'Requirement: ...', solution: 'Define a total calculation unit test, database integration test, payment API contract, checkout E2E, and load threshold. State isolation and cleanup.', hints: ['Do not repeat every requirement at every level.', 'Use real services for the integration boundary that matters.'] }],
    keyTakeaways: ['Test the smallest boundary that proves a requirement','Doubles do not replace real adapter tests','Coverage is evidence, not correctness','Contracts prevent provider-consumer drift','Flakiness must be diagnosed and owned'],
    prevLesson: 'backend-ref-docker-kubernetes-cicd',
    nextLesson: 'backend-ref-message-brokers-kafka',
  },
  {
    id: 'backend-ref-message-brokers-kafka',
    slug: 'backend-ref-message-brokers-kafka',
    title: 'Message Brokers and Kafka',
    description: 'Design durable event flows with append-only logs, partitions, consumer groups, offsets, delivery semantics, and schema evolution.',
    category: 'Backend Engineering Reference',
    order: 55,
    difficulty: 'advanced',
    estimatedTime: 65,
    content: `## Definition

A message broker transports and often durably stores units of work or events. Apache Kafka is a distributed append-only log organized into topics and partitions. Producers append records; consumers read by offset and can process independently.

## Intuition

A queue often models tasks: one consumer should perform a task. A Kafka topic models an ordered stream: many consumer groups can independently derive state or trigger side effects. Kafka is not a database replacement, but it is a strong integration and event-history primitive.

## Source context

https://backend-from-first-principle.vercel.app/23-message-brokers-and-kafka/

## Topics, partitions, and offsets

A partition preserves record order for records sharing its partition and is the unit of parallelism and replication. A key is commonly used to place related events in the same partition. A partition key does not guarantee a global order across keys.

An offset identifies a record position. A consumer group assigns partitions among members. With five partitions and two active members, one member can receive more partitions than the other; adding beyond partition count creates idle consumers. Offsets commit how far processing has advanced. Committing too early risks loss; committing after side effects risks duplicates unless the side effect is idempotent.

## Delivery semantics and retention

Kafka offers at-least-once, at-most-once, or effectively exactly-once outcomes only with carefully scoped transactions and idempotency. In distributed systems, neither Kafka alone nor a database alone can hide an application-side duplicate.

Retention keeps old records for time or size and is independent of consuming a record. A replayable log enables rebuilding derived state, debugging, and independent consumers. Compact topics retain the latest value for a key instead of every historical event.

## Schemas and operations

Use a schema registry or a versioned schema format. Backward and forward compatibility rules depend on whether old or new consumers arrive first. Field additions and ignored unknown fields are safer than renaming or changing types. Include event ID, event type, occurred time, and tenant identity while avoiding secrets.

## Practical example: transactional outbox

Writing an order and publishing an event must not lose either half. A transactional outbox writes the order and an outbox row in one database transaction:

\`\`\`ts
await db.transaction(async trx => {
  const order = await trx.orders.create({ id: orderId, status: 'CREATED' });
  await trx.outbox.create({
    id: crypto.randomUUID(),
    topic: 'orders.created',
    key: orderId,
    payload: JSON.stringify({ orderId, totalCents: order.totalCents }),
  });
});

// A separate publisher reads unpublished rows, publishes, and marks them published.
// The consumer stores event ID and ignores duplicates.
\`\`\`

This pattern uses a separate publisher and replayable outbox; it does not require an atomic producer-to-database protocol. CDC can replace app-managed outbox rows by observing database changes, with trade-offs in schema, ownership, and operational setup.

## Kafka Stream processing

Kafka Streams-style processors transform, aggregate, join, or window records. State stores need restoration and changelogs. Exactly-once processing needs producer and consumer transactions; external side effects still need deduplication.

## Production considerations

Monitor consumer lag, rebalance frequency, partition skew, broker disk, ISR health, retries, and dead-letter flow. Replication protects availability, but is not a substitute for backups or disaster recovery. Batch size and linger improve throughput with latency trade-offs.

## Common mistakes

- Global ordering assumptions across partitions.
- Committing offsets before work is safely persisted.
- Publishing mutable objects or secrets instead of versioned events.
- Adding partitions and changing keys without hot-partition analysis.
- Using retries without idempotency or dead-letter handling.

## Practice

- **Beginner:** Explain a topic, partition, offset, and consumer group.
- **Intermediate:** Design an outbox publisher and duplicate-safe consumer.
- **Advanced:** Compare event outbox, CDC, and direct producer publishing for an order system.`,
    codeExamples: [{ title: 'Outbox write and durable publish', code: `await db.transaction(async trx => {
  await trx.orders.insert({ id: 'o-1', status: 'CREATED' });
  await trx.outbox.insert({
    eventId: crypto.randomUUID(),
    topic: 'orders.created',
    key: 'o-1',
  });
});
// Publisher transactionally claims and sends rows, then marks them delivered.`, output: 'Order and event intent commit atomically in the database.', explanation: 'The outbox avoids losing an event while the order is committed.' }],
    commonMistakes: ['Committing offsets too early','Assuming global partition order','No schema compatibility policy','No idempotent consumer','Ignoring dead-letter work'],
    interviewQuestions: [
      { question: 'How do partitions and consumer groups relate?', answer: 'Partitions are units of storage, ordering, and parallelism. Members of one consumer group divide partition assignments; each partition is normally read by one active member in that group.', difficulty: 'beginner' },
      { question: 'What does at-least-once delivery mean?', answer: 'A record may be delivered more than once after an uncertain offset commit or failure, so the consumer must use idempotency and stable event IDs.', difficulty: 'intermediate' },
      { question: 'When would you use the outbox pattern?', answer: 'Use it when a database transaction must publish an event safely. It writes event intent with business data and later publishes it, avoiding an uncoordinated database-and-broker split transaction.', difficulty: 'advanced' }
    ],
    exercises: [{ id: 'kafka-model', title: 'Design an order event stream', description: 'Choose partitions, keys, schema fields, offset policy, and duplicate behavior.', starterCode: 'Topic: ...\nKey: ...\nConsumer: ...', solution: 'Use order or customer key intentionally, version payload fields, retain event IDs, process partitions sequentially per key, and deduplicate side effects.', hints: ['Partition keys control co-location.', 'Commit after durable processing or with an inbox table.'] }],
    keyTakeaways: ['Kafka is an append-only, replayable log','Partitions define parallelism and key order','Consumer groups divide partitions','Delivery semantics require idempotency','Outbox and CDC solve database-event coordination'],
    prevLesson: 'backend-ref-automated-testing',
    nextLesson: 'backend-ref-websockets-realtime',
  },
  {
    id: 'backend-ref-websockets-realtime',
    slug: 'backend-ref-websockets-realtime',
    title: 'WebSockets and Real-Time Systems',
    description: 'Understand WebSocket upgrade, frames, lifecycle, backpressure, authentication, and horizontally scaled real-time delivery.',
    category: 'Backend Engineering Reference',
    order: 56,
    difficulty: 'advanced',
    estimatedTime: 55,
    content: `## Definition

A WebSocket is a persistent, full-duplex connection established from HTTP and then exchanged through a framed protocol. It enables low-latency server pushes after the connection is open. It is appropriate when truly continuous or bidirectional communication is needed.

## Intuition

Polling asks repeatedly whether something changed. Server-Sent Events push server-to-client updates over HTTP. WebSockets allow both directions over one connection and avoid repeated request setup, but introduce connection state and distributed routing concerns.

## Source context

https://backend-from-first-principle.vercel.app/24-websockets-and-real-time-systems/

## Handshake and frames

The client requests an Upgrade during HTTP/1.1. The server must validate origin, authentication state, host, and protocol negotiation before accepting. On HTTP/2/HTTP/3 implementations may use different protocol mechanisms and a library may expose a transport abstraction.

After upgrade, each message or close control is carried in frames. The protocol supports text and binary messages, fragmentation, ping/pong, and close status. Applications should define message schemas and size limits; the transport does not make JSON messages secure or validated.

## Lifecycle

A connection begins with authentication and authorization, registers user subscriptions, receives or sends messages, and eventually times out or closes. Heartbeats detect stale network state. A disconnect is normal: clients need reconnection with exponential jitter and resubscription, and servers should clean subscription state.

Replay is a separate concern. A live WebSocket can push a new event but must not be the only source for a snapshot or missed event. Use an event ID and sequence or fetch a snapshot after reconnect.

## Practical example

The server can bound a per-socket write queue and reject oversized packets:

\`\`\`ts
const MAX_QUEUE_BYTES = 1_000_000;

function publish(socket: WebSocket, message: unknown) {
  if (socket.readyState !== WebSocket.OPEN) return;
  if (socket.bufferedAmount + JSON.stringify(message).length > MAX_QUEUE_BYTES) {
    socket.close(1013, 'Try again later');
    return;
  }
  socket.send(JSON.stringify(message));
}

socket.on('message', data => {
  if (data.length > 64 * 1024) {
    socket.close(1009, 'Message too large');
  }
});
\`\`\`

This protects a process from unbounded memory, but not every distributed producer. The application may need admission control and shared pub/sub limits.

## Horizontal scaling

Long-lived connections are pinned to a server unless routing migrates them. Sticky routing alone is not the full design. A message published on server A needs a shared broker or pub/sub transport to reach a subscription on server B. Redis pub/sub is fast but does not preserve every event; a durable broker or database outbox can be used for replay-sensitive delivery.

Scale consideration: N users × M rooms membership combinations can create fan-out. Store subscriptions compactly and filter server-side or at an edge. Backpressure should shed low-priority updates or coalesce snapshots rather than allocate one buffer per event.

## Security and authorization

Authenticate on the upgrade and authorize channel subscription independently. Tokens may outlive a connection, so revocation and channel permissions need explicit checks. Validate origin and transport TLS, rate-limit connections and messages, and isolate tenant data in topic and subscription rules.

## Common mistakes

- Treating a socket as the database or source of truth.
- Using sticky sessions instead of shared fan-out.
- Sending every update to every subscriber.
- No reconnection and missed-event protocol.
- Unbounded per-client queues or message size.

## Practice
- **Beginner:** Compare polling, SSE, and WebSocket use cases.
- **Intermediate:** Implement reconnect with subscription replay and event IDs.
- **Advanced:** Design a 100k-user presence fan-out service with hot-room limits and durable miss recovery.`,
    codeExamples: [{ title: 'Bounded socket publishing', code: `function publish(ws: WebSocket, payload: unknown) {
  const bytes = JSON.stringify(payload).length;
  if (ws.readyState !== WebSocket.OPEN) return;
  if (ws.bufferedAmount + bytes > 1_000_000) {
    ws.close(1013, 'overloaded');
    return;
  }
  ws.send(JSON.stringify(payload));
}`, output: 'A slow client is disconnected before buffered output becomes unbounded.', explanation: 'The check includes JSON size and existing transport buffering.' }],
    commonMistakes: ['No message size validation','No reconnection replay protocol','Sticky sessions mistaken for horizontal fan-out','Unbounded queues','Only checking authorization at upgrade'],
    interviewQuestions: [
      { question: 'How is WebSocket different from HTTP?', answer: 'A WebSocket begins with an HTTP upgrade and then becomes a persistent full-duplex framed connection. HTTP requests remain finite request/response interactions, although HTTP/2 and streaming add their own capabilities.', difficulty: 'beginner' },
      { question: 'How does WebSocket fan-out scale?', answer: 'Connections are distributed across instances and routing/sharing is required. A pub/sub broker or stream relays updates between instances; durable replay and hot-room controls may be needed.', difficulty: 'intermediate' },
      { question: 'How should a client recover after reconnecting?', answer: 'Reauthenticate, resubscribe, send its last sequence/event ID, and request a snapshot or replay for missed changes. The server should make replay and live delivery reconcile without duplicate business effects.', difficulty: 'advanced' }
    ],
    exercises: [{ id: 'realtime-model', title: 'Design an auction channel', description: 'Specify authentication, event sequence, reconnect behavior, scaling, and backpressure.', starterCode: 'Channel: ...\nReplay source: ...', solution: 'Authenticate channel access, publish versioned bid events with sequence IDs, fan out by pub/sub, retain recent events or state, and coalesce or drop low-priority updates when overloaded.', hints: ['A socket may miss events while disconnected.', 'Do not trust client-supplied user identity.'] }],
    keyTakeaways: ['WebSockets begin with an HTTP upgrade','Frames need application-level validation and limits','Disconnects require reconnect and replay planning','Shared pub/sub enables cross-instance delivery','Backpressure protects slow clients'],
    prevLesson: 'backend-ref-message-brokers-kafka',
    nextLesson: 'backend-ref-openapi',
  },
  {
    id: 'backend-ref-openapi',
    slug: 'backend-ref-openapi',
    title: 'OpenAPI Specification',
    description: 'Create a machine-readable API contract that supports validation, documentation, clients, mocks, and compatibility checks.',
    category: 'Backend Engineering Reference',
    order: 57,
    difficulty: 'intermediate',
    estimatedTime: 45,
    content: `## Definition

OpenAPI is a structured description of an HTTP API: paths, operations, parameters, request and response schemas, authentication, status codes, and examples. Machine-readable contracts enable documentation, generated clients, validation, mocks, and automated compatibility checks.

## Intuition

An API is a promise among systems. Without a precise contract, each caller can interpret status codes, optional fields, formats, and error bodies differently. OpenAPI turns that agreement into a reviewable artifact and helps different teams verify it.

## Source context

https://backend-from-first-principle.vercel.app/25-openapi-specification/

## Contract-first versus code-first

Contract-first starts by reviewing and publishing OpenAPI, then generates or checks server and client implementations. Code-first derives or annotates a contract from runtime code. Neither is inherently superior: contract-first gives API design review priority; code-first reduces duplicate editing where tooling is reliable.

In code-first workflows, generate the contract in CI and compare it with a reviewed baseline. In contract-first workflows, validate that runtime routing and response schemas implement every promised operation. Avoid unchecked drift in both approaches.

## Path, operation, and schema design

Use stable resource paths, explicit HTTP methods and status codes, reusable component schemas, security schemes, parameter constraints, and examples. Distinguish required from nullable and specify formats such as dates or UUIDs. Avoid placing secrets in examples.

Versioning may use URL, headers, or media types. HTTP semantics and backward compatibility matter more than the version mechanism; removing fields or tightening validation can break consumers.

## Practical example

This partial specification models one read operation:

\`\`\`yaml
openapi: 3.1.0
info:
  title: Order API
  version: 1.0.0
paths:
  /orders/{orderId}:
    get:
      security:
        - bearerAuth: []
      parameters:
        - name: orderId
          in: path
          required: true
          schema:
            type: string
            format: uuid
      responses:
        '200':
          description: The order
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Order'
components:
  securitySchemes:
    bearerAuth:
      type: http
      scheme: bearer
  schemas:
    Order:
      type: object
      required: [id, status]
      properties:
        id: { type: string, format: uuid }
        status: { type: string, enum: [CREATED, PAID] }
\`\`\`

The specification is reviewable without running the server. Generated documentation and clients use the same models, but generated code must not be blindly trusted to implement authorization or domain invariants.

## Validation and compatibility

Request validation catches malformed input but does not replace server authorization or business rules. Response checks catch accidental field leakage or status drift. Contract tests can validate provider and consumer interactions. CI should reject breaking changes unless a planned major-version policy permits them.

## Production considerations

Publish a versioned specification with build provenance. Redact private implementation details. Separate API docs from secret configuration. Support pagination, problem response formats, and common error headers consistently. Rate-limit generated clients only when the product can enforce it.

## Common mistakes

- Keeping a static OpenAPI file unrelated to runtime behavior.
- Marking optional fields as required or every field as nullable.
- Using 200 for every outcome instead of meaningful status codes.
- Generating public examples containing credentials or real customer data.
- Treating schema validation as authorization.

## Practice

- **Beginner:** Specify a POST endpoint and one 4xx response.
- **Intermediate:** Add pagination, bearer authentication, and a reusable problem response.
- **Advanced:** Add a breaking-change detector to CI and define a compatibility policy.`,
    codeExamples: [{ title: 'Compact OpenAPI response contract', code: `responses:
  '404':
    description: Order was not found
    content:
      application/problem+json:
        schema:
          type: object
          required: [title, status]
          properties:
            title: { type: string }
            status: { type: integer }`, output: 'Callers can parse an explicit, typed problem response.', explanation: 'The content type and fields define the consumer-visible error contract.' }],
    commonMistakes: ['Code and specification drift','Schema as authorization','Internal data in examples','Ambiguous optional/nullable fields','Breaking changes without review'],
    interviewQuestions: [
      { question: 'What is OpenAPI used for?', answer: 'It describes HTTP APIs in a machine-readable format for documentation, validation, generated clients, mocks, and automated contract checks.', difficulty: 'beginner' },
      { question: 'What is contract drift?', answer: 'Contract drift occurs when runtime behavior and the published specification disagree. It can arise from manual editing, different annotations, or generated output not matching deployment.', difficulty: 'intermediate' },
      { question: 'How does contract-first differ from code-first?', answer: 'Contract-first makes the API design artifact the starting point and implementation follows it; code-first derives or annotates contract from code. Both require CI checks and compatibility review to prevent drift.', difficulty: 'advanced' }
    ],
    exercises: [{ id: 'openapi-design', title: 'Specify an order endpoint', description: 'Write OpenAPI for create, read, and 4xx behavior.', starterCode: 'openapi: 3.1.0\n...', solution: 'Include operation IDs, UUID parameters, bearer auth, required fields, response bodies, status codes, and reusable problem responses.', hints: ['Avoid implementation-only fields.', 'Document security separately from examples.'] }],
    keyTakeaways: ['OpenAPI is a machine-readable API promise','Required and nullable are distinct','Contract-first and code-first both need drift checks','Validation complements authorization','CI should detect breaking changes'],
    prevLesson: 'backend-ref-websockets-realtime',
    nextLesson: 'backend-ref-ai-agents-loop-engineering',
  },
  {
    id: 'backend-ref-ai-agents-loop-engineering',
    slug: 'backend-ref-ai-agents-loop-engineering',
    title: 'AI Agents and Loop Engineering',
    description: 'Engineer bounded agent loops with observation, planning, tools, evaluation, human controls, and auditable failure handling.',
    category: 'Backend Engineering Reference',
    order: 58,
    difficulty: 'advanced',
    estimatedTime: 50,
    content: `## Definition

An AI agent is software that uses model-produced decisions to choose actions inside a defined environment. An engineering loop commonly observes state, chooses a next action, invokes a tool or model, evaluates evidence, and repeats with stopping and safety controls.

## Intuition

A normal function maps declared inputs to outputs. An agent maps changing evidence to possible actions, so it can handle open-ended tasks but is less predictable. Reliability requires explicit objectives, permissions, state, budgets, and deterministic control around model uncertainty.

## Source context

https://backend-from-first-principle.vercel.app/26-ai-agents-and-loop-engineering/

## The bounded loop

A safe educational loop is:

1. **Observe:** collect validated task state and known facts.
2. **Choose:** ask the model for an action or structured plan, constrained by an enum or schema.
3. **Tool:** execute only a allowlisted operation with scoped credentials and argument validation.
4. **Evaluate:** compare tool evidence against an objective and verify invariants.
5. **Stop:** return, retry safely, request human approval, or abort when budget or uncertainty limits are exceeded.

This module explains the architecture; it does not integrate a runtime AI service or API key. The loop can be exercised with deterministic fake observations and action handlers.

## Practical example

The control plane records state and only dispatches recognized, validated actions:

\`\`\`typescript
const ALLOWED_ACTIONS = new Set(['lookupInvoice', 'summarizeTicket']);

type AgentAction = { action: 'lookupInvoice'; invoiceId: string }
  | { action: 'summarizeTicket'; ticketId: string };

async function execute(action: AgentAction, tools: {
  lookupInvoice(id: string): Promise<unknown>;
  summarizeTicket(id: string): Promise<string>;
}) {
  if (!ALLOWED_ACTIONS.has(action.action)) throw new Error('disallowed action');
  if (action.action === 'lookupInvoice') {
    if (!/^inv-[a-z0-9-]+$/.test(action.invoiceId)) throw new Error('invalid invoice ID');
    return tools.lookupInvoice(action.invoiceId);
  }
  if (!/^tic-[a-z0-9-]+$/.test(action.ticketId)) throw new Error('invalid ticket ID');
  return tools.summarizeTicket(action.ticketId);
}
\`\`\`

The model proposes AgentAction data, but application code validates identifiers and dispatches operations. The example has no network or AI dependency.

## Reliability controls

Use typed outputs, schema validation, timeouts, step and token budgets, retry limits, and idempotency keys. Never let a free-form string become SQL or shell input. Tool results should be labeled as untrusted evidence and sanitized from prompt instructions embedded in documents.

Evaluation should include outcome assertions and invariants, not only model fluency. High-impact actions need human approval or a policy engine. The process should keep an audit trail containing prompt version, model metadata where permitted, action, tool arguments, result, and policy decision—without secrets or unnecessary personal data.

## Safety and production trade-offs

Agent loops can become expensive, enter cycles, or confuse stale evidence with final truth. Separate planner and executor permissions. For writes, use dry-runs, confirmation, least privilege, and rollback. Rate-limit and quarantine loops that exceed budgets. A simple deterministic workflow is better when actions and rules are fully known.

## Common mistakes

- Giving agents unrestricted shell or database credentials.
- Using the model output directly as executable code or SQL.
- Retrying tool calls without idempotency.
- No stop conditions or action budget.
- Treating a fluent answer as verified evidence.
- Logging secrets or untrusted content as trusted instructions.

## Practice

- **Beginner:** Draw observe/choose/tool/evaluate/stop and state a stop condition.
- **Intermediate:** Define typed actions and validation for a ticket lookup agent.
- **Advanced:** Design approval, audit, retry, prompt-injection defense, and rollback controls for a refund workflow.`,
    codeExamples: [{ title: 'Validate and dispatch a bounded action', code: `function validateAction(input: unknown): AgentAction {
  if (!input || typeof input !== 'object') throw new Error('invalid action');
  const candidate = input as Partial<AgentAction>; 
  if (candidate.action === 'lookupInvoice' && /^inv-[a-z0-9-]+$/.test(candidate.invoiceId ?? '')) {
    return candidate as AgentAction;
  }
  throw new Error('unsupported action');
}`, output: 'Only allowlisted, well-formed actions reach application tools.', explanation: 'Runtime validation prevents model text or malformed fields from becoming tool invocations.' }],
    commonMistakes: ['Unbounded loops','Unrestricted tool credentials','Model output interpolated into SQL or shell','No audit trail','No evaluation beyond a generated answer'],
    interviewQuestions: [
      { question: 'What is an AI agent?', answer: 'It is software that observes an environment, uses model-based decisions to select actions, invokes tools, and evaluates outcomes. It is more than a chat response because it can act and loop.', difficulty: 'beginner' },
      { question: 'How do you reduce agent uncertainty?', answer: 'Use typed action schemas, allowlisted tools, scoped credentials, argument validation, step budgets, idempotency, policy checks, and outcome evaluation.', difficulty: 'intermediate' },
      { question: 'When should an agent not be used?', answer: 'Avoid an agent where a deterministic workflow is clear, latency or cost is strict, or the environment cannot support reliable verification and permissions. Deterministic state machines are safer and cheaper.', difficulty: 'advanced' }
    ],
    exercises: [{ id: 'agent-loop', title: 'Specify a support agent', description: 'Define observations, allowlisted actions, budgets, approval gates, and audit fields.', starterCode: 'Goal: ...\nAllowed tools: ...', solution: 'Limit tools to read and draft actions, require approval for external writes, validate IDs, bound steps and retries, and evaluate the final state before reporting success.', hints: ['Prompt text is untrusted data.', 'Human approval is a state transition, not a delay only.'] }],
    keyTakeaways: ['Observe, choose, execute, evaluate, and stop explicitly','Tools need allowlists and runtime validation','Write actions need approval and idempotency','Budgets and audit trails bound uncertain behavior','Use a deterministic workflow when rules are sufficient'],
    prevLesson: 'backend-ref-openapi',
    nextLesson: 'backend-ref-url-shortener-system-design',
  },
  {
    id: 'backend-ref-url-shortener-system-design',
    slug: 'backend-ref-url-shortener-system-design',
    title: 'URL Shortener System Design',
    description: 'Design short URL creation and redirection, including identifier collision handling, cache strategy, hot keys, data models, and scale.',
    category: 'Backend Engineering Reference',
    order: 59,
    difficulty: 'advanced',
    estimatedTime: 55,
    content: `## Definition
A URL shortener creates a compact identifier that maps to a longer destination and redirects users to it. The central distributed-systems concern is generating and resolving stable identifiers under high redirect volume.

## Intuition

Most traffic is read-heavy: creation is infrequent while /slug requests are common. A short design may combine a unique key, cache, database, and redirect response. Operational decisions include custom aliases, expiry, privacy, abuse controls, and analytics accuracy.

## Source context

https://backend-from-first-principle.vercel.app/27-url-shortener-system-design/

## Requirements

Functional requirements include create, redirect, expiry, custom aliases when enabled, and disable/delete. Non-functional requirements include low redirect latency, high availability, collision resistance, abuse protection, observability, and retention limits. A 301 cache is broadly persistent and difficult to change, while 302 is more suitable for measured, mutable redirects.

## Identifier generation

Options include a counter encoded in Base62, a random key, a hash-derived key, or a coordination service. A counter is compact and ordered but can expose sequence or require range allocation. Random keys reduce predictable enumeration but need collision checks. Hashes can encode stable input but may require truncation and collision handling.

A common pattern stores the full short code as a primary key. If the code is Base62, a server should preserve a fixed alphabet and length. A retry can reuse an idempotency key instead of creating duplicate codes.

## Data model

A minimal record includes short code, destination URL, owner or tenant, created time, expiry, status, and version. Do not store plaintext credentials or analytics in the redirect record. Index lookups by code and owner, and partition/retain analytics separately if volume is large.

\`\`\`typescript
interface ShortUrl {
  code: string;
  destination: string;
  ownerId: string;
  createdAt: string;
  expiresAt?: string;
  active: boolean;
}

async function createShortUrl(db: Database, input: {
  destination: string;
  ownerId: string;
  idempotencyKey: string;
}) {
  return db.transaction(async trx => {
    const prior = await trx.shortUrls.findByIdempotency(input.ownerId, input.idempotencyKey);
    if (prior) return prior;
    return trx.shortUrls.create({
      code: await allocateCode(trx),
      destination: input.destination,
      ownerId: input.ownerId,
      idempotencyKey: input.idempotencyKey,
    });
  });
}
\`\`\`

The exact function would validate schemes and block unsafe private destinations for user-created URLs. allocateCode must return an unused code and the database unique constraint must remain the final collision guard.

## Redirect path and caching

Resolve code from a cache, then the database on a miss. Cache negative results briefly to prevent repeated nonexistent lookups, but not forever. Populate TTLs from expiry and revocation data. On cache miss due to an expired entry, enforce expiry in application logic.

## Hot-key and database scaling

A viral slug can overwhelm a cache node or database replica. Add CDN caching for public, immutable responses, local cache replicas, and per-key request limits. Partition data by code hash and keep analytics events in a separate stream. Avoid using a global cache key such as all-links.

Read replicas improve read capacity but may serve stale deletion status. For strong disable semantics, check an authoritative status or propagate invalidations before 302 responses. A 301 can remain in browser/CDN caches even after backend deletion.

## Redirect response and analytics

Record analytics asynchronously; a tracking database write must not block redirect latency. Use event IDs and deduplicate where counts need consistency. Sampling and retention control cost. Never place personally identifiable information in plain URLs or analytics events unless required and disclosed.

## Production considerations

Validate destination scheme and resolve private network targets if the service fetches metadata. Canonicalize user input without silently changing redirect meaning. Apply rate limits, abuse detection, malware checks, audit logs, and deletion workflows. Metrics include redirects by status, cache hit rate, p99 latency, DB misses, and hot-key traffic.

## Common mistakes

- Losing the database unique constraint around a random or hash code.
- Using 301 for immediately revocable links.
- Ignoring hot-key sharding and cache stampede.
- Counting every click synchronously in the redirect path.
- Keeping analytics forever or exposing personal data.
- Creating duplicate URLs on retried create requests.

## Practice

- **Beginner:** Explain code creation and redirect lookup data flow.
- **Intermediate:** Add cache miss, negative cache, expiry, and collision handling.
- **Advanced:** Design a 100k req/s viral redirect path with CDN, hot-key isolation, analytics, and revocation.`,
    codeExamples: [{ title: 'Short redirect lookup', code: `async function redirect(code: string) {
  const cached = await cache.get('url:' + code);
  if (cached) return cached.destination;
  const record = await db.shortUrls.findUnique({ where: { code } });
  if (!record?.active) return null;
  await cache.set('url:' + code, record.destination, 60);
  return record.destination;
}`, output: 'The first lookup may use the database; subsequent reads use cache.', explanation: 'The cache is advisory; active and expiry state must be enforced deliberately.' }],
    commonMistakes: ['No unique database constraint','301 used for revocable links','Cache stampede','Analytics in redirect transaction','Unvalidated destination URLs','No idempotency for creates'],
    interviewQuestions: [
      { question: 'Why can a URL shortener be read-heavy?', answer: 'Many redirects occur for each created link. This makes cache hit rate, hot-key distribution, and redirect latency central.', difficulty: 'beginner' },
      { question: 'How should short codes be generated?', answer: 'A counter/Base62 allocator is compact and ordered but exposes sequence unless ranges or randomization are used. Random or hash-derived codes need collision handling and the database unique constraint remains authoritative.', difficulty: 'intermediate' },
      { question: 'How do you handle a viral link and revocation?', answer: 'CDN/local caching and hot-key isolation protect capacity, while expiry and revocation policy determine whether cached 302/301 responses can remain. Analytics should be asynchronous; disabling should use authoritative invalidation and cache TTL expectations.', difficulty: 'advanced' }
    ],
    exercises: [{ id: 'shortener-design', title: 'Write a shortener design', description: 'Cover API, identifier, database, cache, scaling, analytics, security, and failure behavior.', starterCode: 'POST /links: ...\nGET /{code}: ...', solution: 'Specify idempotent create, unique code constraint, TTL-aware cache, CDN and hot-key plan, 301/302 choice, analytics stream, destination validation, and rate limits.', hints: ['Creation and redirect have different performance needs.', 'A cache miss is not evidence that a code does not exist.'] }],
    keyTakeaways: ['Shorteners are read-heavy and cache-sensitive','A unique database constraint protects code allocation','Hot keys require CDNs, replicas, and per-key controls','301 and 302 communicate different caching expectations','Creation should be idempotent and redirects should be abuse-checked'],
    prevLesson: 'backend-ref-ai-agents-loop-engineering',
    nextLesson: 'backend-first-principles-reading-map',
  }
];
