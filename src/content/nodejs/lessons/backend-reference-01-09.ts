import type { Lesson } from '@/types';

export const backendReferenceLessons01To09: Lesson[] = [
  {
    id: 'backend-ref-01-http-cors', slug: 'backend-ref-http-and-cors', title: 'HTTP and CORS',
    description: 'Trace HTTP semantics, stateless requests, caching, conditional requests, proxies, TLS, and browser CORS across real backend systems.',
    category: 'Backend Engineering Reference', order: 33, difficulty: 'beginner', estimatedTime: 40,
    content: `## Definition

HTTP is an application protocol for exchanges of request and response messages. A request names a method and target, carries headers and optionally a body, and a response carries status, headers, and optionally a representation. CORS is the browser rule set that controls whether JavaScript may read a response from another origin.

## Intuition and statelessness

A server can route a request without knowing that a browser previously visited another URL, because HTTP itself does not require a conversation record. Session state, auth state, and business state are created by applications or protocols above HTTP. Each request should carry the identity and context needed to authorize it. Statelessness is not “no state”; it means the server does not rely on hidden memory between ordinary HTTP exchanges.

## HTTP semantics

GET retrieves a representation and is normally safe and cacheable. HEAD has the same headers as GET without a body. OPTIONS describes communication choices. POST submits to a resource or starts an action. PUT replaces a known representation. PATCH changes selected fields. DELETE requests removal. Idempotent methods should yield the same intended stored state when retried; POST is not generally idempotent, and DELETE has useful idempotency even though server-side side effects may differ in audit logs.

Methods are contracts, not enforcement by themselves. An attacker can send DELETE directly. The server must authenticate and authorize the actor and validate state. Safe means a method is not expected to change server state; browsers still expose an API to direct callers, and GET handlers must not perform writes.

## Cache and conditional requests

Caches use request targets and response validators. Cache-Control says whether a representation may be shared or stored, for how long it is fresh, and whether revalidation is required. ETag identifies a representation version. If-None-Match lets a client ask for a 304 Not Modified response. If-Match lets a conditional update avoid overwriting a newer representation.

## Client, proxy, and server path

Clients include browsers and services. Reverse proxies terminate TLS, route traffic, compress bodies, add limits, or serve shared cache entries. Forward proxies and corporate gateways can sit near clients. The original host and scheme may differ after proxying, so configuration must set trusted proxy behavior instead of blindly trusting X-Forwarded-* headers.

## TLS and CORS

TLS encrypts HTTP traffic in transit and authenticates the server through certificates. It does not encrypt data at rest or make application authorization correct. CORS relaxes the browser Same-Origin Policy for approved cross-origin JavaScript reads. The browser, not the server API response, enforces CORS. Server-to-server clients do not participate in CORS.

A preflight OPTIONS request negotiates methods and headers for requests outside browser simple-request rules. Credentialed browser requests require matching origin configuration and explicit credential support; wildcards do not solve every credential and cache case. CORS must never replace authentication or authorization.

## Practical TypeScript/Node example

\`\`\`ts
import express from "express";

const app = express();
app.use(express.json({ limit: "100kb" }));

const allowedOrigins = new Set(["https://app.example.com"]);
app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (origin && allowedOrigins.has(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
  }
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, If-Match");
  res.setHeader("Access-Control-Allow-Methods", "GET, PATCH, OPTIONS");
  if (req.method === "OPTIONS") return res.sendStatus(204);
  next();
});

let title = "Original title";
let version = '"v1"';

app.get("/api/document", (req, res) => {
  res.setHeader("Cache-Control", "private, no-cache");
  res.setHeader("ETag", version);
  if (req.headers["if-none-match"] === version) return res.sendStatus(304);
  res.json({ title, version });
});

app.patch("/api/document", (req, res) => {
  if (req.headers["if-match"] !== version) return res.status(412).json({ error: "STALE_REPRESENTATION" });
  title = typeof req.body.title === "string" ? req.body.title : title;
  version = '"v2"';
  res.setHeader("ETag", version);
  res.json({ title, version });
});

app.listen(3000);
\`\`\`

The private no-cache directive revalidates personalized data rather than sharing it. The ETag prevents an update from overwriting an unknown newer value. The CORS middleware rejects non-listed origins while Vary prevents a shared cache mixing origin-specific responses.

## Production trade-offs

HTTP/2 and HTTP/3 multiplex streams over newer transport combinations, but application semantics remain method, status, and header contracts. Compression saves bandwidth but must exclude sensitive streams from unsafe transform behavior. Reverse proxies can improve TLS, routing, and limits yet require headers and timeout policies to be consistent end to end.

## Common mistakes

- Using CORS as authorization.
- Reflecting every Origin without exact validation.
- Getting 304 despite a mismatched cache key or missing Vary.
- Trusting X-Forwarded-For or X-Forwarded-Proto from an untrusted source.
- Using GET for state changes.
- Calling TLS or HTTPS “data at rest encryption.”

## Practice

- **Beginner:** Write a request and response and label method, path, headers, status, and body.
- **Intermediate:** Implement ETag revalidation and a preflight allowlist.
- **Advanced:** Design origin, proxy, cache, and conditional-update policies for a credentialed API.

## Interview questions

- **Beginner:** What makes HTTP stateless? Answer: HTTP exchanges do not require server memory of an earlier exchange; applications create state explicitly.
- **Intermediate:** What does If-Match protect against? Answer: lost updates by rejecting a write when the client's known ETag differs from the current representation.
- **Advanced:** Why can CORS and CSRF need separate handling? Answer: CORS governs browser reads; CSRF prevents unintended authenticated writes.

## Quick revision

- HTTP semantics define method, status, header, and representation contracts.
- Statelessness means no hidden conversation requirement, not no state.
- ETags and cache directives support freshness and conditional writes.
- Proxies and TLS have deployment-specific security boundaries.
- CORS is browser read protection, separate from authorization.

Reference chapter: [01 HTTP and CORS](https://backend-from-first-principle.vercel.app/01-http-and-cors/)`,
    codeExamples: [
      { title: 'Conditional document read', code: `res.setHeader("ETag", '"v1"');\nif (req.headers["if-none-match"] === '"v1"') return res.sendStatus(304);\nres.json({ title });`, explanation: 'A matching validator can let the server return no representation body.' },
      { title: 'Preflight and origin allowlist', code: `const origin = req.headers.origin;\nif (origin === "https://app.example.com") res.setHeader("Access-Control-Allow-Origin", origin);\nif (req.method === "OPTIONS") return res.sendStatus(204);\nnext();`, explanation: 'The exact origin is approved and OPTIONS is answered explicitly.' },
    ],
    commonMistakes: ['Using CORS for server authorization','Trusting proxy forwarding headers blindly','GET handlers with write side effects','Confusing ETag freshness with cache privacy','Ignoring 304 and Vary behavior'],
    interviewQuestions: [
      { question: 'How does HTTP caching differ from application caching?', answer: 'HTTP caching uses protocol headers and representations and can occur in browsers, proxies, and CDNs. Application caching stores values closer to application logic and uses application-defined keys and TTLs.', difficulty: 'intermediate' },
      { question: 'What is lost-update protection?', answer: 'A conditional write uses a validator such as If-Match or a version field so that a stale client cannot replace a representation it did not read.', difficulty: 'advanced' },
    ],
    exercises: [
      { id: 'http-method-contract', title: 'Map HTTP semantics', description: 'For list, read, create, replace, patch, and delete operations, choose a method and expected status class.', starterCode: 'operation -> method -> status', solution: 'GET reads, POST creates or acts, PUT replaces, PATCH changes, DELETE removes; use success statuses with representation or 204 appropriately.', hints: ['Consider idempotency separately.', 'DELETE and PUT may be retried safely.'] },
      { id: 'etag-update', title: 'Protect a conditional update', description: 'Reject stale If-Match values before changing the document.', starterCode: 'if (req.headers["if-match"] !== currentEtag) { /* ... */ }', solution: 'Return 412 Precondition Failed for mismatches, update atomically, return a new ETag, and ensure the database update validates the same version.', hints: ['Avoid a read and write in separate operations.', 'An ETag represents an exact representation.'] },
      { id: 'proxy-origin-design', title: 'Design proxy and CORS policy', description: 'State trusted proxies, exact origins, cacheability, and TLS termination for a frontend/backend deployment.', starterCode: '', solution: 'Trust forwarding headers only from known proxies, use HTTPS, maintain exact origin allowlists, mark private browser data correctly, and vary caches by Origin or authorization context.', hints: ['Test deployed proxy behavior.', 'Do not forward arbitrary X headers.'], expectedOutput: 'A deployment-safe HTTP configuration.' },
    ],
    keyTakeaways: ['HTTP defines semantics beyond URLs','Stateless requests separate transport from application state','Cache validators support efficient conditional responses','TLS, proxy trust, and CORS are distinct boundaries','Authorization and server-side validation are mandatory'],
    prevLesson: 'promises-fetch-and-health-check', nextLesson: 'backend-ref-routing',
  },
  {
    id: 'backend-ref-02-routing', slug: 'backend-ref-routing', title: 'Routing in Backend',
    description: 'Build predictable route dispatch with parameters, nesting, mounted routers, versioning, catchalls, and ordered middleware.',
    category: 'Backend Engineering Reference', order: 34, difficulty: 'beginner', estimatedTime: 40,
    content: `## Definition
Routing maps an incoming HTTP method and target path to the code that handles it. A framework compares patterns, extracts path parameters, executes ordered middleware, and either calls a handler or reports no matching route.

## Intuition
A route table resembles a switchboard. A path identifies one resource while a query string selects collection filters or pagination. Mounted subrouters divide a large route table by domain and reuse common middleware.

## Route patterns and nesting
A static route is exact. A parameter captures one segment, and a wildcard or catchall captures a remaining shape. Parameter values are text until parsed. Nested resources can describe ownership, such as project and task paths, but deep nesting is brittle.

A catchall must not precede a more specific route. Broad patterns should come after exact handlers. A 404 means no route or no resource, while 405 means a resource exists but that method is unsupported. Framework behavior varies, so document and test it.

## Versioning
URL prefixes such as /api/v1 are visible and easy for gateways. Header or media-type versions can avoid URL duplication but are harder for caches and clients. Maintain old contracts, add features compatibly, publish deprecation dates, and test migration behavior.

## Practical example
\`\`\`ts
import express from "express";
const app = express();
app.use(express.json());

const projects = express.Router();
projects.get("/", (req, res) => {
  const limit = Math.min(Number(req.query.limit ?? 20), 100);
  res.json({ data: [], page: { limit, nextCursor: null } });
});
projects.get("/:projectId/tasks/:taskId", (req, res) => {
  res.json({ projectId: req.params.projectId, taskId: req.params.taskId });
});
app.use("/api/v1/projects", projects);

app.use("/api/v1", (req, res) => {
  res.status(404).json({ error: { code: "ROUTE_NOT_FOUND", status: 404 } });
});
app.listen(3000);
\`\`\`

The project router is mounted beneath a versioned prefix. Parameters are decoded strings; numeric and UUID formats must be parsed deliberately. The fallback answers unmatched API routes with a machine-readable JSON error.

## Trade-offs
Flat routing is easy in small apps. Domain routers isolate teams and middleware. Generated route metadata can expose operations but must match deployed behavior. Regex catchalls are powerful and expensive to maintain. Test gateway normalization and application matching together.

## Common mistakes
- Capturing identity in query parameters inconsistently.
- Letting broad patterns shadow exact routes.
- Mounting /api inside every child router.
- Relying on framework 404 or 405 defaults without contract tests.
- Designing deeply nested routes that expose database joins.
- Changing route contracts without migration planning.

## Practice
- **Beginner:** Draw routes for list, read, create, update, and delete orders.
- **Intermediate:** Mount users and projects routers and add route-specific authorization.
- **Advanced:** Design versioned nested resources with pagination and deprecation paths.

## Interview questions
- **Beginner:** When should a path parameter be used? Answer: for resource identity or hierarchy context.
- **Intermediate:** Why does route order matter? Answer: broad matchers can hide later handlers.
- **Advanced:** How do you evolve routes safely? Answer: preserve old contracts, introduce additive or versioned routes, observe migration, and document removal.

## Quick revision
- Routes join method and path matching.
- Parameters need runtime parsing.
- Mounted routers organize domains and middleware.
- Versioning and catchalls need explicit contracts.
- Test gateway and runtime behavior together.

Reference chapter: [02 Routing in Backend](https://backend-from-first-principle.vercel.app/02-routing-in-backend/)`,
    codeExamples: [
      { title: 'Mounted domain router', code: `const tasks = express.Router();\ntasks.get("/:taskId", (req, res) => res.json({ id: req.params.taskId }));\napp.use("/api/v1/projects/:projectId/tasks", tasks);`, explanation: 'The task route reads taskId while mounted context carries projectId.' },
      { title: 'API fallback', code: `app.use("/api/v1", (req, res) => res.status(404).json({ error: { code: "ROUTE_NOT_FOUND", status: 404 } }));`, explanation: 'An unmatched API route receives a structured JSON response.' },
    ],
    commonMistakes: ['Broad routes before specific routes','Query values used as resource identities','A catchall hiding unsupported methods','Deep nesting coupling independent resources','Changing contracts without compatibility work'],
    interviewQuestions: [
      { question: 'How are path and query parameters different?', answer: 'Path parameters identify or locate resources. Query parameters control filters, sorting, pagination, or representation choices.', difficulty: 'beginner' },
      { question: 'Why place catchalls after specific routes?', answer: 'Catchalls may match remaining paths and prevent later handlers from running, so registration order and framework matching rules matter.', difficulty: 'intermediate' },
    ],
    exercises: [
      { id: 'routing-table', title: 'Create a project route table', description: 'Define list, read, create, patch, delete, and nested task routes.', starterCode: 'METHOD /api/v1/path', solution: 'Include collection and item routes plus useful task nesting, status behavior, and 404 handling.', hints: ['Keep IDs in paths.', 'Do not nest more than the hierarchy needs.'] },
      { id: 'nested-router', title: 'Mount routers', description: 'Build project and task routers beneath /api/v1.', starterCode: 'app.use("/api/v1/projects", projects);', solution: 'Mount task routes beneath projects and provide an API 404 after known routes.', hints: ['Avoid path duplication.', 'Test parameter availability.'] },
      { id: 'route-migration', title: 'Plan route evolution', description: 'Move /v1/users to /v2/users during a deprecation window.', starterCode: '', solution: 'Keep v1 stable, introduce v2, measure traffic, publish sunset dates, and remove old behavior safely.', hints: ['Do not redirect shape migrations blindly.', 'Track old and new clients.'], expectedOutput: 'A documented compatibility plan.' },
    ],
    keyTakeaways: ['Routing joins method and path','Parameters need runtime parsing','Mounted routers organize domains','Versioning and catchalls need explicit contracts','Route order affects results'],
    prevLesson: 'backend-ref-http-and-cors', nextLesson: 'backend-ref-serialization',
  },
  {
    id: 'backend-ref-03-serialization', slug: 'backend-ref-serialization', title: 'Serialization and Deserialization',
    description: 'Cross language and protocol boundaries with JSON or binary formats, runtime schemas, DTOs, and explicit round-trip contracts.',
    category: 'Backend Engineering Reference', order: 35, difficulty: 'intermediate', estimatedTime: 45,
    content: `## Definition
Serialization converts an application object into bytes or text for transport or storage. Deserialization converts received bytes or text into application values. JSON parsing creates JavaScript values, while runtime validation turns those values into typed domain commands.

## Intuition: the language boundary
JavaScript, SQL, mobile languages, and protocol formats do not share object identity or exact type systems. Servers need a schema, encoding, and compatibility policy. Strings, numbers, arrays, null, dates, decimals, and binary blobs require explicit representations.

## Text versus binary
JSON is text, human-readable, broadly supported, and useful for public APIs. It has no native bytes, decimal, date, or integer-size standard. MessagePack and Protocol Buffers are binary choices that can reduce size and define schemas, at the cost of tooling and observability. CSV is simple for tables but ambiguous for nested data. Media type and character encoding must be clear.

## Client-server round trip
A browser sends JSON text; the HTTP stack encodes it to bytes; Express parses it; the server validates and transforms it; a database encodes domain values; a response DTO is serialized; bytes cross the network; JavaScript parses the response. Every arrow is a boundary. Failure on one side creates representation drift.

## Practical example
\`\`\`ts
import express from "express";
const app = express();
app.use(express.json({ limit: "100kb" }));

function parseInvoice(input: unknown) {
  if (typeof input !== "object" || input === null) throw new Error("INVALID_BODY");
  const value = input as Record<string, unknown>;
  if (typeof value.amountMinor !== "number" || !Number.isSafeInteger(value.amountMinor)) {
    throw new Error("INVALID_AMOUNT");
  }
  if (typeof value.currency !== "string" || value.currency.length !== 3) {
    throw new Error("INVALID_CURRENCY");
  }
  return { amountMinor: value.amountMinor, currency: value.currency.toUpperCase() };
}

app.post("/api/invoices", (req, res) => {
  try {
    const invoice = parseInvoice(req.body);
    res.status(201).json({
      id: "invoice-1",
      amountMinor: invoice.amountMinor,
      currency: invoice.currency,
      createdAt: new Date().toISOString(),
    });
  } catch (error) {
    res.status(400).json({ error: { code: String(error).replace("Error: ", "") } });
  }
});
\`\`\`

The parser uses runtime checks. Amount is in integer minor units, avoiding binary floating-point rounding. CreatedAt is serialized as an ISO 8601 string, while the internal representation can remain a Date object.

## Response mapping
Never serialize an entire database entity merely because a property list is convenient. Password hashes, private tokens, internal scores, or tenant metadata can leak. Explicit DTO mappers decouple storage and public contracts.

## Trade-offs
JSON Schema and runtime libraries catch shape drift and support documentation. Handwritten parsers are explicit but easy to duplicate. Binary schemas support evolution but require generated tooling. Unknown properties may be rejected to catch typos or accepted for forward compatibility. Payload limits protect parsing and memory.

## Common mistakes
- Assuming TypeScript interfaces validate network input.
- Using JavaScript Number for exact money or large IDs.
- Returning Date objects with environment-dependent formatting.
- Serializing database models with secret fields.
- Treating JSON syntax errors as domain validation.
- Adding fields silently without compatibility policy.

## Practice
- **Beginner:** Parse JSON and validate name and quantity types.
- **Intermediate:** Add invoice and user DTO mappers.
- **Advanced:** Design JSON and binary representations for a versioned event with decimals and timestamps.

## Interview questions
- **Beginner:** What does JSON.parse guarantee? Answer: valid JSON syntax and JavaScript values, not domain types or required fields.
- **Intermediate:** Why use text or binary formats separately? Answer: JSON favors interoperability and inspection; binary formats often favor size and generated schemas.
- **Advanced:** How preserve large integers? Answer: use decimal strings or an explicitly supported 64-bit type and test every consumer.

## Quick revision
- Parsing and semantic validation are separate.
- JSON and binary formats have different trade-offs.
- Public DTOs protect sensitive fields.
- Dates, decimals, large integers, and unknown fields need policies.
- Limits protect parsing and memory.

Reference chapter: [03 Serialization and Deserialization](https://backend-from-first-principle.vercel.app/03-serialization-and-deserialization/)`,
    codeExamples: [
      { title: 'Safe DTO mapping', code: `type InternalUser = { id: string; passwordHash: string; name: string };\nfunction publicUser(user: InternalUser) { return { id: user.id, name: user.name }; }`, explanation: 'Only approved fields cross to the API representation.' },
      { title: 'Runtime parse boundary', code: `function parseCount(input: unknown): number {\n  if (typeof input !== "number" || !Number.isSafeInteger(input) || input < 1) throw new Error("INVALID_COUNT");\n  return input;\n}`, explanation: 'Runtime checks catch values TypeScript cannot verify from network input.' },
    ],
    commonMistakes: ['JSON.parse without schema validation','Returning secrets from entity serializers','Floating-point money','Unbounded nested JSON','Environment-dependent date output'],
    interviewQuestions: [
      { question: 'What is the language boundary concern?', answer: 'Languages and formats may not represent classes, integers, decimals, dates, or null in the same way. A contract must define stable representations.', difficulty: 'intermediate' },
      { question: 'How should unknown fields be handled?', answer: 'Choose reject for strict typo detection or preserve/ignore for forward compatibility. Make the choice visible in the schema and test it across versions.', difficulty: 'advanced' },
    ],
    exercises: [
      { id: 'round-trip', title: 'Trace a JSON round trip', description: 'List browser text, HTTP bytes, parsing, validation, storage, response mapping, and client parsing.', starterCode: '', solution: 'Define representations and conversions at every boundary and test date, decimal, large integer, and missing fields.', hints: ['Keep public and storage types separate.', 'Specify ISO or integer representations.'] },
      { id: 'safe-dto', title: 'Build a public DTO', description: 'Serialize a user record without passwordHash or internal flags.', starterCode: 'type UserRecord = { id: string; name: string; passwordHash: string };', solution: 'Return an explicit object with approved fields and test that secrets never appear.', hints: ['Allowlisting is safer than denylisting.'] },
      { id: 'format-design', title: 'Compare JSON and binary', description: 'Choose formats for a public mobile API and an internal event stream.', starterCode: '', solution: 'Use JSON for readable public operations; consider schema-based binary formats for high-volume internal events if size and tooling justify it.', hints: ['Media type and schema matter.', 'Binary format does not remove validation.'], expectedOutput: 'A format decision with trade-offs.' },
    ],
    keyTakeaways: ['Serialization crosses text, language, and storage boundaries','JSON parsing is not validation','Public DTOs protect sensitive fields','Text and binary formats have different interoperability and size trade-offs','Dates and decimals need stable contracts'],
    prevLesson: 'backend-ref-routing', nextLesson: 'backend-ref-authentication-authorization',
  },
  {
    id: 'backend-ref-04-authn-authz', slug: 'backend-ref-authentication-authorization', title: 'Authentication and Authorization',
    description: 'Verify identity with sessions or tokens, understand cookies and federated identity, and enforce tenant and role permissions.',
    category: 'Backend Engineering Reference', order: 36, difficulty: 'intermediate', estimatedTime: 50,
    content: `## Definition
Authentication establishes whether an actor is who it claims to be. Authorization decides whether that actor may perform an action on a resource. Identity, tenant, role, action, resource, and context are distinct inputs.

## Intuition
A badge proves that identity passed an entrance process. A room policy decides which badge can enter. Authentication issues the badge; authorization checks the room. A 401 response indicates missing or invalid credentials. A 403 response indicates that the authenticated identity is not permitted.

## Sessions and cookies
A server-side session stores identity and state behind a random session identifier in a cookie. Cookies can use Secure, HttpOnly, and appropriate SameSite settings. Server storage can revoke sessions quickly, while sessions require shared storage or sticky infrastructure in distributed deployments.

## JWT and bearer tokens
A JWT is a structured, signed token format; signature verification must include issuer and audience. Base64 encoding is not encryption. Bearer tokens must be transmitted securely and logged carefully. Short lifetimes reduce theft impact. A verifier may call a revocation or introspection service, or use token expiration and rotation. JWT use should not be confused with opaque session capabilities.

## OAuth and OIDC
OAuth 2.0 delegates authorization for a client to obtain scoped access. It is not itself an authentication protocol. OpenID Connect adds identity information and standardizes login on top of OAuth concepts. Authorization Code plus PKCE is a typical browser/mobile flow. Redirect URI, state, nonce, audience, issuer, token exchange, and account linking are security-sensitive.

## RBAC and context
RBAC assigns permissions to roles. ABAC or policy engines add attributes such as tenant, owner, environment, or time. A role check is not enough for object access: tenant and ownership checks prevent horizontal privilege escalation.

## Practical example
\`\`\`ts
import express from "express";

type Principal = { id: string; role: "member" | "admin"; tenantId: string };
declare global { namespace Express { interface Request { principal?: Principal } } }

const app = express();
app.use((req, res, next) => {
  // Placeholder: a real verifier would validate a session or signed token.
  req.principal = { id: "user-1", role: "member", tenantId: "tenant-a" };
  next();
});

app.delete("/api/tenants/:tenantId/documents/:documentId", (req, res) => {
  const principal = req.principal;
  if (!principal) return res.status(401).json({ error: "authentication required" });
  if (principal.tenantId !== req.params.tenantId) return res.status(403).json({ error: "forbidden" });
  // Check resource owner or policy in the domain service.
  res.status(204).send();
});
\`\`\`

The example distinguishes authentication, tenant authorization, and a resource-specific policy location.

## Trade-offs
Sessions are straightforward to revoke and often fit browser applications. Tokens reduce server session storage but require precise expiry and key handling. RBAC is simple until exceptions proliferate. Policy systems are flexible but require test fixtures and audit logs. Federated login shifts identity operations to a provider but adds protocol and account-linking risks.

## Common mistakes
- Using hidden UI controls instead of server authorization.
- Returning 401 for a valid identity lacking permission.
- Trusting role or tenant claims without signature and issuer checks.
- Logging bearer tokens or session IDs.
- Granting broad OAuth scopes permanently.
- Sharing the same JWT audience across unrelated APIs.

## Practice
- **Beginner:** Explain 401, 403, sessions, and bearer tokens.
- **Intermediate:** Implement tenant and role middleware plus resource ownership.
- **Advanced:** Design OAuth/OIDC login and service-to-service identity with key rotation.

## Interview questions
- **Beginner:** What is the difference between authentication and authorization?
- **Intermediate:** How does a session differ from a JWT?
- **Advanced:** Why does OAuth differ from OIDC?

## Quick revision
- Authentication proves identity; authorization decides permission.
- Cookies, sessions, and bearer tokens are different state and verification models.
- OAuth delegates access; OIDC adds identity login.
- Check tenant, resource, action, and ownership.
- Never trust UI or unsigned claims.

Reference chapter: [04 Authentication and Authorization](https://backend-from-first-principle.vercel.app/04-authentication-and-authorization/)`,
    codeExamples: [
      { title: 'Role middleware', code: `function requireRole(role: "member" | "admin") {\n  return (req: express.Request, res: express.Response, next: express.NextFunction) => {\n    if (!req.principal) return res.sendStatus(401);\n    if (req.principal.role !== role) return res.sendStatus(403);\n    next();\n  };\n}`, explanation: 'Identity is checked before role permission.' },
      { title: 'Object policy', code: `function canDelete(principal: { id: string; tenantId: string }, document: { ownerId: string; tenantId: string }) {\n  return principal.tenantId === document.tenantId && principal.id === document.ownerId;\n}`, explanation: 'Tenant and ownership constrain resource access.' },
    ],
    commonMistakes: ['Role-only object authorization','Using 403 for missing identity','Unsigned or unverified claims','Broad OAuth scopes','Secrets or tokens in logs'],
    interviewQuestions: [
      { question: 'What is authentication?', answer: 'It verifies identity from credentials or a session/token that the system trusts.', difficulty: 'beginner' },
      { question: 'How does RBAC differ from ABAC?', answer: 'RBAC grants permissions by role. ABAC and policy systems evaluate attributes such as owner, tenant, environment, and action.', difficulty: 'intermediate' },
      { question: 'How should OIDC login be protected?', answer: 'Validate issuer and signature, use state and nonce, restrict redirect URIs, use PKCE where appropriate, bind authorization codes, and handle account linking explicitly.', difficulty: 'advanced' },
    ],
    exercises: [
      { id: 'status-classify', title: 'Classify security outcomes', description: 'Choose statuses for missing login, invalid token, wrong role, and wrong tenant.', starterCode: '', solution: 'Use 401 for missing or invalid authentication and 403 for authenticated identities lacking permission.', hints: ['Identity comes before permission.', 'Avoid tenant data leaks.'] },
      { id: 'tenant-policy', title: 'Prevent tenant access', description: 'Reject document access across tenants and then check owner permission.', starterCode: 'function canRead(principal, document) { /* ... */ }', solution: 'Require matching tenant and evaluate owner or role policy.', hints: ['Do not trust tenant IDs from the client.', 'Test cross-tenant IDs.'] },
      { id: 'identity-design', title: 'Design federated service identity', description: 'Compare user login and service-to-service authentication.', starterCode: '', solution: 'Use OIDC for interactive users and workload credentials or signed short-lived identities for services, with separate audiences and least privilege.', hints: ['Do not reuse refresh tokens across services.', 'Plan key rotation and revocation.'], expectedOutput: 'A credential and revocation design.' },
    ],
    keyTakeaways: ['Authentication and authorization solve different problems','Sessions and tokens have different revocation models','OAuth delegates access while OIDC adds identity','Tenant and object policies prevent lateral access','Issuer, audience, and redirect validation matter'],
    prevLesson: 'backend-ref-serialization', nextLesson: 'backend-ref-validation-transformation',
  },
  {
    id: 'backend-ref-05-validation', slug: 'backend-ref-validation-transformation', title: 'Validations and Transformations',
    description: 'Validate request structure and domain meaning, normalize values, and keep input rules consistent across HTTP and persistence boundaries.',
    category: 'Backend Engineering Reference', order: 37, difficulty: 'intermediate', estimatedTime: 45,
    content: `## Definition
Validation establishes whether input satisfies rules. Transformation changes accepted input into a canonical representation. Together they convert untrusted request values into safe domain commands.

## Intuition
Validation asks whether a value is acceptable. Transformation asks how it should be represented. Trimming and lowercasing are policy decisions, not universal truth. A name may be trimmed, an email may be lowercased for identity matching, and Unicode normalization may preserve a distinct name safely.

## Boundary layers
Type and shape validation ensures runtime structure. Format validation checks syntax such as identifiers or email-like strings. Semantic validation checks uniqueness, current lifecycle state, authorization, or resource relationships. Domain validation belongs near state changes so alternate entry points cannot bypass it.

Database constraints provide a lower, concurrency-safe boundary. A unique index may protect email uniqueness even if two requests pass an application pre-check simultaneously. UI validation improves feedback but is not a substitute for backend enforcement.

## Practical example
\`\`\`ts
import express from "express";
const app = express();
app.use(express.json());

app.post("/api/accounts", (req, res) => {
  const body = req.body as Record<string, unknown>;
  const fields: Array<{ field: string; code: string }> = [];

  if (typeof body.name !== "string" || body.name.trim().length < 2) {
    fields.push({ field: "name", code: "TOO_SHORT" });
  }
  if (typeof body.email !== "string" || !body.email.includes("@")) {
    fields.push({ field: "email", code: "INVALID_FORMAT" });
  }
  if (typeof body.age !== "number" || !Number.isInteger(body.age) || body.age < 0) {
    fields.push({ field: "age", code: "INVALID_VALUE" });
  }

  if (fields.length) {
    return res.status(400).json({ error: { code: "VALIDATION_FAILED", status: 400, fields } });
  }

  const account = {
    name: (body.name as string).trim(),
    email: (body.email as string).trim().toLowerCase(),
    age: body.age,
  };
  res.status(201).json(account);
});
\`\`\`

The handler gathers independent field errors. Transformations occur only after required checks. The response exposes a stable field code rather than parser implementation details.

## Trade-offs
Schema libraries centralize parsing and output metadata. Manual validation is explicit but easy to duplicate. Rejecting unknown properties catches typos; accepting them can preserve forward compatibility. Strictness should differ at public API boundaries and internal trusted protocols.

## Common mistakes
- Client-only validation.
- Transforming before runtime type checks.
- Returning 500 for invalid input.
- Returning vague all-fields-invalid messages.
- Lowercasing or Unicode-normalizing without policy.
- Silently discarding unknown properties.

## Practice
- **Beginner:** Validate required strings and positive integers.
- **Intermediate:** Aggregate field errors and normalize email and name values.
- **Advanced:** Coordinate database uniqueness and domain lifecycle validation.

## Interview questions
- **Beginner:** Validation versus transformation: what differs?
- **Intermediate:** Where should domain rules run?
- **Advanced:** How keep API validation consistent with database invariants?

## Quick revision
- Validate shape, format, and domain meaning.
- Normalize accepted values explicitly.
- Return machine-readable field errors.
- Protect state again near writes and storage.
- UI and database validation complement, not replace, backend checks.

Reference chapter: [05 Validations and Transformations](https://backend-from-first-principle.vercel.app/05-validations-and-transformations/)`,
    codeExamples: [
      { title: 'Collect field errors', code: `type FieldError = { field: string; code: string };\nfunction validate(body: Record<string, unknown>): FieldError[] {\n  const errors: FieldError[] = [];\n  if (typeof body.name !== "string") errors.push({ field: "name", code: "TYPE_REQUIRED" });\n  if (typeof body.age !== "number") errors.push({ field: "age", code: "TYPE_REQUIRED" });\n  return errors;\n}`, explanation: 'Structured errors allow clients to map failures without parsing English text.' },
      { title: 'Normalize after validation', code: `function normalizeEmail(raw: unknown): string | null {\n  if (typeof raw !== "string") return null;\n  const email = raw.trim().toLowerCase();\n  return email.includes("@") ? email : null;\n}`, explanation: 'Type and format are checked before string transformation.' },
    ],
    commonMistakes: ['Mutating request objects during validation','Checking types but omitting domain rules','A single vague error for all fields','Returning database exceptions directly','Unspecified locale transformation'],
    interviewQuestions: [
      { question: 'Why validate at the backend?', answer: 'Clients can be bypassed or contain bugs. The backend protects state and authority as the trusted boundary.', difficulty: 'beginner' },
      { question: 'How should validation errors be structured?', answer: 'Use stable top-level status and code values plus field paths or codes that clients can translate or test without parsing human prose.', difficulty: 'intermediate' },
      { question: 'How do application and database validation differ?', answer: 'Application validation expresses workflows and user feedback. Database constraints enforce invariants regardless of concurrency or entry point.', difficulty: 'advanced' },
    ],
    exercises: [
      { id: 'validate-registration', title: 'Validate account input', description: 'Check name, email, and age and return field-level errors.', starterCode: 'function validateRegistration(body: unknown) { /* runtime checks */ }', solution: 'Verify body shape and types, return independent field errors, and only normalize after validation.', hints: ['Check unknown values first.', 'Do not cast before runtime checks.'] },
      { id: 'unique-email', title: 'Prevent duplicate signup', description: 'Coordinate application, uniqueness, and database constraints.', starterCode: '', solution: 'Normalize and validate the email, try a service transaction or insert, enforce a unique index, and map only the expected conflict safely.', hints: ['Pre-check queries can race.', 'The database must own uniqueness.'] },
      { id: 'unicode-normalization', title: 'Define normalization policy', description: 'Explain when NFC, case folding, and trimming are appropriate.', starterCode: '', solution: 'Normalize internal identity fields with a documented Unicode rule, preserve display names where appropriate, and test user-visible round trips.', hints: ['Do not invent global equality rules.', 'Store display and normalized forms separately.'], expectedOutput: 'A normalization policy and test cases.' },
    ],
    keyTakeaways: ['Validation and transformation are distinct','Type, format, and domain rules belong at matching layers','Errors should identify fields and stable codes','Database constraints provide concurrency-safe invariants','Client checks improve experience but cannot protect the API'],
    prevLesson: 'backend-ref-authentication-authorization', nextLesson: 'backend-ref-controllers-services-middleware',
  },
  {
    id: 'backend-ref-06-components', slug: 'backend-ref-controllers-services-middleware', title: 'Controllers, Services, and Middlewares',
    description: 'Trace the request flow through router, context, middleware, controller, service, repository, and centralized error handling.',
    category: 'Backend Engineering Reference', order: 38, difficulty: 'intermediate', estimatedTime: 50,
    content: `## Definition
A controller adapts HTTP input and output. A service coordinates application workflows and domain rules. Middleware runs around the request pipeline for cross-cutting concerns. A repository isolates persistence access.

## Intuition
Transport code speaks HTTP. Domain code speaks entities and policies. Middleware establishes context before route work and observes or transforms its result afterward. This division keeps framework details from spreading through every business operation.

## Request flow
An ordinary request follows: socket and HTTP parsing, proxy handling, router match, middleware, controller, service, repository or external system, response, and error handler. Logging needs request context, authentication attaches an identity, validation creates a command, authorization checks policy, and the response serializer chooses public fields.

## Middleware and context
Middleware registration is ordered. A logger can add timing and correlation IDs. Authentication verifies credentials. Authorization context loads tenant or policy attributes. Body parsing and size limits must run before JSON validation. Error middleware is registered after routes and should translate expected failures safely.

Request context objects can carry a principal, trace ID, tenant, deadline, and logger. Avoid passing mutable global state or a framework request through unrelated domain code.

## Practical example
\`\`\`ts
import express, { NextFunction, Request, Response } from "express";

class OrderService {
  async create(customerId: string, productId: string) {
    if (!customerId || !productId) throw new Error("INVALID_INPUT");
    return { id: "order-1", customerId, productId, status: "pending" };
  }
}
const orderService = new OrderService();
const app = express();
app.use(express.json());

app.use((req: Request, res: Response, next: NextFunction) => {
  const start = Date.now();
  res.on("finish", () => console.log(req.method, req.path, res.statusCode, Date.now() - start));
  next();
});

app.post("/api/orders", async (req, res, next) => {
  try {
    const order = await orderService.create(req.body.customerId, req.body.productId);
    res.status(201).json(order);
  } catch (error) {
    next(error);
  }
});

app.use((error: unknown, req: Request, res: Response, next: NextFunction) => {
  res.status(400).json({ error: { code: String(error).replace("Error: ", ""), status: 400 } });
});
\`\`\`

The logger middleware runs around all matched routes. The controller owns HTTP parsing and status mapping. The service owns order creation, and the error middleware translates expected service failures.

## Trade-offs
Thin controllers improve testability. Large services can become orchestration dumps. Repositories isolate SQL or ORM details but should not hide transactions or query plans blindly. Middleware is convenient, yet implicit global context can make authorization and data dependencies difficult to test.

## Common mistakes
- Passing Express Request or Response into domain services.
- Duplicated route logic and database queries.
- Calling next after sending a response.
- Registering error middleware before routes.
- Logging secrets or full request bodies.
- Hiding all failures in one generic 500.

## Practice
- **Beginner:** Split a route callback into controller and service functions.
- **Intermediate:** Compose logging, authentication, tenant, and route middleware.
- **Advanced:** Add repositories and transactional tests without leaking HTTP types.

## Interview questions
- **Beginner:** What does a controller do?
- **Intermediate:** Why is middleware order important?
- **Advanced:** When can service abstractions become harmful?

## Quick revision
- Controllers adapt HTTP.
- Services coordinate application workflows.
- Middleware establishes and observes request context.
- Repositories isolate persistence.
- Centralized errors must preserve safe codes and status.

Reference chapter: [06 Controllers, Services, and Middlewares](https://backend-from-first-principle.vercel.app/06-controllers-services-and-middlewares/)`,
    codeExamples: [
      { title: 'Thin controller', code: `async function createOrder(req: express.Request, res: express.Response, next: express.NextFunction) {\n  try {\n    const order = await orderService.create(req.body.customerId, req.body.productId);\n    res.status(201).json(order);\n  } catch (error) { next(error); }\n}`, explanation: 'HTTP parsing and status mapping stay in the controller while creation stays in the service.' },
      { title: 'Composed middleware', code: `app.use(requestLogger);\napp.use("/api/private", requireAuthentication);\napp.use("/api/private", requireTenant);\napp.use("/api/private", privateRouter);`, explanation: 'Middleware establishes logging, identity, tenant context, and routing in deliberate order.' },
    ],
    commonMistakes: ['Request objects in domain services','next after a response','Error middleware before routes','Implicit state in middleware','Logging credentials'],
    interviewQuestions: [
      { question: 'What is the difference between controller and service?', answer: 'A controller adapts transport input/output. A service coordinates domain or application work without depending on Express objects.', difficulty: 'beginner' },
      { question: 'Why register middleware carefully?', answer: 'Earlier middleware may parse, authenticate, or terminate the request; later middleware depends on it. Errors need registration after the routes they translate.', difficulty: 'intermediate' },
      { question: 'When is a repository abstraction harmful?', answer: 'It is harmful when it only forwards ORM calls, hides required SQL behavior, or adds a second test target without reducing coupling.', difficulty: 'advanced' },
    ],
    exercises: [
      { id: 'split-request-flow', title: 'Split one route', description: 'Separate HTTP, service, repository, and error behavior for order creation.', starterCode: 'app.post("/orders", async (req, res) => { /* mixed code */ });', solution: 'Use a controller for HTTP mapping, service for workflow, repository for persistence, and middleware for centralized failures.', hints: ['Keep framework types outside the service.', 'Return domain results or typed errors.'] },
      { id: 'middleware-order', title: 'Define pipeline order', description: 'Place parser, logger, authentication, tenant context, route, and error handling.', starterCode: '', solution: 'Logger and parser come before protected work, authentication attaches identity, tenant and authorization follow, routes execute, and error middleware is last.', hints: ['A response stops later route work.', 'Error middleware has an error-first signature.'] },
      { id: 'test-boundaries', title: 'Test responsibility boundaries', description: 'Separate service unit tests from HTTP contract tests.', starterCode: '', solution: 'Test service workflows with repository doubles and test controller status, headers, and response mapping separately.', hints: ['Do not couple domain tests to Express.', 'Cover success and expected errors.'], expectedOutput: 'Separate unit and HTTP contract tests.' },
    ],
    keyTakeaways: ['Controllers are HTTP adapters','Services coordinate application workflows','Middleware establishes ordered request context','Repositories isolate persistence','Centralized errors preserve safe contracts'],
    prevLesson: 'backend-ref-validation-transformation', nextLesson: 'backend-ref-rest-api-design',
  },
  {
    id: 'backend-ref-07-rest-api', slug: 'backend-ref-rest-api-design', title: 'API Design: REST',
    description: 'Design resource-oriented REST contracts with verbs, status codes, idempotency, pagination, conflicts, and evolvable representations.',
    category: 'Backend Engineering Reference', order: 39, difficulty: 'intermediate', estimatedTime: 50,
    content: `## Definition
REST is an architectural style for distributed systems whose components interact with named resources and representations. HTTP methods express operations, status codes describe outcomes, and media types describe representations. REST is more than URL naming: constraints shape cacheability and uniform interfaces.

## REST constraints
A client-server split separates UI and storage responsibilities. Stateless requests include needed context. Caching uses response metadata. A uniform interface uses resource identifiers and standard methods. Layered systems permit proxies and gateways. Cache and server implementations can evolve independently within contracts. Code-on-demand is optional and rare in typical Node APIs.

## Resources and representations
A resource is a conceptual entity or collection, not necessarily a database row. /orders identifies an order collection and /orders/42 identifies one representation. POST creates or starts an action; PUT replaces; PATCH changes selected fields; DELETE removes. Response bodies are representations, but 204 has no body.

## Idempotency
An operation is idempotent when repeated requests have the same intended stored effect. PUT of a complete known representation is naturally retryable; DELETE is usually retryable; POST is not automatically because repeated requests can create repeated records. A payment or order POST can become retry-safe with an idempotency key, request hash, stored result, and database uniqueness.

## Status and errors
201 means a resource was created and Location can identify it. 204 means success without a representation. 400 means malformed syntax or invalid input. 404 means no accessible representation; 409 means a state conflict; 422 means a well-formed but semantically invalid request. 412 means a precondition failed. 429 means rate limiting. 5xx describes server or upstream failures, not client mistakes.

## Practical example
\`\`\`ts
import express from "express";
const app = express();
app.use(express.json());

app.get("/api/v1/orders", (req, res) => {
  const limit = Math.min(Number(req.query.limit ?? 20), 100);
  res.json({ data: [], page: { limit, nextCursor: null } });
});

app.post("/api/v1/orders", (req, res) => {
  res.status(201).location("/api/v1/orders/order-2").json({ id: "order-2", status: "pending" });
});

app.patch("/api/v1/orders/:id", (req, res) => {
  res.json({ id: req.params.id, status: req.body.status ?? "pending" });
});

app.delete("/api/v1/orders/:id", (req, res) => res.sendStatus(204));
app.listen(3000);
\`\`\`

GET is read-only, POST creates or acts, PATCH changes selected fields, and DELETE returns 204 with no body. The collection response caps page size and uses an opaque continuation cursor.

## Pagination and evolution
Offset pages are easy but unstable under concurrent inserts. Cursor pages preserve a stable point but require an opaque continuation contract. Stable sorting is required. Add fields compatibility-first, document required and deprecated fields, and version only behavior that cannot remain backward compatible.

## Production trade-offs
REST fits CRUD and public integrations. GraphQL may suit variable object graphs, RPC may suit internal typed calls, and events suit asynchronous workflows. REST does not automatically solve caching, security, consistency, or distributed transactions. A gateway can translate but cannot repair an ambiguous contract.

## Common mistakes
- 200 for every successful operation.
- RPC-style /createOrder URLs for every operation.
- Unbounded collections.
- Offset pagination with unstable sorting.
- POST payment endpoints with no idempotency key.
- Removing fields or changing field meaning silently.

## Practice
- **Beginner:** Choose methods and statuses for user CRUD.
- **Intermediate:** Add cursor pagination and stable sort fields.
- **Advanced:** Design retry-safe payment creation and conflict handling.

## Interview questions
- **Beginner:** How do resource URLs and HTTP methods interact?
- **Intermediate:** What makes a retry safe?
- **Advanced:** When can REST be a poor fit?

## Quick revision
- REST uses named resources and uniform HTTP semantics.
- Status codes communicate outcome classes.
- Pagination, conflicts, and idempotency need contracts.
- Representation evolution should be compatibility-aware.
- REST style alone does not guarantee cache or transaction correctness.

Reference chapter: [07 API Design: REST](https://backend-from-first-principle.vercel.app/07-api-design-rest/)`,
    codeExamples: [
      { title: 'Status-oriented routes', code: `app.patch("/api/v1/users/:id", (req, res) => res.json({ id: req.params.id, name: req.body.name }));\napp.delete("/api/v1/users/:id", (req, res) => res.sendStatus(204));`, explanation: 'PATCH updates selected fields; DELETE succeeds without a response representation.' },
      { title: 'Cursor contract', code: `app.get("/api/v1/events", (req, res) => res.json({ data: [], page: { limit: 20, nextCursor: null } }));`, explanation: 'The response gives data, a bounded page size, and an opaque continuation value.' },
    ],
    commonMistakes: ['POST for every operation','All successes as 200','Unbounded list responses','Retryable POST without idempotency','Changing representations without migration'],
    interviewQuestions: [
      { question: 'What is REST?', answer: 'REST is an architectural style using named resources, representations, uniform HTTP methods, stateless requests, and cache semantics to build distributed systems.', difficulty: 'beginner' },
      { question: 'What is idempotency?', answer: 'Repeating an idempotent operation has the same intended stored effect. It is especially important for network retries and operations such as payment creation or PUT replacement.', difficulty: 'intermediate' },
      { question: 'When might REST be unsuitable?', answer: 'REST can be unsuitable for variable graph queries, low-latency binary RPC, or event streams where protocol-specific operations provide substantially better semantics.', difficulty: 'advanced' },
    ],
    exercises: [
      { id: 'crud-route-design', title: 'Design CRUD routes', description: 'List methods, paths, success statuses, and missing resource behavior for projects.', starterCode: 'METHOD /api/v1/projects', solution: 'Use GET collection/item, POST collection 201, PATCH item, DELETE item 204, and a consistent 404 contract.', hints: ['Use plural resources.', 'Location can identify created resources.'] },
      { id: 'pagination-plan', title: 'Add pagination', description: 'Design pagination for frequently inserted events.', starterCode: '', solution: 'Use a cursor, fixed maximum page size, stable sort fields, and explicit nextCursor behavior.', hints: ['An offset can change under inserts.', 'Do not expose unstable database offsets as public continuation values.'] },
      { id: 'idempotent-payment', title: 'Make payment creation retry-safe', description: 'Design idempotency key storage and replay/conflict behavior.', starterCode: '', solution: 'Store key, normalized request fingerprint, and result; replay exact requests and conflict on a reused key with changed parameters.', hints: ['Unique keys need database enforcement.', 'Handle pending operations safely.'], expectedOutput: 'Replay and conflict behavior.' },
    ],
    keyTakeaways: ['REST uses resources and uniform HTTP semantics','Status codes communicate outcome classes','Idempotency protects retryable operations','Pagination and sorting need stable contracts','Representation evolution should stay compatible'],
    prevLesson: 'backend-ref-controllers-services-middleware', nextLesson: 'backend-ref-databases',
  },
  {
    id: 'backend-ref-08-databases', slug: 'backend-ref-databases', title: 'Databases',
    description: 'Model persistent data, relationships, queries, constraints, transactions, isolation, indexes, and database-side triggers safely.',
    category: 'Backend Engineering Reference', order: 40, difficulty: 'intermediate', estimatedTime: 55,
    content: `## Definition
A database manages durable application data. Relational databases organize records into tables with constraints and relationships. Key-value, document, time-series, graph, search, and analytical systems optimize different models or access patterns.

## Intuition
A database is a storage contract with its own concurrency and durability semantics. Application objects are not automatically database models, and database records are not automatically API representations.

## Persistence and modeling
Start with entities, identities, ownership, cardinality, and lifecycle. A one-to-many relationship can store an owner ID on many rows. Many-to-many relationships use join records. One-to-one relationships share a key or remain a single table. Normalization reduces duplicated facts and update anomalies; deliberate denormalization improves read locality but requires synchronization policies.

## Relational constraints and relationships
Primary keys identify rows. Foreign keys constrain relationships. Unique constraints protect invariants. Check constraints reject invalid values. Not-null and default rules define state. Cascading deletions can erase related data unexpectedly; restricted or explicit deletion often provides a safer lifecycle.

## Queries and transactions
A SQL query defines result shape and filters. Parameter placeholders separate data from syntax. Transactions group database operations that commit or roll back as a unit. Isolation levels describe visibility of concurrent writes. Serializable and repeatable read prevent stronger classes of anomalies but can create retries or locks. Read committed is practical for many workloads; inventory and balance invariants may need locking or conditional updates.

## Triggers and indexes
Indexes accelerate supported predicates and sorts but require storage and write maintenance. Composite indexes follow equality and range patterns and column order matters. Partial and covering indexes can help specific workloads but add complexity. Database triggers can enforce side effects or audit history, yet hidden trigger behavior makes application reasoning and migrations harder. Prefer explicit application workflows and reserve triggers for truly database-wide invariants or audit requirements.

## Practical example
\`\`\`ts
import { Pool } from "pg";

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

async function createOrder(customerId: string, productId: string) {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const order = await client.query(
      "INSERT INTO orders (customer_id, product_id, status) VALUES ($1, $2, $3) RETURNING id",
      [customerId, productId, "pending"],
    );
    await client.query("COMMIT");
    return order.rows[0];
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}
\`\`\`

Placeholders keep SQL syntax separate from values. BEGIN and COMMIT define the grouped write, and ROLLBACK returns to the prior state on failure. The client is always released.

## Trade-offs
Relational databases suit structured relationships and transactional consistency. Key-value stores suit simple low-latency access. Document stores suit nested data read together. Search systems optimize relevance and text; analytics stores optimize scan and aggregation. Mixing stores creates synchronization and consistency costs.

## Common mistakes
- Credentials in source control.
- SQL string interpolation.
- Loading every row to filter or paginate in code.
- Indexes without query-plan evidence.
- Transactions around network calls or unrelated work.
- Assuming one database transaction spans distributed services.

## Practice
- **Beginner:** Define users and orders with keys and constraints.
- **Intermediate:** Add a composite index and inspect a query plan.
- **Advanced:** Prevent inventory overselling under concurrent transactions.

## Interview questions
- **Beginner:** When is a relational database useful?
- **Intermediate:** What trade-offs do indexes introduce?
- **Advanced:** How maintain consistency across distributed databases?

## Quick revision
- Model identities, relationships, constraints, and lifecycle.
- Transactions and isolation control grouped writes and concurrency.
- Queries and indexes should follow measured access patterns.
- Triggers may enforce invariants but add hidden behavior.
- Parameterized SQL protects syntax boundaries.

Reference chapter: [08 Databases](https://backend-from-first-principle.vercel.app/08-databases/)`,
    codeExamples: [
      { title: 'Parameterized query', code: `const result = await pool.query("SELECT id, status FROM orders WHERE customer_id = $1 AND status = $2", [customerId, "pending"]);`, explanation: 'Placeholders separate user data from SQL syntax.' },
      { title: 'Release pooled client', code: `const client = await pool.connect();\ntry { await client.query("BEGIN"); /* work */ await client.query("COMMIT"); }\ncatch (error) { await client.query("ROLLBACK"); throw error; }\nfinally { client.release(); }`, explanation: 'The pooled connection is committed or rolled back and always returned.' },
    ],
    commonMistakes: ['Hardcoded credentials','Interpolated SQL','N+1 queries','Indexes without evidence','Distributed work inside one local transaction'],
    interviewQuestions: [
      { question: 'What is normalization?', answer: 'Normalization organizes data to reduce duplicated facts and update anomalies. It should be balanced against query shape and measured read cost.', difficulty: 'beginner' },
      { question: 'How does an index affect writes?', answer: 'An index accelerates supported reads but consumes storage and requires updates during writes. Column order and workload determine usefulness.', difficulty: 'intermediate' },
      { question: 'How maintain distributed consistency?', answer: 'Use a single transaction only within one database boundary. Across stores or services, use durable commands, idempotent consumers, explicit state, outbox patterns, and reconciliation.', difficulty: 'advanced' },
    ],
    exercises: [
      { id: 'schema-design', title: 'Design a relational schema', description: 'Create users, projects, and project_members with keys and constraints.', starterCode: 'CREATE TABLE users (...);', solution: 'Include primary keys, foreign keys, not-null fields, a unique membership pair, timestamps, and explicit deletion policy.', hints: ['Do not duplicate names into membership rows.', 'Define cascade or restrict behavior.'] },
      { id: 'query-plan', title: 'Choose and measure an index', description: 'Design pending orders lookup by customer and time.', starterCode: 'SELECT id FROM orders WHERE customer_id = ? AND status = ? ORDER BY created_at DESC;', solution: 'Create a matching composite index, then inspect query plans with representative data and measure write cost.', hints: ['Column order matters.', 'Index evidence should come from real queries.'] },
      { id: 'inventory-reservation', title: 'Prevent overselling', description: 'Design a concurrent inventory reservation with a database invariant.', starterCode: '', solution: 'Use a conditional update or row lock, verify affected rows, and commit inventory and order atomically; retry expected serialization conflicts.', hints: ['Check isolation behavior.', 'Do not rely on application-only decrement.'], expectedOutput: 'One atomic invariant and concurrency handling.' },
    ],
    keyTakeaways: ['Persistence modeling includes identity, relationships, and constraints','Transactions and isolation control concurrency','Indexes trade faster reads for write and storage cost','Triggers hide database side effects and need discipline','Parameterized SQL separates data from syntax'],
    prevLesson: 'backend-ref-rest-api-design', nextLesson: 'backend-ref-caching',
  },
  {
    id: 'backend-ref-09-caching', slug: 'backend-ref-caching', title: 'Caching',
    description: 'Use browser, CDN, application, and distributed caches with safe keys, TTLs, invalidation, stampede protection, and hot-key handling.',
    category: 'Backend Engineering Reference', order: 41, difficulty: 'intermediate', estimatedTime: 50,
    content: `## Definition
A cache stores a copy of a value closer to the consumer or cheaper to retrieve than the original source. It can exist in a browser, CDN, application process, or distributed cache cluster. Caching improves latency and load at the cost of freshness, eviction, and consistency decisions.

## Intuition
A cache gives a reusable answer for a key. The key must include every input that changes the answer. The TTL or revalidation rule defines how long the copy may be trusted.

## Cache layers
Browser caches use HTTP directives. CDNs store shared representations near users or edges. Application caches hold computed values or domain reads inside a process. Distributed caches share values across instances. A database query cache is different from an application key-value cache and may be managed internally by a database.

## Strategies
Cache-aside reads the cache, calls the source on miss, and writes the result. Read-through moves that pattern into a cache library. Write-through updates cache and source together. Write-behind delays source writes and carries durability and replay risk. Refresh-ahead updates likely-hot entries before expiry.

## Key design and hot keys
A key must include tenant, user, locale, representation, and authorization context where relevant. A public profile key and a private admin key must not share a representation. Hot keys receive extreme traffic; distribute or replicate them, avoid synchronized refresh, and preserve a source fallback. A cache of a large collection can amplify memory and network cost.

## Invalidation
TTL invalidation provides bounded staleness and works without perfect event delivery. Event invalidation removes or updates keys after successful writes but must handle ordering and retry. Delete is safer than writing stale computed values after a failed or rolled-back write. Negative caching prevents repeated missing-record lookups but should expire quickly.

## Stampedes
A stampede occurs when a popular key expires and many requests miss together. Coalescing, per-key locks, jittered TTL, stale-if-error, and bounded background refresh reduce the impact. Locks need timeout and single-flight behavior so an outage cannot block every request.

## Practical example
\`\`\`ts
const cache = new Map<string, { value: unknown; expiresAt: number }>();

async function getUserProfile(tenantId: string, userId: string, locale: string) {
  const key = ["profile", tenantId, userId, locale].join(":");
  const now = Date.now();
  const cached = cache.get(key);
  if (cached && cached.expiresAt > now) return cached.value;

  const value = await loadUserProfileFromDatabase(tenantId, userId, locale);
  cache.set(key, { value, expiresAt: now + 30_000 });
  return value;
}

async function loadUserProfileFromDatabase(tenantId: string, userId: string, locale: string) {
  return { tenantId, userId, locale, name: "Example user" };
}
\`\`\`

The key includes tenant, identity, and locale. The TTL limits freshness but does not guarantee source durability or cache availability.

## HTTP caching
Cache-Control in a public response can permit a CDN or browser to store a representation. A private or personalized response should use private or no-store directives. Authorization responses must not leak through shared caches. Vary tells caches to separate representations by request headers.

## Production trade-offs
Short TTL has frequent misses and current data. Long TTL has cheap hits and more stale data. Distributed caches add network and cluster failure modes. Local caches are fast but differ across instances. Cache outages should fall back to the source or stale policy with limits, not silently leak or hang.

## Common mistakes
- Public cache directives on personalized or secret responses.
- Keys without tenant, locale, or representation.
- Treating cache storage as the durable source.
- Synchronized TTLs that create stampedes.
- Negative entries that live too long.
- Cache failure causing the entire application to fail.

## Practice
- **Beginner:** Explain key, hit, miss, eviction, and TTL.
- **Intermediate:** Add invalidation to a product profile cache.
- **Advanced:** Prevent stampede for a hot key and handle cache outage.

## Interview questions
- **Beginner:** What happens on a cache hit and miss?
- **Intermediate:** How should cache keys isolate tenants?
- **Advanced:** Compare TTL invalidation and event invalidation.

## Quick revision
- Caches copy values and trade latency for freshness complexity.
- Keys include every value-changing context.
- TTL and invalidation are complementary policies.
- Stampede and hot-key controls protect sources.
- Cache outage must have bounded fallback behavior.

Reference chapter: [09 Caching](https://backend-from-first-principle.vercel.app/09-caching/)`,
    codeExamples: [
      { title: 'HTTP cache policy', code: `app.get("/api/v1/public/config", (req, res) => {\n  res.setHeader("Cache-Control", "public, max-age=60");\n  res.json({ featureName: "example", enabled: true });\n});`, explanation: 'A public representation is shareably cacheable for 60 seconds.' },
      { title: 'Context-safe key', code: `function profileKey(tenantId: string, userId: string, locale: string) {\n  return ["profile", tenantId, userId, locale].join(":");\n}`, explanation: 'Tenant, identity, and locale prevent a private or localized representation crossing contexts.' },
    ],
    commonMistakes: ['Public caching for authenticated responses','Missing tenant or locale in keys','Cache as durable source','No stampede protection','Overlong negative cache TTL'],
    interviewQuestions: [
      { question: 'What is a cache hit?', answer: 'It means a requested key has a valid entry, so the source can be skipped. A miss means the cache cannot return a valid value and the source or refresh path must run.', difficulty: 'beginner' },
      { question: 'How should cache keys isolate tenants?', answer: 'Include tenant ID and every context that changes representation, such as user, locale, role, and API shape. Never rely on an application later to remove unrelated tenant data.', difficulty: 'intermediate' },
      { question: 'How do TTL and event invalidation differ?', answer: 'TTL gives bounded staleness even when events fail. Event invalidation removes or refreshes entries sooner but depends on delivery and ordering. Many systems use short TTL as a fallback for events.', difficulty: 'advanced' },
    ],
    exercises: [
      { id: 'cache-contract', title: 'Define cache behavior', description: 'Specify key, TTL, fallback, and invalidation for public product details.', starterCode: '', solution: 'Include product and locale in the key, set a bounded TTL, fall back to source on misses or cache outage, and refresh or delete on product updates.', hints: ['No private fields in shared entries.', 'Define acceptable stale time.'] },
      { id: 'invalidate-profile', title: 'Invalidate a profile', description: 'Plan cache updates after a user changes profile name.', starterCode: '', solution: 'Delete or refresh every tenant, user, and locale key after successful write; use TTL as fallback for missed events.', hints: ['Do not update cache after a rolled-back write.', 'Keep tenant keys isolated.'] },
      { id: 'stampede-safety', title: 'Prevent hot-key stampede', description: 'Explain how hundreds of misses avoid overwhelming the database.', starterCode: '', solution: 'Use per-key coalescing or locking, jittered TTL, stale-if-error, and bounded background refresh. Fail safely if the lock or source is unavailable.', hints: ['Locking needs a timeout.', 'Jitter stops synchronized expiry.'], expectedOutput: 'A bounded miss strategy and fallback.' },
    ],
    keyTakeaways: ['Caches copy values and improve latency','Keys must include tenant, user, locale, and representation','TTL and event invalidation handle freshness','Stampede and hot-key controls protect sources','Cache failures need bounded fallback behavior'],
    prevLesson: 'backend-ref-databases', nextLesson: 'backend-ref-task-queues-and-background-jobs',
  },
];
