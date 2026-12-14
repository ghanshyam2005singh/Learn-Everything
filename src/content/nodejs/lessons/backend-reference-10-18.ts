import type { Lesson } from '@/types';

export const backendReferenceLessons10To18: Lesson[] = [
  {
    id: 'backend-ref-task-queues-and-background-jobs',
    slug: 'backend-ref-task-queues-and-background-jobs',
    title: '10 Task Queues and Background Jobs',
    description: 'Design reliable asynchronous work with producers, brokers, consumers, retries, idempotency, rate limits, and durable workflows.',
    category: 'Backend Engineering Reference',
    order: 42,
    difficulty: 'advanced',
    estimatedTime: 45,
    content: `## Definition

A task queue stores work outside the request/response cycle. A **producer** creates a job, a **broker** durably holds it, and one or more **consumers** execute it. This separates “accepted for processing” from “finished successfully.”

## Intuition and why queues exist

Imagine an image upload endpoint. Reencoding three resolutions, scanning for malware, and generating thumbnails can take longer than one HTTP connection should remain open. The API can validate and record the upload, then enqueue an job. The client receives 202 Accepted with a job ID while workers run later.

Queues absorb bursts, isolate failures, control concurrency, and keep slow dependencies from blocking web servers. They do not remove failure: the broker can be unavailable, a consumer can crash, and an external service can be temporarily broken.

## Producer, broker, consumer

- **Producer:** validates the public intent and publishes a versioned message.
- **Broker:** durably stores pending, scheduled, retry, and dead-letter work.
- **Consumer:** claims a message, executes code, then acknowledges completion or schedules retry.
- **Visibility:** a claimed message becomes invisible for a lease. If the consumer does not acknowledge or renew it before expiry, another consumer may retry.

Use At-least-once delivery for most practical systems. It means a job may be delivered more than once; it does not mean every job can run exactly once. Exactly-once end-to-end behavior is generally composed from delivery retries plus idempotency and transactional boundaries.

## Retrying safely

Retries need a backoff policy: base × 2^attempt plus bounded jitter avoids a herd of workers retrying simultaneously. Classify permanent errors (invalid content, unauthorized key) as dead-letter work, while transient errors (timeout, unavailable dependency) remain retryable. Use a maximum age, maximum attempts, and a dead-letter queue with operator tools. A poisoned message must not block the rest of the queue.

Rate limits belong on consumers or upstream calls, not only the producer. Per-job concurrency, broker partitions, and per-tenant quotas protect downstream databases and APIs.

## Idempotency and workflows

Give each public operation or generated job an idempotency key. Store a result record for that key and make side effects conditional on it. If the worker charges a card and then crashes, a retry should check the payment attempt rather than create a second charge.

For multi-step work, prefer a durable workflow or saga: reserve inventory → charge → create shipment, with compensating actions for partial failure. A workflow engine records each state transition, but the tasks it invokes must still be idempotent.

## Production context

Measure queue depth, oldest message age, completion latency, retry count, dead-letter growth, and worker saturation. Alert on the age of work, not only job failures. Separate queues by priority or blast radius, and document whether processing is FIFO, best effort, or partition ordered. During incidents, pause new jobs, scale consumers, and drain carefully rather than retrying every message at once.

## Practical implementation thinking

Begin with one producer, one broker, one worker, and one durable job record. Add attempt metadata and idempotency before adding priorities or dynamic scheduling. Keep payload small: store identifiers and immutable facts in the broker; fetch current canonical data only when necessary.

## Source scope

This lesson corresponds to the chapter at https://backend-from-first-principle.vercel.app/10-task-queues-and-background-jobs/.`,
    codeExamples: [
      {
        title: 'Type-safe image-job producer and retry policy',
        code: `type ImageJob = { jobId: string; uploadId: string; operation: 'resize'; sizes: number[] };

const retryDelayMs = (attempt: number, base = 500) => {
  const exponential = Math.min(base * 2 ** attempt, 30_000);
  const jitter = Math.floor(Math.random() * 250);
  return exponential + jitter;
};

async function enqueueUpload(job: ImageJob, broker: { publish(queue: string, message: unknown): Promise<void> }) {
  await broker.publish('image-processing', {
    schemaVersion: 1,
    jobId: job.jobId,
    uploadId: job.uploadId,
    operation: job.operation,
    sizes: job.sizes,
  });
}

const afterFailure = retryDelayMs(3);
console.log({ afterFailure });`,
        explanation: 'The producer sends a versioned job identifier rather than binary data. Exponential backoff plus jitter spreads retries, while the maximum delay prevents an infinite wait.',
      },
      {
        title: 'Idempotent consumer state transition',
        code: `type Attempt = { jobId: string; status: 'running' | 'completed'; };

async function processOnce(
  job: Attempt,
  store: { begin(key: string): Promise<boolean>; complete(key: string): Promise<void> },
  work: () => Promise<void>,
) {
  const claimed = await store.begin(job.jobId);
  if (!claimed) return;

  await work();
  await store.complete(job.jobId);
}

processOnce(
  { jobId: 'job-123', status: 'running' },
  { begin: async () => true, complete: async () => {} },
  async () => console.log('Resize once; duplicate delivery is harmless'),
);`,
        explanation: 'Before an irreversible side effect, atomically claim a unique job key. A duplicate delivery can observe a completed or in-progress record and avoid repeating it.',
      },
    ],
    commonMistakes: [
      'Treating enqueue success as proof that work succeeded or even completed.',
      'Adding unbounded retries or retrying invalid input without classifying permanent errors.',
      'Making the queue payload the source of truth instead of keeping canonical records in a database.',
      'Using one large queue for unrelated tenants, which allows noisy tenants to dominate workers.',
    ],
    interviewQuestions: [
      { question: 'What is the difference between at-least-once and exactly-once delivery?', answer: 'At-least-once guarantees a retry of work when acknowledgment is uncertain, so duplicates are possible. Exactly-once end to end is difficult across a broker, database, and external service; systems combine atomic state transitions, idempotency keys, and deduplication.', difficulty: 'intermediate', followUp: ['What does a visibility timeout protect against?'] },
      { question: 'Why add jitter to exponential backoff?', answer: 'Jitter separates synchronized retry storms from each other. All clients recovering from the same outage otherwise retry at similar times and overload the dependency again.', difficulty: 'beginner' },
      { question: 'How do you design a multi-step payment workflow?', answer: 'Persist a workflow state machine and a unique business operation ID. Each task claims and completes idempotently, and compensation handles partial failure. Use durable transition records instead of relying on in-process memory.', difficulty: 'advanced' },
    ],
    exercises: [
      { id: 'queue-job-contract', title: 'Define a job contract', description: 'Create a versioned JSON contract for a report job. Include identifiers for audit and idempotency, but not the report itself.', starterCode: 'type ReportJob = {\n  // Add fields and schemaVersion\n};', solution: 'type ReportJob = { schemaVersion: 1; jobId: string; tenantId: string; requestedBy: string; reportType: "usage" | "billing"; idempotencyKey: string };', hints: ['Avoid mutable file URLs as the only input.', 'Treat tenantId and authorization as required metadata.'], expectedOutput: 'A TypeScript type with schemaVersion and stable job identifiers.' },
      { id: 'queue-retry-test', title: 'Plan retry classification', description: 'List retryable and permanent outcomes for sending an email, including timeout, invalid recipient, and provider outage.', starterCode: 'const classify = (error: unknown) => { throw new Error("TODO"); };', solution: 'Retry unknown/timeout/5xx/provider outage outcomes; dead-letter 400 invalid-recipient or permanent template-not-found outcomes; cap attempts and preserve the original cause.', hints: ['Do not retry every 4xx response.', 'Use a separate dead-letter state for operator review.'], testCases: [{ input: 'HTTP 503', expected: 'retry' }, { input: 'HTTP 400 invalid recipient', expected: 'dead-letter' }] },
      { id: 'queue-saga', title: 'Design an order saga', description: 'Model reserveInventory, chargePayment, and createShipment as a durable workflow with compensation steps.', starterCode: 'type WorkflowState = "pending"; // expand this', solution: 'States: pending, inventoryReserved, paymentCharged, shipmentCreated, cancelling, cancelled, failed. Charge compensates a reservation; shipment creation failure compensates both payment and reservation.', hints: ['Each step needs an idempotency key.', 'A compensation can fail too, so it needs retries and operator visibility.'] },
    ],
    keyTakeaways: [
      'Queues decouple request completion from potentially slow work.',
      'At-least-once delivery requires idempotent work and durable state.',
      'Backoff, jitter, dead-letter queues, visibility leases, and rate limits make retries safe.',
      'Monitor oldest work and queue depth; workflows provide durable multi-step coordination.',
    ],
    prevLesson: 'backend-ref-caching',
    nextLesson: 'backend-ref-full-text-search',
  },
  {
    id: 'backend-ref-full-text-search',
    slug: 'backend-ref-full-text-search',
    title: '11 Full-Text Search: Elasticsearch',
    description: 'Understand inverted indexes, analyzers, relevance scoring, fuzzy matching, and when PostgreSQL FTS is enough versus Elasticsearch.',
    category: 'Backend Engineering Reference',
    order: 43,
    difficulty: 'advanced',
    estimatedTime: 40,
    content: `## Definition

Full-text search finds documents by words and phrases, then ranks matches by relevance. It differs from exact SQL WHERE name = ? filtering and from prefix lookups that use a normal index without language-aware analysis.

## Intuition: an inverted index

A normal database index helps find which row belongs to a value. An **inverted index** maps each normalized term to the documents containing it. It can answer “which documents contain ‘network’?” quickly, even when the words appear in millions of text fields.

Elasticsearch analysis commonly turns text into searchable tokens: split punctuation, lowercase words, remove selected stop words, and optionally expand stems or synonyms. For example, “Running routers” could become terms associated with run and router, depending on the analyzer. Every field uses an explicit mapping, because numbers, dates, keywords, and text have different indexing behavior.

## BM25 and relevance

Elasticsearch uses probabilistic relevance models such as BM25. A term is more valuable when it is frequent in a field but rare across the corpus. Longer fields are normalized, and field boosts can let an article title outweigh a body. Relevance is a ranking heuristic, not truth. Product teams tune analyzers, boosts, filters, and reranking against search judgments.

## Fuzzy matching

Fuzzy matching tolerates spelling differences using edit distance and related algorithms. It is useful for one-word typos but expensive or surprising if applied to every field and every token. Search-as-you-type often uses specialized n-gram or edge-n-gram analyzers rather than broad fuzzy matching. Synonym expansion is also safer when maintainers control the vocabulary and test ambiguity.

## PostgreSQL FTS versus Elasticsearch

PostgreSQL full-text search is a strong choice for one bounded product, transactional updates, simple language dictionaries, and filtering by tenant. It reduces another synchronization system. Elasticsearch is better when teams need sophisticated relevance, faceted search, large text search traffic, search-near-typeahead, or independent search scaling.

| Need | PostgreSQL FTS | Elasticsearch |
|---|---|---|
| Transaction and search atomicity | Easier | Requires synchronization |
| Operational complexity | Lower for existing PostgreSQL | Cluster, mappings, and reindex operations |
| Advanced analyzers/relevance | Limited but useful | Broad |
| Independent scaling | No | Yes |
| Exact and relational filters | Excellent | Excellent with filters |

## Index synchronization

Elasticsearch indexes are usually projections, not transaction masters. Persist the source row in PostgreSQL, publish an outbox event after commit, and consume it to update the search document. Retries and reindexing make projection lag recoverable. Track last indexed version and ignore stale events. Never make a write endpoint depend on Elasticsearch being available unless a degraded mode is explicit.

## Practical backend example

Search requests should usually distinguish **query clauses** from **filters**. Filters can be cacheable and exact (tenant, category, status), while the text query contributes scoring. Use pagination with bounded from/size for small pages or search_after for deep result traversal. Search responses should return stable IDs so the application loads source data or verifies authorization.

## Production context

Plan mappings before indexing millions of rows. Reindex into an alias and switch traffic after validation. Avoid wildcard cross-field queries without limits, monitor 95th/99th search latency, and test tenant isolation. Search engines can reveal deleted or restricted records if authorization is applied only after ranking.

## Common mistakes

- Treating exact-match, prefix, and full-text behavior as interchangeable.
- Applying fuzzy search everywhere instead of narrowly around a user-entered term.
- Storing raw HTML or permission-sensitive text without a clear projected document.
- Indexing stale mappings and never proving a reindex or rebuild process.

## Source scope

This lesson corresponds to https://backend-from-first-principle.vercel.app/11-full-text-search-elasticsearch/.`,
    codeExamples: [
      {
        title: 'Construct an Elasticsearch text and filter query',
        code: `type SearchRequest = { tenantId: string; text: string; category?: string; pageSize: number };

function articleQuery(input: SearchRequest) {
  const filters: unknown[] = [{ term: { tenantId: input.tenantId } }];
  if (input.category) filters.push({ term: { category: input.category } });

  return {
    size: Math.min(input.pageSize, 50),
    query: {
      bool: {
        filter: filters,
        must: [{ multi_match: { query: input.text, fields: ['title^3', 'body'], fuzziness: 'AUTO' } }],
      },
    },
  };
}

console.log(JSON.stringify(articleQuery({ tenantId: 'tenant-a', text: 'kubernets', pageSize: 20 }), null, 2));`,
        explanation: 'The tenant and optional category are exact filters. The text is a scoring query across title and body, with title boosted and fuzzy matching enabled for the typo.',
      },
      {
        title: 'PostgreSQL full-text search for a smaller index',
        code: `-- The search vector is generated from title and body.
ALTER TABLE articles ADD COLUMN search_vector tsvector
  GENERATED ALWAYS AS (
    setweight(to_tsvector('english', coalesce(title, '')), 'A')
    || setweight(to_tsvector('english', coalesce(body, '')), 'B')
  ) STORED;

CREATE INDEX articles_search_idx ON articles USING GIN (search_vector);

SELECT id, title,
       ts_rank(search_vector, websearch_to_tsquery('english', $1)) AS rank
FROM articles
WHERE tenant_id = $2
  AND search_vector @@ websearch_to_tsquery('english', $1)
ORDER BY rank DESC
LIMIT 20;`,
        explanation: 'PostgreSQL can maintain a tsvector projection and GIN index inside the same database. The WHERE clause combines tenant isolation with ranked full-text matching.',
      },
    ],
    commonMistakes: [
      'Searching without tenant or authorization filters.',
      'Relying on Elasticsearch for source-of-truth writes and losing updates during recovery.',
      'Using from/size for deep pagination instead of a stable search-after cursor.',
      'Fuzzy matching every field and making typo tolerance override meaningful exact terms.',
    ],
    interviewQuestions: [
      { question: 'What is an inverted index?', answer: 'An inverted index maps normalized terms to postings: the documents and positions that contain them. It supports fast full-text lookup instead of scanning each document text field.', difficulty: 'beginner' },
      { question: 'How does BM25 differ from a simple term count?', answer: 'BM25 considers term frequency, document length, and inverse document frequency. A rare term can contribute more than a common one, and a long document is normalized rather than automatically favored.', difficulty: 'intermediate' },
      { question: 'When would you choose PostgreSQL FTS instead of Elasticsearch?', answer: 'Choose PostgreSQL FTS for moderate corpus size, low operational tolerance, transactional source data, and basic language search. Choose Elasticsearch for independent scaling, sophisticated analyzers and relevance, typeahead, faceting, or large distributed search workloads.', difficulty: 'advanced' },
    ],
    exercises: [
      { id: 'search-vocabulary', title: 'Explain a query pipeline', description: 'Describe character filtering, tokenization, lowercase/stemming, and indexing for “NodeJS ROUTER!”', starterCode: 'const steps: string[] = [];', solution: 'A configurable pipeline might normalize NodeJS, remove punctuation, lowercase, split or decompose NodeJS, and stem Router. The exact result depends on the analyzer.', hints: ['Analyzers must be consistent at index and query time.', 'Avoid assuming stemming is appropriate for names or identifiers.'] },
      { id: 'search-filter-query', title: 'Separate filter and ranking clauses', description: 'Given tenantId, category, status, and free text, identify exact filters and scoring clauses.', starterCode: 'function buildQuery() { return {}; }', solution: 'Tenant, category, and status belong in filter clauses. Free text belongs in match/multi_match clauses, with field boosts and fuzzy behavior isolated to user text.', hints: ['Filters improve cacheability and predictability.', 'Authorization must be enforced at query time.'] },
      { id: 'search-migration', title: 'Plan a reindex migration', description: 'Outline zero-downtime reindexing from mapping v1 to v2 for 50 million documents.', starterCode: 'const migrationSteps: string[] = [];', solution: 'Create a v2 index, run versioned projection jobs, validate counts/samples/relevance, repoint a search alias, then retain v1 until rollback and observability windows finish.', hints: ['Track source IDs and versions.', 'Search lag and stale authorization documents need explicit tests.'] },
    ],
    keyTakeaways: [
      'Full-text search uses analysis, inverted indexes, and relevance scoring.',
      'BM25 ranks rare, meaningful terms while normalizing document length.',
      'PostgreSQL FTS may reduce architecture; Elasticsearch adds independent scaling and richer search features.',
      'Search projections need synchronization, reindexing, tenant isolation, and authorization.',
    ],
    prevLesson: 'backend-ref-task-queues-and-background-jobs',
    nextLesson: 'backend-ref-error-handling-fault-tolerance',
  },
  {
    id: 'backend-ref-error-handling-fault-tolerance',
    slug: 'backend-ref-error-handling-fault-tolerance',
    title: '12 Error Handling and Fault Tolerance',
    description: 'Build typed failures, fail-fast startup checks, health signals, safe retries, jitter, global boundaries, and client-safe error responses.',
    category: 'Backend Engineering Reference',
    order: 44,
    difficulty: 'advanced',
    estimatedTime: 40,
    content: `## Definition

Fault-tolerant error handling assumes dependencies fail and the process can lose state. It converts failures into predictable types, prevents an invalid program from serving traffic, retries only what can recover, and hides implementation secrets from clients.

## Intuition and why

An HTTP 500 is not a complete diagnosis. It may represent a validation failure, an unavailable database, an exhausted dependency, or a programmer exception. The application needs enough structured information for operators and a consistent public contract for callers.

## Typed error classes

Create an application error with a stable code, HTTP status, retryability, and cause. Public fields and logs should use different detail levels. RESOURCE_NOT_FOUND is a stable contract; an internal SQL statement is diagnostic information and should not be exposed to every caller.

Return validation details as fields or a problem document rather than an arbitrary message. Classify no record, invalid input, authentication, authorization, conflict, dependency timeout, and internal defect separately.

## Startup fail-fast

At startup, validate required configuration, database credentials, network reachability if appropriate, migrations, and cryptographic key formats. Fail fast when the process cannot perform its core contract. Do not silently substitute example secrets or an accidentally permissive default. Tests should verify startup without real credentials by injecting a configuration parser and dependency checks.

## Health and readiness

- **Liveness:** should the process be restarted?
- **Readiness:** can this replica serve traffic right now?
- **Startup:** has initialization completed?

A dead dependency may make readiness false while liveness remains true. A process should not return healthy simply because the event loop is alive. Use bounded checks and cache results rather than letting every load balancer probe perform expensive work.

## Retries and jitter

Retry only transient failures, such as connection reset or a 503, and preserve idempotency. Add exponential backoff and full jitter: random(0, capped base × 2^attempt). Set a deadline covering the whole operation. A low timeout without a retry budget can create excessive fan-out.

## Global error boundary

Every public entry point should route unexpected exceptions to a final middleware or process boundary. Log a correlation ID, route, user-safe code, and sanitized cause fields. Never log a password, token, authorization header, or full body by default. Send a generic INTERNAL_ERROR response, while preserving 4xx details that help legitimate callers fix a request.

## Production context

Use circuit breakers and bulkheads when a dependency can consume all connections or threads. A circuit breaker should trip after a statistically meaningful failure window, remain open briefly, then allow limited probe traffic. Timeouts, concurrency limits, and cache fallbacks may protect the caller, but stale fallback data is a policy with an explicit lifetime.

## Graceful degradation

A commerce service can still show a cached catalog if its recommendation service is down. It must communicate that recommendations are unavailable rather than pretending a personalized result exists. A degraded response should have a bounded SLA and observability signal.

## Source scope

This lesson corresponds to https://backend-from-first-principle.vercel.app/12-error-handling-and-fault-tolerance/.`,
    codeExamples: [
      {
        title: 'Typed application errors and safe HTTP mapping',
        code: `class AppError extends Error {
  constructor(
    public readonly code: string,
    public readonly status: number,
    message: string,
    public readonly retryable = false,
  ) { super(message); }
}

function mapError(error: unknown) {
  if (error instanceof AppError) {
    return { status: error.status, body: { code: error.code, message: error.message } };
  }
  return { status: 500, body: { code: 'INTERNAL_ERROR', message: 'Unable to complete the request' } };
}

console.log(mapError(new AppError('RESOURCE_NOT_FOUND', 404, 'Resource was not found')));`,
        explanation: 'The public message and code are separated from unexpected internals. The global boundary can consistently map known application failures and conceal unknown implementation details.',
      },
      {
        title: 'Deadline-aware retry with bounded jitter',
        code: `async function retryWithin<T>(operation: () => Promise<T>, deadlineMs: number) {
  const deadline = Date.now() + deadlineMs;
  for (let attempt = 0; ; attempt++) {
    try { return await operation(); }
    catch (error) {
      if (Date.now() >= deadline) throw error;
      const cap = Math.min(1000 * 2 ** attempt, 8000);
      await new Promise(resolve => setTimeout(resolve, Math.random() * cap));
    }
  }
}

// Use only for transient, idempotent work and instrument each attempt.`,
        explanation: 'The retry loop is bounded by wall-clock time and uses capped exponential jitter. Production code must also preserve the original failure and stop retrying permanent errors.',
      },
    ],
    commonMistakes: [
      'Returning database or framework exception text to API clients.',
      'Retrying every error, including validation and authorization failures.',
      'Using liveness and readiness interchangeably.',
      'Logging credentials or request bodies without a redaction policy.',
    ],
    interviewQuestions: [
      { question: 'What is a fail-fast startup check?', answer: 'It is validation performed during startup that stops an instance when required configuration or core dependencies are unusable. It prevents a process from silently serving traffic it cannot fulfill.', difficulty: 'beginner' },
      { question: 'Why should retries include a deadline and jitter?', answer: 'The deadline prevents repeated attempts from extending beyond the caller’s latency budget. Jitter prevents synchronized clients from repeatedly hitting the dependency together.', difficulty: 'intermediate' },
      { question: 'How should liveness differ from readiness?', answer: 'Liveness answers whether the process is fundamentally alive and should be restarted. Readiness answers whether this replica can accept work, often while a dependency is unhealthy or startup is incomplete.', difficulty: 'intermediate' },
    ],
    exercises: [
      { id: 'error-taxonomy', title: 'Build an error taxonomy', description: 'Classify invalid input, expired session, missing resource, database timeout, and programming defect with status and retryability.', starterCode: 'type ErrorEntry = { code: string; status: number; retryable: boolean };', solution: 'VALIDATION_400 false, UNAUTHENTICATED 401 false, NOT_FOUND 404 false, DEPENDENCY_TIMEOUT 503 true only for bounded retry, INTERNAL_ERROR 500 false and safe to report as a generic code.', hints: ['Authentication is not the same as authorization.', 'A 500 may be retryable at the transport layer but unsafe for non-idempotent work.'] },
      { id: 'health-endpoints', title: 'Design health endpoints', description: 'Write liveness, readiness, and startup endpoint behavior for a server with a database dependency.', starterCode: 'const health = { liveness: "", readiness: "", startup: "" };', solution: 'Liveness: process and event loop respond. Startup: initialization complete. Readiness: startup complete and database or critical dependencies meet a bounded health threshold.', hints: ['Do not leak dependency credentials.', 'Health probes should not start expensive migrations.'] },
      { id: 'error-boundary', title: 'Implement a safe boundary', description: 'Describe fields for logs and fields for a client response for an unknown exception.', starterCode: 'function handleUnknown(error: unknown, correlationId: string) {}', solution: 'Log correlationId, sanitized route, error name, stack, and allowlisted diagnostic fields. Return 500 plus a generic code and correlationId that support a support ticket.', hints: ['Avoid echoing raw exceptions.', 'Use a correlation ID to connect client and server logs.'] },
    ],
    keyTakeaways: [
      'Typed errors preserve stable public contracts and separate diagnostics from client content.',
      'Startup fail-fast and distinct liveness/readiness reduce accidental degraded deployments.',
      'Retries require transient classification, deadlines, idempotency, backoff, and jitter.',
      'Global boundaries produce consistent, sanitized responses and operational logs.',
    ],
    prevLesson: 'backend-ref-full-text-search',
    nextLesson: 'backend-ref-grpc-inter-service-communication',
  },
  {
    id: 'backend-ref-grpc-inter-service-communication',
    slug: 'backend-ref-grpc-inter-service-communication',
    title: 'gRPC and Inter-Service Communication',
    description: 'Use protobuf contracts, binary HTTP/2 transport, streaming RPC, deadlines, interceptors, metadata, and mTLS for service-to-service APIs.',
    category: 'Backend Engineering Reference',
    order: 45,
    difficulty: 'advanced',
    estimatedTime: 45,
    content: `## Definition

gRPC is a remote procedure call framework that typically uses Protocol Buffers as the message format and HTTP/2 as the transport. A service contract declares methods and strongly typed request/response messages, allowing machines in different languages to generate code.

## Intuition and why it exists

JSON over REST is readable and broad. Internal services may instead need compact binary messages, many concurrent streams, generated clients, streaming, and consistent deadlines. HTTP/2 multiplexes requests over one connection and gRPC supports a typed RPC lifecycle.

Choose gRPC when contracts, code generation, service-to-service efficiency, or streaming fit the problem. Keep public browser-facing APIs on a protocol supported by that client, often REST or GraphQL; gRPC-Web or a gateway can bridge external consumers.

## Protobuf contracts

Protobuf fields have numeric tags and types. Tags must remain stable even if field names change. Add fields with new tags; never reuse a removed tag for incompatible data. Mark fields clearly as optional or required according to compatibility needs in the selected protobuf version. Generated code provides serialization and type checks, but teams still need schema review and compatibility testing.

## Binary HTTP/2 behavior

HTTP/2 compresses headers and multiplexes independent RPCs over one connection. Binary protobuf bodies are compact but not human-readable. Load balancers must support HTTP/2 end to end and gRPC subchannels, or they may pin traffic incorrectly or show misleading health. Streaming and connection reuse make keepalive and proxy configuration important.

## Four RPC forms

1. **Unary:** one request, one response.
2. **Server streaming:** one request, a stream of responses.
3. **Client streaming:** a stream of requests, one response.
4. **Bidirectional streaming:** streams of requests and responses.

Streaming is useful for live updates, telemetry, or large uploads. It also adds backpressure and cancellation complexity; a simple unary RPC is often more operable.

## Deadlines, cancellation, and metadata

Every cross-service call needs a deadline. A deadline is an absolute timeout budget propagated by the caller. If a parent request has 800 ms remaining, a downstream call should receive less than 800 ms, not start with an independent 30-second timeout.

Cancellation should stop work when the caller is gone. Implement cancellation checks for CPU and loop work, and close streams. gRPC metadata carries routing IDs, authentication context, and tracing values. Avoid treating metadata as a secret vault, and protect sensitive values.

## Interceptors and error status

An interceptor is middleware around a call: authentication, metrics, tracing, and logging. Server interceptors enforce authorization before implementation logic; client interceptors add deadlines or trace metadata.

Use gRPC status codes—INVALID_ARGUMENT, NOT_FOUND, PERMISSION_DENIED, UNAVAILABLE, DEADLINE_EXCEEDED—rather than converting every internal failure to UNKNOWN. Status details can carry structured validation data, while logs retain the cause.

## mTLS and trust
n
Mutual TLS authenticates both client and server with certificates. It is valuable inside a zero-trust mesh or service network, but certificate issuance, rotation, revocation, and workload identity still need automation. mTLS proves network identity; authorization must enforce which identity may call which method.

## Production context

Retry gRPC UNAVAILABLE only for safe/idempotent operations, add jitter and a call deadline, and set retry limits. Do not retry INVALID_ARGUMENT or FAILED_PRECONDITION. Monitor RPC rate, server duration, status codes, in-flight calls, and payload size. A service version can publish a protobuf field but should not assume an old service understands it.

## Source scope

This lesson corresponds to https://backend-from-first-principle.vercel.app/13-grpc-and-inter-service-communication/.`,
    codeExamples: [
      {
        title: 'A protobuf service contract',
        code: `syntax = "proto3";

package catalog.v1;

message GetProductRequest {
  string product_id = 1;
}

message GetProductResponse {
  string product_id = 1;
  string name = 2;
  int64 price_cents = 3;
}

service CatalogService {
  rpc GetProduct(GetProductRequest) returns (GetProductResponse);
  rpc WatchPrice(GetProductRequest) returns (stream GetProductResponse);
}`,
        explanation: 'The unary GetProduct call returns once. WatchPrice demonstrates server streaming with the stream keyword on the result. Field tags 1, 2, and 3 are stable wire identifiers.',
      },
      {
        title: 'Deadline propagation and server-side status',
        code: `import { status, type ServerUnaryCall, type sendUnaryData } from '@grpc/grpc-js';

function getProduct(
  call: ServerUnaryCall<{ productId: string }, { productId: string; name: string }>,
  callback: sendUnaryData<{ productId: string; name: string }>,
) {
  if (!call.request.productId) {
    callback({ code: status.INVALID_ARGUMENT, message: 'productId is required' });
    return;
  }

  callback(null, { productId: call.request.productId, name: 'Example product' });
}`,
        explanation: 'The server classifies bad input instead of returning an internal unknown error. The caller must still include and reduce a propagated absolute deadline in real transport code.',
      },
    ],
    commonMistakes: [
      'Reusing protobuf tags after removing a field.',
      'Giving every downstream call a fresh timeout instead of propagating a deadline budget.',
      'Using UNKNOWN for every validation, authorization, and availability condition.',
      'Assuming mTLS alone is authorization for every RPC method.',
    ],
    interviewQuestions: [
      { question: 'Why might a team choose gRPC instead of REST?', answer: 'gRPC provides strongly typed generated contracts, compact binary protobuf payloads, HTTP/2 multiplexing, streaming, deadlines, and consistent status semantics. The trade-off is less browser and human-tool friendliness than JSON APIs.', difficulty: 'intermediate' },
      { question: 'What are the four RPC communication patterns?', answer: 'Unary, server streaming, client streaming, and bidirectional streaming describe whether request and response bodies are single messages or streams.', difficulty: 'beginner' },
      { question: 'How does deadline propagation improve reliability?', answer: 'It carries the remaining absolute time budget across a call chain. Without it, a downstream service can continue work after every caller has already timed out, wasting capacity.', difficulty: 'advanced' },
    ],
    exercises: [
      { id: 'grpc-contract', title: 'Add a compatible protobuf field', description: 'Extend an existing Customer message with loyaltyTier while preserving field tags.', starterCode: 'message Customer {\n  string id = 1;\n}', solution: 'message Customer { string id = 1; string loyalty_tier = 2; }', hints: ['Never change an existing numeric tag.', 'Decide default behavior for old clients that omit the field.'] },
      { id: 'rpc-pattern', title: 'Choose an RPC form', description: 'Choose unary, client, server, or bidirectional streaming for file upload, live stock updates, and an item lookup.', starterCode: 'const choices = {};', solution: 'Item lookup: unary; live stock updates: server streaming; large file upload in chunks: client streaming; interactive trading session: bidirectional streaming.', hints: ['Streaming adds memory and backpressure concerns.', 'The simplest meeting pattern is usually the most operable.'] },
      { id: 'grpc-reliability', title: 'Build a retry policy', description: 'Specify deadline, retryable status codes, maximum attempts, and backoff for a product lookup.', starterCode: 'const policy = {};', solution: 'Deadline 700 ms, retry UNAVAILABLE at most 2 additional attempts, add jitter, require an idempotency-safe lookup, and do not retry INVALID_ARGUMENT or PERMISSION_DENIED.', hints: ['Propagate total deadline rather than resetting it.', 'Retries multiply load, so set a circuit or concurrency limit.'] },
    ],
    keyTakeaways: [
      'Protobuf provides versioned schemas and compact binary serialization over HTTP/2.',
      'gRPC supports unary and three streaming patterns, each with backpressure and cancellation concerns.',
      'Absolute deadlines and status codes make distributed calls predictable.',
      'mTLS authenticates peers, but application authorization remains mandatory.',
    ],
    prevLesson: 'backend-ref-error-handling-fault-tolerance',
    nextLesson: 'backend-ref-configuration-management',
  },
  {
    id: 'backend-ref-configuration-management',
    slug: 'backend-ref-configuration-management',
    title: 'Configuration Management',
    description: 'Separate environment config from code, validate startup settings, manage secrets safely, and operate configuration changes predictably.',
    category: 'Backend Engineering Reference',
    order: 46,
    difficulty: 'intermediate',
    estimatedTime: 35,
    content: `## Definition

Configuration is external input that changes application behavior without rebuilding the code: environment, database endpoints, feature flags, ports, resource limits, and secret references. Configuration management gives that input a validated, auditable, environment-specific lifecycle.

## Intuition and why

Hardcoding a local database URL prevents deployment in test and production. Putting the production password in source allows it to spread through Git history and forks. The correct boundary is: code is reusable, environment-specific settings are supplied at runtime, and sensitive values come from a secret manager or secret mount.

## Environment separation

Keep development, test, staging, and production settings distinct. Environment names should not grant permissions by themselves; cloud roles and secret policies should. A staging feature flag must not select production credentials accidentally. Reject unknown or contradictory configuration keys when the parser has a clear allowlist.

## Validation and defaults

Parse all configuration once at startup. Convert strings to typed values and validate ranges: port 1–65535, timeout at least one millisecond, retry count within a bound, and required identifiers present. Safe defaults are allowed only for low-risk behavior. Security settings should default to restrictive values and require an explicit opt-in for a relaxation.

## Secrets

A secret is a value used to authenticate or decrypt. Store it in a managed secret store, injected environment variable or mounted file, and grant least-privilege access. Never print a secret on startup, place it in a URL, commit it, or put it in a client bundle. Rotation should work without source changes: fetch a secret by name or mount a renewed file and support controlled process restarts or reloads.

For local development, use a local-only ignored file or injected development credential. Example placeholders in docs must be unmistakably invalid and should never become deployed secrets.

## Feature flags and dynamic config

Feature flags are policy decisions, not hidden compilation. Every flag needs an owner, purpose, expiration, and analytics or rollout plan. Dynamic configuration needs schema validation, source precedence, version tracking, and a safe rollback. A hot reload should not introduce partial configuration where database and cache settings come from different generations.

## Production context

Configuration drift occurs when manual changes differ between instances. Use infrastructure as code and deployment manifests for repeatable settings. Store non-secret config in version control and secret references in deployment configuration. Audit who changed which value. Observe effective configuration without printing secret values.

## Source scope

This lesson corresponds to https://backend-from-first-principle.vercel.app/14-configuration-management/.`,
    codeExamples: [
      {
        title: 'Typed environment configuration validation',
        code: `type Config = { port: number; dbUrl: string; retryCount: number };

function readConfig(env: Record<string, string | undefined>): Config {
  const port = Number(env.PORT);
  const retryCount = Number(env.RETRY_COUNT ?? '3');

  if (!env.DATABASE_URL) throw new Error('DATABASE_URL is required');
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('PORT is invalid');
  if (!Number.isInteger(retryCount) || retryCount < 0 || retryCount > 10) throw new Error('RETRY_COUNT is invalid');

  return { port, dbUrl: env.DATABASE_URL, retryCount };
}

console.log(readConfig({ PORT: '3000', DATABASE_URL: 'postgres://example.invalid/app', RETRY_COUNT: '3' }));`,
        explanation: 'The parser converts strings into a typed object and fails at startup. The database URL is an example non-production host and would never be printed or committed as a real credential.',
      },
      {
        title: 'Secret store access pattern',
        code: `interface SecretStore { read(name: string): Promise<string> }

async function connectDatabase(store: SecretStore) {
  const password = await store.read('database/password');
  // Pass the secret directly to the protected client.
  // Do not log the resolved password or embed it in a status response.
  return { host: 'db.internal.example', password };
}

// The secret name is config; the secret value is resolved at runtime.`,
        explanation: 'Infrastructure configuration identifies a secret by name, while the secret value stays in the secret system. Application logs should show neither the name of a secret if sensitive nor the value unless policy requires auditing access.',
      },
    ],
    commonMistakes: [
      'Committing real secrets or relying on a developer to remember an environment variable.',
      'Using a permissive default for authentication, TLS, or authorization.',
      'Parsing configuration ad hoc across modules instead of once with validation.',
      'Deploying a flag without an owner or removal date.',
    ],
    interviewQuestions: [
      { question: 'Why validate configuration at startup?', answer: 'Startup validation turns invalid deployment input into a clear fail-fast signal. It prevents an application from serving with an impossible port, missing credential, or unsafe default.', difficulty: 'beginner' },
      { question: 'Where should secrets be stored?', answer: 'In a dedicated secret manager or secret-mounted file with least-privilege access and audit logs. Source control and client bundles are not secret stores.', difficulty: 'intermediate' },
      { question: 'How does configuration differ from a feature flag?', answer: 'Configuration changes operational behavior such as endpoints and limits. A feature flag is a product or release decision for a cohort or rollout. Both need validation and ownership, but flags additionally need lifecycle and rollout/kill-switch policies.', difficulty: 'advanced' },
    ],
    exercises: [
      { id: 'config-schema', title: 'Create a configuration schema', description: 'Specify required and optional fields for port, database URL, log level, and token TTL.', starterCode: 'type AppConfig = { /* TODO */ };', solution: 'AppConfig includes port number, databaseUrl string, logLevel enum, tokenTtlSeconds positive number, and allowed environment enum. Required secret references are separate from resolved values.', hints: ['Use restrictive enum values.', 'Separate secret references from environment-specific operational values.'] },
      { id: 'config-precedence', title: 'Define precedence', description: 'Choose precedence for defaults, file config, environment variables, and secret manager values.', starterCode: 'const precedence = [];', solution: 'Secure defaults < checked-in non-secret defaults < environment/file overrides < explicit deployment variables < secret injection. Document and audit precedence so no value has an ambiguous source.', hints: ['Secret precedence should not silently override intentional deployment policy.', 'Snapshot the effective version for reproducibility.'] },
      { id: 'secret-rotation', title: 'Plan database credential rotation', description: 'Describe dual-credential overlap, reload, verification, and revocation for a database password.', starterCode: 'const steps: string[] = [];', solution: 'Create a new credential, deploy access, verify with a health check, reload or restart instances, expire the old credential, and audit failures. Keep both credentials available during the overlap.', hints: ['Never log the passwords.', 'A failed rotation must leave a rollback path.'] },
    ],
    keyTakeaways: [
      'Externalize environment-specific values and validate them once at startup.',
      'Secrets belong in managed stores or mounts, never in source or client bundles.',
      'Restrictive defaults and explicit rotation paths reduce deployment risk.',
      'Feature and dynamic config need versioning, ownership, rollback, and auditability.',
    ],
    prevLesson: 'backend-ref-grpc-inter-service-communication',
    nextLesson: 'backend-ref-logging-observability',
  },
  {
    id: 'backend-ref-logging-observability',
    slug: 'backend-ref-logging-observability',
    title: 'Logging and Observability',
    description: 'Use structured logs, metrics, distributed traces, correlation IDs, cardinality control, and operational SLOs to explain production behavior.',
    category: 'Backend Engineering Reference',
    order: 47,
    difficulty: 'advanced',
    estimatedTime: 45,
    content: `## Definition

Observability is the ability to answer questions about a running system using telemetry. It combines **logs** for discrete events, **metrics** for aggregated numerical measurements, and **traces** for request or workflow journeys across services.

## Intuition: why three signals

A metric says checkout latency is high. A trace shows the database call consumed most of the time. A log shows the exact validation or dependency event around one correlated request. No one signal replaces all others; their cost and query patterns differ.

## Structured logs

Emit JSON or another structured format with stable fields: timestamp, severity, service, environment, correlation ID, operation, outcome, and duration. Use event names instead of unbounded prose. Redact credentials and personal data, and classify fields that are safe to index. Log at the level warranted by the event: errors for failed operations, warnings for recoverable degradation, and info for state changes.

Do not log a full HTTP body containing passwords or payment data. Use a stable event payment_refunded and an ID rather than dumping an object. Sampling may protect volume, but never make all diagnostic logs disappear when an incident is active.

## Metrics and cardinality

Counters track cumulative events, gauges track current values, and histograms track distributions. Export rates and percentiles through the backend. A metric label is not a database key: avoid user ID, raw query, or request UUID in normal metric dimensions. Cardinality explosion makes storage and query systems expensive.

Track request rate, error rate, latency, saturation, queue depth, retry count, and business outcomes. RED (rate, errors, duration) and USE (utilization, saturation, errors) are useful starting frameworks, not complete SLO definitions.

## Traces

A trace identifies one operation and child spans identify work units. Propagate trace context across HTTP, queue messages, and RPC. Include a span for a database or external call, but avoid one span per loop iteration. Traces should connect a slow request to the service and dependency responsible.

## Correlation IDs

Create or accept a correlation ID at the public edge and propagate it across logs and downstream calls. It helps investigate a specific request, while traces reveal relationships. Do not treat a client-supplied ID as trusted authorization or as a unique secret.

## Health and SLOs

An SLO is an agreed target for a measurable service outcome, such as 99.9% of reads completing under 300 ms over 30 days. An error budget is the allowed SLO violation. Alert on a sustained symptom and budget burn; avoid pages for one harmless error. Compare tail latency such as p95 and p99, not only average latency.

## Production context

Define ownership and retention for each telemetry class. Logs, traces, and metrics have different privacy, cost, and cardinality requirements. Use dashboards to diagnose hypotheses and alerts to trigger action. Debug logging is usually disabled or sampled; incident runbooks should state the safe escalation steps.

## Source scope

This lesson corresponds to https://backend-from-first-principle.vercel.app/15-logging-and-observability/.`,
    codeExamples: [
      {
        title: 'Emit a structured, redacted log event',
        code: `type LogFields = {
  event: string;
  service: string;
  correlationId: string;
  durationMs: number;
  outcome: 'success' | 'failure';
};

function logEvent(fields: LogFields) {
  console.log(JSON.stringify({ timestamp: new Date().toISOString(), level: 'info', ...fields }));
}

logEvent({
  event: 'catalog_lookup',
  service: 'store-api',
  correlationId: 'req-example-123',
  durationMs: 42,
  outcome: 'success',
});`,
        explanation: 'The event uses stable typed fields. A real implementation would also apply allowlisted redaction and send logs to a collector instead of printing sensitive values to stdout in production.',
      },
      {
        title: 'Metrics label cardinality and histogram',
        code: `const requestCount = new Map<string, number>();
const durationBuckets = new Map<string, number[]>();

function observe(method: string, route: string, status: number, durationMs: number) {
  // In production, route is the template such as '/users/:id', not a raw URL.
  const key = JSON.stringify({ method, route, status: String(status) });
  requestCount.set(key, (requestCount.get(key) ?? 0) + 1);

  const bucket = durationBuckets.get(route) ?? [];
  bucket.push(durationMs);
  durationBuckets.set(route, bucket);
}

observe('GET', '/users/:id', 200, 38);`,
        explanation: 'Route templates keep URL cardinality bounded. Status is discrete, not a generated user or request ID. A real metrics library would use histograms and counters with a backend-defined retention policy.',
      },
    ],
    commonMistakes: [
      'Adding user IDs or raw queries as regular metric labels.',
      'Logging credentials or full request bodies by default.',
      'Alerting on every 500 instead of a sustained SLO or error-budget threshold.',
      'Using averages and missing high-tail latency caused by a small number of slow requests.',
    ],
    interviewQuestions: [
      { question: 'What is the difference between logs, metrics, and traces?', answer: 'Logs record discrete events, metrics aggregate numerical values, and traces show related work across services for a request or workflow.', difficulty: 'beginner' },
      { question: 'What is metric cardinality and why does it matter?', answer: 'Cardinality is the number of unique label combinations. Request IDs and user IDs create excessive combinations that increase storage cost and slow queries; use stable route, method, outcome, and service labels instead.', difficulty: 'intermediate' },
      { question: 'Why alert on SLO/error-budget burn instead of one error?', answer: 'One event may be harmless or resolved by retry. SLO burn shows a sustained failure against a user impact target and can use multiple windows to reduce noise.', difficulty: 'advanced' },
    ],
    exercises: [
      { id: 'telemetry-design', title: 'Choose telemetry for incidents', description: 'State which signal you would use for memory saturation, a slow checkout span, and an invalid refresh token event.', starterCode: 'const mapping = {};', solution: 'Memory saturation: gauge metric. Slow checkout: trace and latency histogram. Invalid refresh token: structured security event log with correlation and safe actor metadata.', hints: ['Avoid logging token values.', 'Retain enough fields to correlate but not excessive personal data.'] },
      { id: 'metric-cardinality', title: 'Fix a metric design', description: 'Replace labels such as userId and rawURL with bounded labels.', starterCode: 'const labels = { userId: "123", rawUrl: "/users/123" };', solution: 'Use routeTemplate="/users/:id", status="404", method="GET", tenantTier="free" only if the tier is bounded and privacy-approved. Keep user and raw URL in logs or traces.', hints: ['Normalize route parameters.', 'An unbounded label can become an attacker-controlled time-series attack.'] },
      { id: 'slo-plan', title: 'Write an availability SLO', description: 'Define an objective, window, valid requests, and allowed error budget.', starterCode: 'const slo = {};', solution: 'Over 30 days, 99.9% of valid catalog read requests must complete successfully within 300 ms. The error budget is 0.1% of valid requests; exclude health probes and intentionally invalid requests.', hints: ['Define success before collecting data.', 'Use p95/p99 tails for latency and an error budget burn policy.'] },
    ],
    keyTakeaways: [
      'Logs, metrics, and traces answer different operational questions.',
      'Structured logs and bounded metric labels control cost and privacy.',
      'Trace and correlation context connect request events across services.',
      'User-centered SLOs and error budgets guide reliable alerting.',
    ],
    prevLesson: 'backend-ref-configuration-management',
    nextLesson: 'backend-ref-graceful-shutdown',
  },
  {
    id: 'backend-ref-graceful-shutdown',
    slug: 'backend-ref-graceful-shutdown',
    title: 'Graceful Shutdown',
    description: 'Drain load balancers, stop accepting work, finish in-flight requests, cancel work, close dependencies, and report shutdown state.',
    category: 'Backend Engineering Reference',
    order: 48,
    difficulty: 'intermediate',
    estimatedTime: 30,
    content: `## Definition

Graceful shutdown is an ordered stop of a backend process. It removes the instance from traffic, drains work it already owns, closes resources safely, and exits only after a bounded deadline.

## Intuition and why

A deployment or Kubernetes termination can send SIGTERM while active requests and queue jobs are running. If the process exits immediately, a customer sees a connection reset and a worker may lose a partially completed job. If it stays forever, automation cannot replace a broken instance.

## Shutdown sequence

A common sequence is:

1. Receive a termination signal and stop new public work.
2. Mark the process not ready so load balancers stop routing new traffic.
3. Stop queue consumers or pause reservations.
4. Let already accepted HTTP requests finish or enforce request cancellation.
5. Renew or finish queue leases and make side effects idempotent.
6. Close database, broker, cache, and observability connections.
7. Exit, or use a bounded forced shutdown if the deadline is reached.

The load balancer may continue a small number of existing connections while changing readiness. Drain timing must account for network propagation and the longest acceptable request.

## Draining HTTP servers

Call server.close() only after readiness is false and no new traffic should arrive. In Node.js, close() stops accepting new connections and waits for existing connections under some server behavior. Track active requests in application middleware and use a timeout to avoid an infinite wait.

Do not rely on readiness alone to stop work already in flight. Instrument active requests and cancellation. If a client disconnects, AbortController or request context should propagate cancellation to database and HTTP calls where supported.

## Queue workers

Pause claims, finish or extend the current lease, and acknowledge successful work. A message accepted immediately before SIGTERM may need to remain unacknowledged so another worker retries it. Business operations must be idempotent because there may have been a crash after the side effect before acknowledgment.

## Bounded deadline

The orchestrator may enforce a pod termination grace period. Set a shutdown budget smaller than that external deadline, log incomplete work, and force exit after cancellation. The forced exit should be rare and observable. SIGKILL cannot run application cleanup, so durable state and idempotency remain the final defense.

## Production context

Test shutdown in CI or a staging rollout. Verify that a load balancer probe sees readiness false, queue leases are released, no new HTTP connections arrive, and database pools are closed. Handle repeated termination signals without restarting cleanup. A second signal can bypass graceful behavior as an intentional emergency.

## Source scope

This lesson corresponds to https://backend-from-first-principle.vercel.app/16-graceful-shutdown/.`,
    codeExamples: [
      {
        title: 'Node HTTP server graceful termination',
        code: `import http from 'node:http';

let shuttingDown = false;
const server = http.createServer((request, response) => {
  if (shuttingDown) { response.writeHead(503); response.end('Stopping'); return; }
  response.writeHead(200); response.end('Ready');
});

server.listen(3000);

async function shutdown() {
  if (shuttingDown) return;
  shuttingDown = true;

  await new Promise<void>((resolve) => server.close(() => resolve()));
  console.log('HTTP server drained');
}

process.once('SIGTERM', () => void shutdown());
process.once('SIGINT', () => void shutdown());`,
        explanation: 'Readiness would also be removed before this function. The server rejects new application requests and close waits for accepted HTTP connections to finish; real code adds an external deadline and dependency cleanup.',
      },
      {
        title: 'Deadline budget and cancellation',
        code: `async function drain(activeRequests: Set<AbortController>, timeoutMs: number) {
  const deadline = setTimeout(() => {
    for (const controller of activeRequests) controller.abort();
  }, timeoutMs);

  while (activeRequests.size > 0) {
    await new Promise(resolve => setTimeout(resolve, 10));
  }
  clearTimeout(deadline);
}

// Start queue pause and readiness changes before calling drain.`,
        explanation: 'The deadline aborts remaining work instead of waiting forever. Queue and HTTP work should observe cancellation and use idempotency to make any retry safe.',
      },
    ],
    commonMistakes: [
      'Treating SIGTERM as an immediate process exit.',
      'Stopping queue consumers while already accepted work has no final acknowledgement or lease policy.',
      'Waiting beyond the orchestrator grace period for a request that is never ending.',
      'Skipping graceful shutdown tests in deployment automation.',
    ],
    interviewQuestions: [
      { question: 'What should happen when a process receives SIGTERM?', answer: 'It should become not ready, stop new work, drain accepted HTTP and queue work, close resources, and exit within a bounded grace period. A forced exit is used only after that deadline.', difficulty: 'beginner' },
      { question: 'Why are queue workers different from HTTP servers during drain?', answer: 'An HTTP request has one client response to finish. A queue job has a lease and acknowledgement protocol. The worker should stop new claims and decide whether to finish and acknowledge or leave work visible for another worker.', difficulty: 'intermediate' },
      { question: 'What does load balancer readiness have to do with graceful shutdown?', answer: 'Readiness removes the instance from normal routing before server close, reducing the chance that new requests arrive during drain. Existing connections may still need explicit draining.', difficulty: 'intermediate' },
    ],
    exercises: [
      { id: 'shutdown-checklist', title: 'Create a shutdown checklist', description: 'Write an ordered shutdown checklist for HTTP and worker replicas.', starterCode: 'const shutdownSteps: string[] = [];', solution: 'Set readiness false, stop listeners or queue claims, wait for propagation/drain, finish or cancel active work, close pools, log incomplete work, and exit within the external grace period.', hints: ['Keep the cleanup deadline shorter than the pod deadline.', 'Make queue steps idempotent.'] },
      { id: 'shutdown-test', title: 'Design a termination test', description: 'Describe assertions for an active request, a queued job, and a database connection during deployment.', starterCode: 'const assertions: string[] = [];', solution: 'Assert active requests complete or cancel safely, no new work is claimed, a retryable queue job remains durable, readiness rejects traffic, pool closure has no leak, and forced timeout is logged.', hints: ['Use a slow client and one leased queue message.', 'Test repeated SIGTERM and deployment overlap.'] },
      { id: 'shutdown-budget', title: 'Allocate a shutdown deadline', description: 'Given a 30-second orchestrator deadline, allocate readiness propagation, HTTP drain, queue drain, and forced exit.', starterCode: 'const budget = {};', solution: 'Example: 3 seconds readiness propagation, 12 seconds HTTP drain, 8 seconds queue drain/cleanup, 7 seconds forced-exit buffer. Validate against real p99 request and job durations.', hints: ['A deadline is a worst-case policy, not an average.', 'Log every phase duration.'] },
    ],
    keyTakeaways: [
      'Graceful shutdown removes readiness, drains accepted work, and has a bounded deadline.',
      'Queue jobs require lease and acknowledgement decisions plus idempotency.',
      'Cancellation should propagate to I/O and CPU work where practical.',
      'Termination behavior must be tested because SIGKILL cannot run cleanup.',
    ],
    prevLesson: 'backend-ref-logging-observability',
    nextLesson: 'backend-ref-backend-security',
  },
  {
    id: 'backend-ref-backend-security',
    slug: 'backend-ref-backend-security',
    title: 'Backend Security',
    description: 'Prevent injection and XSS, protect passwords and sessions, enforce object/function authorization, limit abuse, secure cookies and OAuth, and deploy TLS.',
    category: 'Backend Engineering Reference',
    order: 49,
    difficulty: 'expert',
    estimatedTime: 50,
    content: `## Definition

Backend security prevents untrusted data or identities from violating confidentiality, integrity, or availability. It combines secure coding, authentication, authorization, transport protection, abuse controls, and incident-ready operations.

## Threat model before controls

For every feature, identify assets, actors, entry points, trust boundaries, and consequences. A public profile, private invoice, admin mutation, and webhook callback do not share the same trust model. Security controls should fail closed and keep a clear audit trail.

## Injection

SQL, command, template, LDAP, and NoSQL injection occur when untrusted text changes a parser’s structure. Use parameterized SQL, avoid dynamic shell commands, escape according to the template language, and validate or allowlist protocol fields. Validation improves UX but is not a substitute for parameterized access.

Example: SELECT * FROM users WHERE id = $1 can receive a user ID as data. It must not interpolate ' OR 1=1 into SQL. The same rule applies to shell arguments and browser query syntax.

## Passwords and credential storage

Store passwords with a slow, memory-hard adaptive password hash such as Argon2id or a supported modern alternative. Use a unique random salt and appropriate memory/time cost for the server. Never use MD5/SHA-256 alone, reversible encryption, or a global pepper that is effectively a second password source.

Upgrade parameters gradually and rotate or revoke credentials after a suspected incident. Add breached-password checks or MFA according to risk, and avoid custom cryptography.

## Sessions and cookies

A server-side session stores an opaque random identifier in a cookie. Set Secure, HttpOnly, and an appropriate SameSite policy. Choose cookie domain and path narrowly, rotate the session ID after authentication, invalidate sessions on logout/password change, and consider absolute and idle expiry.

JWTs are not intrinsically more secure. Stateless signed access tokens reduce server-side session state but must be short lived and validated for issuer, audience, signature algorithm, expiry, and key. Never store secrets or secret-like data in an unencrypted payload, and plan token revocation.

## Authorization: BOLA and BFLA

BOLA (Broken Object Level Authorization) means a caller can access another object's ID. BFLA (Broken Function Level Authorization) means a caller can invoke an admin or privileged function. Require authorization on every object read/write and every route/function, ideally from a centralized policy.

Object authorization is not only WHERE owner_id = current_user. Batch operations, exports, relationships, and indirect IDs need checks. Deny by default; never rely on hiding an endpoint in the UI.

## XSS and CSRF

Cross-site scripting occurs when user content becomes executable browser content. Context-aware escaping and HTML sanitization prevent stored/reflected XSS; a strict Content Security Policy adds defense in depth. Encode in the output context rather than validating away every character.

Cross-site request forgery tricks a browser into sending a state-changing request using ambient cookies. Use the appropriate SameSite policy, origin checks, and CSRF tokens for cookie-authenticated browser mutations. Bearer tokens in a non-automatic header are a different browser threat model but still require XSS protection.

## Rate limiting and abuse

Limit by identity and/or network context at multiple layers: login, password reset, OTP, expensive search, token creation, and API writes. Apply short and long windows and account for distributed proxies. A 429 with Retry-After is a useful contract, but anti-abuse controls must not bypass safe object authorization.

## OAuth and TLS

OAuth 2.0 separates authorization server and resource server. Use authorization code with PKCE for public clients, validate redirect URIs and state, keep issuer/audience/jwks checks exact, and minimize scopes. An OAuth access token is proof to the resource server, while an ID token identifies a subject to the client.

TLS encrypts traffic in transit and authenticates the server. It does not make application authorization, input validation, or secrets safe. Terminate TLS at a configured proxy only with correct trust boundaries, use modern protocols/cipher policies, HSTS at the right domain, and certificate rotation.

## Security headers and operational controls

A CSP, HSTS, X-Content-Type-Options, clickjacking protection, and a restrictive referrer policy are useful. Framework defaults do not prove a policy is configured. Add dependency scanning, secret detection, least privilege, audit logs, vulnerability disclosure, and incident procedures.

## Source scope

This lesson corresponds to https://backend-from-first-principle.vercel.app/17-backend-security/.`,
    codeExamples: [
      {
        title: 'Parameterized SQL and object authorization',
        code: `async function getInvoice(
  currentUserId: string,
  invoiceId: string,
  db: { query(sql: string, params: unknown[]): Promise<{ rows: unknown[] }> },
) {
  const result = await db.query(
    'SELECT * FROM invoices WHERE id = $1 AND owner_id = $2',
    [invoiceId, currentUserId],
  );

  if (result.rows.length === 0) throw new Error('NOT_FOUND');
  return result.rows[0];
}

// The database is given data parameters, while the SQL structure remains fixed.`,
        explanation: 'Parameter binding prevents SQL structure injection, and owner_id enforces object authorization. A hidden invoice can return not-found rather than a secret existence leak.',
      },
      {
        title: 'Secure session cookie and password policy example',
        code: `import type { CookieOptions } from 'express';

const secureSessionCookie: CookieOptions = {
  httpOnly: true,
  secure: true,
  sameSite: 'lax',
  path: '/',
  maxAge: 30 * 60 * 1000,
};

async function createPasswordHash(password: string) {
  // Use a maintained Argon2id library; parameters depend on measured server capacity.
  return { algorithm: 'argon2id', passwordHash: '[library-output-with-random-salt]' };
}

void secureSessionCookie;
void createPasswordHash;`,
        explanation: 'The cookie blocks JavaScript access and requires HTTPS. Argon2id should be implemented with a maintained library and unique salt; the placeholder avoids embedding or demonstrating a fake cryptographic implementation.',
      },
    ],
    commonMistakes: [
      'Validating a SQL input but interpolating it as executable SQL text.',
      'Checking whether a user owns a UI resource instead of authorizing each server operation.',
      'Using Hashing algorithms designed for speed, such as plain SHA-256, for passwords.',
      'Treating a signed JWT as authenticated, authorized, and non-revocable without issuer/audience/claims checks.',
    ],
    interviewQuestions: [
      { question: 'What is parameterized SQL?', answer: 'It separates SQL structure from values. The driver or database receives $1 placeholders and parameters, preventing an attacker-controlled string from becoming SQL syntax.', difficulty: 'beginner' },
      { question: 'What is the difference between BOLA and BFLA?', answer: 'BOLA is broken object-level authorization: the caller accesses another object by an identifier. BFLA is broken function-level authorization: the caller invokes an operation their role should not reach.', difficulty: 'intermediate' },
      { question: 'How does OAuth differ from an ID token or session?', answer: 'OAuth authorizes access to resources through scoped access tokens. An OIDC ID token identifies the authentication result to a client. A session is a server or cookie mechanism maintaining continuity after authentication.', difficulty: 'advanced' },
    ],
    exercises: [
      { id: 'security-threat-model', title: 'Threat-model an invoice export', description: 'List assets, actors, entry points, and authorization controls for downloading and bulk-exporting invoices.', starterCode: 'const threats: string[] = [];', solution: 'Assets include invoice data and account access. Actors include owner, accountant, attacker, and admin. Controls include object/function authorization, rate limits, audit logs, tenant scoping, and export size limits.', hints: ['A bulk endpoint is a different function than a single-invoice read.', 'Test indirect relationship IDs.'] },
      { id: 'csrf-test', title: 'Design CSRF defenses', description: 'Choose controls for a cookie-authenticated browser mutation and describe a test.', starterCode: 'const defenses: string[] = [];', solution: 'Use a restrictive SameSite policy, origin/referer checks, and a CSRF token or framework protection. Test cross-origin form/fetch attempts and same-origin valid mutations.', hints: ['Do not use CORS as the primary CSRF defense.', 'Keep logout and account changes protected too.'] },
      { id: 'authorization-matrix', title: 'Create an authorization matrix', description: 'For viewer, editor, and admin roles, authorize view, edit, export, and delete operations.', starterCode: 'const matrix = {};', solution: 'Viewer: view permitted, others denied. Editor: view/edit permitted, export perhaps permitted by policy, delete denied. Admin: policy can permit all. Object ownership and tenant scope add constraints beyond role.', hints: ['Deny by default.', 'A UI may hide controls, but the API enforces policy.'] },
    ],
    keyTakeaways: [
      'Parameterized queries and context-safe output prevent injection and XSS.',
      'Passwords need modern adaptive hashes and unique random salts.',
      'Sessions, authorization, OAuth, cookies, and TLS solve different parts of security.',
      'BOLA and BFLA require object and function checks on every server entry point.',
    ],
    prevLesson: 'backend-ref-graceful-shutdown',
    nextLesson: 'backend-ref-scaling-performance-1',
  },
  {
    id: 'backend-ref-scaling-performance-1',
    slug: 'backend-ref-scaling-performance-1',
    title: 'Scaling and Performance, Part 1',
    description: 'Measure p95/p99 latency and throughput, profile bottlenecks, remove N+1 queries and add indexes, size pools and queues, and choose safe caching.',
    category: 'Backend Engineering Reference',
    order: 50,
    difficulty: 'advanced',
    estimatedTime: 45,
    content: `## Definition

Scaling increases a system’s useful work capacity while preserving correctness and acceptable latency. Performance engineering begins with measurements, identifies a bottleneck, changes one or two factors, and verifies with a repeatable workload.

## Intuition: throughput and latency

**Latency** is time to complete work; **throughput** is work completed per unit time. A request can have lower throughput because each request waits on a database, or higher latency because the database pool is saturated. Concurrency, queueing, and resource limits interact.

## Percentiles

An average hides a minority of very slow calls. p95 means 95% of observations are at or below that value; p99 means 99% are. Report duration, throughput, error count, and hardware/saturation for the same time window.

A p99 improvement may require fixing the slowest dependency, but collecting enough data matters. Histograms are preferable to logging every random latency. A workload under unrealistic concurrency can be misleading, so test the expected ramp and burst.

## Profiling first

Use CPU profiling for hot JavaScript functions or event-loop stalls, heap snapshots for leak patterns, and end-to-end traces for database and network waits. Node’s event loop is shared, so synchronous JSON parsing or cryptographic work can block other requests. Separate CPU, I/O, lock, and queue wait before choosing horizontal scaling.

## N+1 queries

An N+1 pattern loads a parent list and then issues one query per parent for children. Batch with WHERE id = ANY($1), joins, or a dataloader for request-scoped batching. It does not mean every join is good; large result sets and fan-out may require separate bounded queries.

## Database indexes

Indexes trade read cost for write cost, storage, and maintenance. Inspect query plans, selectivity, and workload shape. An index on (owner_id, created_at DESC) can serve tenant filtering and time ordering, while an index that has low selectivity may only add overhead. Use composite-column order to match equality and sort patterns. Validate index misses and write overhead before adding every column.

## Connection pools

A database pool caps open connections and avoids exhausting a database. If pool size equals available database connections divided roughly across replicas, the environment does not create hidden overload. Too-small a pool creates queueing; too-large a pool creates database saturation. Size pool, application concurrency, and timeout together.

## Cache as a policy

Caching copies derived or source data. It needs TTL or invalidation, key ownership, stampede protection, privacy boundaries, and stale behavior. Cache-aside reads a key, fetches on miss, and writes a short-lived value. A cache miss under an outage is not necessarily safe. A cache stampede can be prevented with request coalescing, per-key locking, jittered TTL, or stale-while-revalidate.

Caches do not remove authorization: a cached response for tenant A must never be reused for tenant B. Internal caches may need tenant and resource version in the key.

## Queues and backpressure

Queues can increase burst capacity but add work waiting time. Apply backpressure before memory or broker depth grows unbounded. Set concurrency to what downstream pools can sustain. Autoscaling replicas from average CPU can be too slow for synchronous latency spikes; include queue age or in-flight work for worker scaling.

## Horizontal and vertical scaling

Vertical scaling adds resources to one process until the instance limit. Horizontal scaling adds replicas, but does not solve one database bottleneck or affinity. Stateless replicas are easier to scale; session and rate-limit state need an external store or sticky policy. Partitioning may improve one shard’s capacity but adds routing and multi-shard consistency cost.

## Production context
n
Run load tests with realistic payloads and external dependencies. Do not compare one-off benchmark runs. Capture CPU, memory, pool wait, database wait, event loop delay, GC, cache hit rate, queue age, and p95/p99 before and after. Protect production with a small canary and rollback criteria.

## Source scope

This lesson corresponds to https://backend-from-first-principle.vercel.app/18-scaling-and-performance-part-1/.`,
    codeExamples: [
      {
        title: 'Batch an N+1 data access pattern',
        code: `async function findUsers(
  ids: string[],
  db: { query(sql: string, params: unknown[]): Promise<{ rows: unknown[] }> },
) {
  const uniqueIds = [...new Set(ids)].slice(0, 500);
  const result = await db.query(
    'SELECT id, display_name FROM users WHERE id = ANY($1)',
    [uniqueIds],
  );
  return result.rows;
}

console.log('One bounded query replaces one query per parent.');`,
        explanation: 'The batch API limits input size and uses one database round trip. It also de-duplicates identifiers before using a parameter array.',
      },
      {
        title: 'Cache-aside with bounded keys and TTL',
        code: `type Cache = { get(key: string): Promise<string | null>; set(key: string, value: string, ttlSeconds: number): Promise<void> };

async function getCatalogItem(cache: Cache, tenantId: string, itemId: string) {
  const key = "catalog:v1:" + tenantId + ":" + itemId;
  const cached = await cache.get(key);
  if (cached) return JSON.parse(cached);

  const item = { id: itemId, tenantId, name: 'Example item' };
  await cache.set(key, JSON.stringify(item), 60);
  return item;
}

void getCatalogItem;`,
        explanation: 'The tenant and a versioned schema are in the cache key, and the TTL is short. Production code also handles cache outages, stampedes, and authorization before serving a stored object.',
      },
    ],
    commonMistakes: [
      'Scaling replicas without identifying the database, pool, lock, or CPU bottleneck.',
      'Reporting only average latency and ignoring p95/p99 and throughput.',
      'Using cache keys that omit tenant, version, or authorization context.',
      'Adding indexes without query-plan and write-workload verification.',
    ],
    interviewQuestions: [
      { question: 'What is p95 latency?', answer: 'A p95 value has 95% of observations at or below it and 5% above it. It describes tail latency, while the average can hide a small slow population.', difficulty: 'beginner' },
      { question: 'How does an N+1 query hurt performance?', answer: 'It performs one initial query and an additional query for every parent, creating linear database round trips and pool pressure. Batch the child lookup or join/batch at the data-access boundary.', difficulty: 'intermediate' },
      { question: 'How do you size a database connection pool?', answer: 'Measure application concurrency, database connection capacity, and pool wait. Account for each replica and reserve capacity for maintenance. Increase only after verifying that larger pools do not make the database less stable.', difficulty: 'advanced' },
    ],
    exercises: [
      { id: 'latency-analysis', title: 'Diagnose a latency report', description: 'Given average 80 ms, p95 500 ms, p99 1.8 s, and 2% errors, propose measurements and hypotheses.', starterCode: 'const diagnosis: string[] = [];', solution: 'Preserve histogram buckets and traces. Compare slow spans, cold paths, dependency saturation, retries, GC/event-loop delay, and queue wait. Reproduce by traffic segment and tenant rather than only reducing concurrency.', hints: ['The 2% errors may correlate with the tail.', 'Do not optimize a slow path without measuring it.'] },
      { id: 'query-plan', title: 'Review an index decision', description: 'Write a query for tenant orders sorted by created_at and propose a composite index, then list its trade-offs.', starterCode: 'SELECT * FROM orders WHERE tenant_id = $1 ORDER BY created_at DESC LIMIT 20;', solution: 'A composite index on (tenant_id, created_at DESC) can satisfy filtering and sorting. It costs write/storage, and SELECT * may need heap fetches. Use EXPLAIN ANALYZE and cover or paginate if the workload proves a benefit.', hints: ['Index selectivity depends on tenant distribution.', 'Avoid selecting unrelated large columns.'] },
      { id: 'cache-policy', title: 'Define cache behavior', description: 'Specify key, TTL, miss behavior, stampede protection, and stale policy for a catalog item.', starterCode: 'const cachePolicy = {};', solution: 'Key: catalog:v1:tenant:item. TTL 30–60 seconds with jitter. Coalesce identical misses or use a lock. Cache only authorized catalog projections, and deny or serve a known bounded fallback if the source is unavailable.', hints: ['Tenant identity belongs in the key.', 'A stale policy needs an explicit maximum age.'] },
    ],
    keyTakeaways: [
      'Use tail latency, throughput, errors, and saturation together rather than average-only metrics.',
      'Profile CPU, I/O, traces, pools, queries, and queues before choosing scaling.',
      'Batch N+1 work and validate indexes using real plans and write trade-offs.',
      'Pools, caches, and queues need bounded concurrency, TTL, isolation, and backpressure.',
    ],
    prevLesson: 'backend-ref-backend-security',
    nextLesson: 'backend-ref-scaling-performance-2',
  },
];
