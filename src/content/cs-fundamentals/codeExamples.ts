import type { CodeExample } from '@/types';

const examples: Record<string, CodeExample[]> = {
  'operating-systems/os-and-kernel-basics': [{
    title: 'A system call boundary on Linux',
    code: `#include <stdio.h>
#include <unistd.h>

int main(void) {
    const char message[] = "Hello from write()\\n";
    ssize_t bytes = write(STDOUT_FILENO, message, sizeof(message) - 1);
    if (bytes < 0) {
        perror("write");
        return 1;
    }
    return 0;
}`,
    output: 'Hello from write()',
    explanation: '`write` is a library-visible OS interface that requests a kernel operation. The kernel validates the file descriptor and buffer, performs the output, and returns a byte count or error. `STDOUT_FILENO` is the process file descriptor for standard output.',
  }],
  'operating-systems/processes-and-threads': [{
    title: 'Create a child process and collect its exit status',
    code: `#include <stdio.h>
#include <sys/types.h>
#include <sys/wait.h>
#include <unistd.h>

int main(void) {
    pid_t child = fork();
    if (child < 0) {
        perror("fork");
        return 1;
    }
    if (child == 0) {
        printf("child process: pid=%ld\\n", (long)getpid());
        _exit(0);
    }

    int status;
    if (waitpid(child, &status, 0) < 0) {
        perror("waitpid");
        return 1;
    }
    printf("parent collected child process\\n");
    return 0;
}`,
    output: 'child process: pid=<child pid>\nparent collected child process',
    explanation: '`fork` asks the kernel to create a child process. Its return value distinguishes error, child (0), and parent (child PID). `waitpid` lets the parent collect termination status instead of leaving an uncollected child. Output order is not guaranteed without synchronization.',
  }],
  'operating-systems/cpu-scheduling-and-concurrency': [{
    title: 'Simulate round-robin CPU scheduling',
    code: `#include <stdio.h>

int main(void) {
    int remaining[] = {5, 3, 1};
    const int count = 3;
    const int quantum = 2;
    int time = 0;

    while (1) {
        int unfinished = 0;
        for (int i = 0; i < count; i++) {
            if (remaining[i] == 0) continue;
            unfinished = 1;
            int slice = remaining[i] < quantum ? remaining[i] : quantum;
            printf("P%d runs from %d to %d\\n", i + 1, time, time + slice);
            time += slice;
            remaining[i] -= slice;
        }
        if (!unfinished) break;
    }
    return 0;
}`,
    output: 'P1 runs from 0 to 2\nP2 runs from 2 to 4\nP3 runs from 4 to 5\nP1 runs from 5 to 7\nP2 runs from 7 to 8\nP1 runs from 8 to 9',
    explanation: 'Each runnable process receives at most `quantum` units, then waits for its next turn. The loop models CPU bursts only; a real scheduler also accounts for ready queues, blocking I/O, priorities, preemption, and context-switch overhead.',
  }],
  'operating-systems/memory-and-virtual-memory': [{
    title: 'Allocate and release dynamic memory safely',
    code: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    size_t count = 4;
    int *values = calloc(count, sizeof(*values));
    if (values == NULL) {
        perror("calloc");
        return 1;
    }

    values[2] = 42;
    printf("values[2] = %d\\n", values[2]);
    free(values);
    return 0;
}`,
    output: 'values[2] = 42',
    explanation: '`calloc` requests memory from the process allocator and initializes it to zero. The pointer is a virtual address; the OS/MMU maps pages when needed. Check allocation failure and release the allocation exactly once with `free`.',
  }],
  'operating-systems/synchronization-deadlocks-and-filesystems': [{
    title: 'Write a file and request durable storage',
    code: `#include <fcntl.h>
#include <stdio.h>
#include <unistd.h>

int main(void) {
    int fd = open("state.txt", O_WRONLY | O_CREAT | O_TRUNC, 0600);
    if (fd < 0) {
        perror("open");
        return 1;
    }

    const char data[] = "saved state\\n";
    ssize_t written = write(fd, data, sizeof(data) - 1);
    if (written != (ssize_t)(sizeof(data) - 1) || fsync(fd) < 0) {
        perror("write/fsync");
        close(fd);
        return 1;
    }
    return close(fd) < 0;
}`,
    output: 'Creates state.txt with mode 0600 and requests that its file data be synchronized.',
    explanation: '`open` returns a process-local file descriptor. `write` can write fewer bytes than requested, so robust production code loops until all bytes are written. `fsync` requests that file data and metadata reach stable storage; applications needing a durable rename may also need to synchronize the containing directory.',
  }],
  'operating-systems/system-calls-process-lifecycle-and-ipc': [{
    title: 'Connect a child process to its parent with a pipe',
    code: `#include <stdio.h>
#include <sys/wait.h>
#include <unistd.h>

int main(void) {
    int fds[2];
    if (pipe(fds) < 0) {
        perror("pipe");
        return 1;
    }

    pid_t child = fork();
    if (child < 0) {
        perror("fork");
        return 1;
    }
    if (child == 0) {
        close(fds[0]);
        const char text[] = "message from child";
        write(fds[1], text, sizeof(text));
        close(fds[1]);
        _exit(0);
    }

    close(fds[1]);
    char buffer[64];
    ssize_t count = read(fds[0], buffer, sizeof(buffer));
    if (count > 0) printf("parent received: %s\\n", buffer);
    close(fds[0]);
    waitpid(child, NULL, 0);
    return 0;
}`,
    output: 'parent received: message from child',
    explanation: '`pipe` creates read/write descriptors inherited by the child. Each process closes the unused end; otherwise the reader might not observe EOF. Production code must loop for partial reads/writes, handle interruption, and bound message size.',
  }],
  'operating-systems/cpu-scheduling-algorithms-and-metrics': [{
    title: 'Calculate waiting and turnaround time for FCFS',
    code: `#include <stdio.h>

int main(void) {
    const int burst[] = {5, 3, 1};
    const int count = 3;
    int elapsed = 0;

    for (int i = 0; i < count; i++) {
        int waiting = elapsed;
        int turnaround = waiting + burst[i];
        elapsed += burst[i];
        printf("P%d waiting=%d turnaround=%d\\n", i + 1, waiting, turnaround);
    }
    return 0;
}`,
    output: 'P1 waiting=0 turnaround=5\nP2 waiting=5 turnaround=8\nP3 waiting=8 turnaround=9',
    explanation: 'In this FCFS model all three processes arrive at time zero. Each waits for all earlier bursts; turnaround is waiting plus its own burst. Change arrival times or add I/O blocking and the simple formulas/simulation need to change.',
  }],
  'operating-systems/synchronization-primitives-in-practice': [{
    title: 'Protect a shared counter with a POSIX mutex',
    code: `#include <pthread.h>
#include <stdio.h>

static long counter = 0;
static pthread_mutex_t lock = PTHREAD_MUTEX_INITIALIZER;

void *increment_many(void *unused) {
    (void)unused;
    for (int i = 0; i < 100000; i++) {
        pthread_mutex_lock(&lock);
        counter++;
        pthread_mutex_unlock(&lock);
    }
    return NULL;
}

int main(void) {
    pthread_t a, b;
    pthread_create(&a, NULL, increment_many, NULL);
    pthread_create(&b, NULL, increment_many, NULL);
    pthread_join(a, NULL);
    pthread_join(b, NULL);
    printf("%ld\\n", counter);
    pthread_mutex_destroy(&lock);
    return 0;
}`,
    output: '200000',
    explanation: 'Both threads share the same process memory. The mutex makes each read-modify-write increment exclusive, preventing lost updates. Production code should check pthread return codes and can reduce contention by using per-thread counters and combining them after joining.',
  }],
  'dbms/data-models-and-relational-design': [{
    title: 'Define relationships and constraints in SQL',
    code: `CREATE TABLE students (
  id BIGINT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE
);

CREATE TABLE enrollments (
  student_id BIGINT REFERENCES students(id),
  course_id BIGINT NOT NULL,
  enrolled_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (student_id, course_id)
);`,
    explanation: 'The primary key identifies rows, `NOT NULL` and `UNIQUE` constrain student emails, and the foreign key prevents an enrollment from referring to a missing student. The composite enrollment key prevents duplicate enrollment for the same student/course pair.',
  }],
  'dbms/normalization-and-sql-queries': [{
    title: 'Join and aggregate normalized data',
    code: `SELECT c.id, c.email, COUNT(o.id) AS order_count
FROM customers AS c
LEFT JOIN orders AS o ON o.customer_id = c.id
GROUP BY c.id, c.email
HAVING COUNT(o.id) >= 2
ORDER BY order_count DESC;`,
    explanation: 'The join combines related customer and order rows. `COUNT` summarizes each group; `HAVING` filters after grouping; `ORDER BY` makes the result order explicit. `LEFT JOIN` keeps customers who have no orders.',
  }],
  'dbms/indexes-and-query-planning': [{
    title: 'Create and inspect a composite access-path index',
    code: `CREATE INDEX orders_customer_created_idx
  ON orders (customer_id, created_at DESC);

EXPLAIN
SELECT id, created_at, total_cents
FROM orders
WHERE customer_id = 42
ORDER BY created_at DESC
LIMIT 20;`,
    explanation: 'The equality filter leads the composite index, followed by the ordering column, which can support this query shape. `EXPLAIN` asks the database to show its chosen plan; verify the plan and measure with representative data before keeping the index.',
  }],
  'dbms/transactions-and-concurrency': [{
    title: 'Debit conditionally inside a transaction',
    code: `BEGIN;

UPDATE accounts
SET balance_cents = balance_cents - 500
WHERE id = 10 AND balance_cents >= 500;

-- Application checks that exactly one row changed.
UPDATE accounts
SET balance_cents = balance_cents + 500
WHERE id = 20;

COMMIT;`,
    explanation: 'The conditional debit prevents a negative balance from concurrent withdrawals when the update is checked for an affected row. A real implementation must roll back unless both accounts were updated, validate the destination, and coordinate retries with an idempotency key.',
  }],
  'dbms/recovery-replication-and-nosql': [{
    title: 'Make a retryable write idempotent',
    code: `BEGIN;

INSERT INTO transfers (request_key, from_id, to_id, amount_cents)
VALUES ('client-request-abc', 10, 20, 500)
ON CONFLICT (request_key) DO NOTHING;

-- If the key already existed, return its stored result.
COMMIT;`,
    explanation: 'A unique request key lets a retried operation resolve to the original transfer instead of applying a second debit. Production code must make recording the key and changing balances part of the same transaction, then return the original outcome on duplicates.',
  }],
  'oops/objects-classes-and-encapsulation': [{
    title: 'Encapsulate a balance invariant',
    code: `class BankAccount {
  #balanceCents = 0;

  deposit(amountCents: number) {
    if (!Number.isInteger(amountCents) || amountCents <= 0) {
      throw new Error('Deposit must be a positive number of cents');
    }
    this.#balanceCents += amountCents;
  }

  get balanceCents() {
    return this.#balanceCents;
  }
}`,
    output: 'A deposit of 250 cents changes the balance from 0 to 250.',
    explanation: 'The private field prevents callers from setting an arbitrary balance. The public operation validates input and preserves the invariant. Integer cents avoid common binary floating-point errors in currency calculations.',
  }],
  'oops/abstraction-and-interfaces': [{
    title: 'Depend on a focused notification contract',
    code: `interface Notifier {
  send(recipient: string, message: string): Promise<void>;
}

async function sendReceipt(notifier: Notifier, email: string) {
  await notifier.send(email, 'Your order is confirmed');
}`,
    explanation: 'The workflow depends on the one capability it needs, not an email-vendor SDK. Production and test implementations can satisfy the same contract; tests should verify meaningful delivery semantics and error handling.',
  }],
  'oops/inheritance-composition-and-polymorphism': [{
    title: 'Compose a service from replaceable behavior',
    code: `interface PaymentGateway {
  charge(cents: number): Promise<string>;
}

class CheckoutService {
  constructor(private readonly gateway: PaymentGateway) {}

  async checkout(totalCents: number) {
    if (totalCents <= 0) throw new Error('Total must be positive');
    return this.gateway.charge(totalCents);
  }
}`,
    explanation: 'Checkout uses a gateway collaborator instead of inheriting from a vendor-specific base class. A real adapter can call a payment provider; a test fake can return a deterministic transaction ID. The interface alone does not guarantee correct payment semantics.',
  }],
  'oops/solid-principles-and-clean-design': [{
    title: 'Separate business policy from persistence',
    code: `interface OrderRepository {
  save(order: Order): Promise<void>;
}

class PlaceOrder {
  constructor(private readonly orders: OrderRepository) {}

  async execute(order: Order) {
    if (order.items.length === 0) throw new Error('Order cannot be empty');
    await this.orders.save(order);
  }
}`,
    explanation: 'The use case owns the business rule that an order cannot be empty, while persistence is behind a contract. This is useful when storage varies or needs a test seam; avoid adding interfaces that do not isolate a real change boundary.',
  }],
  'oops/oop-practice-and-design-review': [{
    title: 'Represent a valid state transition',
    code: `type Status = 'pending' | 'paid' | 'cancelled';

class Order {
  constructor(public readonly id: string, private status: Status = 'pending') {}

  markPaid() {
    if (this.status !== 'pending') throw new Error('Only pending orders can be paid');
    this.status = 'paid';
  }
}`,
    explanation: 'The state transition is performed through a method that checks the allowed precondition. In a concurrent production system, the persisted transition must also be atomic so two requests cannot both act on a stale pending state.',
  }],
  'computer-networks/network-models-and-encapsulation': [{
    title: 'Inspect the peer and port of an HTTP connection',
    code: `import { request } from 'node:http';

const req = request('http://example.com/', (res) => {
  console.log('status:', res.statusCode);
  res.resume();
});
req.on('error', (error) => console.error(error.message));
req.end();`,
    explanation: 'The HTTP request is application-layer data. Node resolves the hostname, opens a transport connection, and sends bytes using the lower network layers. `res.resume()` consumes the response stream so the connection can be reused.',
  }],
  'computer-networks/ip-addressing-subnets-and-routing': [{
    title: 'Check whether two IPv4 addresses share a /24',
    code: `function network24(address: string): string {
  const octets = address.split('.');
  if (octets.length !== 4 || octets.some((part) => !/^\\d+$/.test(part) || Number(part) > 255)) {
    throw new Error('Invalid IPv4 address');
  }
  return octets.slice(0, 3).join('.');
}

console.log(network24('192.168.1.25') === network24('192.168.1.80'));`,
    output: 'true',
    explanation: 'For a /24 prefix, the first three octets are the network prefix. This simple input check illustrates subnet reasoning, but production address parsing should use a tested IP library and account for IPv6 and CIDR edge cases.',
  }],
  'computer-networks/tcp-udp-and-transport': [{
    title: 'A TCP server with explicit socket lifecycle',
    code: `import { createServer } from 'node:net';

const server = createServer((socket) => {
  socket.setEncoding('utf8');
  socket.on('data', (chunk) => socket.write(chunk));
  socket.on('error', (error) => console.error(error.message));
});

server.listen(9000, '127.0.0.1');`,
    explanation: 'TCP presents a byte stream, so a `data` chunk is not guaranteed to equal one application message. A real protocol needs framing (for example, a length prefix or delimiter), bounded buffers, timeouts, and graceful socket cleanup.',
  }],
  'computer-networks/dns-http-and-tls': [{
    title: 'Make an HTTPS request and handle failures',
    code: `import { get } from 'node:https';

const req = get('https://example.com/', (res) => {
  console.log('HTTP status:', res.statusCode);
  res.resume();
});

req.setTimeout(5000, () => req.destroy(new Error('request timed out')));
req.on('error', (error) => console.error(error.message));`,
    explanation: 'HTTPS uses TLS to protect HTTP bytes and validate the server certificate by default. The timeout bounds resource use; production clients should also handle status codes, response size, cancellation, and retry policy.',
  }],
  'computer-networks/network-reliability-and-security': [{
    title: 'Bound retries with exponential backoff and jitter',
    code: `async function retry<T>(operation: () => Promise<T>, attempts = 3): Promise<T> {
  for (let attempt = 0; ; attempt++) {
    try {
      return await operation();
    } catch (error) {
      if (attempt + 1 >= attempts) throw error;
      const backoff = 100 * 2 ** attempt;
      const jitter = Math.random() * 100;
      await new Promise((resolve) => setTimeout(resolve, backoff + jitter));
    }
  }
}`,
    explanation: 'Retries are bounded and delayed with exponential backoff plus random jitter to reduce synchronized load. Use this only for operations that are safe to retry or protected by idempotency, and add an overall deadline and cancellation in production.',
  }],
};

export function getFundamentalsCodeExamples(track: string, slug: string): CodeExample[] {
  return examples[`${track}/${slug}`] ?? [];
}
