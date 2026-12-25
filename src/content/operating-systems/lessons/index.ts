import { createFundamentalsLessons } from '@/content/cs-fundamentals/lessonFactory';

export const lessons = createFundamentalsLessons('operating-systems', [
  {
    slug: 'os-and-kernel-basics',
    title: 'Operating Systems and the Kernel',
    category: 'Foundations',
    description: 'Learn what an operating system does, how user programs reach hardware, and why kernel mode is protected.',
    difficulty: 'beginner',
    estimatedTime: 25,
    content: `## Definition and intuition

An **operating system (OS)** is the software layer that manages a computer's hardware and gives applications safe, consistent services. It schedules CPU time, manages memory, stores files, and controls devices.

Think of the OS as a building manager: applications are tenants, hardware is the building, and the OS allocates rooms and shared facilities without letting one tenant damage another's property.

## Why it exists

Without an OS, every application would need its own hardware drivers, memory protection, and device coordination. Two programs could overwrite each other's memory or try to control a disk simultaneously. The OS centralizes these hard jobs and provides portable abstractions.

## Kernel, user mode, and system calls

The **kernel** is the privileged core of the OS. Applications run in restricted **user mode**; the CPU prevents them from directly changing device state or arbitrary memory. When a program needs a protected service, it makes a **system call**. The CPU switches to kernel mode, the kernel checks the request, performs the work, and returns a result.

\`\`\`text
Application (user mode) → system call → kernel (privileged mode) → device
\`\`\`

Opening a file, creating a process, sending network data, and requesting more memory all involve OS services. A system call is not the same as an ordinary function call: it crosses a protection boundary and has additional cost.

## OS responsibilities and examples

- **Process and thread management:** share CPU time among runnable work.
- **Memory management:** give processes isolated address spaces and reclaim unused memory.
- **Storage and filesystems:** name, organize, protect, and persist files.
- **Device and I/O management:** provide common interfaces for disks, keyboards, and network cards.
- **Security and accounting:** enforce permissions and track resource use.

Linux, Windows, macOS, Android, and iOS are operating systems, but their internals and supported system-call interfaces differ. Containers share a host kernel; virtual machines emulate separate machine environments with their own guest kernels.

## A practical way to reason about a slow application

Ask which resource or boundary is involved: is the process waiting for CPU, blocked on disk/network I/O, short on memory, or denied a permission? OS tools expose processes, resource use, logs, and system-call activity so you can test the hypothesis rather than guessing.

## Common mistakes

- Treating the kernel and the entire operating system as synonyms; the kernel is the privileged core, while user-space tools and libraries are also part of an OS environment.
- Assuming a system call is just a normal library call.
- Believing a process can safely access physical memory directly.
- Confusing a container with a virtual machine; containers isolate processes while sharing the host kernel.

## Quick revision

The OS abstracts hardware, allocates resources, and enforces isolation. Applications request privileged work through validated system calls; the kernel mediates access.`,
    commonMistakes: [
      'Calling every OS component the kernel; shells, libraries, and background services usually run outside the kernel.',
      'Assuming system calls and library calls are equivalent; a library function may make no system call, or may make several.',
      'Assuming an OS abstraction removes all hardware differences; drivers and platform-specific behavior still matter.',
    ],
    keyTakeaways: [
      'The OS allocates hardware resources and exposes stable abstractions to applications.',
      'User mode limits damage; the kernel performs privileged operations.',
      'System calls are controlled transitions into kernel services.',
      'Diagnose performance by identifying CPU, memory, storage, or network bottlenecks.',
    ],
    questions: [
      { question: 'What is the kernel, and how is it different from an operating system?', answer: 'The kernel is the privileged core that manages CPU, memory, devices, and system calls. An operating-system environment also includes user-space libraries, utilities, shells, and services that work with the kernel.', difficulty: 'beginner' },
      { question: 'Why do applications use system calls?', answer: 'System calls provide a controlled entry point to privileged OS services. The kernel validates the request and user permissions before accessing protected resources such as files or devices.', difficulty: 'intermediate' },
    ],
    exercise: {
      title: 'Trace a file read',
      description: 'Explain the sequence of events when an application reads a file. Identify the user-mode work, the system-call boundary, the kernel responsibilities, and where a permission failure can occur.',
      starterCode: `// Write a short step-by-step trace:\n// 1. Application request:\n// 2. User/kernel boundary:\n// 3. Kernel checks and work:\n// 4. Result or error returned:`,
      solution: `// 1. The application calls a library/API to request a file read.\n// 2. The library issues a read-related system call; the CPU enters kernel mode.\n// 3. The kernel checks the file descriptor and permissions, obtains data from cache or storage, and copies permitted bytes to the process.\n// 4. The kernel returns the byte count or an error; execution resumes in user mode.`,
      hints: ['Separate the language/runtime library from the kernel.', 'Mention permission checks and a possible error result.'],
    },
  },
  {
    slug: 'processes-and-threads',
    title: 'Processes and Threads',
    category: 'Execution',
    description: 'Compare processes and threads, understand context switching, and learn how programs become running work.',
    difficulty: 'beginner',
    estimatedTime: 30,
    content: `## Program, process, and thread

A **program** is a passive executable file. A **process** is a running instance with its own virtual address space and OS-managed resources such as open files. A **thread** is an execution path within a process.

Threads in one process normally share its code, heap, and open resources, but each thread has its own stack, registers, and program counter. Separate processes have stronger memory isolation; communication between them requires explicit mechanisms such as pipes, sockets, or shared memory.

| Property | Process | Thread |
|---|---|---|
| Address space | Usually isolated | Shared with sibling threads |
| Creation/switch cost | Often higher | Often lower |
| Failure isolation | Stronger | A faulty thread can corrupt its process |
| Communication | IPC required | Shared memory, with synchronization |

## Lifecycle and scheduling

A process or thread can be **created**, **ready** to run, **running**, **blocked** waiting for an event, and **terminated**. The scheduler chooses a runnable thread. A **context switch** saves the current execution state and restores another's. Switching enables responsiveness and sharing, but it is overhead: no application work is completed during the switch itself.

On a single CPU core, many runnable threads take turns; concurrency does not imply simultaneous execution. On multiple cores, threads can execute in parallel, which introduces coordination challenges.

## When to use each

Use processes when isolation, independent deployment, or fault containment is important. Use threads for concurrent work that benefits from shared in-process data, such as handling many requests in a server. Async tasks can handle large numbers of I/O waits without dedicating a thread to each waiting request; async is a programming model, not an OS process or thread.

## Real-world example

A browser may isolate tabs or site processes for safety, then use several threads inside a process for rendering, JavaScript, and I/O. The exact design varies by browser and platform.

## Implementation thinking

Before adding concurrency, identify the unit of work, shared state, blocking operations, and failure boundary. Measure whether the bottleneck is CPU or I/O; adding threads to CPU-bound work beyond available cores can increase contention rather than throughput.

## Common mistakes

- Saying a thread is a lightweight process without noting shared memory and weaker isolation.
- Assuming multiple threads always make a program faster.
- Confusing concurrency (overlapping progress) with parallelism (simultaneous execution).
- Forgetting that context switches and synchronization have costs.`,
    commonMistakes: [
      'Claiming processes share all memory by default; their address spaces are normally isolated.',
      'Sharing mutable data between threads without protecting invariants.',
      'Using more CPU-bound threads than useful cores and expecting linear speedup.',
    ],
    keyTakeaways: ['A process is an isolated resource container; a thread is an execution path.', 'Threads share process memory, so synchronization is necessary.', 'Concurrency and parallelism are related but different.', 'Choose isolation and execution models based on workload and failure boundaries.'],
    questions: [
      { question: 'What is the difference between a process and a thread?', answer: 'A process has its own virtual address space and resource context. Threads are execution units within a process; they share much of that process state while keeping separate stacks and CPU register state.', difficulty: 'beginner' },
      { question: 'Does concurrency mean two tasks execute at the same instant?', answer: 'No. Concurrency means tasks can make progress over overlapping periods; a single core can interleave them. Parallelism means they execute simultaneously, typically on different cores.', difficulty: 'intermediate' },
    ],
    exercise: {
      title: 'Choose a concurrency boundary',
      description: 'A service runs independent image conversions and also serves latency-sensitive HTTP requests. Recommend whether to use processes, threads, or asynchronous I/O for each workload, and state the trade-offs.',
      starterCode: `// Image conversions:\n// Choice and reason:\n\n// HTTP requests waiting on network/database I/O:\n// Choice and reason:\n\n// One risk to measure:`,
      solution: `// Image conversions: a bounded worker process/thread pool can use multiple cores; process isolation helps contain crashes but adds IPC and memory costs.\n// I/O-heavy HTTP requests: asynchronous I/O can handle many waits efficiently; threads are also viable depending on the runtime and libraries.\n// Measure queue delay, CPU utilization, memory, and tail latency; bound concurrency to avoid overload.`,
      hints: ['Separate CPU-heavy work from time spent waiting.', 'Name at least one isolation, memory, or scheduling trade-off.'],
    },
  },
  {
    slug: 'cpu-scheduling-and-concurrency',
    title: 'CPU Scheduling and Concurrency',
    category: 'Execution',
    description: 'Understand scheduling goals, preemption, time slices, and the race conditions that appear in concurrent programs.',
    difficulty: 'intermediate',
    estimatedTime: 35,
    content: `## Why scheduling matters

The **scheduler** selects which ready thread gets CPU time. A system balances throughput (completed work), response time (how soon work starts), turnaround time (submission to completion), and fairness. These goals can conflict: prioritizing short tasks can delay a long task.

In **preemptive scheduling**, the OS can interrupt a running task, commonly after a time slice or when higher-priority work arrives. A timer interrupt returns control to the kernel so it can schedule again. Non-preemptive work keeps the CPU until it yields or blocks.

## Common scheduling strategies

- **First-come, first-served:** simple, but a long job can delay many short ones.
- **Shortest-job-first:** can reduce average wait if duration is known, but long jobs may starve.
- **Round robin:** gives runnable tasks time slices and improves interactive responsiveness.
- **Priority scheduling:** favors important work; aging or quotas can reduce starvation.

Modern schedulers use more nuanced policies; no single algorithm is best for every interactive, batch, and real-time workload.

## Race conditions and critical sections

A **race condition** occurs when correctness depends on timing between concurrent operations. Consider a shared counter initially at 0. Two threads both read 0, each computes 1, and both write 1. The result is 1 rather than 2. The increment looked like one operation in source code, but it consists of a read-modify-write sequence.

A **critical section** is code that accesses shared state whose invariants must be preserved. A mutex can ensure only one thread enters at a time; atomics can safely implement specific operations. Both can reduce concurrency, so keep protected regions small and avoid acquiring locks in inconsistent orders.

## Practical debugging

Reproduce races under load, record inputs and thread IDs, and inspect lock waits. A bug disappearing when logging is added is a clue that timing affects it, not proof that it is fixed. Prefer designing ownership and message-passing boundaries that reduce shared mutable state.

## Common mistakes

- Treating a source-level increment as indivisible.
- Assuming thread scheduling order is predictable.
- Holding a lock while performing slow network or disk I/O.
- Optimizing average latency while ignoring starvation and tail latency.`,
    commonMistakes: ['Relying on a particular thread interleaving for correctness.', 'Locking too much and creating unnecessary contention.', 'Ignoring starvation when prioritizing tasks.', 'Assuming a race disappears because a test passed once.'],
    keyTakeaways: ['Schedulers trade off responsiveness, fairness, throughput, and waiting time.', 'Preemption lets the OS regain CPU control.', 'Shared read-modify-write operations need atomicity or synchronization.', 'Minimize shared mutable state and keep critical sections short.'],
    questions: [
      { question: 'What is a race condition? Give a simple example.', answer: 'A race condition is behavior that depends on timing between concurrent operations. Two threads incrementing a shared counter can both read the same old value and overwrite each other, losing an increment.', difficulty: 'beginner' },
      { question: 'How do preemptive scheduling and round robin relate?', answer: 'Preemption lets the OS interrupt a running task. Round robin is a scheduling policy that gives runnable tasks bounded time slices, then preempts and rotates to another task.', difficulty: 'intermediate' },
    ],
    exercise: {
      title: 'Repair the shared counter',
      description: 'Two worker threads update a shared counter. Explain why the final value can be too small and propose two different safe designs. Include one trade-off for each.',
      starterCode: `// Unsafe operation:\n// read counter → add 1 → write counter\n\n// Safe design 1:\n// Safety mechanism and trade-off:\n\n// Safe design 2:\n// Safety mechanism and trade-off:`,
      solution: `// The increment is a read-modify-write sequence, so concurrent updates can overwrite one another.\n// Design 1: protect the increment with a mutex; simple, but lock contention can serialize workers.\n// Design 2: use an atomic increment; efficient for a simple counter, but atomics do not automatically protect larger multi-field invariants.`,
      hints: ['Consider a mutex and an atomic operation.', 'Explain what each mechanism does not solve.'],
    },
  },
  {
    slug: 'memory-and-virtual-memory',
    title: 'Memory Management and Virtual Memory',
    category: 'Memory',
    description: 'Explore address spaces, paging, page faults, swapping, and why virtual memory helps isolate applications.',
    difficulty: 'intermediate',
    estimatedTime: 35,
    content: `## Virtual addresses and isolation

Each process sees a **virtual address space**: an apparently private range of addresses. The memory-management hardware (MMU), configured by the OS, translates virtual addresses to physical RAM. This lets processes use the same virtual address values without referring to the same physical bytes, and lets the OS enforce access permissions.

The OS can map memory-backed files, shared memory, and anonymous pages into this address space. Virtual memory is not simply "extra RAM"; it is an abstraction and mapping system that can also use disk-backed storage when needed.

## Paging and page faults

Memory is divided into fixed-size **pages** (virtual) and **frames** (physical). Page tables describe mappings and permissions. If a process touches a valid page that is not currently resident, a **page fault** transfers control to the OS. The OS may load the page from disk and resume the instruction. An invalid or forbidden access may instead cause an error such as a segmentation fault.

Disk is much slower than RAM. Excessive page-in/page-out activity can cause **thrashing**, where the system spends more time moving pages than doing useful work. Adding memory, reducing working-set size, or limiting concurrent processes may help, depending on measurements.

## Allocation, stack, and heap

The **stack** typically holds call frames and local variables with lifetimes tied to function calls. The **heap** supports dynamic-lifetime allocations managed by an allocator or runtime garbage collector. These are process-level conventions mapped on top of virtual memory, not separate physical devices.

Memory leaks, fragmentation, and use-after-free have different causes. A process can exhaust its address space or memory limits even when some physical memory remains available to the machine.

## Performance and debugging

Measure resident memory, allocation rate, page faults, and garbage-collection activity. Large in-memory datasets may fit in a process yet cause poor cache locality or paging under concurrency. Bounds, ownership, and lifetime should be explicit in systems code.

## Common mistakes

- Equating virtual memory with a guaranteed amount of disk-backed RAM.
- Treating every page fault as a fatal error; many are normal demand paging.
- Assuming a segmentation fault always means a hardware memory chip is broken.
- Mixing up a program's stack/heap with physical RAM regions.`,
    commonMistakes: ['Thinking each process has its own physical RAM rather than a protected virtual address space.', 'Assuming page faults always indicate a crash.', 'Treating swap as fast RAM.', 'Diagnosing memory pressure from total allocated bytes alone.'],
    keyTakeaways: ['Virtual addresses are translated and permission-checked by hardware configured by the OS.', 'Paging loads memory in units and faults can be recoverable or fatal.', 'Thrashing is a severe performance condition caused by memory pressure.', 'Stack and heap are allocation/lifetime concepts within a process address space.'],
    questions: [
      { question: 'What problem does virtual memory solve?', answer: 'It provides each process an isolated address space, supports permission enforcement and convenient mappings, and lets the OS manage physical memory independently from the addresses applications use.', difficulty: 'beginner' },
      { question: 'What is a page fault, and when is it not an error?', answer: 'A page fault is a trap when an access needs OS handling, for example because a valid page is not resident yet. The OS can load the page and resume execution; an invalid or disallowed access may instead terminate the process.', difficulty: 'intermediate' },
    ],
    exercise: {
      title: 'Diagnose memory pressure',
      description: 'A server slows down after more workers are added. Explain how to distinguish excessive allocation, paging/thrashing, and a leak. List concrete measurements and one remedy for each likely cause.',
      starterCode: `// Hypothesis 1 and evidence:\n// Measurement:\n// Possible remedy:\n\n// Hypothesis 2 and evidence:\n// Measurement:\n// Possible remedy:`,
      solution: `// Measure per-process resident memory, allocation and release rates, page faults/swap activity, and latency over time.\n// A steadily growing retained heap suggests a leak; inspect ownership/heap profiles and release unneeded references.\n// High major faults/swap with memory pressure suggests paging/thrashing; reduce the working set, cap workers, or add RAM.\n// High short-lived allocation can increase GC/allocator work; profile allocation sites and reuse/batch where appropriate.`,
      hints: ['Use trends and per-process measures rather than a single snapshot.', 'Separate retained memory growth from pages constantly moving between disk and RAM.'],
    },
  },
  {
    slug: 'synchronization-deadlocks-and-filesystems',
    title: 'Synchronization, Deadlocks, and Filesystems',
    category: 'Coordination and Storage',
    description: 'Learn mutexes, semaphores, deadlock conditions, file descriptors, and durable file operations.',
    difficulty: 'advanced',
    estimatedTime: 40,
    content: `## Synchronization primitives

A **mutex** grants one thread exclusive access to a critical section. A **semaphore** maintains a count of permits, useful for limiting access to a pool of resources. A **condition variable** lets a thread sleep until a predicate may have changed; the predicate must be checked in a loop while holding the associated lock.

Locks protect invariants, not merely lines of code. For example, transferring money between two accounts must preserve both balances together. Protecting each write separately can still expose an inconsistent intermediate state.

## Deadlock

A deadlock is a cycle of tasks waiting forever for resources held by one another. Four conditions must hold for classic resource deadlock: mutual exclusion, hold-and-wait, no forced preemption, and circular wait. Breaking any one can prevent that class of deadlock.

Practical strategies include acquiring locks in a globally consistent order, avoiding nested locks, using timeouts, or redesigning around message passing. Timeouts detect a stuck wait but do not by themselves restore a partially updated invariant.

## Files and filesystems

A **filesystem** organizes persistent data into names, directories, metadata, and blocks. A process usually interacts through a file descriptor: an OS-managed handle returned by opening a path. Reads and writes can be buffered; a successful write may only mean data reached a cache, not durable storage.

Durability may require flushing file data and metadata, and applications must understand atomic rename/write patterns and filesystem guarantees. Permissions and ownership govern access. Paths are names resolved through directories, not physical disk locations.

## Industry practices

Use transactions or atomic replacement patterns for configuration and state files; handle partial reads/writes and disk-full errors; close descriptors; and avoid assuming a crash cannot occur between two writes. For concurrent file updates, use a locking or single-writer design whose scope matches the data invariant.

## Common mistakes

- Using a condition variable without a loop to re-check its predicate.
- Assuming lock timeout makes a multi-step update safe.
- Treating file write success as proof of crash durability.
- Forgetting that descriptor and path permissions can change or fail between operations.`,
    commonMistakes: ['Using semaphores as if they always provide exclusive ownership.', 'Acquiring locks in inconsistent order across code paths.', 'Assuming buffered writes are immediately durable.', 'Failing to handle partial I/O and resource cleanup.'],
    keyTakeaways: ['Choose a synchronization primitive based on the invariant and resource model.', 'Deadlock prevention often comes from consistent lock ordering or removing nested locks.', 'File descriptors are process handles; paths are names in a filesystem namespace.', 'Durability and atomicity require explicit design around I/O and crash boundaries.'],
    questions: [
      { question: 'What are the four necessary conditions for a classic deadlock?', answer: 'Mutual exclusion, hold-and-wait, no preemption of held resources, and circular wait. Preventing any one condition can prevent that type of deadlock.', difficulty: 'intermediate' },
      { question: 'Does a successful file write guarantee data survives power loss?', answer: 'Not necessarily. Data may be buffered in memory or device caches. Applications needing durability must use the relevant flush/sync operations and understand filesystem and hardware guarantees.', difficulty: 'advanced' },
    ],
    exercise: {
      title: 'Break a lock-order deadlock',
      description: 'Thread A locks account X then Y. Thread B locks Y then X. Describe the deadlock interleaving and redesign the locking rule so both transfers remain safe.',
      starterCode: `// Deadlock interleaving:\n// A holds:\n// B holds:\n// A waits for:\n// B waits for:\n\n// Revised lock rule:`,
      solution: `// A locks X; B locks Y; A waits for Y while B waits for X, forming a cycle.\n// Give accounts a stable ordering (for example, by account ID) and always acquire the lower ID lock before the higher ID lock. Both transfers then follow the same order and cannot form this two-lock cycle.`,
      hints: ['Draw which resource each thread holds and waits for.', 'The revised rule must be consistent across every transfer path.'],
    },
  },
  {
    slug: 'system-calls-process-lifecycle-and-ipc',
    title: 'System Calls, Process Lifecycle, and IPC',
    category: 'Processes and I/O',
    description: 'Follow a process from creation to exit and learn how system calls and inter-process communication work in practice.',
    difficulty: 'intermediate',
    estimatedTime: 40,
    content: `## From executable to process

An executable file is a program description on disk; it is not yet a running process. The OS creates a process context, establishes a virtual address space, loads program segments, initializes runtime state, and schedules one or more threads. A process has an identifier, credentials, open-file table, memory mappings, and exit status.

On Unix-like systems, \`fork\` creates a child process that initially resembles its parent, commonly using copy-on-write memory mappings. The parent and child execute independently. \`exec\` replaces the current process image with a new program while retaining the process identity and selected descriptors. A parent typically calls \`wait\`/ \`waitpid\` to collect the child's status.

These are OS interfaces, not portable language features. Windows has different process-creation APIs, and exact semantics vary among operating systems.

## System call flow and errors

A library wrapper places arguments in the required ABI locations and enters the kernel through a controlled instruction. The kernel validates user pointers, permissions, and resource state; performs the operation; then returns a result or error. Correct programs check every result: resource exhaustion, permission denial, interrupted operations, and invalid descriptors are normal failure modes.

The kernel cannot safely trust a raw pointer from user space. It must validate and safely copy data across the protection boundary. This validation is one reason system calls have more overhead than ordinary in-process function calls.

## Inter-process communication

Processes do not normally share writable address space. They communicate using:

- **Pipes:** byte streams, often connecting producer output to consumer input.
- **Sockets:** local or network endpoints with stream or datagram semantics.
- **Shared memory:** fast shared pages, but requires explicit synchronization.
- **Message queues:** discrete messages with kernel-managed buffering.

Choose by data shape, lifetime, local versus remote boundary, and failure semantics. A pipe or socket also needs framing if the application depends on message boundaries.

## Process ownership and resources

Open descriptors may be inherited across process creation. If a parent and child both keep a pipe end open, a reader may never observe end-of-file. Close unused ends promptly. Reap child processes and define cancellation/shutdown behavior; unbounded child creation can exhaust process and memory limits.

## Common mistakes

- Assuming process creation duplicates all physical memory immediately; copy-on-write can defer copying.
- Ignoring return values from process and I/O system calls.
- Leaving unused pipe descriptors open and preventing EOF.
- Confusing a process ID with a permanent identity; PIDs can be reused.`,
    commonMistakes: [
      'Assuming fork, exec, and process APIs behave identically on all operating systems.',
      'Not closing inherited pipe ends that a process does not use.',
      'Treating a system-call failure as impossible.',
      'Launching unlimited child processes without backpressure or cleanup.',
    ],
    keyTakeaways: [
      'A process is an OS-managed execution and resource context created from a program.',
      'System calls cross a privilege boundary and must be checked for errors.',
      'IPC mechanisms trade off copying, synchronization, framing, and locality.',
      'Descriptor lifetime and child reaping affect observable process behavior.',
    ],
  },
  {
    slug: 'cpu-scheduling-algorithms-and-metrics',
    title: 'CPU Scheduling Algorithms and Metrics',
    category: 'Scheduling',
    description: 'Compare FCFS, shortest-job-first, priority, and round-robin scheduling with waiting and turnaround calculations.',
    difficulty: 'intermediate',
    estimatedTime: 40,
    content: `## Scheduling goals are trade-offs

A scheduler cannot maximize every desirable metric at once. **Throughput** counts completed tasks per time unit. **Response time** measures time until a task first runs. **Turnaround time** is submission-to-completion. **Waiting time** is time spent ready but not executing. Fairness asks whether each runnable task gets a reasonable share.

For a simple CPU-only job, turnaround time is completion time minus arrival time. Waiting time is turnaround time minus CPU burst time. Interactive workloads also block for I/O, wake up, and become runnable again, so a CPU-burst-only calculation is a teaching model rather than a complete OS simulator.

## Compare common algorithms

| Algorithm | Strength | Main risk |
|---|---|---|
| FCFS | Simple, arrival-order fairness | Convoy effect: short jobs wait behind long jobs |
| Shortest-job-first | Low average wait when burst estimates are accurate | Long jobs can starve; future duration is unknown |
| Priority | Important work can run sooner | Low-priority starvation without aging |
| Round robin | Bounded first response for runnable tasks | Tiny quantum creates excessive context-switch overhead |

Preemption allows a running task to be interrupted. Round robin uses preemption at quantum boundaries; priority schedulers may preempt when higher-priority work becomes runnable. Real schedulers use richer policies, accounting, multiple queues, and platform-specific heuristics.

## Worked FCFS calculation

Suppose jobs A, B, and C arrive at time 0 with CPU bursts 5, 3, and 1. FCFS completion times are 5, 8, and 9. Turnaround times are also 5, 8, and 9; waiting times are 0, 5, and 8. The short one-unit job waits eight units because it follows the longer jobs.

With round robin and a two-unit quantum, the first response occurs at times 0, 2, and 4 respectively. This improves the first response of later jobs, but work completes in more interleaved slices.

## Context switches and responsiveness

Switching saves one thread's execution state and restores another's. The scheduler's decision and cache effects consume time, so reducing the quantum too far can lower useful throughput. Increasing it too far approaches FCFS behavior and can hurt interactive response.

## Practical use

When debugging a server, distinguish CPU saturation from runnable queue delay and I/O blocking. High CPU usage does not prove an individual thread is making progress; lock contention or starvation can leave work waiting. Measure per-thread scheduling and latency rather than changing thread counts blindly.`,
    commonMistakes: [
      'Comparing algorithms without stating arrival time, burst assumptions, or preemption.',
      'Confusing response, waiting, and turnaround time.',
      'Assuming shortest-job-first knows future CPU bursts perfectly.',
      'Ignoring context-switch overhead when shrinking the time quantum.',
    ],
    keyTakeaways: [
      'Scheduling optimizes competing metrics such as response time, fairness, and throughput.',
      'Waiting time, response time, and turnaround time describe different intervals.',
      'Preemption and quantum size affect both responsiveness and overhead.',
      'Real workloads include I/O waits, wakeups, priorities, and changing runnable sets.',
    ],
  },
  {
    slug: 'synchronization-primitives-in-practice',
    title: 'Synchronization Primitives in Practice',
    category: 'Concurrency',
    description: 'Implement safe shared-state updates with mutexes and condition variables, and reason about lock scope and ordering.',
    difficulty: 'advanced',
    estimatedTime: 45,
    content: `## Make the invariant explicit first

Synchronization is needed when multiple execution paths can access shared mutable state and at least one can change it. Before choosing a mutex or atomic, state the invariant. For a bounded queue, it may be: the number of items stays between zero and capacity, and a consumer never removes from an empty queue.

The scheduler can pause a thread between any two machine instructions. A statement that looks indivisible in source code may compile to several operations. A mutex makes a critical section mutually exclusive, while an atomic operation safely updates a supported value without a separate lock.

## Mutexes and condition variables

A condition variable does not store the condition. It allows a waiting thread to sleep until another thread signals possible progress. Always check the predicate in a loop while holding the mutex: wakeups may be spurious, and another thread can consume the resource first.

For a queue, producers wait while the queue is full; consumers wait while it is empty. The state update and predicate checks are coordinated by the same lock. Notify after changing state so waiters re-check the new condition.

## Lock ordering and deadlocks

If a path needs more than one lock, define one global order (for example, sort resource IDs and lock in ascending order). Every code path must follow that order. Minimize nested locking; never call unknown callbacks or perform blocking network/disk I/O while holding a lock.

## Atomics are not universal locks

An atomic increment can safely update one counter, but it does not make a compound invariant across multiple fields atomic. Atomics also need memory-order reasoning in lower-level languages. Use a mutex when the protected operation involves a group of related updates or a condition.

## Diagnose concurrency bugs

Reproduce under load, add race detection where available, and capture lock wait durations. Test invariants (no lost updates, no queue over-capacity) rather than relying on one successful run. A race may be rare and timing-sensitive; passing one test is not proof of safety.`,
    commonMistakes: [
      'Waiting on a condition variable with an if instead of rechecking the predicate in a loop.',
      'Using one atomic variable to imply that a multi-field operation is safe.',
      'Calling slow or re-entrant code while holding a lock.',
      'Using different lock orders in different paths.',
    ],
    keyTakeaways: [
      'State the invariant before selecting synchronization primitives.',
      'A condition variable signals possible state changes; it does not encode the predicate.',
      'Use stable lock ordering to prevent circular wait.',
      'Atomics protect specific operations, not arbitrary multi-step invariants.',
    ],
  },
]);
