import type { DSASection, DSATopic } from '@/types/dsa';

export const mathsSection: DSASection = {
  id: 'basic-maths',
  slug: 'basic-maths',
  title: 'Math, Number Theory & Combinatorics',
  description: 'Number manipulation, divisibility, prime sieves, modular arithmetic, exponentiation, and counting techniques.',
  icon: '🔢',
  color: 'from-yellow-400 to-orange-500',
  topics: [
    {
      id: 'basic-maths-theory',
      slug: 'basic-maths-theory',
      title: 'Basic Maths for DSA — Theory (Read This First)',
      type: 'lesson',
      difficulty: 'easy',
      introduction: `Almost every "maths" DSA problem (digit extraction, GCD, primality, divisors, Armstrong/palindrome numbers) boils down to two operations you will use over and over: **isolating the last digit of a number** with \`% 10\`, and **removing the last digit** with \`/ 10\`. Why it exists as its own topic: these two operations, chained in a loop, let you process a number digit-by-digit without ever converting it to a string — which is faster and is what interviewers expect. Real-world usage: checksum validation (credit card Luhn algorithm), hashing, cryptography (GCD/modular arithmetic in RSA), and any problem involving number theory.`,
      theory: `**The modulo/divide loop — the single most reused pattern in this section:**\n\`\`\`cpp\nint n = 1234;\nwhile (n > 0) {\n    int lastDigit = n % 10;   // % (modulo) gives the REMAINDER after division — for a base-10 number, that remainder is always its last digit\n    n = n / 10;               // integer division DISCARDS the last digit (1234 / 10 == 123, not 123.4)\n    // do something with lastDigit\n}\n\`\`\`\n- \`%\` (modulo) — returns the remainder of a division. \`17 % 5 == 2\` because \`17 = 3*5 + 2\`. For extracting digits, \`n % 10\` always isolates the ones-place digit because 10 is the base we count in.\n- \`/\` (integer division) — when both operands are \`int\`, C++ truncates toward zero and drops any fractional part. \`1234 / 10 == 123\`.\n- The loop terminates when \`n\` becomes \`0\`, meaning every digit has been peeled off.\n\n**GCD (Greatest Common Divisor) — Euclidean algorithm:**\n\`\`\`cpp\nint gcd(int a, int b) {\n    while (b != 0) {\n        int temp = b;\n        b = a % b;   // key insight: gcd(a,b) == gcd(b, a % b)\n        a = temp;\n    }\n    return a;\n}\n\`\`\`\nWhy this works: any common divisor of \`a\` and \`b\` also divides \`a % b\`, so the pair \`(a, b)\` and \`(b, a % b)\` always share the same GCD, but the numbers shrink fast (roughly halving every two steps), giving **O(log(min(a,b)))** time — far better than checking every number up to \`min(a,b)\`.\n\n**Primality check:**\n\`\`\`cpp\nbool isPrime(int n) {\n    if (n < 2) return false;\n    for (int i = 2; i * i <= n; i++) {   // only need to check up to sqrt(n)\n        if (n % i == 0) return false;\n    }\n    return true;\n}\n\`\`\`\nWhy only up to \`sqrt(n)\`? If \`n = a * b\` with \`a <= b\`, then \`a\` cannot be bigger than \`sqrt(n)\` (otherwise \`a*b\` would exceed \`n\`). So if no divisor exists up to \`sqrt(n)\`, none exists at all. This turns an O(n) check into **O(sqrt(n))**.\n\n      **Finding all divisors:** loop \`i\` from 1 to \`sqrt(n)\`; whenever \`n % i == 0\`, both \`i\` and \`n/i\` are divisors — this halves the work compared to checking every number up to \`n\`.

      **Sieve and factorization:** When many primality queries share a bound, use the Sieve of Eratosthenes: mark multiples of each prime starting at its square, for \`O(n log log n)\` preprocessing. For repeated factorization queries, precompute each number's smallest prime factor (SPF), then repeatedly divide by \`SPF[x]\`.

      **Modular arithmetic and fast power:** In problems with huge answers, compute residues modulo \`m\`; reduce after multiplication to prevent overflow. Binary exponentiation computes \`a^e mod m\` by squaring the base and processing exponent bits in \`O(log e)\`. For a negative exponent in real arithmetic, use the reciprocal; modular inverses require \`gcd(a,m)=1\`.

      **Counting and combinatorics:** A permutation orders selected items; a combination selects them without order. \`nCr = n!/(r!(n-r)!)\`, but use multiplicative cancellation or modular inverses for large/modular calculations rather than constructing huge factorials. The pigeonhole principle guarantees a repeated category when more objects than categories are placed into categories. For digit problems, distinguish positional notation (for example, Excel columns use base 26 with digits 1..26) from ordinary base conversion (digits 0..25).`,
      codeExamples: [
        { title: 'Simple: count digits', language: 'cpp', code: `int countDigits(int n) {\n    int count = 0;\n    while (n > 0) {\n        n = n / 10;\n        count++;\n    }\n    return count;\n}`, explanation: 'Peel off one digit per loop iteration using / 10; count how many peels it takes to reach 0.' },
        { title: 'Practical: reverse a number', language: 'cpp', code: `int reverseNumber(int n) {\n    int reversed = 0;\n    while (n > 0) {\n        int lastDigit = n % 10;\n        reversed = reversed * 10 + lastDigit;   // shift existing digits left, append the new one\n        n = n / 10;\n    }\n    return reversed;\n}`, explanation: 'reversed*10 shifts all previously placed digits one position to the left, making room to append lastDigit at the ones place.', dryRun: 'n=123 -> extract 3, reversed=3, n=12 -> extract 2, reversed=32, n=1 -> extract 1, reversed=321, n=0 -> stop.' },
        { title: 'Industry-style: Luhn checksum digit-sum idea', language: 'cpp', code: `// Credit-card validation (Luhn algorithm) reuses the exact same digit-extraction loop\nbool luhnCheck(long long number) {\n    int sum = 0; bool doubleDigit = false;\n    while (number > 0) {\n        int digit = number % 10;\n        if (doubleDigit) { digit *= 2; if (digit > 9) digit -= 9; }\n        sum += digit;\n        doubleDigit = !doubleDigit;\n        number /= 10;\n    }\n    return sum % 10 == 0;\n}`, explanation: 'Real payment systems validate card numbers with exactly this % 10 / 10 digit loop, just with extra arithmetic per digit.' },
      ],
      commonMistakes: [
        'Using n % 10 on a negative number and forgetting C++ modulo can return a negative remainder (e.g. -7 % 3 == -1, not 2 like in Python) — take abs(n) first if sign matters.',
        'Checking primality by looping all the way to n instead of sqrt(n) — technically correct but far slower than necessary.',
        'Off-by-one in the divisor loop: use i * i <= n, not i <= n, and remember to check i*i for overflow on large n (use long long).',
        'Forgetting that 0 and 1 are not prime — always special-case n < 2.',
      ],
      revisionNotes: [
        '% 10 extracts the last digit; / 10 removes it. Loop until n == 0.',
        'GCD(a,b) = GCD(b, a % b) — Euclidean algorithm, O(log(min(a,b))).',
        'Primality / divisor search only needs to go up to sqrt(n).',
        'Watch for integer overflow — use long long for anything that might exceed ~2.1 billion.',
      ],
      interviewQuestions: [
        { question: 'Why do we only check divisibility up to sqrt(n) for primality testing?', answer: 'If n has a factor larger than sqrt(n), it must pair with a factor smaller than sqrt(n) (since their product is n). So if no factor exists up to sqrt(n), none exists anywhere, making sqrt(n) a safe and complete cutoff — reducing the check from O(n) to O(sqrt(n)).', difficulty: 'easy' },
        { question: 'Why does the Euclidean GCD algorithm terminate, and how fast is it?', answer: 'Each step replaces (a,b) with (b, a % b), and a % b is always strictly smaller than b, so the pair shrinks every iteration until b reaches 0. It provably takes O(log(min(a,b))) steps because the smaller number shrinks by at least half every two iterations (a Fibonacci-related bound).', difficulty: 'medium' },
      ],
      keyTakeaways: ['% and / together let you process any number digit-by-digit without strings.', 'sqrt(n) is the recurring bound for primality/divisor problems — memorize why.'],
    },
    {
      id: 'count-digits',
      slug: 'count-digits',
      title: 'Count All Digits of a Number',
      type: 'problem',
      difficulty: 'easy',
      pattern: 'Number Manipulation',
      conceptsRequired: ['While loop', 'Integer division', 'Modulo'],
      problemStatement: 'Given an integer N, count the number of digits in N.',
      examples: [
        { input: 'N = 12345', output: '5', explanation: '12345 has 5 digits.' },
        { input: 'N = 0', output: '1', explanation: '0 has 1 digit.' },
        { input: 'N = 100', output: '3' },
      ],
      constraints: ['N >= 0', 'N <= 10^18'],
      approaches: [
        {
          name: 'Brute Force',
          intuition: 'Convert to string and count length.',
          steps: ['Convert N to string', 'Return string length'],
          complexity: { time: 'O(log N)', space: 'O(log N)' },
          code: `int countDigits(long long n) {\n    if (n == 0) return 1;\n    return to_string(n).length();\n}`,
        },
        {
          name: 'Optimal — Digit extraction loop',
          intuition: 'Divide by 10 repeatedly until N becomes 0. Count iterations.',
          steps: ['Handle edge case: n == 0 → return 1', 'While n > 0: increment count, divide n by 10', 'Return count'],
          complexity: { time: 'O(log N)', space: 'O(1)' },
          code: `int countDigits(long long n) {\n    if (n == 0) return 1;\n    int count = 0;\n    while (n > 0) {\n        count++;\n        n /= 10;\n    }\n    return count;\n}`,
          dryRun: 'n=12345: 12345→1234 (1), 1234→123 (2), 123→12 (3), 12→1 (4), 1→0 (5). Return 5.',
        },
        {
          name: 'Mathematical — log₁₀',
          intuition: 'Number of digits = floor(log₁₀(N)) + 1',
          steps: ['Use floor(log10(n)) + 1'],
          complexity: { time: 'O(1)', space: 'O(1)' },
          code: `int countDigits(long long n) {\n    if (n == 0) return 1;\n    return (int)log10(n) + 1;\n}`,
        },
      ],
      hints: [
        'n % 10 gives the last digit. n / 10 removes the last digit.',
        'Keep dividing by 10 until n becomes 0. Count the iterations.',
        'Edge case: n = 0 should return 1.',
      ],
      solution: `int countDigits(long long n) {\n    if (n == 0) return 1;\n    int count = 0;\n    while (n > 0) { count++; n /= 10; }\n    return count;\n}`,
      keyTakeaways: ['while (n > 0) { n /= 10; } is the fundamental digit-processing loop.'],
    },
    {
      id: 'reverse-number',
      slug: 'reverse-number',
      title: 'Reverse a Number',
      type: 'problem',
      difficulty: 'easy',
      pattern: 'Number Manipulation',
      conceptsRequired: ['While loop', 'Modulo', 'Integer division'],
      problemStatement: 'Given an integer N, return the reverse of N. If N is negative, reverse the digits and keep the negative sign.',
      examples: [
        { input: 'N = 12345', output: '54321' },
        { input: 'N = 100', output: '1', explanation: 'Leading zeros are dropped.' },
        { input: 'N = -123', output: '-321' },
      ],
      approaches: [
        {
          name: 'Digit extraction',
          intuition: 'Extract last digit with %10, add to reversed number after shifting left (*10), remove last digit with /10.',
          steps: ['Handle negative: work with abs(n)', 'While n > 0: extract last digit (n%10), add to rev (rev=rev*10+digit), remove digit (n/10)', 'Restore sign'],
          complexity: { time: 'O(log N)', space: 'O(1)' },
          code: `long long reverseNumber(long long n) {\n    bool neg = (n < 0);\n    n = abs(n);\n    long long rev = 0;\n    while (n > 0) {\n        int digit = n % 10;\n        rev = rev * 10 + digit;\n        n /= 10;\n    }\n    return neg ? -rev : rev;\n}`,
          dryRun: 'n=123: rev=0. digit=3, rev=3, n=12. digit=2, rev=32, n=1. digit=1, rev=321, n=0. Return 321.',
        },
      ],
      hints: [
        'Last digit = n % 10. Remove last digit = n / 10.',
        'Build reversed number: rev = rev * 10 + last_digit',
        'Handle overflow: if reversed > INT_MAX, return 0 (LeetCode constraint).',
      ],
      solution: `long long reverseNumber(long long n) {\n    bool neg = (n < 0); n = abs(n);\n    long long rev = 0;\n    while (n > 0) {\n        rev = rev * 10 + n % 10;\n        n /= 10;\n    }\n    return neg ? -rev : rev;\n}`,
      leetcodeUrl: 'https://leetcode.com/problems/reverse-integer/',
      keyTakeaways: ['rev = rev*10 + digit — the fundamental pattern for building a number from digits.'],
    },
    {
      id: 'palindrome-number',
      slug: 'palindrome-number',
      title: 'Palindrome Number',
      type: 'problem',
      difficulty: 'easy',
      pattern: 'Number Manipulation',
      conceptsRequired: ['Reverse number', 'Modulo'],
      problemStatement: 'Given an integer N, return true if it is a palindrome, false otherwise. A number is a palindrome if it reads the same forwards and backwards.',
      examples: [
        { input: 'N = 121', output: 'true' },
        { input: 'N = -121', output: 'false', explanation: 'Negative numbers are not palindromes.' },
        { input: 'N = 1221', output: 'true' },
      ],
      approaches: [
        {
          name: 'Reverse and compare',
          intuition: 'Reverse the number and check if it equals the original.',
          steps: ['Negative numbers → false', 'Compute reversed number', 'Compare reversed with original'],
          complexity: { time: 'O(log N)', space: 'O(1)' },
          code: `bool isPalindrome(int n) {\n    if (n < 0) return false;\n    long long orig = n, rev = 0;\n    while (n > 0) {\n        rev = rev * 10 + n % 10;\n        n /= 10;\n    }\n    return orig == rev;\n}`,
        },
      ],
      hints: [
        'A negative number cannot be a palindrome.',
        'Reverse the number using the digit extraction technique.',
        'Compare the reversed number with the original.',
      ],
      solution: `bool isPalindrome(int n) {\n    if (n < 0) return false;\n    long long orig = n, rev = 0, temp = n;\n    while (temp > 0) { rev = rev * 10 + temp % 10; temp /= 10; }\n    return orig == rev;\n}`,
      leetcodeUrl: 'https://leetcode.com/problems/palindrome-number/',
      keyTakeaways: ['Combine reverse number technique with equality check.'],
    },
    {
      id: 'gcd-two-numbers',
      slug: 'gcd-two-numbers',
      title: 'GCD of Two Numbers',
      type: 'problem',
      difficulty: 'easy',
      pattern: 'Mathematical Algorithm',
      conceptsRequired: ['Euclidean algorithm', 'Modulo'],
      problemStatement: 'Find the Greatest Common Divisor (GCD) of two positive integers a and b.',
      examples: [
        { input: 'a=12, b=8', output: '4', explanation: 'GCD(12,8) = GCD(8,4) = GCD(4,0) = 4.' },
        { input: 'a=100, b=75', output: '25' },
      ],
      theory: `The **Euclidean Algorithm** is one of the oldest and most elegant algorithms:\n\nGCD(a, b) = GCD(b, a % b) until b = 0.\n\n**Why it works:** GCD(a, b) = GCD(b, a mod b). Any divisor of a and b also divides a mod b.\n\n**Time complexity:** O(log(min(a,b))) — extremely fast.\n\n**LCM:** LCM(a, b) = a × b / GCD(a, b)\nUse (long long)a / gcd(a,b) * b to avoid overflow.`,
      approaches: [
        {
          name: 'Brute Force',
          intuition: 'Check all numbers from 1 to min(a,b) for divisibility.',
          steps: ['Iterate from 1 to min(a,b)', 'Track largest number that divides both'],
          complexity: { time: 'O(min(a,b))', space: 'O(1)' },
          code: `int gcd(int a, int b) {\n    int ans = 1;\n    for (int i = 1; i <= min(a, b); i++) {\n        if (a % i == 0 && b % i == 0) ans = i;\n    }\n    return ans;\n}`,
        },
        {
          name: 'Euclidean Algorithm',
          intuition: 'GCD(a, b) = GCD(b, a%b). Each step reduces the problem significantly.',
          steps: ['While b ≠ 0: a = b, b = a%b', 'Return a'],
          complexity: { time: 'O(log(min(a,b)))', space: 'O(1)' },
          code: `int gcd(int a, int b) {\n    while (b != 0) {\n        int temp = b;\n        b = a % b;\n        a = temp;\n    }\n    return a;\n}\n\n// Recursive version (elegant)\nint gcd(int a, int b) {\n    return b == 0 ? a : gcd(b, a % b);\n}\n\n// C++17 has built-in: __gcd(a, b) or gcd(a, b) from <numeric>`,
          dryRun: 'GCD(48, 18): gcd(18, 48%18=12) → gcd(12, 18%12=6) → gcd(6, 12%6=0) → return 6.',
        },
      ],
      hints: [
        'GCD(a, b) = GCD(b, a%b) — this is the Euclidean algorithm.',
        'Base case: GCD(a, 0) = a.',
        'For LCM: LCM(a,b) = a/GCD(a,b) * b (compute GCD first to avoid overflow).',
      ],
      solution: `int gcd(int a, int b) {\n    return b == 0 ? a : gcd(b, a % b);\n}`,
      keyTakeaways: [
        'Euclidean GCD is O(log n) — always use it over brute force.',
        'LCM(a,b) = a * b / GCD(a,b). Compute as (a/gcd)*b to avoid overflow.',
        'C++17: use std::gcd(a, b) from <numeric>.',
      ],
    },
    {
      id: 'armstrong-number',
      slug: 'armstrong-number',
      title: 'Check if Number is Armstrong',
      type: 'problem',
      difficulty: 'easy',
      pattern: 'Number Manipulation',
      conceptsRequired: ['Digit extraction', 'Power function'],
      problemStatement: 'An Armstrong number (narcissistic number) of n digits is one where the sum of each digit raised to the power n equals the number itself. Example: 153 = 1³ + 5³ + 3³.',
      examples: [
        { input: '153', output: 'true', explanation: '1³+5³+3³ = 1+125+27 = 153.' },
        { input: '9474', output: 'true', explanation: '9⁴+4⁴+7⁴+4⁴ = 6561+256+2401+256 = 9474.' },
        { input: '123', output: 'false' },
      ],
      approaches: [
        {
          name: 'Digit extraction + power',
          intuition: 'Count digits, then check if sum of (each digit ^ count) equals original.',
          steps: ['Count number of digits (n)', 'For each digit d: sum += d^n (use pow() or custom power)', 'Check sum == original'],
          complexity: { time: 'O(log N)', space: 'O(1)' },
          code: `bool isArmstrong(int num) {\n    int n = to_string(num).length(); // digit count\n    int sum = 0, temp = num;\n    while (temp > 0) {\n        int digit = temp % 10;\n        sum += pow(digit, n);  // digit^n\n        temp /= 10;\n    }\n    return sum == num;\n}`,
        },
      ],
      hints: [
        'First, count the number of digits (use log10 or digit loop).',
        'Extract each digit and raise to power = number of digits.',
        'Sum all powered digits and compare with original.',
      ],
      solution: `bool isArmstrong(int num) {\n    int n = to_string(num).length();\n    int sum = 0, temp = num;\n    while (temp > 0) {\n        int d = temp % 10;\n        sum += (int)pow(d, n);\n        temp /= 10;\n    }\n    return sum == num;\n}`,
      keyTakeaways: ['Armstrong = sum of (digit ^ number_of_digits) == number.'],
    },
    {
      id: 'print-all-divisors',
      slug: 'print-all-divisors',
      title: 'Print All Divisors',
      type: 'problem',
      difficulty: 'easy',
      pattern: 'Mathematical',
      conceptsRequired: ['Loops', 'Square root optimization'],
      problemStatement: 'Given a positive integer N, print all its divisors in sorted order.',
      examples: [
        { input: '36', output: '1 2 3 4 6 9 12 18 36', explanation: 'All numbers that divide 36 evenly.' },
        { input: '12', output: '1 2 3 4 6 12' },
      ],
      theory: `**Key insight:** Divisors come in pairs. If i divides n, then n/i also divides n. All pairs have one number ≤ √n and one ≥ √n. So only check up to √n.\n\nExample: Divisors of 36: (1,36), (2,18), (3,12), (4,9), (6,6). Check up to 6=√36.`,
      approaches: [
        {
          name: 'Brute Force O(N)',
          intuition: 'Check all numbers from 1 to N.',
          steps: ['For i from 1 to n: if n%i==0, add i to result'],
          complexity: { time: 'O(N)', space: 'O(number of divisors)' },
          code: `void printDivisors(int n) {\n    for (int i = 1; i <= n; i++) {\n        if (n % i == 0) cout << i << " ";\n    }\n}`,
        },
        {
          name: 'Optimal O(√N)',
          intuition: 'For each i up to √n, if i divides n, both i and n/i are divisors.',
          steps: ['For i from 1 to √n:', 'If n%i==0: add i. If i != n/i: add n/i.', 'Sort the result for sorted output.'],
          complexity: { time: 'O(√N)', space: 'O(number of divisors)' },
          code: `void printDivisors(int n) {\n    vector<int> divisors;\n    for (int i = 1; i * i <= n; i++) {\n        if (n % i == 0) {\n            divisors.push_back(i);\n            if (i != n / i) divisors.push_back(n / i);\n        }\n    }\n    sort(divisors.begin(), divisors.end());\n    for (int d : divisors) cout << d << " ";\n}`,
          dryRun: 'n=36: i=1 → {1,36}. i=2 → {2,18}. i=3 → {3,12}. i=4 → {4,9}. i=6 → {6} (6=36/6). Sort: 1 2 3 4 6 9 12 18 36.',
        },
      ],
      hints: [
        'Check only up to √n — divisors come in pairs (i, n/i).',
        'If i divides n, both i and n/i are divisors.',
        'Sort at the end for sorted output.',
      ],
      solution: `void printDivisors(int n) {\n    vector<int> divs;\n    for (int i = 1; i * i <= n; i++) {\n        if (n % i == 0) {\n            divs.push_back(i);\n            if (i != n / i) divs.push_back(n / i);\n        }\n    }\n    sort(divs.begin(), divs.end());\n    for (int d : divs) cout << d << " ";\n}`,
      keyTakeaways: ['Always iterate up to √n for divisor problems. O(√n) vs O(n) makes a huge difference for large inputs.'],
    },
    {
      id: 'check-prime',
      slug: 'check-prime',
      title: 'Check for Prime Number',
      type: 'problem',
      difficulty: 'easy',
      pattern: 'Mathematical',
      conceptsRequired: ['Square root optimization', 'Divisors'],
      problemStatement: 'Given a positive integer N, determine whether it is prime (divisible only by 1 and itself).',
      examples: [
        { input: '7', output: 'true' },
        { input: '12', output: 'false', explanation: '12 = 2×6 = 3×4.' },
        { input: '2', output: 'true', explanation: '2 is the only even prime.' },
        { input: '1', output: 'false', explanation: '1 is not prime by definition.' },
      ],
      theory: `**Why check only up to √n?** If n has a factor > √n, it must also have a corresponding factor < √n. So if we find no factors up to √n, there are none at all.\n\n**Additional optimization:** After checking 2, check only odd numbers (i += 2). All even numbers > 2 are composite.`,
      approaches: [
        {
          name: 'Brute Force O(N)',
          intuition: 'Check all numbers from 2 to N-1.',
          steps: ['For i from 2 to n-1: if n%i==0, not prime'],
          complexity: { time: 'O(N)', space: 'O(1)' },
          code: `bool isPrime(int n) {\n    if (n <= 1) return false;\n    for (int i = 2; i < n; i++) {\n        if (n % i == 0) return false;\n    }\n    return true;\n}`,
        },
        {
          name: 'Optimal O(√N)',
          intuition: 'Only check up to √n since divisors come in pairs.',
          steps: ['Handle n <= 1 (false), n == 2 (true)', 'If n even and n > 2 (false)', 'Check odd i from 3 to √n'],
          complexity: { time: 'O(√N)', space: 'O(1)' },
          code: `bool isPrime(int n) {\n    if (n <= 1) return false;\n    if (n == 2) return true;\n    if (n % 2 == 0) return false;       // even, not 2\n    for (int i = 3; i * i <= n; i += 2) { // odd only\n        if (n % i == 0) return false;\n    }\n    return true;\n}`,
          dryRun: 'n=29: not even. i=3: 29%3≠0. i=5: 29%5≠0. i=7: 7²=49>29. Stop. Return true.',
        },
      ],
      hints: [
        'No need to check beyond √n — if no factor found by then, n is prime.',
        'Handle edge cases: 1 is not prime, 2 is prime, even numbers > 2 are not prime.',
        'Optimize: check only odd numbers after 2 (i += 2).',
      ],
      solution: `bool isPrime(int n) {\n    if (n <= 1) return false;\n    if (n == 2) return true;\n    if (n % 2 == 0) return false;\n    for (int i = 3; i * i <= n; i += 2) {\n        if (n % i == 0) return false;\n    }\n    return true;\n}`,
      keyTakeaways: [
        'Check only up to √n: O(√n) is much better than O(n) for large primes.',
        '1 is NOT prime. 2 is the only even prime.',
        'After checking 2, only check odd numbers (i += 2).',
      ],
    },
  ],
};

