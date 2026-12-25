import { createFundamentalsLessons } from '@/content/cs-fundamentals/lessonFactory';

export const lessons = createFundamentalsLessons('computer-networks', [
  {
    slug: 'network-models-and-encapsulation',
    title: 'Network Models and Encapsulation',
    category: 'Foundations',
    description: 'Learn why networks use layers, what each layer provides, and how data is wrapped as it travels.',
    difficulty: 'beginner',
    estimatedTime: 30,
    content: `## What is a computer network?

A **computer network** connects devices so they can exchange data using agreed rules called protocols. The internet is a network of networks; routers forward packets between independently operated networks.

Networking is complex because applications, operating systems, devices, and links must cooperate despite different hardware, delays, failures, and security boundaries. **Layering** divides this work into interfaces with responsibilities.

## TCP/IP layers

| Layer | Responsibility | Examples |
|---|---|---|
| Application | Meaningful application protocols | HTTP, DNS, SMTP |
| Transport | Process-to-process delivery and ports | TCP, UDP |
| Internet | Addressing and routing between networks | IP |
| Link | Delivery on one local link | Ethernet, Wi-Fi |

The OSI model uses seven conceptual layers and is useful for discussion and troubleshooting. It is not a literal map of every production implementation.

## Encapsulation

When an application sends data, each layer adds metadata needed by the layer below. HTTP bytes are placed in a TCP segment, which is carried in an IP packet, which is framed for a local link. At the destination, layers process and remove their corresponding headers.

\`\`\`text
Application data → TCP/UDP segment → IP packet → link frame → bits
\`\`\`

Routers usually inspect network-layer information to forward packets; switches forward frames within a local network. A packet's link-layer frame changes at each routed hop, while the IP packet is forwarded end-to-end subject to routing and translation.

## Why layers help

An application can use TCP without implementing Ethernet. A new link technology can carry IP without changing HTTP. Layering enables interoperability, but boundaries are not perfect: performance, security, and failures can span multiple layers.

## Troubleshooting from the bottom up

Check link connectivity and local addressing, then routing, transport reachability, name resolution, and finally application responses. Use evidence at each step; a successful ping does not prove an HTTPS application is healthy.

## Common mistakes

- Treating OSI as a strict implementation diagram.
- Saying an IP address identifies an application; transport ports help identify a process endpoint.
- Assuming every device on a network sees the same link-layer frame.
- Assuming success at one layer proves all higher layers are working.`,
    commonMistakes: ['Mixing up frames, packets, segments, and application data.', 'Treating the OSI layers as independent in real implementations.', 'Assuming a hostname is itself an IP address.', 'Using ping success as proof an application endpoint works.'],
    keyTakeaways: ['Protocols define interoperable rules for exchanging data.', 'Layers split network responsibilities and provide service to adjacent layers.', 'Encapsulation adds headers as data moves down the stack.', 'Troubleshoot with layer-appropriate evidence.'],
    questions: [
      { question: 'What is encapsulation in networking?', answer: 'Each protocol layer wraps data from the layer above with its own metadata, such as ports, IP addresses, or link addresses. The receiver processes those layers in reverse order.', difficulty: 'beginner' },
      { question: 'Is the OSI model the exact implementation structure of the internet?', answer: 'No. It is a conceptual seven-layer reference model. Real systems commonly use the TCP/IP model and do not always map cleanly to one OSI layer.', difficulty: 'intermediate' },
    ],
    exercise: {
      title: 'Trace an HTTPS payload',
      description: 'Describe the layers and data units involved when a browser sends an HTTPS request. Include where ports and IP addresses are used and what a router changes at a hop.',
      starterCode: `// Application protocol:\n// Transport protocol and port purpose:\n// Network-layer purpose:\n// Link-layer purpose:\n// What changes at a router:`,
      solution: `// HTTPS application data is carried by TCP in the common case; the TCP source/destination ports identify transport endpoints. IP addresses route packets between networks. Ethernet/Wi-Fi carries frames on each local link. At a router, the incoming link frame is removed and a new frame is created for the next link; the IP packet is forwarded with hop-related fields updated.`,
      hints: ['Distinguish transport ports from network addresses.', 'A routed packet crosses multiple link technologies.'],
    },
  },
  {
    slug: 'ip-addressing-subnets-and-routing',
    title: 'IP Addressing, Subnets, and Routing',
    category: 'Addressing',
    description: 'Understand IPv4/IPv6 addresses, subnet prefixes, gateways, and how routers choose a path.',
    difficulty: 'intermediate',
    estimatedTime: 35,
    content: `## IP addresses and prefixes

An **IP address** identifies a network-layer interface location for packet delivery. IPv4 uses 32 bits; IPv6 uses 128 bits. Addresses are assigned to interfaces, and a device may have multiple interfaces or addresses.

A CIDR prefix such as \`192.168.1.0/24\` says that the first 24 bits identify the network portion; the remaining bits identify addresses within that prefix. Subnetting divides address space into smaller routing and administrative domains. In IPv4, some addresses are reserved for network, broadcast, private use, or special purposes, depending on the prefix.

## Local delivery and the default gateway

When sending to a destination on the same subnet, a host resolves the local link address for that destination (for example with ARP in IPv4 or Neighbor Discovery in IPv6) and sends directly on the local link. For a destination outside the subnet, it sends the frame to a **default gateway**, typically a router.

The IP destination remains the remote destination as the packet is routed (unless NAT or another intermediary changes it); the link-layer destination is the next hop on the current link.

## Routing

Routers maintain routes that map destination prefixes to next hops or interfaces. **Longest-prefix match** selects the most specific matching route. Routing protocols exchange reachability information between routers; a host's default route is simpler and usually points toward its local router.

## NAT and private addresses

Private IPv4 addresses are not globally routed on the public internet. **Network Address Translation (NAT)** can map internal addresses/ports to public addresses/ports, commonly allowing many internal devices to share public IPv4 space. NAT is not a complete security policy; firewalls and application controls still matter.

## Common mistakes

- Assuming IP addresses identify physical machines permanently.
- Confusing the destination IP address with the next-hop link address.
- Treating a subnet mask as a firewall.
- Assuming NAT alone provides robust application security.`,
    commonMistakes: ['Using a public/private address label as a security guarantee.', 'Forgetting that local and remote destinations use different link-layer destinations.', 'Ignoring routes and longest-prefix matching.', 'Assuming one host always has exactly one IP address.'],
    keyTakeaways: ['IP addresses and prefixes support network-layer delivery and routing.', 'A host uses a gateway for destinations outside its local subnet.', 'Routers forward using routes and longest-prefix match.', 'NAT conserves addresses but does not replace security controls.'],
    questions: [
      { question: 'What does the /24 mean in an IPv4 CIDR prefix?', answer: 'It means the first 24 bits are the network prefix and the remaining 8 bits are available for addresses within that prefix, subject to IPv4 special-address rules.', difficulty: 'beginner' },
      { question: 'What is the default gateway used for?', answer: 'It is the next-hop router a host uses when the destination is not on its local subnet.', difficulty: 'beginner' },
    ],
    exercise: {
      title: 'Trace a remote packet',
      description: 'A laptop at 192.168.1.25/24 sends to 8.8.8.8. Explain why it uses the gateway, which address it resolves on the local link, and how routing differs from local delivery.',
      starterCode: `// Is 8.8.8.8 local to 192.168.1.0/24?\n// Next hop:\n// Link address to resolve:\n// IP destination on initial packet:`,
      solution: `// 8.8.8.8 is outside 192.168.1.0/24, so the laptop sends to its configured default gateway. It resolves the gateway's local link address (ARP for IPv4), not 8.8.8.8's Ethernet address. The initial IP destination is still 8.8.8.8; routers forward it toward the destination.`,
      hints: ['The subnet prefix determines whether the destination is local.', 'Resolve the link address of the next hop on the current link.'],
    },
  },
  {
    slug: 'tcp-udp-and-transport',
    title: 'TCP, UDP, and the Transport Layer',
    category: 'Transport',
    description: 'Compare TCP and UDP, understand ports, reliability, flow control, and the cost of connection setup.',
    difficulty: 'intermediate',
    estimatedTime: 35,
    content: `## Transport-layer purpose

IP moves packets between interfaces but does not provide application-level process delivery. The transport layer uses **ports** to direct data to the right process endpoint and offers protocols with different guarantees.

## TCP

**TCP** provides a reliable, ordered byte stream. It establishes connection state, numbers bytes, acknowledges received data, retransmits lost segments, and uses flow and congestion control. Applications read a stream of bytes; message boundaries must be framed by the application protocol.

Reliability does not mean zero latency or that the remote application processed a request. A TCP acknowledgment indicates receipt by the TCP stack, not necessarily successful business processing.

## UDP

**UDP** sends independent datagrams without TCP's built-in connection setup, ordered delivery, or retransmission guarantees. It is useful when the application wants lower overhead or needs to implement custom timing/reliability, as in many real-time, DNS, or media scenarios. UDP datagrams can be lost, duplicated, or reordered.

| Need | TCP | UDP |
|---|---|---|
| Ordered byte stream | Yes | No |
| Built-in retransmission | Yes | No |
| Message boundaries | No (stream) | Yes (datagrams) |
| Typical use | Web/API connections, file transfer | DNS, real-time media, custom protocols |

Modern protocols may build reliability over UDP; the choice is not simply "TCP reliable, UDP always faster."

## Flow and congestion control

Flow control prevents a sender from overwhelming a receiver's buffer. Congestion control responds to network capacity and loss/delay signals to avoid overwhelming the path. They solve different problems.

## Connection lifecycle and failure

TCP connection setup and teardown consume packets and state. Half-open or idle connections can become stale due to network failures. Applications need timeouts, retries, and idempotency for request semantics; TCP alone cannot tell whether an operation completed before a connection dropped.

## Common mistakes

- Calling TCP a message protocol.
- Assuming a TCP acknowledgment means an application operation succeeded.
- Using UDP without handling loss when the application requires delivery.
- Confusing receiver flow control with network congestion control.`,
    commonMistakes: ['Assuming TCP preserves application write boundaries.', 'Treating a connection drop as proof that the server did not process the request.', 'Assuming UDP packets always arrive once and in order.', 'Confusing flow control with congestion control.'],
    keyTakeaways: ['Ports map transport traffic to process endpoints.', 'TCP provides an ordered byte stream with retransmission and control mechanisms.', 'UDP provides datagrams without those built-in delivery guarantees.', 'Application retries require timeouts and idempotent operation design.'],
    questions: [
      { question: 'What is the difference between TCP and UDP?', answer: 'TCP provides a connection-oriented reliable, ordered byte stream with retransmission and control mechanisms. UDP sends independent datagrams without built-in delivery, order, or connection guarantees.', difficulty: 'beginner' },
      { question: 'Does a TCP ACK prove the server completed a request?', answer: 'No. It confirms TCP-level receipt of bytes, not that the application parsed, committed, or completed the requested operation.', difficulty: 'intermediate' },
    ],
    exercise: {
      title: 'Design safe request retries',
      description: 'A client sends a payment request over TCP, then times out after the connection drops. Explain why it cannot know whether the payment happened and how to retry safely.',
      starterCode: `// What the client knows:\n// What remains unknown:\n// Retry design:\n// Server-side protection:`,
      solution: `// The client knows it did not receive a response, but the server may have processed the request before the connection failed. Retry with a stable idempotency key; the server records the result and returns the same outcome for duplicate keys rather than charging twice.`,
      hints: ['A transport failure does not roll back server-side work.', 'Use an application-level identity for the operation.'],
    },
  },
  {
    slug: 'dns-http-and-tls',
    title: 'DNS, HTTP, and TLS',
    category: 'Application Protocols',
    description: 'Follow a browser request from hostname resolution through HTTP semantics and encrypted TLS transport.',
    difficulty: 'intermediate',
    estimatedTime: 40,
    content: `## DNS: names to records

The **Domain Name System (DNS)** is a distributed hierarchy that resolves names to records such as IP addresses. A resolver may answer from cache or query authoritative servers. Time-to-live (TTL) controls how long a response can be cached; changes may not become visible everywhere immediately.

DNS lookup failure and server connection failure are different: a name may resolve correctly while the destination is unreachable, or a cached address may direct clients to an old endpoint.

## HTTP request/response

HTTP defines request methods, headers, status codes, and message bodies. A URL identifies a resource; DNS finds an address, while HTTP \`Host\`/\`:authority\` identifies the intended site on shared infrastructure. \`GET\` is intended to be safe; \`PUT\` and \`DELETE\` have defined idempotent semantics; \`POST\` is not inherently idempotent.

HTTP caching uses headers such as \`Cache-Control\`, validators, and conditional requests. A \`200\`, \`301\`, \`404\`, and \`500\` describe different application/protocol outcomes; a successful TCP connection does not imply a successful HTTP response.

HTTP/1.1 and HTTP/2 commonly use TCP. HTTP/3 uses QUIC over UDP and has different connection behavior.

## TLS

**TLS** protects communication with encryption, integrity checks, and authenticated server identity (when certificates are validated correctly). During the handshake, peers negotiate cryptographic parameters and establish session keys. Certificates bind a public key to a name through a trusted certification chain; clients must verify the requested hostname and certificate validity.

TLS does not make a compromised endpoint trustworthy, prevent all metadata leakage, or replace authorization. HTTPS is HTTP carried over TLS.

## Browser request sequence

1. Parse the URL and resolve the hostname (possibly from cache).
2. Establish a transport connection (TCP/TLS or QUIC/TLS, depending on protocol).
3. Validate the server certificate and negotiate encryption.
4. Send HTTP request and receive status, headers, and body.
5. Browser applies caching, security policy, and rendering rules.

Real applications reuse connections, perform multiple DNS lookups, and may use proxies/CDNs.

## Common mistakes

- Assuming DNS maps every URL path; it resolves names, not HTTP routes.
- Thinking HTTPS hides all metadata or guarantees safe application behavior.
- Retrying a non-idempotent HTTP operation without deduplication.
- Treating HTTP status codes as TCP-level results.`,
    commonMistakes: ['Confusing DNS resolution with HTTP routing.', 'Not validating certificate names and trust chain.', 'Assuming HTTPS encrypts every network metadata field.', 'Retrying payment-like POST requests without idempotency.'],
    keyTakeaways: ['DNS resolves names to records and answers may be cached.', 'HTTP defines application requests and responses on top of transport.', 'TLS protects confidentiality/integrity and authenticates endpoints when validation succeeds.', 'A successful lower-layer connection does not guarantee application-level success.'],
    questions: [
      { question: 'What does DNS do, and what does it not do?', answer: 'DNS resolves names to records such as IP addresses. It does not select an HTTP path or guarantee that the resolved server is reachable or that its application is healthy.', difficulty: 'beginner' },
      { question: 'What security properties does TLS provide?', answer: 'TLS provides confidentiality and integrity for the protected channel and can authenticate the server identity when the client correctly validates its certificate. It does not secure compromised endpoints or replace application authorization.', difficulty: 'intermediate' },
    ],
    exercise: {
      title: 'Diagnose a browser failure',
      description: 'A hostname resolves to an IP address, TCP connects, but the browser shows a certificate name error. Identify which layers succeeded, what failed, and what safe debugging checks you would make.',
      starterCode: `// Likely successful steps:\n// Failed validation:\n// Safe checks:\n// Unsafe workaround to avoid:`,
      solution: `// DNS resolution and TCP reachability succeeded. TLS certificate identity validation failed, possibly because the certificate is for another hostname, expired, or incorrectly configured. Check the URL hostname, certificate SAN/expiry/chain, and server/CDN configuration. Do not disable certificate validation as a workaround.`,
      hints: ['A network connection can succeed while TLS authentication fails.', 'Keep certificate verification enabled during debugging.'],
    },
  },
  {
    slug: 'network-reliability-and-security',
    title: 'Network Reliability, Proxies, and Security',
    category: 'Reliability and Security',
    description: 'Use timeouts, retries, proxies, firewalls, and observability to build networked systems that fail safely.',
    difficulty: 'advanced',
    estimatedTime: 40,
    content: `## Networks fail in partial ways

Packets can be delayed, lost, duplicated by retries, reordered, or delivered while an application process is unhealthy. A timeout means the caller did not receive a result in time; it does not prove the operation did not happen.

Set **timeouts** for connection establishment, response headers, and overall work. Unlimited waiting consumes sockets, memory, and worker capacity. Choose values from measured latency and the user-facing deadline, not arbitrary guesses.

## Retries and backoff

Retries can recover from transient failures but amplify overload when every client retries immediately. Use bounded retries, exponential backoff, jitter, and a total deadline. Retry only operations known to be safe or protected by idempotency. Circuit breakers or load shedding can stop cascading failure while a dependency recovers.

## Proxies, load balancers, and CDNs

A **forward proxy** acts on behalf of clients; a **reverse proxy** receives requests for servers and may route, terminate TLS, cache, or enforce policy. A **load balancer** distributes work across backends. A **CDN** caches content near users and reduces origin load. These intermediaries affect headers, client IP visibility, TLS boundaries, and failure diagnosis.

## Security boundaries

Firewalls filter traffic according to network rules; security groups, network ACLs, and host firewalls vary by platform. Encryption protects traffic in transit, while authentication establishes identity and authorization decides what that identity may do. Validate untrusted input and do not trust a request merely because it came from an internal network.

## Practical troubleshooting

Correlate client and server timestamps; inspect DNS, connection, TLS, proxy, and application status separately. Track latency percentiles, error rates, connection pool saturation, and retries. Never log secrets or full sensitive payloads when collecting traces.

## Common mistakes

- Using infinite or overly long timeouts that exhaust resources.
- Retrying without a deadline or jitter and worsening an outage.
- Trusting forwarded client-IP headers from arbitrary sources.
- Assuming internal network location is equivalent to authorization.`,
    commonMistakes: ['Treating timeout as proof of no side effect.', 'Retrying in a tight loop during overload.', 'Trusting proxy headers without a trusted proxy boundary.', 'Assuming a firewall alone secures application behavior.'],
    keyTakeaways: ['Network timeouts leave outcomes uncertain.', 'Bound retries and use backoff, jitter, deadlines, and idempotency.', 'Proxies and load balancers add useful behavior and new trust/configuration boundaries.', 'Measure each network phase and avoid logging secrets.'],
    questions: [
      { question: 'Why should retries use exponential backoff and jitter?', answer: 'Backoff reduces pressure on a failing dependency, while jitter spreads clients out so they do not retry in synchronized bursts. Retries should also be bounded by a deadline and safe operation semantics.', difficulty: 'intermediate' },
      { question: 'What is the difference between a forward and reverse proxy?', answer: 'A forward proxy represents clients when reaching destinations; a reverse proxy sits in front of servers and represents or routes traffic to those servers.', difficulty: 'beginner' },
    ],
    exercise: {
      title: 'Design a resilient API call',
      description: 'A service calls a dependent API with variable latency. Specify timeout boundaries, retry behavior, and what to do for a non-idempotent operation when the response is lost.',
      starterCode: `// Connection timeout:\n// Overall deadline:\n// Retry/backoff policy:\n// Non-idempotent request protection:\n// Metrics to watch:`,
      solution: `// Set a bounded connection timeout and an overall deadline aligned with the caller's budget. Use a small bounded retry count with exponential backoff and jitter only for retryable failures. For a non-idempotent operation, use an idempotency key and server-side deduplication. Monitor latency percentiles, errors, timeouts, retries, and pool saturation.`,
      hints: ['An overall deadline prevents each retry from consuming the full request budget.', 'A lost response leaves the operation outcome unknown.'],
    },
  },
]);
