import type { DSASection, DSATopic } from '@/types/dsa';

type STLChapter = {
  id: string;
  title: string;
  definition: string;
  intuition: string;
  when: string;
  operations: string;
  pitfalls: string[];
  code: string;
  codeExplanation: string;
};

const chapters: STLChapter[] = [
  {
    id: 'stl-basics',
    title: '1. C++ basics, headers, types, and fast I/O',
    definition: 'The C++ Standard Library supplies containers, algorithms, iterators, and numeric helpers. STL usually means the container-and-algorithm part of that library.',
    intuition: 'Containers hold data; iterators describe a range; algorithms operate on that range. This separation lets `sort` work on vectors, arrays, and many other containers.',
    when: 'Use library containers and algorithms for ordinary DSA work. Use a small set of aliases/constants only when they improve clarity; macros are optional contest shorthand, not a requirement.',
    operations: '| Need | Include | Typical names |\n|---|---|---|\n| Dynamic/ordered/hash containers | `<vector>`, `<map>`, `<unordered_map>`, etc. | `vector`, `map`, `unordered_map` |\n| Algorithms | `<algorithm>` | `sort`, `reverse`, `lower_bound` |\n| Numeric helpers | `<numeric>` | `accumulate`, `iota`, `gcd` |\n| Limits/types | `<limits>`, `<climits>`, `<cstdint>` | `numeric_limits`, `LLONG_MAX`, fixed-width integers |\n| Fast console I/O | `<iostream>` | `ios::sync_with_stdio(false); cin.tie(nullptr);` |',
    pitfalls: ['`#include <bits/stdc++.h>` is a GNU compiler convenience, not a standard C++ header; use specific headers for portable code.', 'Prefer `using long long` aliases over `#define int long long`; macros can silently change types and library declarations.', 'Use `long long` for potentially large sums and products; choose the accumulator type explicitly.', 'Do not use `NULL` for modern pointer code; prefer `nullptr`.'],
    code: `#include <algorithm>
#include <iostream>
#include <limits>
#include <numeric>
#include <vector>

using namespace std;
using int64 = long long;
constexpr int MOD = 1'000'000'007;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    vector<int> values = {4, 1, 3};
    sort(values.begin(), values.end());
    int64 total = accumulate(values.begin(), values.end(), 0LL);
    cout << total << '\\n';
}`,
    codeExplanation: '`<algorithm>` provides `sort`; `<numeric>` provides `accumulate`; `<vector>` and `<iostream>` provide the container and console I/O. `0LL` makes the sum accumulate in 64-bit arithmetic. Fast-I/O settings help when input is large.',
  },
  {
    id: 'stl-vector',
    title: '2. vector — dynamic array',
    definition: '`vector<T>` stores elements contiguously in a resizable sequence. It is the default C++ sequence container for most array problems.',
    intuition: 'Indexing is like an array, while capacity can grow when values are appended. Appending is amortized O(1); inserting or erasing near the front shifts later elements.',
    when: 'Use when you need indexing, iteration, sorting, or a resizable collection. For a queue with frequent front removals, use `deque` or `queue` rather than repeatedly erasing `v.begin()`.',
    operations: '| Operation | Typical complexity | Notes |\n|---|---:|---|\n| `v[i]`, `v.at(i)` | O(1) | `at` checks bounds and may throw |\n| `push_back`, `pop_back` | amortized O(1), O(1) | `push_back` may reallocate |\n| `insert`, `erase` in middle | O(n) | Later elements move |\n| `reserve(k)` | O(n) if reallocation | Changes capacity, not size |\n| `resize(k)` | O(k) changes | Changes the number of elements |\n| `sort(begin,end)` | O(n log n) | Requires sortable values/comparator |',
    pitfalls: ['`reserve(k)` does not create k elements; indexing beyond `size()` is invalid.', 'After growth/reallocation, iterators, references, and pointers into the vector may be invalidated.', '`erase` returns the next valid iterator; do not keep using the erased iterator.', 'Use `0LL` with `accumulate` when the sum may exceed `int`.'],
    code: `vector<int> values = {3, 1, 4, 1, 5};
values.reserve(20);             // capacity at least 20; size stays 5
values.push_back(9);            // append
values.insert(values.begin() + 1, 2);
values.erase(values.begin());   // remove first element
sort(values.begin(), values.end());

vector<vector<int>> grid(3, vector<int>(4, 0));
long long sum = accumulate(values.begin(), values.end(), 0LL);`,
    codeExplanation: 'The vector grows as values are appended. `reserve` avoids some reallocations but does not affect its element count. The nested vector creates three rows of four zeroes; `0LL` makes the accumulation wide enough.',
  },
  {
    id: 'stl-array',
    title: '3. array — fixed-size array',
    definition: '`array<T,N>` is a fixed-size container that owns exactly N elements and exposes iterators and container operations.',
    intuition: 'It combines raw-array storage with STL-friendly methods such as `size()`, `begin()`, and `end()`. Its size is part of its type and cannot grow.',
    when: 'Use when the size is known at compile time and should not change, such as a 26-letter frequency table.',
    operations: '`a[i]` and `a.at(i)` access elements in O(1); iterating is O(N); the container itself has no dynamic capacity growth.',
    pitfalls: ['`array<int,5>` always has five slots; `clear` and `push_back` are not available.', 'A default-initialized local `array<int,N>` is not automatically zero-filled; use `{}` when zero initialization is required.', 'The size N must be a compile-time constant.'],
    code: `array<int, 5> scores = {3, 1, 4, 1, 5};
array<int, 26> frequency{};

for (int score : scores) {
    cout << score << ' ';
}
sort(scores.begin(), scores.end());
++frequency['c' - 'a'];`,
    codeExplanation: '`scores` has exactly five elements. The empty braces value-initialize every frequency slot to zero. Iterators allow `sort` to work with `std::array` just as with a vector.',
  },
  {
    id: 'stl-deque',
    title: '4. deque — double-ended queue',
    definition: '`deque<T>` is a sequence container that supports efficient insertion and removal at both its front and back.',
    intuition: 'Think of a line where values can be added or removed from either end. Unlike `vector`, a deque is not one contiguous memory block, but it supports indexed access.',
    when: 'Use for sliding-window deques, push/pop at both ends, or a queue that needs both front and back operations.',
    operations: '`push_front`, `push_back`, `pop_front`, `pop_back`, and indexed access are O(1); middle insertion/erasure is O(n).',
    pitfalls: ['Do not assume deque storage is contiguous or use it where a pointer to one contiguous buffer is required.', 'Check `empty()` before reading `front()` or `back()`.', 'Repeated middle insertion is not constant-time.'],
    code: `deque<int> values = {2, 3, 4};
values.push_front(1);
values.push_back(5);
cout << values.front() << ' ' << values.back() << '\\n';
values.pop_front();
values.pop_back();`,
    codeExplanation: 'The pushes produce `[1,2,3,4,5]`; the front and back reads return 1 and 5. The two pops remove those endpoints.',
  },
  {
    id: 'stl-list',
    title: '5. list — doubly linked list',
    definition: '`list<T>` stores elements in a doubly linked chain rather than contiguous memory.',
    intuition: 'Each node knows its previous and next neighbor. Once you have an iterator to a node, insertion or erasure there does not shift the rest of the list.',
    when: 'Use when stable iterators and frequent insertion/removal at known positions matter. Prefer vector for most DSA because list lookup/indexing is linear and nodes have allocation/cache overhead.',
    operations: '`push_front`/`push_back` and erasure by iterator are O(1); finding a position is O(n); `sort()` is O(n log n) and is a list member function.',
    pitfalls: ['There is no constant-time `list[i]` indexing.', 'Use `list.sort()`; `std::sort` requires random-access iterators and does not work on `list`.', '`unique()` removes only consecutive equivalent values; sort first if all duplicates should be adjacent.', 'Erasing an iterator invalidates that iterator, but normally leaves other iterators valid.'],
    code: `list<int> values = {3, 1, 2, 2};
values.sort();
values.unique();                 // [1, 2, 3]
auto position = next(values.begin());
values.insert(position, 99);     // insert before position
values.remove(99);               // remove every value equal to 99
values.reverse();`,
    codeExplanation: 'The list sorts its own nodes, then `unique` removes the adjacent duplicate 2. `next` advances an iterator once; insertion occurs before that iterator. `remove(value)` removes all matching elements.',
  },
  {
    id: 'stl-stack',
    title: '6. stack — last in, first out',
    definition: '`stack<T>` is a container adapter that exposes only the most recently added element.',
    intuition: 'Like a stack of plates: the last plate added is the first one removed. It fits nested work and reverse-order processing.',
    when: 'Use for balanced parentheses, DFS, undo history, and monotonic-stack algorithms. Use a vector directly if you need to inspect or iterate all stored items.',
    operations: '`push`/`emplace`, `top`, `pop`, `empty`, and `size` are O(1). `pop()` removes the top but does not return it.',
    pitfalls: ['Check `empty()` before `top()` or `pop()`.', '`pop()` has no return value; read `top()` first if needed.', 'A monotonic stack often stores indexes, not values, so the original input can be referenced and distances calculated.'],
    code: `stack<int> pending;
pending.push(10);
pending.push(20);
cout << pending.top() << '\\n'; // 20
pending.pop();                  // removes 20

vector<int> values = {4, 5, 2, 10};
vector<int> nextGreater(values.size(), -1);
stack<int> indexes;
for (int i = 0; i < static_cast<int>(values.size()); ++i) {
    while (!indexes.empty() && values[indexes.top()] < values[i]) {
        nextGreater[indexes.top()] = values[i];
        indexes.pop();
    }
    indexes.push(i);
}`,
    codeExplanation: 'The first stack demonstrates LIFO. In the second example, unresolved indexes stay on the stack; when a larger value appears, it becomes the next greater value for each smaller unresolved item.',
  },
  {
    id: 'stl-queue',
    title: '7. queue — first in, first out',
    definition: '`queue<T>` is a container adapter that adds at the back and removes from the front.',
    intuition: 'Like a service line: the earliest arrival is handled first. This is the ordering rule behind breadth-first search.',
    when: 'Use for BFS, level-order traversal, and first-come-first-served processing.',
    operations: '`push`/`emplace`, `front`, `back`, `pop`, `empty`, and `size` are O(1); `pop()` removes but does not return an item.',
    pitfalls: ['Read `front()` before calling `pop()` if the value is needed.', 'Check `empty()` before reading either end.', 'For BFS, mark a vertex visited when enqueuing it to avoid inserting duplicates.'],
    code: `queue<int> work;
work.push(0);
work.push(1);
while (!work.empty()) {
    int current = work.front();
    work.pop();
    cout << current << '\\n';
}`,
    codeExplanation: '0 is processed before 1 because it entered the queue first. Each loop reads and removes exactly one front item.',
  },
  {
    id: 'stl-priority-queue',
    title: '8. priority_queue — heap',
    definition: '`priority_queue<T>` is a heap adapter that exposes the highest-priority item at `top()`.',
    intuition: 'The container does not keep every value fully sorted; it maintains just enough structure to select the current extreme quickly.',
    when: 'Use for repeatedly selecting the current minimum/maximum, top-K, scheduling, Dijkstra, and k-way merge.',
    operations: '`top` is O(1); `push` and `pop` are O(log n); building from a range is O(n). Default `priority_queue` is a max-heap.',
    pitfalls: ['The default is a max-heap. Use `greater<T>` for a min-heap.', 'Never call `top()` or `pop()` on an empty heap.', 'For a custom comparator, `comp(a,b)` means a has lower priority than b; reason through the item that should appear at `top()`.', 'A heap is not globally sorted and does not efficiently support arbitrary lookup/removal.'],
    code: `priority_queue<int> largestFirst;
largestFirst.push(3);
largestFirst.push(1);
largestFirst.push(4);
cout << largestFirst.top() << '\\n'; // 4

priority_queue<int, vector<int>, greater<int>> smallestFirst;
smallestFirst.push(3);
smallestFirst.push(1);
smallestFirst.push(4);
cout << smallestFirst.top() << '\\n'; // 1

using Item = pair<int, int>; // {distance, node}
priority_queue<Item, vector<Item>, greater<Item>> frontier;`,
    codeExplanation: 'The first heap exposes the largest item; the `greater<int>` comparator reverses the order for a min-heap. The pair heap orders lexicographically, first by distance, then by node id.',
  },
  {
    id: 'stl-set-multiset',
    title: '9. set and multiset — sorted values',
    definition: '`set<T>` stores unique values in sorted order; `multiset<T>` stores sorted values and allows duplicates.',
    intuition: 'These are ordered search trees, so they preserve order and can answer “first value at least x” queries without scanning all elements.',
    when: 'Use when sorted iteration, predecessor/successor, range bounds, or ordered duplicate values are needed.',
    operations: 'Insert/find/erase by key and `lower_bound`/`upper_bound` are O(log n). `multiset::erase(key)` removes all copies; erase by iterator removes one.',
    pitfalls: ['`lower_bound(x)` means first value >= x; `upper_bound(x)` means first value > x.', 'Check a bound iterator against `end()` before dereferencing.', 'For one duplicate removal from a multiset, use `erase(ms.find(x))`, not `erase(x)`.', 'Iterators are bidirectional, not random-access; subtracting two set iterators is invalid.'],
    code: `set<int> uniqueValues = {3, 1, 3, 2};
auto firstAtLeastTwo = uniqueValues.lower_bound(2); // 2

multiset<int> values = {2, 2, 3};
values.erase(values.find(2)); // remove one 2
cout << values.count(2) << '\\n'; // 1

auto afterThree = values.upper_bound(3);`,
    codeExplanation: 'The set removes duplicate 3 automatically and keeps values sorted. The multiset retains both 2s; erasing its found iterator removes only one instance.',
  },
  {
    id: 'stl-unordered-set',
    title: '10. unordered_set — hash set',
    definition: '`unordered_set<T>` stores unique keys in hash buckets and does not promise an iteration order.',
    intuition: 'Hashing maps a key to a bucket so membership checks usually avoid walking a sorted tree.',
    when: 'Use for fast average membership or deduplication when sorted order is unnecessary.',
    operations: 'Insert/find/erase are average O(1) and worst-case O(n); `reserve` can reduce rehashing when an approximate size is known.',
    pitfalls: ['Iteration order is unspecified and can change after rehash.', 'Worst-case complexity is not guaranteed O(1).', 'Keys must be hashable and equality-comparable.', 'Do not mutate a key in a way that changes its hash while it is in the set.'],
    code: `unordered_set<int> seen;
seen.reserve(1000);
seen.insert(7);
if (seen.find(7) != seen.end()) {
    cout << "already seen\\n";
}
seen.erase(7);`,
    codeExplanation: '`reserve` prepares buckets for an expected input size. The `find` check uses the C++17-compatible pattern of comparing the iterator with `end()`.',
  },
  {
    id: 'stl-map-multimap',
    title: '11. map and multimap — sorted key/value data',
    definition: '`map<K,V>` stores one value per sorted key; `multimap<K,V>` stores sorted key/value entries and permits repeated keys.',
    intuition: 'The key order supports ordered traversal and logarithmic range searches. Map is useful when the relationship is one value per key; multimap preserves multiple entries under one key.',
    when: 'Use `map` for ordered frequencies or lookup by key; `multimap` for multiple records per key with sorted key traversal.',
    operations: 'Search/insert/erase and bounds are O(log n). `operator[]` on map inserts a missing key with a default value; `at` throws if absent.',
    pitfalls: ['Reading `m[key]` can silently insert a new key; use `find`, `contains`, or `at` when querying.', 'A `map` cannot retain multiple values for the same key.', 'Use `equal_range(key)` or `lower_bound`/`upper_bound` to visit all multimap entries with a key.'],
    code: `map<string, int> frequency;
frequency["apple"]++;
frequency["banana"] = 2;
if (frequency.find("pear") == frequency.end()) {
    cout << "pear is absent\\n";
}

multimap<int, string> namesByScore;
namesByScore.emplace(10, "Ari");
namesByScore.emplace(10, "Bo");
auto [first, last] = namesByScore.equal_range(10);
for (auto it = first; it != last; ++it) {
    cout << it->second << '\\n';
}`,
    codeExplanation: 'The map stores one count for each fruit name, with keys visited in sorted order. The multimap stores both names under score 10, and `equal_range` returns the half-open iterator range containing them.',
  },
  {
    id: 'stl-unordered-map',
    title: '12. unordered_map — hash map',
    definition: '`unordered_map<K,V>` maps unique keys to values using hashing and does not keep keys sorted.',
    intuition: 'It is a dictionary: given a key, retrieve or update its associated value. Frequency counting is a common DSA use.',
    when: 'Use when average O(1) lookup/update is useful and output does not require sorted keys.',
    operations: 'Find/insert/erase are average O(1), worst-case O(n); `reserve` can reduce rehashes. `operator[]` inserts a missing key.',
    pitfalls: ['Do not depend on iteration order.', 'Use `find`/`contains` to test membership without inserting.', 'Rehashing invalidates iterators; avoid holding an iterator across insertions that may rehash.', 'Custom key types need both a hash function and equality operation.'],
    code: `vector<int> values = {1, 2, 2, 3, 3, 3};
unordered_map<int, int> frequency;
frequency.reserve(values.size());
for (int value : values) {
    ++frequency[value];
}
auto found = frequency.find(2);
if (found != frequency.end()) {
    cout << found->second << '\\n'; // 2
}`,
    codeExplanation: 'Each value increments its own count. Looking up 2 returns an iterator to its entry; checking against `end()` distinguishes a missing key.',
  },
  {
    id: 'stl-pair-tuple',
    title: '13. pair and tuple — compound values',
    definition: '`pair<A,B>` holds two values; `tuple<T...>` holds a fixed number of values that may have different types.',
    intuition: 'Bundle values that belong together, such as `{distance,node}` in Dijkstra or `{row,column}` for a grid coordinate.',
    when: 'Use pair for simple two-field records; use a named struct when the fields need meaningful names; use tuple for short temporary multi-value returns.',
    operations: 'Pairs/tuples can be constructed and compared lexicographically. Access pair with `.first`/`.second`; tuple with `get<I>`; C++17 structured bindings unpack either.',
    pitfalls: ['Lexicographic ordering may differ from the problem’s desired custom ordering.', 'Prefer a named struct when fields like `first` and `second` become hard to understand.', 'Structured bindings copy by default with `auto`; use `auto&` when modifying the original.'],
    code: `pair<int, int> coordinate = {2, 5};
auto [row, column] = coordinate;

tuple<int, string, double> record = {7, "Ada", 3.5};
auto [id, name, score] = record;

vector<pair<int, int>> points = {{3, 1}, {1, 2}, {2, 3}};
sort(points.begin(), points.end()); // first, then second`,
    codeExplanation: 'Structured bindings give meaningful local names to tuple fields. Pair sorting is lexicographic: first compare `.first`, then `.second` if the first values tie.',
  },
  {
    id: 'stl-string',
    title: '14. string — text as a sequence',
    definition: '`std::string` is a resizable sequence of `char` values with search, substring, append, and comparison operations.',
    intuition: 'For ASCII-style interview problems, a string can be scanned much like a vector of characters. A C++ `char` is a byte, not necessarily a whole Unicode character.',
    when: 'Use for token/text tasks. Use `string_view` for non-owning read-only slices when lifetime is safe; use a Unicode-aware library if user-perceived characters are required.',
    operations: '`size`/indexing are O(1); append is amortized O(1); `find` is linear in typical use; middle insert/erase shifts characters; `substr` creates a copy.',
    pitfalls: ['`find` returns `string::npos` when absent; do not cast it before checking.', 'Pass an unsigned-char value to `<cctype>` functions such as `tolower` to avoid undefined behavior on negative char values.', 'Repeated `result = result + piece` may copy repeatedly; prefer `+=` or `append`.', 'Empty strings have no valid `front()`/`back()`.'],
    code: `string text = "hello world";
size_t position = text.find("world");
if (position != string::npos) {
    string word = text.substr(position, 5);
    cout << word << '\\n';
}
text.replace(position, 5, "C++");
text += "!";

string number = to_string(42);
int parsed = stoi(number);`,
    codeExplanation: '`find` returns the start index or `npos`. `substr(start,length)` copies that part; `replace` swaps the matched section; `to_string` and `stoi` convert between common numeric and text forms.',
  },
  {
    id: 'stl-algorithms',
    title: '15. STL algorithms and iterator patterns',
    definition: 'STL algorithms are reusable functions that operate on iterator ranges, conventionally `[first,last)`.',
    intuition: 'A half-open range includes `first` but excludes `last`; `begin()` and `end()` therefore describe the whole container without special handling for the final index.',
    when: 'Use standard algorithms for sorting, searching, counting, transformation, aggregation, and range copying. Check iterator requirements and whether input must already be sorted.',
    operations: '| Algorithm | Common complexity | Important condition |\n|---|---:|---|\n| `sort` | O(n log n) | Random-access range |\n| `reverse` | O(n) | Bidirectional range |\n| `find`, `count`, `count_if` | O(n) | Linear scan |\n| `lower_bound`, `upper_bound` | O(log n) comparisons | Range sorted by matching order |\n| `min_element`, `max_element` | O(n) | Range must be nonempty to dereference result |\n| `accumulate` | O(n) | Initial value controls accumulator type |\n| `nth_element` | average O(n) | Places order statistic; not fully sorted |',
    pitfalls: ['`lower_bound` is first element >= target; `upper_bound` is first > target. Both require a sorted range.', '`accumulate(begin,end,0)` accumulates as int; use `0LL` for a wide sum.', '`remove` does not shrink a vector. Use the erase-remove idiom.', '`unique` only removes adjacent duplicates; sort first if duplicates are scattered.', 'Comparator must define a strict weak ordering; do not write `a <= b`.'],
    code: `vector<int> values = {5, 1, 3, 3, 2};
sort(values.begin(), values.end());
auto firstThree = lower_bound(values.begin(), values.end(), 3);
auto afterThree = upper_bound(values.begin(), values.end(), 3);
int countOfThree = static_cast<int>(afterThree - firstThree);

values.erase(remove(values.begin(), values.end(), 2), values.end());
values.erase(unique(values.begin(), values.end()), values.end());
long long sum = accumulate(values.begin(), values.end(), 0LL);`,
    codeExplanation: 'After sorting, the two bounds enclose all values equal to 3, so their iterator distance is the count. `remove` moves retained values to the front and returns a new logical end; `erase` actually shrinks the vector. `unique` compacts adjacent duplicates.',
  },
  {
    id: 'stl-bit-manipulation',
    title: '16. Bit manipulation utilities',
    definition: 'Bit manipulation uses integer operators to combine, test, set, clear, or toggle binary flags.',
    intuition: 'Each bit is a boolean slot. AND tests selected bits, OR sets bits, XOR toggles bits, and a mask isolates positions.',
    when: 'Use for bit flags, parity/single-number patterns, subset masks for small n, and fixed-width low-level tasks.',
    operations: '`x | mask` sets bits; `x & mask` tests/keeps bits; `x ^ mask` toggles; `x & (x-1)` clears the lowest set bit; `std::popcount` (C++20) counts set bits.',
    pitfalls: ['Use unsigned types for bitwise reasoning where signed shifts could be problematic.', 'Never shift by a negative amount or by at least the type width.', '`__builtin_ctz(0)` and related compiler builtins are undefined; guard zero first.', '`1 << bit` may overflow a signed int for high bits; use `1u` or a suitably wide unsigned literal.'],
    code: `unsigned value = 12u; // binary 1100
unsigned bit = 2u;
unsigned setBit = value | (1u << bit);
unsigned clearBit = value & ~(1u << bit);
unsigned toggleBit = value ^ (1u << bit);
bool isSet = (value & (1u << bit)) != 0;
unsigned lowestSetBit = value & (~value + 1u);
unsigned withoutLowestSetBit = value & (value - 1u);`,
    codeExplanation: 'Bit positions count from zero at the least-significant bit. The mask `1u << bit` selects one position. OR, AND with complement, and XOR set, clear, and toggle that position.',
  },
  {
    id: 'stl-math-utilities',
    title: '17. Math utilities — gcd, lcm, powers, and primes',
    definition: 'The standard library and a few short patterns cover common integer math: greatest common divisor, least common multiple, modular powers, and prime sieving.',
    intuition: 'Prefer proven library helpers for basic operations; use algorithms such as binary exponentiation and the Sieve of Eratosthenes when many repeated operations justify preprocessing.',
    when: '`std::gcd` is available in `<numeric>` from C++17; use binary exponentiation for modular powers and a sieve for many primality queries up to a fixed bound.',
    operations: '`gcd(a,b)` takes O(log min(a,b)); binary exponentiation takes O(log exponent); a sieve to N takes O(N log log N) time and O(N) space.',
    pitfalls: ['`std::lcm` can overflow its result type; widen operands and verify bounds.', 'For modular multiplication, the product may overflow before `% mod`; use a wide type or a safe multiplication method.', 'The sieve must handle N < 2 before writing `prime[0]` or `prime[1]`.', 'Floating-point `pow` is not an exact integer-power substitute.'],
    code: `#include <numeric>

long long gcdValue = gcd(48LL, 18LL); // 6
long long lcmValue = (48LL / gcdValue) * 18; // divide before multiply

long long modPower(long long base, long long exponent, long long mod) {
    long long result = 1 % mod;
    base %= mod;
    while (exponent > 0) {
        if (exponent & 1LL) result = result * base % mod;
        base = base * base % mod;
        exponent >>= 1;
    }
    return result;
}`,
    codeExplanation: 'Euclid’s algorithm is provided by `gcd`. Dividing by the gcd before multiplying reduces overflow risk for LCM. Binary exponentiation uses the exponent’s bits: multiply on set bits, square the base, then shift right.',
  },
];