const mathProblem = (
  id: string, title: string, difficulty: DSATopic['difficulty'], statement: string,
  input: string, output: string, idea: string, steps: string[], time: string, space: string, code: string,
  problemSlug = id,
  testCode?: string,
  additionalExamples: NonNullable<DSATopic['examples']> = [],
): DSATopic => ({
  id, slug: id, title, type: 'problem', difficulty, pattern: 'Math / Number Theory',
  problemStatement: statement, examples: [{ input, output }, ...additionalExamples],
  approaches: [{ name: 'Mathematical observation', intuition: idea, steps, complexity: { time, space }, code }],
  hints: [idea, ...steps.slice(0, 2)], solution: code, ...(testCode ? { testCode } : {}),
  leetcodeUrl: `https://leetcode.com/problems/${problemSlug}/`, keyTakeaways: [idea],
});

const mathChecklistProblems: DSATopic[] = [
  mathProblem('count-primes', 'Count Primes', 'medium', 'Count prime numbers strictly less than n.', 'n=10', '4', 'The Sieve of Eratosthenes marks multiples of every prime and leaves primes unmarked.', ['Initialize candidates 2 through n-1 as prime.', 'For each prime p up to sqrt(n), mark multiples starting at p*p.', 'Count remaining prime flags.'], 'O(n log log n)', 'O(n)', `int countPrimes(int n){if(n<=2)return 0;vector<bool>p(n,true);p[0]=p[1]=false;for(long long i=2;i*i<n;i++)if(p[i])for(long long j=i*i;j<n;j+=i)p[j]=false;return count(p.begin(),p.end(),true);}`),
  mathProblem('excel-sheet-column-number', 'Excel Sheet Column Number', 'easy', 'Convert an Excel column title such as A or ZY to its one-based column number.', 'columnTitle="ZY"', '701', 'Treat letters as digits in a base-26 numeral system whose digits are 1 through 26.', ['For each letter, multiply the accumulated value by 26.', 'Add its value from A=1 through Z=26.', 'Return the accumulated value.'], 'O(L)', 'O(1)', `int titleToNumber(string s){long long n=0;for(char c:s)n=n*26+(c-'A'+1);return (int)n;}`),
  mathProblem('excel-sheet-column-title', 'Excel Sheet Column Title', 'easy', 'Convert a positive integer to its Excel column title.', 'columnNumber=701', '"ZY"', 'This is a base-26 conversion without a zero digit, so decrement before taking each remainder.', ['While n is positive, decrement n.', 'Append n%26 as a letter.', 'Divide by 26 and reverse the result.'], 'O(log26 n)', 'O(log n)', `string convertToTitle(int n){string s;while(n){--n;s+=char('A'+n%26);n/=26;}reverse(s.begin(),s.end());return s;}`),
  mathProblem('factorial-trailing-zeroes', 'Factorial Trailing Zeroes', 'medium', 'Return the number of trailing zeroes in n factorial.', 'n=25', '6', 'A trailing zero needs a factor 10=2*5; factorials contain more twos than fives, so count factors of 5.', ['Divide n by 5 and add the quotient.', 'Repeat on each quotient to count 25, 125, and higher powers.', 'Return the sum.'], 'O(log5 n)', 'O(1)', `int trailingZeroes(int n){int ans=0;while(n){n/=5;ans+=n;}return ans;}`),
  mathProblem('powx-n', 'Pow(x, n)', 'medium', 'Compute x raised to integer exponent n, including negative exponents.', 'x=2.0, n=10', '1024.0', 'Binary exponentiation squares the base and consumes one exponent bit per iteration.', ['Use a 64-bit exponent so negating INT_MIN is safe.', 'For each set bit multiply the result by the current base.', 'Square the base and shift exponent right; invert base for negative n.'], 'O(log |n|)', 'O(1)', `double myPow(double x,int n){long long e=n;if(e<0){x=1/x;e=-e;}double r=1;while(e){if(e&1)r*=x;x*=x;e>>=1;}return r;}`),
  mathProblem('gcd-of-strings', 'GCD of Strings', 'easy', 'Return the largest string that divides both input strings by repetition, or empty if none exists.', 'str1="ABCABC", str2="ABC"', '"ABC"', 'If strings share a repeating base, their concatenations in either order are equal; the base length is gcd of lengths.', ['Check str1+str2 equals str2+str1.', 'If unequal, return empty.', 'Return the prefix whose length is gcd of both lengths.'], 'O(n+m)', 'O(n+m)', `string gcdOfStrings(string a,string b){if(a+b!=b+a)return \"\";return a.substr(0,gcd((int)a.size(),(int)b.size()));}`),
  mathProblem('ugly-number', 'Ugly Number', 'easy', 'Determine whether n is positive and has no prime factors other than 2, 3, and 5.', 'n=6', 'true', 'Repeatedly remove every permitted prime factor; the number is ugly exactly when the remainder is 1.', ['Reject n<=0.', 'Divide out all factors of 2, 3, and 5.', 'Return whether the remainder is 1.'], 'O(log n)', 'O(1)', `bool isUgly(int n){if(n<=0)return false;for(int p:{2,3,5})while(n%p==0)n/=p;return n==1;}`),
  mathProblem('happy-number', 'Happy Number', 'easy', 'Repeatedly replace n with the sum of squares of its digits; determine whether the process reaches 1.', 'n=19', 'true', 'The sequence either reaches 1 or enters a cycle; Floyd’s cycle detection needs no set.', ['Define the digit-square-sum transform.', 'Advance slow by one transform and fast by two.', 'Stop when fast is 1 or slow meets fast.'], 'O(log n) per transform until cycle', 'O(1)', `int nextHappy(int n){int s=0;while(n){int d=n%10;s+=d*d;n/=10;}return s;}\nbool isHappy(int n){int slow=n,fast=n;do{slow=nextHappy(slow);fast=nextHappy(nextHappy(fast));}while(fast!=1&&slow!=fast);return fast==1;}`),
  mathProblem(
    'perfect-number',
    'Perfect Number',
    'easy',
    'Determine whether a positive integer equals the sum of its positive divisors excluding itself.',
    'num=28',
    'true',
    'Proper divisors occur in pairs around sqrt(n); sum each pair once. For 28, the proper divisors are 1, 2, 4, 7, and 14; their sum is 28.',
    ['Reject n<=1 because 1 has no positive proper divisors.', 'Start the sum at 1 for every n greater than 1.', 'Check candidate divisors only through sqrt(n). When i divides n, add i and n/i, avoiding adding the square root twice.', 'Return whether the divisor sum equals n.'],
    'O(sqrt(n))',
    'O(1)',
    `bool checkPerfectNumber(int n) {
    if (n <= 1) {
        return false;
    }

    long long divisorSum = 1;
    for (int divisor = 2; 1LL * divisor * divisor <= n; ++divisor) {
        if (n % divisor == 0) {
            divisorSum += divisor;
            int pairedDivisor = n / divisor;
            if (pairedDivisor != divisor) {
                divisorSum += pairedDivisor;
            }
        }
    }
    return divisorSum == n;
}`,
    'perfect-number',
    `#include <cassert>
#include <iostream>
using namespace std;

int main() {
    assert(checkPerfectNumber(28) == true);  // 1 + 2 + 4 + 7 + 14 = 28
    assert(checkPerfectNumber(6) == true);   // 1 + 2 + 3 = 6
    assert(checkPerfectNumber(12) == false); // proper divisors sum to 16
    assert(checkPerfectNumber(1) == false);  // boundary case
    cout << "All Perfect Number test cases passed\\n";
    return 0;
}`,

    [
      { input: 'num=6', output: 'true', explanation: 'The proper divisors 1, 2, and 3 sum to 6.' },
      { input: 'num=12', output: 'false', explanation: 'The proper divisors 1, 2, 3, 4, and 6 sum to 16, not 12.' },
      { input: 'num=1', output: 'false', explanation: 'The boundary guard rejects 1 before divisor enumeration.' },
    ],
  ),
  mathProblem('add-digits', 'Add Digits', 'easy', 'Repeatedly sum decimal digits until one digit remains.', 'num=38', '2', 'The repeated digit sum is the digital root, computed directly using modulo 9.', ['If n is zero, return zero.', 'Otherwise return 1+(n-1)%9.'], 'O(1)', 'O(1)', `int addDigits(int n){return n==0?0:1+(n-1)%9;}`),
  mathProblem('integer-break', 'Integer Break', 'medium', 'Split positive integer n into at least two positive integers to maximize their product.', 'n=10', '36', 'For large n, splitting into as many 3s as possible maximizes product; handle remainder 1 as 2+2.', ['For small n, handle base cases.', 'Divide n by 3.', 'If remainder is 1, replace one 3 and 1 by 2+2.', 'Multiply the resulting 3s and 2s.'], 'O(1)', 'O(1)', `int integerBreak(int n){if(n==2)return 1;if(n==3)return 2;int threes=n/3;if(n%3==1)return (int)pow(3,threes-1)*4;if(n%3==2)return (int)pow(3,threes)*2;return (int)pow(3,threes);}`),
  mathProblem('super-pow', 'Super Pow', 'medium', 'Compute a^b modulo 1337 where b is given as an array of decimal digits.', 'a=2, b=[1,0]', '1024', 'Process exponent digits left to right: the accumulated power is raised to 10 and multiplied by a raised to the next digit.', ['Use modular exponentiation for small exponents.', 'For each digit d, update result = result^10 * a^d mod 1337.', 'Normalize a modulo 1337.'], 'O(L log 10)', 'O(1)', `int superPow(int a,vector<int>& b){const int M=1337;auto mp=[&](int x,int e){int r=1;while(e){if(e&1)r=r*x%M;x=x*x%M;e>>=1;}return r;};int r=1;a%=M;for(int d:b)r=mp(r,10)*mp(a,d)%M;return r;}`),
  mathProblem('smallest-divisible-digit-product-i', 'Smallest Divisible Digit Product I', 'easy', 'Find the smallest integer greater than or equal to n whose nonzero digit product is divisible by t.', 'n=10, t=2', '10', 'For the small input bounds, test successive numbers and factor their digit products.', ['Try candidates starting at n.', 'Multiply candidate digits and test divisibility by t.', 'Return the first candidate that satisfies the condition.'], 'O(answer digits × candidates)', 'O(1)', `int smallestNumber(int n,int t){for(int x=n;;x++){long long p=1;for(int y=x;y;y/=10)p*=y%10;if(p%t==0)return x;}}`),
  mathProblem('smallest-divisible-digit-product-ii', 'Smallest Divisible Digit Product II', 'hard', 'Return the smallest numeric string not less than num whose digit product is divisible by t, or "-1" if impossible.', 'num="1234", t=256', '"1488"', 'Factor t into primes 2,3,5,7; build a suffix with digits covering remaining prime exponents, and backtrack the rightmost position that can be increased.', ['Reject any prime factor of t outside 2,3,5,7.', 'Check whether num itself works.', 'From right to left, try a larger nonzero digit after preserving a valid prefix.', 'Fill remaining positions with the smallest valid digit multiset; if no same-length answer exists, construct a longer one.'], 'O(L log t + 9L)', 'O(L)', `// Factor-target helpers use exponent counts for primes 2,3,5,7.\n// For production constraints (num may be very long), maintain prefix factor counts,\n// scan pivots from right to left, and greedily pack suffix requirements with digits 2..9.\n// A compact exact construction:\nstring smallestNumber(string num,long long t){\n    int need[4]={}; int primes[4]={2,3,5,7};\n    for(int i=0;i<4;i++)while(t%primes[i]==0){need[i]++;t/=primes[i];}\n    if(t!=1)return \"-1\";\n    auto add=[&](int d,int a[]){int p[10][4]={{0},{0},{1,0,0,0},{0,1,0,0},{2,0,0,0},{0,0,1,0},{1,1,0,0},{0,0,0,1},{3,0,0,0},{0,2,0,0}};for(int j=0;j<4;j++)a[j]+=p[d][j];};\n    auto make=[&](int len,int req[4])->string{vector<int>d;int r[4];copy(req,req+4,r);for(int x=9;x>=2;x--){int p[10][4]={{0},{0},{1,0,0,0},{0,1,0,0},{2,0,0,0},{0,0,1,0},{1,1,0,0},{0,0,0,1},{3,0,0,0},{0,2,0,0}};while(true){bool ok=true;for(int j=0;j<4;j++)if(r[j]<p[x][j])ok=false;if(!ok)break;for(int j=0;j<4;j++)r[j]-=p[x][j];d.push_back(x);}}for(int j=0;j<4;j++)if(r[j])return \"\";if(d.size()>len)return \"\";string s(len-d.size(),'1');sort(d.begin(),d.end());for(int x:d)s+=char('0'+x);return s;};\n    auto valid=[&](string s){int have[4]={};for(char c:s){if(c=='0')return false;add(c-'0',have);}for(int j=0;j<4;j++)if(have[j]<need[j])return false;return true;};\n    if(valid(num))return num;int n=num.size();vector<array<int,4>> before(n+1);vector<char> prefixOk(n+1,true);for(int i=0;i<n;i++){before[i+1]=before[i];prefixOk[i+1]=prefixOk[i]&&num[i]!='0';if(num[i]!='0')add(num[i]-'0',before[i+1].data());}\n    for(int i=n-1;i>=0;i--){if(!prefixOk[i])continue;for(int d=max(1,num[i]-'0'+1);d<=9;d++){int have[4];copy(before[i].begin(),before[i].end(),have);add(d,have);int req[4];for(int j=0;j<4;j++)req[j]=max(0,need[j]-have[j]);string suf=make(n-i-1,req);bool ok=suf.size()==n-i-1;if(n-i-1==0)for(int j=0;j<4;j++)if(req[j])ok=false;if(ok)return num.substr(0,i)+char('0'+d)+suf;}}\n    for(int len=n+1;len<=n+60;len++){string s=make(len,need);if(!s.empty())return s;}\n    return \"-1\";\n}`),
  mathProblem('count-commas-in-range', 'Count Commas in Range', 'easy', 'Count the comma separators used when writing every integer in the inclusive range from 1 through n.', 'n=1000', '1', 'A comma is added once for every number with at least four digits; larger comma groups begin at powers of 1000.', ['Start with the first threshold, 1000.', 'For each power of 1000 not exceeding n, add n-threshold+1 numbers.', 'Advance threshold by a factor of 1000.'], 'O(log1000 n)', 'O(1)', `long long countCommas(long long n){long long ans=0;for(long long p=1000;p<=n;){ans+=n-p+1;if(p>LLONG_MAX/1000)break;p*=1000;}return ans;}`),
  mathProblem('smallest-missing-multiple-of-k', 'Smallest Missing Multiple of K', 'easy', 'Return the smallest positive multiple of k that does not occur in nums.', 'nums=[8,2,3,4,6], k=2', '10', 'Mark the multiples of k that appear, then scan upward from k.', ['Put input values in a hash set.', 'Test k, 2k, 3k, and so on.', 'Return the first multiple absent from the set.'], 'O(n + answer/k)', 'O(n)', `int missingMultiple(vector<int>& nums,int k){unordered_set<int>s(nums.begin(),nums.end());for(int x=k;;x+=k)if(!s.count(x))return x;}`, 'smallest-missing-multiple-of-k'),
];
mathsSection.topics = (mathsSection.topics ?? []).filter(topic => topic.type !== 'problem');
mathsSection.topics?.push(...mathChecklistProblems);
