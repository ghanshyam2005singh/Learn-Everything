import type { Lesson } from '@/types';

export const backendFirstPrinciplesLessons: Lesson[] = [
  {
    id: 'backend-networking-fundamentals',
    slug: 'backend-networking-fundamentals',
    title: 'Backend from First Principles: How a Web Request Works',
    description: 'Follow a browser request from DNS and HTTPS through a Node.js server, and understand the security trade-offs in a password-vault architecture.',
    category: 'Backend From First Principles',
    order: 28,
    difficulty: 'beginner',
    estimatedTime: 25,
    content: `## Definition: what happens when you open a website?

A web request is a message a client sends to a server to ask for a resource or an operation. The server processes that request and sends a response. A browser loading a page and a mobile app fetching an API response both use this basic pattern.

## The request lifecycle

1. **Browser:** You enter a URL such as \`https://example.com\`.
2. **DNS lookup:** DNS resolves the domain name to an IP address that identifies a network destination.
3. **Connection:** The browser connects to the server. With HTTPS, TLS helps authenticate the server and encrypt traffic in transit.
4. **HTTP request:** The browser sends a method, path, headers, and sometimes a body.
5. **Server processing:** The server routes the request, applies business rules, and may read or write data.
6. **HTTP response:** The server returns a status code, headers, and an optional body.
7. **Rendering:** The browser interprets HTML, CSS, JavaScript, and other resources.

| Term | Meaning |
|---|---|
| Client | The application making a request, such as a browser |
| Server | The application receiving and processing requests |
| IP address | A network address used to reach a host |
| DNS | The system that resolves names such as \`example.com\` |
| HTTP | The request/response protocol used by web clients and servers |
| HTTPS | HTTP protected in transit using TLS |
| Port | A number that identifies a service endpoint on a host |

## Client-server architecture

The client owns presentation and user interaction. The backend owns trusted business rules, validation, and controlled access to storage. They communicate through HTTP APIs.

For a password-vault product, the browser might collect a website name and username while the backend validates and stores an encrypted vault. Key ownership must be an explicit security decision: if the backend receives the master key or plaintext, it can access the secrets; if the design promises end-to-end encryption, the key must stay client-side and the server must only receive ciphertext. Never claim that data is end-to-end encrypted if the server can decrypt it. Protect client-side keys from XSS and do not persist a master key in \`localStorage\`.

## Node.js and Express are different things

- **JavaScript** is the programming language.
- **Node.js** is a runtime that executes JavaScript outside the browser and provides server and operating-system APIs.
- **Express** is a framework that helps define HTTP routes and middleware.
- **HTTP** is the protocol used for communication.

When Node.js listens on \`localhost:3000\`, \`localhost\` means this computer and \`3000\` is the port. A browser can then send HTTP requests to that server.

## A tiny Node.js HTTP server

This example uses Node's built-in HTTP module, so it shows the request/response mechanism without a framework:

\`\`\`js
import { createServer } from "node:http";

const server = createServer((request, response) => {
  response.writeHead(200, { "Content-Type": "text/plain" });
  response.end("Hello from Node.js");
});

server.listen(3000, () => {
  console.log("Server listening at http://localhost:3000");
});
\`\`\`

\`createServer\` registers a function for incoming requests. \`writeHead\` sets the HTTP status and response headers. \`end\` sends the body and completes the response. \`listen\` starts accepting connections on port 3000.

## Real-world use and trade-offs

The same architecture powers websites, payment APIs, mobile backends, and internal services. HTTP and TLS are foundational regardless of whether the server uses Node.js, Go, Python, or another runtime. A single-process local server is useful for learning, but production systems also need authentication, monitoring, rate limits, secure configuration, and reliable data storage.

## Common mistakes

- Treating DNS, an IP address, and a port as interchangeable.
- Saying HTTPS encrypts data at rest; TLS protects data in transit.
- Confusing Node.js (runtime), Express (framework), and HTTP (protocol).
- Assuming that a server-side encryption design keeps the server from seeing plaintext.
- Treating \`localhost\` as a public hostname reachable by other users.

## Practice

- **Beginner:** Label the client, server, protocol, hostname, and port in \`http://localhost:3000\`.
- **Intermediate:** Draw the request lifecycle for a browser loading a JSON API response.
- **Advanced:** Compare a server-side encryption design with client-side end-to-end encryption; state which components can access plaintext in each design.

## Interview questions

1. What does DNS do before an HTTPS request reaches an application?
2. How are Node.js, Express, and HTTP related?
3. What does TLS protect, and what does it not protect?
4. What security trade-off changes when a backend receives a vault's master key?`,
    codeExamples: [
      {
        title: 'Create a minimal HTTP server',
        code: `import { createServer } from "node:http";

const server = createServer((request, response) => {
  response.writeHead(200, { "Content-Type": "text/plain" });
  response.end("Hello from Node.js");
});

server.listen(3000, () => {
  console.log("Server listening at http://localhost:3000");
});`,
        output: 'Server listening at http://localhost:3000',
        explanation: 'The request handler writes a successful response and ends it; listen() binds the server to port 3000.',
      },
    ],
    commonMistakes: [
      'Confusing a runtime, a framework, and a communication protocol.',
      'Assuming HTTPS protects data after it reaches the server.',
      'Making encryption promises without deciding who can access the decryption key.',
    ],
    interviewQuestions: [
      {
        question: 'What is the difference between HTTP and HTTPS?',
        answer: 'HTTPS is HTTP carried over TLS. TLS helps authenticate the server and protects data in transit; it does not by itself encrypt data at rest or prevent a compromised application from reading it.',
        difficulty: 'beginner',
      },
      {
        question: 'What is the difference between Node.js and Express?',
        answer: 'Node.js is the JavaScript runtime and provides APIs such as the built-in HTTP server. Express is a framework running on Node.js that adds routing and middleware conveniences.',
        difficulty: 'beginner',
      },
    ],
    exercises: [
      {
        id: 'draw-request-path',
        title: 'Trace a browser request',
        description: 'Write the steps from entering a URL to seeing a response in the browser.',
        starterCode: '',
        solution: 'Browser parses URL → DNS resolves host → TLS connection is established for HTTPS → browser sends HTTP request → server processes it → server returns HTTP response → browser renders the result.',
        hints: ['Separate name resolution from the HTTP request.', 'Remember TLS happens before protected HTTP data is exchanged.'],
      },
    ],
    keyTakeaways: [
      'Web applications use a client-server request/response model.',
      'DNS resolves names, IP addresses route traffic, and ports identify services.',
      'Node.js is a runtime; Express is a framework; HTTP is a protocol.',
      'Encryption architecture depends on who controls and can access the key.',
    ],
    prevLesson: 'nodejs-http',
    nextLesson: 'backend-apis-and-json',
  },
  {
    id: 'backend-apis-and-json',
    slug: 'backend-apis-and-json',
    title: 'Backend from First Principles: APIs, REST, and JSON',
    description: 'Learn how a frontend and backend agree on operations, HTTP methods, request bodies, and JSON data.',
    category: 'Backend From First Principles',
    order: 29,
    difficulty: 'beginner',
    estimatedTime: 20,
    content: `## What is an API?

An API (Application Programming Interface) is a defined way for one program to ask another program to perform an operation or return data. A web API commonly exposes HTTP endpoints: a method plus a path, with optional headers and a body.

For a credentials feature, an API might provide:

| Request | Purpose |
|---|---|
| \`GET /api/credentials\` | Read a collection |
| \`POST /api/credentials\` | Create a credential |
| \`GET /api/credentials/123\` | Read one credential |
| \`PUT /api/credentials/123\` | Replace a credential |
| \`PATCH /api/credentials/123\` | Partially update a credential |
| \`DELETE /api/credentials/123\` | Delete a credential |

REST is an architectural style that commonly uses resource-oriented paths and HTTP methods. A method alone does not implement behavior: the server's route handler decides what the request actually does and must validate the input.

## HTTP methods and status

GET is used to retrieve a representation. POST commonly creates a resource or starts an operation. PUT replaces a resource, PATCH changes part of one, and DELETE removes one. These are conventions, not magic: the server must implement them consistently.

The response status communicates the outcome. For example, 200 means success, 201 commonly means created, 400 indicates an invalid request, 401 means authentication is required or failed, 403 means the caller is not allowed, and 404 means the resource was not found.

## What is JSON?

JSON (JavaScript Object Notation) is a text format commonly used for HTTP request and response bodies. A JavaScript object is an in-memory value; JSON is its serialized text representation.

\`JSON.stringify(value)\` converts a JavaScript value to JSON text. \`JSON.parse(text)\` converts valid JSON text back into a JavaScript value. Browser \`response.json()\` reads a response body and parses its JSON.

For example, the object \`{ website: "example.com", username: "sam" }\` becomes JSON text with quoted property names and string values. A password should not be casually logged or returned; design API responses to include only the data the caller needs.

## Sending JSON with a POST request

The method says what kind of operation is requested. The \`Content-Type\` header tells the server how to interpret the body. The body contains serialized JSON:

\`\`\`js
const credential = {
  website: "example.com",
  username: "sam",
};

const response = await fetch("/api/credentials", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(credential),
});
\`\`\`

In an Express server, middleware such as \`express.json()\` parses a JSON request body so a route can validate \`req.body\`. Parsing is not validation: the server must still check required fields, types, lengths, and authorization.

## Common mistakes

- Thinking REST is a library or that choosing POST automatically creates data.
- Sending a JavaScript object directly as an HTTP body instead of serializing it.
- Forgetting the JSON \`Content-Type\` header.
- Treating JSON parsing as input validation.
- Returning secrets or internal error details unnecessarily.

## Practice

- **Beginner:** Choose the method for listing credentials and deleting one credential.
- **Intermediate:** Design endpoints for reading and updating a user's profile.
- **Advanced:** Define success and error status codes for creating a resource, invalid input, unauthenticated access, and a missing resource.

## Interview questions

1. What does an API endpoint consist of?
2. Compare PUT and PATCH.
3. What is the difference between \`JSON.stringify()\` and \`response.json()\`?
4. Why is parsing a request body not enough to validate it?`,
    codeExamples: [
      {
        title: 'Send a JSON request',
        code: `const profile = { displayName: "Sam" };

const response = await fetch("/api/profile", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(profile),
});

console.log(response.status);`,
        explanation: 'The browser converts the object into JSON text and sends it with a header that identifies the body format.',
      },
    ],
    commonMistakes: [
      'Assuming HTTP methods implement behavior without server-side route logic.',
      'Confusing a JavaScript object with JSON text.',
      'Trusting client input merely because it parsed successfully.',
    ],
    interviewQuestions: [
      {
        question: 'How do PUT and PATCH differ?',
        answer: 'PUT conventionally replaces the target resource representation; PATCH applies a partial modification. The server must define and enforce the exact semantics.',
        difficulty: 'beginner',
      },
      {
        question: 'Why does a JSON POST request need a Content-Type header?',
        answer: 'It lets the server know that the request body is JSON so the appropriate parser can process it. The parsed result still needs validation.',
        difficulty: 'beginner',
      },
    ],
    exercises: [
      {
        id: 'design-credential-api',
        title: 'Design a small resource API',
        description: 'Write method and path pairs for listing, creating, reading, updating, and deleting one credential.',
        starterCode: '',
        solution: 'GET /api/credentials; POST /api/credentials; GET /api/credentials/:id; PATCH /api/credentials/:id; DELETE /api/credentials/:id.',
        hints: ['Use a collection path for operations on the collection.', 'Use an identifier for operations on one resource.'],
      },
    ],
    keyTakeaways: [
      'An endpoint combines a path and an HTTP method with a server-defined operation.',
      'JSON is text exchanged over HTTP; JavaScript objects are in-memory values.',
      'The backend must validate and authorize every state-changing request.',
    ],
    prevLesson: 'backend-networking-fundamentals',
    nextLesson: 'browser-dom-and-events',
  },
  {
    id: 'browser-dom-and-events',
    slug: 'browser-dom-and-events',
    title: 'Backend from First Principles: DOM, Events, and Callbacks',
    description: 'Understand how browser JavaScript selects page elements, reacts to user actions, and controls form submission.',
    category: 'Backend From First Principles',
    order: 30,
    difficulty: 'beginner',
    estimatedTime: 20,
    content: `## What is the DOM?

The Document Object Model (DOM) is the browser's structured representation of an HTML document. JavaScript can find elements in that tree, read their values, update them, and react to events.

For example, an HTML page may contain a heading and a button. The browser builds DOM nodes for them. JavaScript can select the heading and change its text without asking the server to reload the entire page.

## Selecting an element

\`document.getElementById("saveButton")\` finds the element with that ID. \`document.querySelector("#saveButton")\` uses a CSS selector and finds the first matching element. \`querySelectorAll()\` finds all matches. Use IDs for unique elements and CSS selectors when the selector expresses a class, attribute, or other pattern.

## Events and event listeners

An event is something that happens in the browser, such as a click, key press, input change, or form submission. An event listener registers a callback function to run when that event occurs:

\`\`\`js
const button = document.querySelector("#saveButton");

button.addEventListener("click", function () {
  console.log("Button clicked");
});
\`\`\`

The function is not executed when it is registered. The browser calls it later after the click. That function is a **callback**: a function passed to another function so it can be called at a later time.

Pass the function reference \`handleClick\`, not \`handleClick()\`. The latter calls the function immediately and passes its return value instead.

## Event objects and forms

The browser passes an event object to the callback. It describes the event and includes methods such as \`preventDefault()\`. A traditional form submission navigates or reloads the page. A JavaScript-driven form usually prevents that default behavior and sends an API request instead:

\`\`\`js
const form = document.querySelector("#loginForm");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  console.log("Handle the form with JavaScript");
});
\`\`\`

Call \`preventDefault()\` only when the application is deliberately handling the action another way. Otherwise, disabling the browser's normal behavior can make a form stop working.

## When this matters to backend work

The browser event handler is the point where a user action becomes a request. The client can improve the experience with immediate feedback, but client-side checks are not a security boundary. The backend must repeat validation and authorization because a caller can bypass the browser and send HTTP requests directly.

## Common mistakes

- Calling a callback while registering it instead of passing the function itself.
- Assuming an event listener runs immediately.
- Forgetting to prevent a page reload when intercepting a form submission.
- Trusting browser validation as the only validation.
- Using a selector that matches multiple elements when the code expects one.

## Practice

- **Beginner:** Select an input and read its \`value\`.
- **Intermediate:** Register a click listener that updates a status message.
- **Advanced:** Intercept a form submission, provide user feedback, and explain which checks the server must repeat.

## Interview questions

1. What is the DOM?
2. What is a callback, and when does an event listener callback run?
3. What does \`event.preventDefault()\` do?
4. Why must a backend validate input even when a form validates it in the browser?`,
    codeExamples: [
      {
        title: 'Handle a form without a page reload',
        code: `const form = document.querySelector("#loginForm");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  console.log("Send the form data to the API");
});`,
        explanation: 'The event callback runs on submit. preventDefault() stops the browser navigation so the handler can perform an asynchronous request.',
      },
    ],
    commonMistakes: [
      'Writing handleClick() when the event listener expects a function reference.',
      'Preventing default form behavior without implementing a replacement.',
      'Relying only on client-side validation for security.',
    ],
    interviewQuestions: [
      {
        question: 'What is the difference between passing a callback and calling it?',
        answer: 'Passing a callback gives another function a reference to run later. Calling it with parentheses executes it immediately and passes its result.',
        difficulty: 'beginner',
      },
      {
        question: 'Why does a form handler often call preventDefault()?',
        answer: "It stops the browser's default navigation/reload so JavaScript can handle the submission, such as by sending a fetch request and updating the page.",
        difficulty: 'beginner',
      },
    ],
    exercises: [
      {
        id: 'wire-submit-event',
        title: 'Wire a submit event',
        description: 'Select a form, register a submit callback, prevent navigation, and log a short confirmation.',
        starterCode: `const form = document.querySelector("#loginForm");

// Register a submit handler`,
        solution: `const form = document.querySelector("#loginForm");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  console.log("Form handled by JavaScript");
});`,
        hints: ['Listen for the submit event on the form.', 'The event object is passed to the callback.'],
      },
    ],
    keyTakeaways: [
      'The DOM represents the page and lets JavaScript interact with its elements.',
      'An event listener registers a callback for a future event.',
      'Client-side checks improve usability but never replace server validation.',
    ],
    prevLesson: 'backend-apis-and-json',
    nextLesson: 'promises-fetch-and-health-check',
  },
  {
    id: 'promises-fetch-and-health-check',
    slug: 'promises-fetch-and-health-check',
    title: 'Backend from First Principles: Fetch, Async/Await, and a Health Check',
    description: 'Build one complete browser-to-Express request and learn how promises, HTTP responses, and errors fit together.',
    category: 'Backend From First Principles',
    order: 31,
    difficulty: 'beginner',
    estimatedTime: 30,
    content: `## Why asynchronous JavaScript exists

A network request takes time. JavaScript should be able to keep the page responsive while the browser waits for the server. A **Promise** represents the eventual result of an asynchronous operation; it can be pending, fulfilled, or rejected.

An \`async\` function always returns a Promise. \`await\` pauses that function until the Promise settles, not the entire browser application. This lets asynchronous code read in a step-by-step style without blocking the page.

## Making a request with fetch

\`fetch()\` is a browser API that sends an HTTP request and returns a Promise for a \`Response\`. By default, it sends a GET request:

\`\`\`js
const response = await fetch("/api/health");
const data = await response.json();
console.log(data);
\`\`\`

The response contains a status code, headers, and body. Calling \`response.json()\` reads and parses a JSON body. One important detail: fetch usually does **not** reject its Promise for HTTP errors such as 404 or 500. Check \`response.ok\` (true for status codes 200–299) or inspect \`response.status\`.

There are two different failure categories:

- **HTTP error:** A server responded, for example with status 404. The request completed, but the result was not successful.
- **Network error:** No usable response arrived, for example because the server is offline or the connection failed.

Use \`try...catch\` to handle rejected operations and explicitly check \`response.ok\` for unsuccessful HTTP responses.

## Sending a POST request

A POST commonly sends data. Set the method, identify the body format with a header, and serialize a JavaScript object:

\`\`\`js
const response = await fetch("/api/credentials", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    website: "example.com",
    username: "sam",
  }),
});
\`\`\`

## Build a health endpoint with Express

A health endpoint is a small route that tells a caller whether the application can respond. First the backend defines the route and JSON response:

\`\`\`js
import express from "express";

const app = express();
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "SecureVault is running",
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
\`\`\`

\`express.json()\` parses JSON request bodies for routes that need them. \`app.get()\` registers a GET route. \`res.status(200).json(...)\` sends a successful JSON response. \`app.listen()\` starts the server.

The browser can call it and handle both network failures and HTTP errors:

\`\`\`js
async function checkServer() {
  try {
    const response = await fetch("/api/health");
    if (!response.ok) {
      throw new Error("Request failed with status " + response.status);
    }

    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error("Could not check the server:", error);
  }
}

checkServer();
\`\`\`

Expected JSON response: \`{ "success": true, "message": "SecureVault is running" }\`. The browser console displays the parsed object.

## Test with browser tools

1. Start the backend process.
2. Open the frontend and browser Developer Tools.
3. Check the Console for the parsed JSON.
4. Check the Network tab for the request method, URL, status, headers, and response body.
5. Stop the backend and retry; observe how a network failure differs from an HTTP 404.
6. Return a 404 from the server and check that \`response.ok\` is false.

## Common mistakes

- Expecting fetch to throw for every 4xx or 5xx response.
- Forgetting to await \`response.json()\`.
- Treating a network failure and an HTTP error as the same thing.
- Sending an object in a request body without JSON serialization.
- Logging sensitive credentials while debugging.

## Assignment

- **Beginner:** Implement the health endpoint and browser request without copying the example.
- **Intermediate:** Rename the endpoint to \`/api/status\` on both sides and verify it in the Network tab.
- **Advanced:** Change the backend method from GET to POST, return a 404, and stop the server. Explain the three different observations.
- **Reason about it:** Explain the difference between \`fetch()\` and \`app.get()\`; between \`JSON.stringify()\` and \`response.json()\`; what \`await\` pauses; and why client validation cannot protect an API.

## Interview questions

1. What does \`await\` pause?
2. Why should code check \`response.ok\` after fetch?
3. How does an HTTP error differ from a network error?
4. What does Express's JSON middleware do, and what does it not do?`,
    codeExamples: [
      {
        title: 'Express health route',
        code: `import express from "express";

const app = express();
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "SecureVault is running",
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});`,
        output: 'Server running on port 3000',
        explanation: 'The route returns a JSON health response. The listener makes the Express application reachable on the local port.',
      },
      {
        title: 'Fetch and validate the response',
        code: `async function checkServer() {
  try {
    const response = await fetch("/api/health");
    if (!response.ok) {
      throw new Error("Request failed with status " + response.status);
    }

    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error("Could not check the server:", error);
  }
}

checkServer();`,
        output: `{ success: true, message: "SecureVault is running" }`,
        explanation: 'The browser waits for the response, checks the HTTP status, parses JSON, and handles rejected network or parsing operations.',
      },
    ],
    commonMistakes: [
      'Assuming fetch rejects when the server returns 404 or 500.',
      'Not checking response.ok before treating the response as success.',
      'Confusing a rejected network request with an HTTP error response.',
      'Sending sensitive data to logs or returning it from a health endpoint.',
    ],
    interviewQuestions: [
      {
        question: 'Does fetch reject when a server returns HTTP 404?',
        answer: 'Usually no. It resolves with a Response whose ok property is false and whose status is 404. Code should inspect the status and handle it explicitly.',
        difficulty: 'beginner',
      },
      {
        question: 'What is the difference between a network error and an HTTP error?',
        answer: 'An HTTP error is a received response with an unsuccessful status. A network error means the client did not receive a usable response, for example because the server could not be reached.',
        difficulty: 'beginner',
      },
    ],
    exercises: [
      {
        id: 'implement-health-check',
        title: 'Implement a health check',
        description: 'Create an Express GET route at /api/health and call it from browser JavaScript. Check the status before parsing JSON.',
        starterCode: `// Backend: define GET /api/health

// Frontend: call the route with fetch`,
        solution: `// Backend
app.get("/api/health", (req, res) => {
  res.status(200).json({ success: true });
});

// Frontend
async function checkServer() {
  const response = await fetch("/api/health");
  if (!response.ok) throw new Error("HTTP " + response.status);
  return response.json();
}`,
        hints: ['Use app.get() on the backend.', 'Fetch resolves on a 404; check response.ok explicitly.'],
        expectedOutput: '{ success: true }',
      },
    ],
    keyTakeaways: [
      'Promises represent results that arrive later; async/await makes asynchronous flow readable.',
      'fetch must be paired with status checks because HTTP error statuses do not normally reject.',
      'A health check exercises a complete browser-to-server request/response path.',
      'The Network tab is essential for inspecting method, status, headers, and body.',
    ],
    prevLesson: 'browser-dom-and-events',
    nextLesson: 'backend-first-principles-reading-map',
  },
  {
    id: 'backend-first-principles-reading-map',
    slug: 'backend-first-principles-reading-map',
    title: 'Backend from First Principles: 27-Chapter Reading Map',
    description: 'A complete linked index to the companion backend engineering reference, with all 27 chapters preserved as direct readings.',
    category: 'Backend From First Principles',
    order: 32,
    difficulty: 'beginner',
    estimatedTime: 10,
    content: `This reading map links to every chapter in the companion [Backend from First Principles reference](https://backend-from-first-principle.vercel.app/). Use the local Node.js lessons for guided practice and open the linked chapter for the full reference, diagrams, and runnable Go and Python examples.

1. [HTTP and CORS](https://backend-from-first-principle.vercel.app/01-http-and-cors/)
2. [Routing in Backend](https://backend-from-first-principle.vercel.app/02-routing-in-backend/)
3. [Serialization and Deserialization](https://backend-from-first-principle.vercel.app/03-serialization-and-deserialization/)
4. [Authentication and Authorization](https://backend-from-first-principle.vercel.app/04-authentication-and-authorization/)
5. [Validations and Transformations](https://backend-from-first-principle.vercel.app/05-validations-and-transformations/)
6. [Controllers, Services, and Middlewares](https://backend-from-first-principle.vercel.app/06-controllers-services-and-middlewares/)
7. [API Design: REST](https://backend-from-first-principle.vercel.app/07-api-design-rest/)
8. [Databases](https://backend-from-first-principle.vercel.app/08-databases/)
9. [Caching](https://backend-from-first-principle.vercel.app/09-caching/)
10. [Task Queues and Background Jobs](https://backend-from-first-principle.vercel.app/10-task-queues-and-background-jobs/)
11. [Full-Text Search: Elasticsearch](https://backend-from-first-principle.vercel.app/11-full-text-search-elasticsearch/)
12. [Error Handling and Fault Tolerance](https://backend-from-first-principle.vercel.app/12-error-handling-and-fault-tolerance/)
13. [gRPC and Inter-Service Communication](https://backend-from-first-principle.vercel.app/13-grpc-and-inter-service-communication/)
14. [Configuration Management](https://backend-from-first-principle.vercel.app/14-configuration-management/)
15. [Logging and Observability](https://backend-from-first-principle.vercel.app/15-logging-and-observability/)
16. [Graceful Shutdown](https://backend-from-first-principle.vercel.app/16-graceful-shutdown/)
17. [Backend Security](https://backend-from-first-principle.vercel.app/17-backend-security/)
18. [Scaling and Performance, Part 1](https://backend-from-first-principle.vercel.app/18-scaling-and-performance-part-1/)
19. [Scaling and Performance, Part 2](https://backend-from-first-principle.vercel.app/19-scaling-and-performance-part-2/)
20. [Concurrency and Parallelism](https://backend-from-first-principle.vercel.app/20-concurrency-and-parallelism/)
21. [Docker, Kubernetes, and CI/CD](https://backend-from-first-principle.vercel.app/21-docker-k8s-and-ci-cd/)
22. [Automated Testing](https://backend-from-first-principle.vercel.app/22-automated-testing/)
23. [Message Brokers and Kafka](https://backend-from-first-principle.vercel.app/23-message-brokers-and-kafka/)
24. [WebSockets and Real-Time Systems](https://backend-from-first-principle.vercel.app/24-websockets-and-real-time/)
25. [OpenAPI Specification](https://backend-from-first-principle.vercel.app/25-openapi-specification/)
26. [AI Agents and Loop Engineering](https://backend-from-first-principle.vercel.app/26-ai-agents-and-loop-engineering/)
27. [URL Shortener System Design](https://backend-from-first-principle.vercel.app/27-url-shortener-system-design/)

## How to study the map

Start with HTTP and routing, then learn request data formats, authentication, validation, API boundaries, and persistence. Continue into caching, queues, search, reliability, communication, and observability. Finish with deployment, testing, messaging, real-time design, API documentation, and the URL shortener case study.

This linked chapter is included as part of the external reference's published syllabus.`,
    codeExamples: [],
    commonMistakes: [
      'Treating the chapter list as a substitute for implementing and testing backend code.',
      'Assuming that an external reference is automatically kept in sync with this course.',
    ],
    interviewQuestions: [
      {
        question: 'Why do production APIs need both validation and authorization?',
        answer: 'Validation checks whether the submitted data is well-formed and within allowed constraints. Authorization checks whether this caller is allowed to perform the requested operation on the target resource. They solve different problems.',
        difficulty: 'intermediate',
      },
      {
        question: 'What is the purpose of graceful shutdown?',
        answer: 'It lets a service stop accepting new work and finish or safely cancel in-flight work before its process exits, reducing failed requests and corrupted operations during deployments.',
        difficulty: 'intermediate',
      },
    ],
    exercises: [
      {
        id: 'backend-reference-study-plan',
        title: 'Build a backend study plan',
        description: 'Group the linked chapters into foundations, data, reliability, scale, and production delivery. Choose one chapter from each group to study next.',
        starterCode: '',
        solution: 'Foundations: HTTP, routing, serialization, auth, validation, API design. Data: databases, caching, queues, search. Reliability: error handling, observability, graceful shutdown, security. Scale and communication: gRPC, performance, concurrency, Kafka, WebSockets. Delivery and design: Docker/Kubernetes/CI, testing, OpenAPI, URL shortener system design.',
        hints: ['Group chapters by the engineering problem they solve.', 'Keep security and reliability as ongoing concerns, not a final add-on.'],
      },
    ],
    keyTakeaways: [
      'The companion reference covers 27 backend chapters from HTTP through system design.',
      'The links preserve direct access to every chapter without duplicating external chapter text.',
      'Use local lessons to practise and the reference chapters for deeper cross-language explanations.',
    ],
    prevLesson: 'promises-fetch-and-health-check',
  },
];