function createLesson(chapter: STLChapter): DSATopic {
  return {
    id: chapter.id,
    slug: chapter.id,
    title: chapter.title,
    type: 'lesson',
    difficulty: 'easy',
    introduction: chapter.definition,
    theory: [
      '## Intuition',
      chapter.intuition,
      '',
      '## When to use it',
      chapter.when,
      '',
      '## Operations and complexity',
      chapter.operations,
      '',
      '## Common mistakes',
      ...chapter.pitfalls.map((mistake) => `- ${mistake}`),
      '',
      '## C++17 example',
      '```cpp',
      chapter.code,
      '```',
      '',
      '## How to read the example',
      chapter.codeExplanation,
    ].join('\n'),
    codeExamples: [{
      title: `${chapter.title} — practice snippet`,
      language: 'cpp',
      code: chapter.code,
      explanation: chapter.codeExplanation,
    }],
    commonMistakes: chapter.pitfalls,
    revisionNotes: [chapter.definition, chapter.when],
    keyTakeaways: [chapter.operations],
  };
}

export const stlSection: DSASection = {
  id: 'stl',
  slug: 'stl',
  title: 'C++ Standard Template Library (STL)',
  description: 'Learn the C++ containers, algorithms, and utilities used throughout the DSA track.',
  icon: '📦',
  color: 'from-orange-500 to-amber-500',
  subsections: [
    {
      id: 'stl-foundations',
      title: 'Getting started',
      topics: chapters.slice(0, 1).map(createLesson),
    },
    {
      id: 'stl-sequence-containers',
      title: 'Sequence containers',
      topics: chapters.slice(1, 6).map(createLesson),
    },
    {
      id: 'stl-container-adapters',
      title: 'Container adapters',
      topics: chapters.slice(6, 8).map(createLesson),
    },
    {
      id: 'stl-associative-containers',
      title: 'Ordered and hash containers',
      topics: chapters.slice(8, 12).map(createLesson),
    },
    {
      id: 'stl-utilities-algorithms',
      title: 'Utilities and algorithms',
      topics: chapters.slice(12, 15).map(createLesson),
    },
    {
      id: 'stl-low-level-utilities',
      title: 'Bits and math',
      topics: chapters.slice(15).map(createLesson),
    },
  ],
};
