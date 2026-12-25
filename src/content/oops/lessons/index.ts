import { createFundamentalsLessons } from '@/content/cs-fundamentals/lessonFactory';

export const lessons = createFundamentalsLessons('oops', [
  {
    slug: 'objects-classes-and-encapsulation',
    title: 'Objects, Classes, and Encapsulation',
    category: 'Foundations',
    description: 'Start with objects and classes, then protect state behind clear operations and invariants.',
    difficulty: 'beginner',
    estimatedTime: 30,
    content: `## Definition and intuition

**Object-oriented programming (OOP)** organizes software around objects that combine state with behavior. A **class** describes a kind of object; an **instance** is one concrete object created from that description.

Think of a bank account object as a trusted clerk: it owns a balance and exposes operations such as deposit and withdraw. Callers ask it to perform work instead of changing its internal state arbitrarily.

\`\`\`ts
class BankAccount {
  #balance = 0;

  deposit(amount: number) {
    if (amount <= 0) throw new Error('Amount must be positive');
    this.#balance += amount;
  }

  get balance() {
    return this.#balance;
  }
}
\`\`\`

Here \`#balance\` is private state. \`deposit\` is an operation that enforces an invariant. The getter provides read access without allowing callers to assign an invalid value directly.

## Encapsulation

**Encapsulation** puts data and the operations that preserve its rules behind a boundary. It is not merely making every field private; it is choosing an API that prevents invalid states and keeps implementation details replaceable.

For a shopping cart, operations such as \`addItem\`, \`removeItem\`, and \`total\` express intent better than exposing a mutable array and asking every caller to update totals correctly.

## Constructors and object lifecycle

A constructor establishes a valid initial state. Prefer creating objects that are ready to use instead of partially initialized objects with required setup steps. In languages with automatic memory management, object lifetime is generally managed by the runtime; resource lifetimes such as file handles still need explicit cleanup patterns.

## When OOP helps—and when not

OOP is useful when a domain has entities with identity, state transitions, and collaborating responsibilities. A small data transformation may be clearer as a simple function and data structure. Do not introduce classes just to wrap every function.

## Common mistakes

- Exposing mutable fields and calling that encapsulation.
- Making one giant class responsible for unrelated workflows.
- Using getters/setters for every property without protecting a meaningful rule.
- Confusing an object with a database row; objects may have behavior and lifecycle beyond stored fields.`,
    commonMistakes: ['Making every field public and expecting callers to preserve invariants.', 'Using a class for behavior that is clearer as a pure function.', 'Putting unrelated responsibilities into a single manager class.', 'Creating partially initialized objects with unsafe lifecycle assumptions.'],
    keyTakeaways: ['A class describes a type of object; an instance is a concrete object.', 'Encapsulation protects invariants through a thoughtful public API.', 'Constructors should establish valid state.', 'Use OOP when it clarifies state and collaboration, not as a mandatory wrapper.'],
    questions: [
      { question: 'What is the difference between a class and an object?', answer: 'A class defines the structure and behavior for a type; an object is a particular instance with its own identity and state.', difficulty: 'beginner' },
      { question: 'What does encapsulation provide beyond private fields?', answer: 'It protects invariants by exposing meaningful operations and hiding implementation choices. Private fields help, but a good API and controlled state transitions are the core benefit.', difficulty: 'intermediate' },
    ],
    exercise: {
      title: 'Encapsulate a temperature reading',
      description: 'Design a TemperatureRange class that always keeps minimum <= maximum. List its state and public operations, then explain how your API prevents callers from creating an invalid range.',
      starterCode: `// State:\n// Constructor validation:\n// Public operation to expand/update range:\n// How invalid state is prevented:`,
      solution: `// Keep min/max private. Validate constructor inputs so min <= max. Expose read-only accessors and an operation such as include(value) that updates both boundaries together. Do not expose setters that let callers violate the invariant.`,
      hints: ['Name the invariant first.', 'Avoid independent setters if they can leave the pair inconsistent.'],
    },
  },
  {
    slug: 'abstraction-and-interfaces',
    title: 'Abstraction and Interfaces',
    category: 'Core Principles',
    description: 'Separate what a component promises from how it works, and design small interfaces around behavior.',
    difficulty: 'beginner',
    estimatedTime: 25,
    content: `## Abstraction

**Abstraction** exposes essential behavior while hiding details that callers do not need. A caller sends a message or invokes an operation using a stable contract; the implementation can change behind that contract.

A payment workflow might depend on a \`PaymentProvider\` contract rather than a specific card processor. A test can supply a fake provider; production can use a cloud provider without changing the workflow's core decisions.

## Interface and implementation

An **interface** describes operations an implementation promises to support. A class can implement an interface, and different classes can provide different implementations. In languages without explicit interface declarations, the same idea can be expressed through protocols, traits, abstract classes, or structural typing.

\`\`\`ts
interface Notifier {
  send(recipient: string, message: string): Promise<void>;
}

async function notifyUser(notifier: Notifier, email: string) {
  await notifier.send(email, 'Your report is ready');
}
\`\`\`

\`notifyUser\` needs the capability to send a message; it does not need to know whether the implementation uses email, a mock, or another transport.

## Good boundaries

Keep interfaces focused on the consumer's needs. A tiny interface is easier to substitute and test than a broad service exposing dozens of unrelated methods. Avoid speculative abstractions: introduce one when there is a real variation point, repeated behavior, or test boundary.

## Real-world use

Interfaces support dependency injection, plugin systems, testing, and independently evolving modules. They do not guarantee interchangeable behavior by themselves: implementations must honor the same semantics, failure behavior, and performance expectations.

## Common mistakes

- Equating abstraction with adding many layers.
- Creating an interface for every class without a real boundary.
- Designing a contract around one implementation's internal details.
- Assuming two implementations are substitutable merely because they compile against the same interface.`,
    commonMistakes: ['Designing an interface with too many methods for every consumer.', 'Leaking vendor-specific types through an abstraction intended to hide that vendor.', 'Using mocks that do not match production behavior.', 'Adding interfaces without a concrete need or variation point.'],
    keyTakeaways: ['Abstraction exposes a stable contract and hides irrelevant implementation details.', 'Interfaces support substitution and testing but do not enforce semantic correctness.', 'Design contracts around consumer needs.', 'Avoid speculative indirection.'],
    questions: [
      { question: 'How does an interface help with testing?', answer: 'Code can depend on a behavior contract, allowing tests to supply a deterministic fake or stub. The test double should still reflect the contract’s real failure and result semantics.', difficulty: 'beginner' },
      { question: 'Does implementing the same interface guarantee substitutability?', answer: 'No. The implementations must honor the same behavioral contract, including valid inputs, results, side effects, and failure expectations.', difficulty: 'intermediate' },
    ],
    exercise: {
      title: 'Create a storage boundary',
      description: 'A report generator currently writes directly to a local filesystem. Define a small storage interface that would allow a memory fake in tests and a cloud object store in production.',
      starterCode: `// Interface operations the report generator needs:\n\n// What should the method return or signal on failure?\n\n// Why should the interface not expose vendor SDK types?`,
      solution: `// For example: interface ReportStorage { save(key: string, contents: Uint8Array): Promise<void>; }\n// Define whether save resolves only after durable acceptance and how failures are reported. Implement a filesystem/cloud adapter and a test fake behind that contract; keep vendor-specific request objects inside adapters.`,
      hints: ['Start from the consumer operation, not the provider SDK.', 'Make failure semantics explicit.'],
    },
  },
  {
    slug: 'inheritance-composition-and-polymorphism',
    title: 'Inheritance, Composition, and Polymorphism',
    category: 'Core Principles',
    description: 'Compare reuse and substitution strategies, and learn how polymorphism reduces branching.',
    difficulty: 'intermediate',
    estimatedTime: 35,
    content: `## Inheritance

**Inheritance** creates a subtype based on a parent type, reusing or specializing behavior. It can model a genuine "is-a" relationship, such as \`SavingsAccount\` being usable wherever an \`Account\` is expected. It can also create brittle hierarchies when subclasses override methods in surprising ways.

The **Liskov substitution principle** says a subtype should be usable anywhere its base type is expected without breaking correctness. A square subclass of a mutable rectangle can violate expectations if setting width also changes height.

## Composition

**Composition** builds behavior by combining smaller collaborators. A notification service can contain a retry policy and a transport rather than inheriting from a large base service. Composition allows independent pieces to change and be tested separately.

Prefer composition when the relationship is "has-a" or "uses-a"; use inheritance for stable substitutable subtypes. Composition is not automatically simpler—too many tiny collaborators can obscure the flow.

## Polymorphism

**Polymorphism** lets code operate through a common contract while the concrete implementation supplies behavior. Instead of \`if provider === 'email' ... else if provider === 'sms' ...\`, call \`notifier.send(...)\` on a \`Notifier\` implementation. Adding a new implementation can avoid modifying the central workflow.

Polymorphism can be dynamic (runtime dispatch through an object/interface) or static (compile-time generic/overload mechanisms, depending on language). Both let callers reason in terms of a contract.

## Choose deliberately

Ask whether subtypes preserve expectations, whether behavior varies independently, and whether a simple function or data-driven dispatch is clearer. Favor small interfaces and composition for replaceable behavior. Avoid deep inheritance chains where understanding one method requires navigating many overrides.

## Common mistakes

- Using inheritance purely to reuse code when there is no valid subtype relationship.
- Overriding behavior in a way that strengthens preconditions or weakens guarantees.
- Assuming polymorphism always requires a class hierarchy.
- Replacing every conditional with a class even when behavior is small and fixed.`,
    commonMistakes: ['Creating deep inheritance trees for code reuse.', 'Violating base-class expectations in a subtype.', 'Confusing composition with aggregation details that do not matter to the design.', 'Using polymorphism when a small conditional is clearer.'],
    keyTakeaways: ['Inheritance models substitutable subtypes; it is not just a reuse tool.', 'Composition assembles behavior from collaborators.', 'Polymorphism lets callers depend on a contract rather than concrete type.', 'Use the simplest approach that keeps change localized.'],
    questions: [
      { question: 'When would you prefer composition over inheritance?', answer: 'Prefer composition when behavior varies independently, the relationship is "has-a/uses-a", or inheritance would create a brittle hierarchy. Inheritance is appropriate when the subtype genuinely preserves the base contract.', difficulty: 'intermediate' },
      { question: 'What is polymorphism?', answer: 'It is the ability to use different concrete implementations through a common operation or contract, with the selected behavior supplied by the implementation rather than caller-specific branching.', difficulty: 'beginner' },
    ],
    exercise: {
      title: 'Refactor a notification switch',
      description: 'A message service has a long switch for email, SMS, and push notifications. Propose a polymorphic design and explain when keeping the switch would actually be simpler.',
      starterCode: `// Shared behavior contract:\n\n// Implementations:\n// 1.\n// 2.\n// 3.\n\n// Consumer dependency:\n// When a switch is still reasonable:`,
      solution: `// Define a Notifier contract with send(message). Implement EmailNotifier, SmsNotifier, and PushNotifier. Inject a Notifier into the consumer, which calls send without checking provider type. A small closed mapping with trivial behavior may remain a simple switch; avoid abstractions that do not reduce change or complexity.`,
      hints: ['Move variation behind a stable operation.', 'State the costs of extra types and indirection.'],
    },
  },
  {
    slug: 'solid-principles-and-clean-design',
    title: 'SOLID Principles and Maintainable Design',
    category: 'Design Principles',
    description: 'Apply SOLID as practical design heuristics and recognize when abstractions add more cost than value.',
    difficulty: 'advanced',
    estimatedTime: 40,
    content: `## SOLID as a set of heuristics

SOLID is a group of object-oriented design principles. They help identify modules that are difficult to change, but they are not rules to apply mechanically.

- **Single Responsibility:** a module should have one coherent reason to change. Group code around a cohesive responsibility, not an arbitrary line count.
- **Open/Closed:** behavior should be extendable without repeatedly modifying stable core logic. Strategy or plugin boundaries can help when variation is real.
- **Liskov Substitution:** subtypes must preserve the guarantees expected from their base contract.
- **Interface Segregation:** consumers should not depend on methods they do not use; split broad contracts into focused ones.
- **Dependency Inversion:** high-level policy should depend on abstractions rather than low-level implementation details. Dependency injection is one way to supply implementations.

## A worked example

Suppose an \`InvoiceService\` calculates totals, renders PDFs, emails customers, and writes directly to a database. A tax-rule change, PDF change, mail provider change, or storage migration all require editing the same class. Separate cohesive policy from replaceable infrastructure, but keep the invoice flow easy to follow.

An over-correction is a dozen interfaces and factories for a stable, tiny application. Every boundary has a cost: more files, indirection, and contracts to maintain. Introduce a seam when testing, independent change, or multiple implementations justify it.

## Patterns and trade-offs

Strategy encapsulates interchangeable behavior; Factory centralizes object creation when construction varies; Adapter translates one contract to another. Patterns name recurring solutions, not required architecture checklists.

## How to refactor

1. Identify a concrete pain (a change forces unrelated edits, or tests require real infrastructure).
2. Find the invariant and separate policy from mechanism.
3. Introduce the smallest boundary that isolates that change.
4. Test existing behavior, then refactor incrementally.
5. Remove abstraction if it makes the design harder to read without paying for itself.

## Common mistakes

- Treating SOLID terms as a goal instead of a way to reason about change.
- Defining "one responsibility" as exactly one method.
- Adding interfaces for hypothetical future requirements.
- Confusing dependency inversion (a design relationship) with dependency injection (a construction technique).`,
    commonMistakes: ['Applying each SOLID principle without identifying an actual change or test problem.', 'Splitting code into many tiny abstractions that obscure a simple workflow.', 'Thinking dependency inversion and dependency injection mean the same thing.', 'Calling every design pattern an architectural requirement.'],
    keyTakeaways: ['SOLID principles help localize change and clarify contracts.', 'Use the smallest useful abstraction at a real variation or testing boundary.', 'Dependency inversion is a design principle; dependency injection is one implementation technique.', 'Patterns are reusable vocabulary, not mandatory boilerplate.'],
    questions: [
      { question: 'What is the Single Responsibility Principle?', answer: 'A module should have one cohesive responsibility or reason to change. It does not mean one method per class; it means unrelated causes of change should not be coupled in one module.', difficulty: 'beginner' },
      { question: 'How are dependency inversion and dependency injection different?', answer: 'Dependency inversion says high-level policy should depend on abstractions rather than low-level details. Dependency injection is a technique for supplying a dependency from outside, often used to achieve that design.', difficulty: 'advanced' },
    ],
    exercise: {
      title: 'Refactor a tightly coupled report service',
      description: 'A class queries SQL, calculates report totals, formats CSV, and emails the file. Identify responsibilities and suggest the smallest boundaries that make calculation testable and delivery replaceable.',
      starterCode: `// Responsibilities currently combined:\n\n// Pure/business policy to isolate:\n\n// Infrastructure boundary/boundaries:\n\n// What should remain in the coordinating workflow?`,
      solution: `// Extract report calculation into a pure/testable component; keep SQL access behind a repository/query interface and email or file delivery behind a delivery contract. Keep one coordinator that expresses the workflow. Avoid separate abstractions for every trivial helper unless they create a useful seam.`,
      hints: ['Separate business rules from I/O.', 'Do not create more abstractions than the test/change boundary requires.'],
    },
  },
  {
    slug: 'oop-practice-and-design-review',
    title: 'OOP Practice and Design Review',
    category: 'Application and Revision',
    description: 'Bring the four pillars and design principles together in a small domain model and evaluate its trade-offs.',
    difficulty: 'intermediate',
    estimatedTime: 35,
    content: `## A repeatable design process

When turning a requirement into an object model, do not start by naming classes. Start with user-visible behavior, invariants, and state transitions:

1. Write example scenarios and failure cases.
2. Identify state that must remain consistent.
3. Assign each invariant to the smallest clear owner.
4. Define operations that express intent.
5. Introduce interfaces only where behavior varies or needs an independent test boundary.

## Example: a library checkout

A \`BookCopy\` has a physical identity and availability. A \`Loan\` records which member borrowed which copy and when it is due. A \`LoanService\` coordinates creating and returning loans. A repository persists state; a clock abstraction can make due-date tests deterministic.

Avoid putting all policies into \`BookCopy\` or making it responsible for its own SQL persistence. Conversely, do not create a sprawling domain framework for a tiny application with no meaningful rules.

## Pillars in the example

- **Encapsulation:** a copy's availability changes through checkout/return operations.
- **Abstraction:** persistence can be represented by a repository contract.
- **Inheritance:** may be unnecessary; different media can be composed with policy instead of forced into a deep hierarchy.
- **Polymorphism:** alternative fine or notification policies can share a contract if behavior actually varies.

## Testing and code review

Test invariants and state transitions, not private implementation details. Use fakes at external boundaries. Review whether each class has a coherent purpose, whether names describe intent, and whether a change requires editing unrelated modules. Check error handling, concurrent updates, and persistence boundaries.

## OOP quick revision

Objects group state and operations; encapsulation protects invariants; abstraction defines a stable contract; inheritance models substitutable subtypes; composition assembles behavior; polymorphism removes caller-specific branching. SOLID offers change-focused heuristics, not a requirement to maximize class count.

## Common mistakes

- Designing class diagrams without concrete scenarios.
- Persisting partially valid domain state.
- Overusing inheritance for categories that change independently.
- Testing only happy paths and ignoring concurrent checkout attempts.`,
    commonMistakes: ['Starting from a class list instead of behavior and invariants.', 'Exposing persistence details through domain APIs unnecessarily.', 'Ignoring concurrent state changes such as two people checking out one copy.', 'Testing implementation structure instead of public behavior.'],
    keyTakeaways: ['Model requirements and invariants before creating classes.', 'Place each state rule with a clear owner and test observable behavior.', 'Use composition and small contracts for independently varying behavior.', 'The best design is the simplest one that remains safe to change.'],
    questions: [
      { question: 'How would you prevent two users from checking out the same book copy?', answer: 'The application should model availability as an invariant and enforce it atomically at the persistence/concurrency boundary, for example with a transaction or conditional update. An in-memory check alone is racy when multiple requests run concurrently.', difficulty: 'advanced' },
      { question: 'How do you decide whether a concept deserves its own class?', answer: 'Look for meaningful identity, state with invariants, cohesive behavior, or a change/test boundary. If a class only forwards calls or scatters a simple operation, a function or simpler structure may be clearer.', difficulty: 'intermediate' },
    ],
    exercise: {
      title: 'Design a checkout workflow',
      description: 'Sketch the objects and operations for a library checkout flow. Include the invariant that a copy cannot have two active loans, explain where persistence belongs, and name one test for a failure case.',
      starterCode: `// Objects and responsibilities:\n\n// Checkout operation:\n\n// Invariant and where enforced:\n\n// Failure-case test:`,
      solution: `// A checkout coordinator/service creates a Loan from a Member and BookCopy; repositories provide persisted records; the domain operation checks eligibility. Enforce one active loan per copy atomically in a transaction/constraint so concurrent requests cannot both succeed. Test that a second checkout fails without creating a second loan.`,
      hints: ['Consider concurrent requests, not only sequential object calls.', 'Test that failed checkout leaves persistent state unchanged.'],
    },
  },
]);
