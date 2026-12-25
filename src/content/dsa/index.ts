import { cppBasicsSection } from './sections/01-cpp-basics';
import { complexityFoundationsSection } from './sections/00-complexity-foundations';
import { stlSection } from './sections/04-stl';
import { logicalThinkingSection } from './sections/02-logical-thinking';
import { patternsSection } from './sections/03-patterns';
import { arraysSection } from './sections/09-arrays';
import { sortingSection } from './sections/08-sorting';
import { stringsSection } from './sections/11-strings';
import { hashingSection } from './sections/07-hashing';
import { slidingWindowSection } from './sections/16-sliding-window';
import { binarySearchSection } from './sections/10-binary-search';
import { linkedListSection } from './sections/12-linked-list';
import { stacksQueuesSection } from './sections/15-stacks-queues';
import { basicRecursionSection as recursionSection } from './sections/06-recursion';
import { recursionAdvancedSection } from './sections/13-recursion-advanced';
import { treesSection } from './sections/19-trees';
import { bstSection } from './sections/20-bst';
import { heapsSection } from './sections/17-heaps';
import { greedySection } from './sections/18-greedy';
import { intervalsSection } from './sections/25-intervals';
import { graphsSection } from './sections/21-graphs';
import { dpSection } from './sections/22-dp';
import { triesSection } from './sections/23-tries';
import { bitManipulationSection } from './sections/14-bit-manipulation';
import { mathsSection } from './sections/05-maths';
import { stringsHardSection } from './sections/24-strings-hard';
import { advancedPatternsSection } from './sections/26-advanced-patterns';
import type { DSASection, DSATopic } from '@/types/dsa';
import { addCurriculumLessons } from './teaching';

function ensureUniqueTopicRoutes(sections: DSASection[]): DSASection[] {
  const usedSlugs = new Set<string>();
  const usedIds = new Set<string>();

  function makeUnique<T extends { id: string; slug: string }>(topic: T, section: DSASection): T {
    const suffix = `-${section.slug}`;
    let slug = topic.slug;
    let id = topic.id;

    if (usedSlugs.has(slug)) slug = `${slug}${suffix}`;
    if (usedIds.has(id)) id = `${id}${suffix}`;

    let duplicate = 2;
    while (usedSlugs.has(slug) || usedIds.has(id)) {
      slug = `${topic.slug}${suffix}-${duplicate}`;
      id = `${topic.id}${suffix}-${duplicate}`;
      duplicate++;
    }

    usedSlugs.add(slug);
    usedIds.add(id);
    return slug === topic.slug && id === topic.id ? topic : { ...topic, id, slug };
  }

  return sections.map((section) => ({
    ...section,
    ...(section.topics
      ? { topics: section.topics.map((topic) => makeUnique(topic, section)) }
      : {}),
    ...(section.subsections
      ? {
          subsections: section.subsections.map((subsection) => ({
            ...subsection,
            topics: subsection.topics.map((topic) => makeUnique(topic, section)),
          })),
        }
      : {}),
  }));
}

type TopicGroup = {
  id: string;
  title: string;
  matches: (topic: DSATopic) => boolean;
};

type ChecklistProblemDetails = {
  statement: string;
  example: { input: string; output: string; explanation: string };
  steps?: string[];
  explanation?: string;
};

function flattenTopics(section: DSASection): DSATopic[] {
  return [
    ...(section.topics ?? []),
    ...(section.subsections?.flatMap((subsection) => subsection.topics) ?? []),
  ];
}

function addChecklistDetails(
  section: DSASection,
  detailsByTitle: Record<string, ChecklistProblemDetails>,
): DSASection {
  function enrich(topic: DSATopic): DSATopic {
    if (topic.type !== 'problem') return topic;
    const details = detailsByTitle[normalizeQuestionKey(topic.title)];
    if (!details) return topic;

    const firstApproach = topic.approaches?.[0];
    const steps = firstApproach?.steps?.length ? firstApproach.steps : details.steps ?? [];
    const explanationIsGeneric = !topic.solutionExplanation
      || /code implements|implementation below follows|ordered steps/i.test(topic.solutionExplanation);

    return {
      ...topic,
      problemStatement: topic.problemStatement ?? details.statement,
      examples: topic.examples?.length ? topic.examples : [details.example],
      ...(topic.approaches?.length
        ? {
            approaches: topic.approaches.map((approach, index) =>
              index === 0
                ? { ...approach, steps, dryRun: approach.dryRun ?? details.example.explanation }
                : approach,
            ),
          }
        : {}),
      solutionExplanation: explanationIsGeneric
        ? details.explanation ?? steps.join(' ')
        : topic.solutionExplanation,
    };
  }

  return {
    ...section,
    ...(section.topics ? { topics: section.topics.map(enrich) } : {}),
    ...(section.subsections
      ? { subsections: section.subsections.map((subsection) => ({ ...subsection, topics: subsection.topics.map(enrich) })) }
      : {}),
  };
}

function renameTopicTitles(section: DSASection, titlesById: Record<string, string>): DSASection {
  const rename = (topic: DSATopic) =>
    titlesById[topic.id] ? { ...topic, title: titlesById[topic.id] } : topic;

  return {
    ...section,
    ...(section.topics ? { topics: section.topics.map(rename) } : {}),
    ...(section.subsections
      ? { subsections: section.subsections.map((subsection) => ({ ...subsection, topics: subsection.topics.map(rename) })) }
      : {}),
  };
}

function groupSection(
  base: DSASection,
  sources: DSASection[],
  groups: TopicGroup[],
): DSASection {
  const buckets = groups.map(() => [] as DSATopic[]);
  const fallback = groups.length - 1;

  for (const topic of sources.flatMap(flattenTopics)) {
    const index = groups.findIndex((group) => group.matches(topic));
    buckets[index === -1 ? fallback : index].push(topic);
  }

  const subsections = new Map<string, { id: string; title: string; topics: DSATopic[] }>();
  groups.forEach((group, index) => {
    if (!buckets[index].length) return;
    const existing = subsections.get(group.title);
    if (existing) existing.topics.push(...buckets[index]);
    else subsections.set(group.title, { id: group.id, title: group.title, topics: buckets[index] });
  });

  return {
    ...base,
    topics: undefined,
    subsections: [...subsections.values()],
  };
}

function topicText(topic: DSATopic): string {
  return `${topic.title} ${topic.slug}`.toLowerCase();
}

const detailedArraysSection = addChecklistDetails(arraysSection, {
  removeduplicatesfromsortedarray: {
    statement: 'Given a non-decreasing array, remove duplicates in place so each distinct value appears once in the prefix, then return the prefix length.',
    example: { input: 'nums = [0,0,1,1,1,2,2,3,3,4]', output: '5; prefix = [0,1,2,3,4]', explanation: 'The write pointer keeps one copy of each value while the read pointer scans the sorted input.' },
  },
  maximumsubarray: {
    statement: 'Find the largest sum of any non-empty contiguous subarray.',
    example: { input: 'nums = [-2,1,-3,4,-1,2,1,-5,4]', output: '6', explanation: 'The best subarray is [4,-1,2,1], whose sum is 6.' },
  },
  setmatrixzeroes: {
    statement: 'If a matrix cell is zero, set every cell in its row and column to zero in place.',
    example: { input: '[[1,1,1],[1,0,1],[1,1,1]]', output: '[[1,0,1],[0,0,0],[1,0,1]]', explanation: 'Record the zero row and column before overwriting cells so new zeroes do not spread accidentally.' },
  },
  spiralmatrix: {
    statement: 'Return all matrix elements in clockwise spiral order, moving inward layer by layer.',
    example: { input: '[[1,2,3],[4,5,6],[7,8,9]]', output: '[1,2,3,6,9,8,7,4,5]', explanation: 'Traverse the top, right, bottom, and left boundaries, shrinking the unvisited rectangle after each pass.' },
  },
  findmissingnumberin1n: {
    statement: 'Given distinct values from 1 through n with one value missing, return the missing value.',
    example: { input: 'nums = [1,2,4,5]', output: '3', explanation: 'The expected sum 1+2+3+4+5 is 15, while the input sum is 12.' },
  },
  singlenumberxor: {
    statement: 'Every value appears twice except one; find the value that appears once.',
    example: { input: 'nums = [4,1,2,1,2]', output: '4', explanation: 'Equal pairs cancel under XOR, leaving the unpaired value.' },
  },
  twosum: {
    statement: 'Return the two distinct indices whose values add to the target.',
    example: { input: 'nums = [2,7,11,15], target = 9', output: '[0,1]', explanation: 'The values at indices 0 and 1 sum to 9.' },
  },
  sortarrayof0s1sand2s: {
    statement: 'Sort an array containing only 0, 1, and 2 in place, ideally in one pass and constant extra space.',
    example: { input: '[2,0,2,1,1,0]', output: '[0,0,1,1,2,2]', explanation: 'Three pointers divide the array into completed 0, 1, and 2 regions plus the unprocessed region.' },
  },
  majorityelementn2times: {
    statement: 'Return the element that occurs more than half the time; the input guarantees that a majority element exists.',
    example: { input: '[2,2,1,1,1,2,2]', output: '2', explanation: 'Boyer–Moore cancellation leaves the value that occurs more often than all other values combined.' },
  },
  besttimetobuyandsellstock1transaction: {
    statement: 'Choose one day to buy and a later day to sell to maximize profit; return zero when no profitable trade exists.',
    example: { input: 'prices = [7,1,5,3,6,4]', output: '5', explanation: 'Buy at 1 and sell later at 6 for profit 5.' },
  },
  longestconsecutivesequence: {
    statement: 'Return the length of the longest run of consecutive integer values, regardless of their order in the input.',
    example: { input: '[100,4,200,1,3,2]', output: '4', explanation: 'The longest run is 1, 2, 3, 4.' },
  },
  countsubarrayswithgivensum: {
    statement: 'Count contiguous subarrays whose values sum exactly to the requested target.',
    example: { input: 'nums = [1,1,1], k = 2', output: '2', explanation: 'The two length-two windows each have sum 2.' },
  },
  majorityelementiin3times: {
    statement: 'Return every value that appears more than floor(n/3) times.',
    example: { input: '[3,2,3]', output: '[3]', explanation: 'At most two distinct values can exceed one third of the array.' },
  },
  '3sumfindalltripletssummingtozero': {
    statement: 'Return all unique triplets of distinct indices whose values sum to zero.',
    example: { input: '[-1,0,1,2,-1,-4]', output: '[[-1,-1,2],[-1,0,1]]', explanation: 'Sorting and skipping repeated values prevents duplicate triplets.' },
  },
  '4sumfindallquadruplets': {
    statement: 'Return all unique quadruplets of distinct indices whose values sum to the target.',
    example: { input: 'nums = [1,0,-1,0,-2,2], target = 0', output: '[[-2,-1,1,2],[-2,0,0,2],[-1,0,0,1]]', explanation: 'After sorting, two fixed positions and two moving pointers find each unique combination.' },
  },
  maximumproductsubarray: {
    statement: 'Find the largest product of any non-empty contiguous subarray.',
    example: { input: '[2,3,-2,4]', output: '6', explanation: 'The subarray [2,3] has product 6; tracking both minimum and maximum products handles sign flips.' },
  },
});

const arraySectionBase = groupSection({ ...detailedArraysSection, title: 'Arrays' }, [detailedArraysSection], [
  { id: 'array-traversal', title: '2.1 Basic traversal and in-place operations', matches: (t) => /remove|rotate|move zero|merge sorted|running sum|pivot|duplicate/.test(topicText(t)) },
  { id: 'array-prefix-sums', title: '2.2 Prefix sums and suffix sums', matches: (t) => /prefix|suffix|range sum|contiguous array|subarray sum|product of array except/.test(topicText(t)) && !/kadane|maximum subarray/.test(topicText(t)) },
  { id: 'array-kadane', title: "2.3 Kadane's algorithm and maximum subarray", matches: (t) => /kadane|maximum subarray|maximum product subarray|maximum sum circular subarray|maximum absolute sum of any subarray|k.concatenation maximum sum/.test(topicText(t)) },
  { id: 'array-matrices', title: '2.4 Two-dimensional arrays and matrices', matches: (t) => /matrix|matrices|spiral|island|rotate image/.test(topicText(t)) },
  { id: 'array-cyclic-sort', title: '2.5 Cyclic sort and index placement', matches: (t) => /cyclic|first missing positive|missing number|disappeared|find duplicate/.test(topicText(t)) },
  { id: 'array-math-greedy', title: '2.6 Array mathematics and greedy observations', matches: () => true },
]);
const kadaneQuestionOrder = new Map([
  ['maximumsubarray', 0],
  ['maximumsumcircularsubarray', 1],
  ['maximumproductsubarray', 2],
  ['maximumabsolutesumofanysubarray', 3],
  ['kconcatenationmaximumsum', 4],
]);
const arraySection: DSASection = {
  ...arraySectionBase,
  subsections: arraySectionBase.subsections?.map((subsection) =>
    subsection.id === 'array-kadane'
      ? {
          ...subsection,
          topics: [...subsection.topics].sort((a, b) => {
            if (a.type !== b.type) return a.type === 'lesson' ? -1 : 1;
            return (kadaneQuestionOrder.get(normalizeQuestionKey(a.title)) ?? 0)
              - (kadaneQuestionOrder.get(normalizeQuestionKey(b.title)) ?? 0);
          }),
        }
      : subsection,
  ),
};

const detailedStringsSection = addChecklistDetails(stringsSection, {
  checkiftwostringsareanagrams: {
    statement: 'Determine whether the two strings contain the same characters with the same frequencies, regardless of order.',
    example: { input: 's = "anagram", t = "nagaram"', output: 'true', explanation: 'Both strings contain the same letters with identical counts.' },
  },
  countpalindromicsubstrings: {
    statement: 'Count every non-empty contiguous substring that reads the same forward and backward.',
    example: { input: 's = "aaa"', output: '6', explanation: 'The palindromes are three single letters, two length-two substrings, and the full string.' },
  },
  longestpalindromicsubstring: {
    statement: 'Return a longest contiguous substring that is a palindrome.',
    example: { input: 's = "babad"', output: '"bab" or "aba"', explanation: 'Both listed length-three substrings are palindromes, and no longer palindromic substring exists.' },
  },
  longestcommonprefix: {
    statement: 'Return the longest prefix shared by every string in the input list.',
    example: { input: '["flower","flow","flight"]', output: '"fl"', explanation: 'All strings begin with f and l, but their next characters differ.' },
  },
  isomorphicstrings: {
    statement: 'Determine whether characters in one string can be consistently replaced one-to-one to produce the other string.',
    example: { input: 's = "egg", t = "add"', output: 'true', explanation: 'Map e to a and g to d; the mapping is consistent and one-to-one.' },
  },
  romantointeger: {
    statement: 'Convert a valid Roman numeral to its integer value, accounting for subtractive pairs such as IV and IX.',
    example: { input: '"MCMXCIV"', output: '1994', explanation: 'Read CM as 900, XC as 90, and IV as 4, alongside M.' },
  },
  stringtointegeratoi: {
    statement: 'Parse a string as a signed 32-bit integer after leading spaces, stopping at the first non-digit and clamping overflow.',
    example: { input: '"   -42 with text"', output: '-42', explanation: 'Skip spaces, read the sign and consecutive digits, then stop at the first non-digit.' },
  },
});

const stringsWithChecklistTitles = renameTopicTitles(detailedStringsSection, {
  'find-the-index-of-the-first-occurrence-in-a-string': 'Implement strStr()',
});
const stringSection = groupSection({ ...stringsWithChecklistTitles, title: 'Strings' }, [stringsWithChecklistTitles, stringsHardSection], [
  { id: 'string-fundamentals', title: '3.1 String fundamentals', matches: (t) => t.type === 'lesson' || /valid anagram|two strings are anagrams|group anagrams/.test(topicText(t)) },
  { id: 'string-palindromes', title: '3.2 Palindromes', matches: (t) => /palindrome|palindromic/.test(topicText(t)) },
  { id: 'string-matching', title: '3.3 String matching algorithms', matches: (t) => /strstr|first occurrence|implement strstr|matching|kmp|rabin|z-algorithm/.test(topicText(t)) },
  { id: 'string-construction', title: '3.4 String construction and parsing', matches: () => true },
]);

const windowProblemKeys = new Set(flattenTopics(slidingWindowSection).map((topic) => normalizeQuestionKey(topic.title)));
const relatedTwoPointerProblems = [
  ...flattenTopics(detailedArraysSection),
  ...flattenTopics(stacksQueuesSection),
].filter((topic) =>
  topic.type === 'problem'
  && /3sum|4sum|boats to save people|remove duplicates from sorted array|trapping rain water/i.test(topic.title)
  && !windowProblemKeys.has(normalizeQuestionKey(topic.title)),
);
const relatedTwoPointerSection: DSASection = {
  ...slidingWindowSection,
  id: 'related-two-pointer-problems',
  slug: 'related-two-pointer-problems',
  subsections: undefined,
  topics: relatedTwoPointerProblems,
};
const detailedSlidingWindowSection = addChecklistDetails(slidingWindowSection, {
  removeduplicatesfromsortedarray: {
    statement: 'Given a non-decreasing array, remove duplicates in place so each distinct value appears once in the prefix, then return the prefix length.',
    example: { input: 'nums = [0,0,1,1,1,2,2,3,3,4]', output: '5; prefix = [0,1,2,3,4]', explanation: 'A slow pointer records the end of the unique prefix and a fast pointer scans for the next distinct value.' },
  },
  '3sumfindalltripletssummingtozero': {
    statement: 'Return all unique triplets of distinct indices whose values sum to zero.',
    example: { input: '[-1,0,1,2,-1,-4]', output: '[[-1,-1,2],[-1,0,1]]', explanation: 'Fix one value and use two pointers on the sorted suffix, skipping duplicate values.' },
  },
  '4sumfindallquadruplets': {
    statement: 'Return all unique quadruplets of distinct indices whose values sum to the target.',
    example: { input: 'nums = [1,0,-1,0,-2,2], target = 0', output: '[[-2,-1,1,2],[-2,0,0,2],[-1,0,0,1]]', explanation: 'Sort, fix two values, then move two pointers inward to find the remaining pair.' },
  },
});
const windowSection = groupSection({ ...detailedSlidingWindowSection, title: 'Two Pointers and Sliding Window' }, [detailedSlidingWindowSection, relatedTwoPointerSection], [
  { id: 'window-two-pointers', title: '4.1 Two pointers', matches: (t) => /two pointers|two sum ii|3sum|4sum|boats to save people|remove duplicates from sorted array|trapping rain water|container with most water|sorted array|squares of a sorted array/.test(topicText(t)) },
  { id: 'window-fixed', title: '4.2 Fixed-size sliding window', matches: (t) => /maximum average|size k|fixed-size|permutation in string|find all anagrams|sub-arrays of size/.test(topicText(t)) },
  { id: 'window-variable', title: '4.3 Variable-size sliding window', matches: (t) => /longest|minimum size|minimum window|at most|exactly k|fruit|repeating character|without repeating/.test(topicText(t)) },
  { id: 'window-monotonic-deque', title: '4.4 Monotonic deque', matches: (t) => /sliding window maximum|shortest subarray/.test(topicText(t)) },
]);

const hashingCombinedSection = groupSection({ ...hashingSection, title: 'Hashing' }, [hashingSection], [
  { id: 'hashing-foundations', title: 'Hash maps, sets and prefix-state patterns', matches: (t) => t.type === 'lesson' },
  { id: 'hashing-problems', title: 'Hashing questions', matches: () => true },
]);

const recursionCombinedSection = groupSection({ ...recursionSection, title: 'Recursion and Backtracking' }, [recursionSection, recursionAdvancedSection], [
  { id: 'recursion-foundations', title: 'Recursion fundamentals', matches: (t) => t.type === 'lesson' || /factorial|print|sum of first n|reverse an array|palindrome using recursion/.test(topicText(t)) },
  { id: 'recursion-subsets', title: 'Subsets, subsequences and combinations', matches: (t) => /subset|subsequence|combination sum|power set/.test(topicText(t)) },
  { id: 'recursion-permutations', title: 'Permutations and arrangements', matches: (t) => /permutation|arrangement/.test(topicText(t)) },
  { id: 'recursion-backtracking', title: 'Backtracking and constraint search', matches: () => true },
]);

const fenwickChecklistProblems: DSATopic[] = [
  {
    id: 'count-of-smaller-numbers-after-self',
    slug: 'count-of-smaller-numbers-after-self',
    title: 'Count of Smaller Numbers After Self',
    type: 'problem',
    difficulty: 'hard',
    pattern: 'Fenwick tree and coordinate compression',
    problemStatement: 'For every index i, count how many values to its right are strictly smaller than nums[i].',
    examples: [{ input: 'nums = [5,2,6,1]', output: '[2,1,1,0]', explanation: 'There are 2, 1, 1, and 0 smaller values to the right of each position.' }],
    approaches: [{
      name: 'Coordinate compression with a Fenwick tree',
      intuition: 'Scan right to left. A Fenwick tree stores how many values of each compressed rank have already appeared, so a prefix query counts all smaller values.',
      steps: [
        'Copy and sort the values, then remove duplicates to create an ordered rank for every distinct value.',
        'Scan the input from right to left and find the current value rank with lower_bound.',
        'Query the Fenwick tree for the count of ranks strictly below the current rank.',
        'Insert the current rank into the tree and return the collected counts.',
      ],
      complexity: { time: 'O(n log n)', space: 'O(n)' },
      code: `vector<int> countSmaller(vector<int>& nums) {
    vector<int> values = nums;
    sort(values.begin(), values.end());
    values.erase(unique(values.begin(), values.end()), values.end());

    vector<int> bit(values.size() + 1), answer(nums.size());
    auto add = [&](int index) {
        for (; index < static_cast<int>(bit.size()); index += index & -index)
            ++bit[index];
    };
    auto prefixSum = [&](int index) {
        int total = 0;
        for (; index > 0; index -= index & -index) total += bit[index];
        return total;
    };

    for (int i = static_cast<int>(nums.size()) - 1; i >= 0; --i) {
        int rank = lower_bound(values.begin(), values.end(), nums[i]) - values.begin() + 1;
        answer[i] = prefixSum(rank - 1);
        add(rank);
    }
    return answer;
}`,
      dryRun: 'For [5,2,6,1], processing right to left gives: 1 → 0 smaller values; 6 → 1; 2 → 1; 5 → 2. Restore these answers at their original indexes.',
    }],
    solution: 'Coordinate-compress the values, query the Fenwick prefix below the current rank, then add the rank.',
    solutionExplanation: 'The rank is one-based because Fenwick index 0 cannot be updated. `prefixSum(rank - 1)` excludes equal values, so the count is strictly smaller. Each query and update takes O(log n).',
    leetcodeUrl: 'https://leetcode.com/problems/count-of-smaller-numbers-after-self/',
    keyTakeaways: ['Right-to-left scanning turns “smaller values after me” into a prefix-frequency query.', 'Coordinate compression preserves order while making arbitrary values usable as Fenwick indices.'],
  },
  {
    id: 'range-sum-query-mutable',
    slug: 'range-sum-query-mutable',
    title: 'Range Sum Query – Mutable',
    type: 'problem',
    difficulty: 'medium',
    pattern: 'Fenwick tree',
    problemStatement: 'Design a data structure that supports updating one array element and querying the sum of any inclusive range.',
    examples: [{ input: 'nums = [1,3,5], sumRange(0,2), update(1,2), sumRange(0,2)', output: '9, then 8' }],
    approaches: [{
      name: 'Fenwick tree for point updates and prefix sums',
      intuition: 'Represent each update as a difference from the old value. A Fenwick tree updates only the logarithmically many prefix blocks containing that index.',
      steps: [
        'Build a one-based Fenwick tree from the initial values.',
        'For update(index, value), compute the difference from the stored value and add that difference to the tree.',
        'Compute an inclusive range sum as prefix(right + 1) - prefix(left).',
      ],
      complexity: { time: 'O(log n) per update and query; O(n log n) construction', space: 'O(n)' },
      code: `class NumArray {
    vector<int> values, bit;

    void add(int index, int delta) {
        for (++index; index < static_cast<int>(bit.size()); index += index & -index)
            bit[index] += delta;
    }
    int prefixSum(int end) const {
        int total = 0;
        for (; end > 0; end -= end & -end) total += bit[end];
        return total;
    }

public:
    NumArray(vector<int>& nums) : values(nums), bit(nums.size() + 1, 0) {
        for (int i = 0; i < static_cast<int>(values.size()); ++i) add(i, values[i]);
    }
    void update(int index, int value) {
        add(index, value - values[index]);
        values[index] = value;
    }
    int sumRange(int left, int right) const {
        return prefixSum(right + 1) - prefixSum(left);
    }
};`,
      dryRun: 'Start [1,3,5]: sumRange(0,2)=9. Update index 1 from 3 to 2 (delta -1), so sumRange(0,2)=8.',
    }],
    solution: 'Store values alongside a Fenwick tree; updates add only the value difference, and range sums subtract two prefix sums.',
    solutionExplanation: '`prefixSum(end)` returns the sum over indices [0,end). Thus the inclusive query [left,right] is `prefixSum(right+1)-prefixSum(left)`. The values array is needed to calculate each update delta.',
    leetcodeUrl: 'https://leetcode.com/problems/range-sum-query-mutable/',
    keyTakeaways: ['Fenwick trees support point updates and prefix sums in O(log n).', 'Use a half-open prefix helper to avoid off-by-one errors in range queries.'],
  },
  {
    id: 'create-sorted-array-through-instructions',
    slug: 'create-sorted-array-through-instructions',
    title: 'Create Sorted Array through Instructions',
    type: 'problem',
    difficulty: 'hard',
    pattern: 'Fenwick tree and coordinate compression',
    problemStatement: 'Insert the instructions from left to right. For each value, pay the smaller of the number of existing values strictly smaller and strictly greater than it; return the total cost modulo 1,000,000,007.',
    examples: [{ input: 'instructions = [1,5,6,2]', output: '1', explanation: 'Only inserting 2 costs 1: there is one smaller value (1) and two greater values (5 and 6).' }],
    approaches: [{
      name: 'Coordinate compression with frequency queries',
      intuition: 'A Fenwick tree stores the frequency of each inserted rank. Two prefix queries give the number smaller and greater than the incoming value.',
      steps: [
        'Coordinate-compress every value in instructions.',
        'For each value, query the count below its rank.',
        'Compute greater = insertedCount - countAtOrBelowRank.',
        'Add min(smaller, greater) to the answer, then insert the current rank.',
      ],
      complexity: { time: 'O(n log n)', space: 'O(n)' },
      code: `int createSortedArray(vector<int>& instructions) {
    const int MOD = 1000000007;
    vector<int> values = instructions;
    sort(values.begin(), values.end());
    values.erase(unique(values.begin(), values.end()), values.end());
    vector<int> bit(values.size() + 1);

    auto add = [&](int index) {
        for (; index < static_cast<int>(bit.size()); index += index & -index)
            ++bit[index];
    };
    auto prefixSum = [&](int index) {
        int total = 0;
        for (; index > 0; index -= index & -index) total += bit[index];
        return total;
    };

    long long cost = 0;
    int inserted = 0;
    for (int value : instructions) {
        int rank = lower_bound(values.begin(), values.end(), value) - values.begin() + 1;
        int smaller = prefixSum(rank - 1);
        int greater = inserted - prefixSum(rank);
        cost = (cost + min(smaller, greater)) % MOD;
        add(rank);
        ++inserted;
    }
    return static_cast<int>(cost);
}`,
      dryRun: 'For [1,5,6,2], the first three insertions cost 0. Before inserting 2, one existing value is smaller and two are greater, so add min(1,2)=1.',
    }],
    solution: 'Compress values to ranks, use Fenwick prefix counts to compare smaller and greater frequencies, and insert each rank.',
    solutionExplanation: '`prefixSum(rank - 1)` counts strictly smaller values; `inserted - prefixSum(rank)` counts strictly greater values. Equal values are excluded from both. Accumulate in a 64-bit variable and apply the required modulus.',
    leetcodeUrl: 'https://leetcode.com/problems/create-sorted-array-through-instructions/',
    keyTakeaways: ['Coordinate compression maps large values to a compact ordered range.', 'Use separate strict-less and strict-greater counts; equal values do not contribute to cost.'],
  },
];

const minimumCostCutChecklistProblem: DSATopic = {
  id: 'minimum-cost-to-cut-a-stick',
  slug: 'minimum-cost-to-cut-a-stick',
  title: 'Minimum Cost to Cut a Stick',
  type: 'problem',
  difficulty: 'hard',
  pattern: 'Interval dynamic programming',
  problemStatement: 'A stick has length n and must be cut at the given positions. Each cut costs the length of the current stick segment. Choose the cut order that minimizes the total cost.',
  examples: [{ input: 'n = 7, cuts = [1,3,4,5]', output: '16', explanation: 'Cutting at 3 first costs 7, then the remaining optimal cuts cost 9.' }],
  approaches: [{
    name: 'Interval DP by the first cut',
    intuition: 'For any segment between two cut positions, whichever required cut is made first charges the whole segment length. That cut separates the remaining work into two independent smaller intervals.',
    steps: [
      'Add 0 and n to the cut positions, then sort them.',
      'Let dp[left][right] be the minimum cost to perform every cut strictly between those boundary indices.',
      'Try each interior cut as the first cut; its cost is the segment length plus the two subinterval costs.',
      'Evaluate shorter intervals before longer ones and return the state for the whole stick.',
    ],
    complexity: { time: 'O(c³)', space: 'O(c²)' },
    code: `int minCost(int n, vector<int>& cuts) {
    vector<int> points = cuts;
    points.push_back(0);
    points.push_back(n);
    sort(points.begin(), points.end());

    int m = static_cast<int>(points.size());
    vector<vector<int>> dp(m, vector<int>(m, 0));
    for (int gap = 2; gap < m; ++gap) {
        for (int left = 0; left + gap < m; ++left) {
            int right = left + gap;
            dp[left][right] = INT_MAX;
            for (int first = left + 1; first < right; ++first) {
                int cost = points[right] - points[left]
                    + dp[left][first] + dp[first][right];
                dp[left][right] = min(dp[left][right], cost);
            }
        }
    }
    return dp[0][m - 1];
}`,
    dryRun: 'With boundaries [0,1,3,4,5,7], each state tries all first cuts between its endpoints. For the full segment [0,7], cutting at 3 costs 7 plus the optimal left and right subsegments.',
  }],
  solution: 'Sort the cut positions and fill interval states by increasing segment length, choosing the first cut that gives the least total cost.',
  solutionExplanation: '`gap` controls the distance between boundary indices, so both child intervals are already computed. `points[right] - points[left]` is the charge for making the first cut in that segment.',
  leetcodeUrl: 'https://leetcode.com/problems/minimum-cost-to-cut-a-stick/',
  keyTakeaways: ['The recurrence depends on which cut happens first, not which cut happens last.', 'Interval DP is evaluated from shorter ranges to longer ranges.'],
};

const detailedTreesSection = addChecklistDetails(treesSection, {
  binarytreeinordertraversaliterative: {
    statement: 'Return the inorder sequence of a binary tree: visit the left subtree, node, then right subtree.',
    example: { input: 'root = [1,null,2,3]', output: '[1,3,2]', explanation: 'The iterative stack descends left first, then visits each node before its right subtree.' },
    steps: ['Push nodes while descending to the leftmost child.', 'Pop and record the next node when the left descent ends.', 'Move to its right child and repeat until both the stack and current node are empty.'],
  },
  binarytreepreordertraversaliterative: {
    statement: 'Return the preorder sequence of a binary tree: visit each node before its left and right subtrees.',
    example: { input: 'root = [1,null,2,3]', output: '[1,2,3]', explanation: 'A stack processes the root first and schedules the right child before the left child.' },
    steps: ['Push the root onto a stack.', 'Pop, record, then push the right child followed by the left child.', 'Continue until the stack is empty.'],
  },
  binarytreepostordertraversaliterative: {
    statement: 'Return the postorder sequence of a binary tree: visit the left and right subtrees before the node.',
    example: { input: 'root = [1,null,2,3]', output: '[3,2,1]', explanation: 'A modified root-right-left traversal is reversed to obtain left-right-root order.' },
    steps: ['Use a stack to collect nodes in root-right-left order.', 'Push left before right so the right child is processed first.', 'Reverse the collected sequence to produce left-right-root postorder.'],
  },
  diameterofbinarytree: {
    statement: 'Return the number of edges in the longest path between any two nodes of a binary tree.',
    example: { input: 'root = [1,2,3,4,5]', output: '3', explanation: 'The path 4 → 2 → 1 → 3 contains three edges.' },
    steps: ['Compute each child subtree height with a postorder traversal.', 'At each node, combine left and right heights to form a path through that node.', 'Track the maximum edge count and return it.'],
  },
  maximumdepthofbinarytree: {
    statement: 'Return the number of nodes along the longest root-to-leaf path.',
    example: { input: 'root = [3,9,20,null,null,15,7]', output: '3', explanation: 'The longest path has three nodes: 3 → 20 → 15 (or 7).' },
    steps: ['Return zero for an empty subtree.', 'Recursively find the left and right subtree depths.', 'Return one plus the larger depth.'],
  },
  checkiftreeisbalanced: {
    statement: 'Determine whether every node has left and right subtree heights that differ by at most one.',
    example: { input: 'root = [3,9,20,null,null,15,7]', output: 'true', explanation: 'Each node’s two subtree heights differ by at most one.' },
    steps: ['Use postorder traversal so child heights are known first.', 'Return a sentinel immediately if either subtree is unbalanced.', 'At each node, compare child heights and return the combined height or the sentinel.'],
  },
  rightsideviewofbinarytree: {
    statement: 'Return the node visible at each depth when viewing a binary tree from its right side.',
    example: { input: 'root = [1,2,3,null,5,null,4]', output: '[1,3,4]', explanation: 'The rightmost node at each level is visible.' },
    steps: ['Traverse each level with BFS, or visit right children before left children with DFS.', 'Select the last node in each BFS level or the first DFS node at each depth.', 'Return the selected values from top to bottom.'],
  },
  binarytreemaximumpathsum: {
    statement: 'Find the maximum sum of a non-empty path in a binary tree; a path may begin and end at any nodes.',
    example: { input: 'root = [-10,9,20,null,null,15,7]', output: '42', explanation: 'The best path is 15 → 20 → 7, with sum 42.' },
    steps: ['Compute the best downward contribution from each child, clamping negative contributions to zero.', 'Use left + node + right as a candidate path whose highest point is the current node.', 'Return the best one-sided contribution to the parent while tracking the global maximum.'],
  },
  lowestcommonancestorofbinarytree: {
    statement: 'Return the lowest node in a binary tree that has both target nodes in its subtree, allowing a target to be an ancestor of the other.',
    example: { input: 'root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 1', output: '3', explanation: 'The root 3 is the first node whose left and right subtrees contain the two targets.' },
    steps: ['Return null for an empty node or when the current node is either target.', 'Search both subtrees recursively.', 'If both searches return a node, the current node is the lowest common ancestor; otherwise return the non-null result.'],
  },
  symmetrictreemirrorcheck: {
    statement: 'Determine whether a binary tree is a mirror of itself around its center.',
    example: { input: 'root = [1,2,2,3,4,4,3]', output: 'true', explanation: 'Corresponding left and right nodes match in value and mirrored position.' },
    steps: ['Compare the root’s left and right subtrees as a mirrored pair.', 'Require both nodes to be null or both to have equal values.', 'Recursively compare outer children and inner children in crossed order.'],
  },
  pathsumiiroottoleafpathswithtarget: {
    statement: 'Return every root-to-leaf path whose node values add up to the target sum.',
    example: { input: 'root = [5,4,8,11,null,13,4,7,2,null,null,5,1], targetSum = 22', output: '[[5,4,11,2],[5,8,4,5]]', explanation: 'Both root-to-leaf paths contain values totaling 22.' },
    steps: ['Append the current node value and subtract it from the remaining target.', 'At a leaf, save the path only when the remaining target is zero.', 'Backtrack by removing the current value before exploring another branch.'],
  },
  constructtreefrompreorderandinorder: {
    statement: 'Reconstruct a binary tree from its preorder and inorder traversals, whose values are unique.',
    example: { input: 'preorder = [3,9,20,15,7], inorder = [9,3,15,20,7]', output: '[3,9,20,null,null,15,7]', explanation: 'Preorder identifies root 3; inorder splits the remaining values into its left and right subtrees.' },
    steps: ['The next preorder value is the root of the current subtree.', 'Find that value in inorder to determine the left-subtree size and split.', 'Recursively build the left and right ranges, using a value-to-index map for fast lookup.'],
  },
});

const checklistNamedBstSection = renameTopicTitles(bstSection, {
  'lca-bst': 'Lowest Common Ancestor of a BST',
});
const treeCombinedSection = groupSection({ ...detailedTreesSection, title: 'Trees and Binary Search Trees' }, [detailedTreesSection, checklistNamedBstSection], [
  { id: 'tree-fundamentals', title: '10.1 Binary tree fundamentals', matches: (t) => /traversal|level order|symmetric|balanced|binary tree|diameter|maximum depth/.test(topicText(t)) },
  { id: 'tree-paths', title: '10.2 Tree path and subtree problems', matches: (t) => /path|subtree|ancestor|right side view|vertical|boundary/.test(topicText(t)) },
  { id: 'tree-bst', title: '10.3 Binary Search Trees (BST)', matches: (t) => /bst|binary search tree/.test(topicText(t)) },
  { id: 'tree-advanced', title: '10.4 Advanced tree structures', matches: () => true },
]);
const treeSectionWithFenwick: DSASection = {
  ...treeCombinedSection,
  subsections: treeCombinedSection.subsections?.map((subsection) =>
    subsection.id === 'tree-advanced'
      ? { ...subsection, topics: [...subsection.topics, ...fenwickChecklistProblems] }
      : subsection,
  ),
};

const linkedListOrganized = groupSection({ ...linkedListSection, title: 'Linked Lists' }, [linkedListSection], [
  { id: 'linked-list-foundations', title: 'Singly and doubly linked-list fundamentals', matches: (t) => t.type === 'lesson' },
  { id: 'linked-list-operations', title: 'Core linked-list operations', matches: (t) => /reverse|middle|remove|merge|sort|add two numbers|rotate/.test(topicText(t)) },
  { id: 'linked-list-cycles', title: 'Cycle detection and list intersections', matches: (t) => /cycle|intersection|intersect/.test(topicText(t)) },
  { id: 'linked-list-advanced', title: 'Advanced pointer patterns', matches: () => true },
]);

const heapsOrganized = groupSection({ ...heapsSection, title: 'Heaps and Priority Queues' }, [heapsSection], [
  { id: 'heap-fundamentals', title: 'Heap and priority-queue fundamentals', matches: (t) => t.type === 'lesson' },
  { id: 'heap-top-k', title: 'Top-K and order-statistic patterns', matches: (t) => /top k|kth|frequency|closest points|k closest/.test(topicText(t)) },
  { id: 'heap-merge', title: 'K-way merge and selection', matches: (t) => /merge k|smallest range|sorted lists|sort nearly/.test(topicText(t)) },
  { id: 'heap-scheduling', title: 'Scheduling and priority-queue problems', matches: () => true },
]);

const checklistNamedGreedySection = renameTopicTitles(greedySection, {
  ipo: 'Course of Action with a Heap: IPO',
});
const greedyOrganized = groupSection({ ...checklistNamedGreedySection, title: 'Greedy Algorithms' }, [checklistNamedGreedySection], [
  { id: 'greedy-fundamentals', title: 'Greedy choice and proof fundamentals', matches: (t) => t.type === 'lesson' },
  { id: 'greedy-jumps', title: 'Reachability and jump strategies', matches: (t) => /jump game|reach the end|minimum jumps/.test(topicText(t)) },
  { id: 'greedy-intervals', title: 'Scheduling and interval choices', matches: (t) => /interval|meeting|activity|schedule/.test(topicText(t)) },
  { id: 'greedy-optimization', title: 'Greedy optimization problems', matches: () => true },
]);

const logicalThinkingOrganized = groupSection(logicalThinkingSection, [logicalThinkingSection], [
  { id: 'problem-solving-fundamentals', title: 'Problem-solving patterns and implementation', matches: () => true },
]);

const mathCombinedSection = groupSection(mathsSection, [mathsSection], [
  { id: 'math-number-theory', title: 'Math fundamentals and number theory', matches: (t) => /prime|gcd|lcm|divisor|factorial|sieve|modular|number theory/.test(topicText(t)) || t.type === 'lesson' },
  { id: 'math-combinatorics', title: 'Combinatorics and counting', matches: () => true },
]);

function renameSubsections(section: DSASection, titles: Record<string, string>): DSASection {
  return {
    ...section,
    subsections: section.subsections?.map((subsection) => ({
      ...subsection,
      title: titles[subsection.id] ?? subsection.title,
    })),
  };
}

const sortingOrganized = renameSubsections({ ...sortingSection, title: 'Sorting Algorithms' }, {
  'sorting-1': 'Comparison sorting algorithms',
  'sorting-2': 'Efficient comparison sorts',
  'sorting-linear-and-interview': 'Sorting questions',
});
const binarySearchOrganized = renameSubsections(binarySearchSection, {
  'bs-theory': 'Binary search fundamentals',
  'bs-1d': 'Search in one-dimensional arrays',
  'bs-on-answers': 'Binary search on the answer',
  'bs-2d': 'Search in two-dimensional arrays',
});
const stacksOrganized = renameSubsections(stacksQueuesSection, {
  'sq-learning': '8.1 Stack',
  'sq-monotonic-stack': '8.3 Monotonic stack patterns',
  'sq-queue-deque': '8.2 Queue and deque',
});
const graphOrganized = groupSection({ ...graphsSection, title: 'Graphs' }, [graphsSection], [
  { id: 'graph-representation-traversal', title: '15.1 Graph representation and traversal', matches: (t) => /graph representation|graph concepts|bfs|dfs|island|flood fill|rotten orange|clone graph|keys and rooms|path exists|bipartite|minimum height trees/.test(topicText(t)) && !/topological|course schedule|parallel courses/.test(topicText(t)) },
  { id: 'graph-topological-sorting', title: '15.2 Topological sorting', matches: (t) => /course schedule|parallel courses|topological|alien dictionary|sort items by groups/.test(topicText(t)) },
  { id: 'graph-shortest-paths', title: '15.3 Shortest paths', matches: (t) => /shortest|dijkstra|network delay|cheapest flights|maximum probability|minimum effort|smallest number of neighbors|swim in rising water|valid path/.test(topicText(t)) },
  { id: 'graph-dsu', title: '15.4 Disjoint Set Union (DSU / Union-Find)', matches: (t) => /province|accounts? merge|redundant connection|network connected|stones removed|equations possible|satisfiability|string with swaps|minimize malware|regions cut by slashes|union.find|dsu/.test(topicText(t)) },
  { id: 'graph-mst', title: '15.5 Minimum spanning tree (MST)', matches: (t) => /minimum spanning|connecting cities|connect all points|water distribution/.test(topicText(t)) },
  { id: 'graph-scc-bridges', title: '15.6 Strongly connected components and bridges', matches: (t) => /critical connections|strongly connected|eventual safe states|longest cycle/.test(topicText(t)) },
  { id: 'graph-other-traversals', title: '15.1 Graph representation and traversal', matches: () => true },
]);
const dpOrganized = groupSection({ ...dpSection, title: 'Dynamic Programming' }, [dpSection], [
  { id: 'dp-fundamentals', title: '16.1 DP fundamentals', matches: (t) => t.type === 'lesson' },
  { id: 'dp-one-dimensional', title: '16.2 One-dimensional DP', matches: (t) => /climbing stairs|minimum cost climbing|fibonacci|house robber(?! iii)|decode ways|word break|perfect squares|coin change(?! ii)|combination sum iv|integer break|positive product|jump game|stone game iii|delete and earn|alternating subsequence|brainpower|frog jump|non-adjacent|stock/.test(topicText(t)) },
  { id: 'dp-grid', title: '16.3 Grid and two-dimensional DP', matches: (t) => /grid|matrix|triangle|falling path|cherry pickup|maximal square|dungeon game|unique paths/.test(topicText(t)) && !/longest increasing path/.test(topicText(t)) },
  { id: 'dp-knapsack-subset', title: '16.4 Knapsack and subset DP', matches: (t) => /knapsack|subset|partition equal|target sum|ones and zeroes|last stone weight|coin change ii|profitable schemes/.test(topicText(t)) && !/largest divisible subset/.test(topicText(t)) },
  { id: 'dp-lis-sequences', title: '16.5 Longest increasing subsequence and sequence DP', matches: (t) => /increasing subsequence|number of longest increasing|russian doll|longest common subsequence|uncrossed lines|repeated subarray|arithmetic subsequence|string chain|largest divisible subset/.test(topicText(t)) },
  { id: 'dp-strings', title: '16.6 String DP and edit distance', matches: (t) => /edit distance|distinct subsequences|interleaving|regular expression|wildcard|palindromic subsequence|palindrome partitioning|scramble string/.test(topicText(t)) },
  { id: 'dp-interval', title: '16.7 Interval DP', matches: (t) => /burst balloons|strange printer|minimum cost to cut|remove boxes|triangulation|matrix chain/.test(topicText(t)) },
  { id: 'dp-trees-graphs', title: '16.8 DP on trees and graphs', matches: (t) => /house robber iii|binary tree maximum path sum|longest increasing path|shortest path visiting|ways to stay/.test(topicText(t)) },
  { id: 'dp-one-dimensional-fallback', title: '16.2 One-dimensional DP', matches: () => true },
]);
const dpSectionWithCutting: DSASection = {
  ...dpOrganized,
  subsections: dpOrganized.subsections?.map((subsection) =>
    subsection.id === 'dp-interval'
      ? { ...subsection, topics: [...subsection.topics, minimumCostCutChecklistProblem] }
      : subsection,
  ),
};
const intervalsOrganized = renameSubsections(intervalsSection, {
  'intervals-foundations': 'Interval fundamentals',
  'intervals-problems': 'Interval algorithms and questions',
});
const bitsOrganized = renameSubsections(bitManipulationSection, {
  'bit-learn': 'Bit manipulation fundamentals',
  'bit-interview': 'Bit manipulation questions',
  'bit-advanced-maths': 'Number theory algorithms',
});
const triesOrganized = renameSubsections(triesSection, {
  'tries-theory': 'Trie fundamentals and prefix structures',
  'tries-problems': 'Trie questions',
});
const advancedPatternsOrganized = groupSection(
  { ...advancedPatternsSection, title: 'Advanced Problem-Solving Patterns' },
  [advancedPatternsSection],
  [
    { id: 'advanced-meet-in-middle', title: '19.1 Meet in the middle', matches: (t) => /meet in the middle|partition array into two|closest subsequence sum/.test(topicText(t)) },
    { id: 'advanced-sweep-line', title: '19.2 Sweep line and event processing', matches: (t) => /sweep line|skyline|meeting rooms ii|my calendar iii|rectangle area ii|divide intervals into minimum/.test(topicText(t)) },
    { id: 'advanced-bitmask-dp', title: '19.3 Bitmask DP', matches: (t) => /bitmask|partition to k equal|matchsticks to square|work sessions|shortest path visiting all nodes/.test(topicText(t)) },
    { id: 'advanced-randomization', title: '19.4 Randomization and reservoir sampling', matches: (t) => /reservoir sampling|linked list random node|random pick index|shuffle an array/.test(topicText(t)) },
    { id: 'advanced-design', title: '19.5 Design problems', matches: () => true },
  ],
);

const checklistProblemKeys = new Set(`
01matrix 3sum 3sumclosest 4sumii accountsmerge adddigits addstrings addtwonumbers aliendictionary allnodesdistancekinbinarytree alloonedatastructure allpathsfromsourcetotarget assigncookies balancedbinarytree basiccalculator basiccalculatorii besttimetobuyandsellstockii binarysearch binarysearchtreeiterator binarytreeinordertraversal binarytreelevelordertraversal binarytreelevelordertraversalii binarytreemaximumpathsum binarytreepostordertraversal binarytreepreordertraversal binarytreerightsideview bitwiseandofnumbersrange burstballoons candy capacitytoshippackageswithinddays carpooling cheapestflightswithinkstops cherrypickup cherrypickupii climbingstairs clonegraph closestsubsequencesum coinchange coinchangeii combinations combinationsum combinationsumii combinationsumiii combinationsumiv connectingcitieswithminimumcost constructbinarytreefrominorderandpostordertraversal constructbinarytreefrompreorderandinordertraversal containerwithmostwater contiguousarray convertsortedarraytobinarysearchtree copylistwithrandompointer corporateflightbookings countcompletetreenodes countingbits countnegativenumbersinasortedmatrix countofsmallernumbersafterself countprimes courseofactionwithaheapipo courseschedule coursescheduleii createmaximumnumber createsortedarraythroughinstructions criticalconnectionsinanetwork decodestring decodeways deleteandearn deletenodeinabst designaddandsearchwordsdatastructure designbrowserhistory designcirculardeque designcircularqueue designhashmap designhashset designtwitter designundergroundsystem diameterofbinarytree distinctsubsequences distributecoinsinbinarytree divideintervalsintominimumnumberofgroups dota2senate dungeongame editdistance employeefreetime excelsheetcolumnnumber excelsheetcolumntitle expressionaddoperators factorialtrailingzeroes fibonaccinumber findallanagramsinastring findallduplicatesinanarray findallnumbersdisappearedinanarray findeventualsafestates findfirstandlastpositionofelementinsortedarray findifpathexistsingraph findinmountainarray findkclosestelements findkpairswithsmallestsums findmedianfromdatastream findminimuminrotatedsortedarray findpeakelement findpeakelementii findpivotindex findthecitywiththesmallestnumberofneighborsatathresholddistance findthedifference findtheduplicatenumber findthehighestaltitude findtheindexofthefirstoccurrenceinastring firstbadversion firstuniquecharacterinastring floodfill fruitintobaskets gameoflife gasstation gcdofstrings generateparentheses graycode groupanagrams handofstraights happynumber houserobber houserobberii houserobberiii implementqueueusingstacks implementstackusingqueues implementstrstr insertdeletegetrandomo1 insertinterval insertintoabinarysearchtree integerbreak integertoroman intersectionoftwoarrays intersectionoftwolinkedlists intervallistintersections invertbinarytree ipo isomorphicstrings jumpgame jumpgameii jumpgamevi kclosestpointstoorigin kconcatenationmaximumsum keysandrooms kokoeatingbananas kthlargestelementinanarray kthlargestelementinastream kthsmallestelementinabst largestdivisiblesubset largestnumber largestrectangleinhistogram laststoneweight laststoneweightii lemonadechange lettercombinationsofaphonenumber lfucache linkedlistcycle linkedlistcycleii linkedlistrandomnode longestarithmeticsubsequence longestcommonprefix longestcommonsubsequence longestconsecutivesequence longestcycleinagraph longestincreasingpathinamatrix longestincreasingsubsequence longestpalindrome longestpalindromicsubsequence longestpalindromicsubstring longeststringchain longestsubstringwithatmostkdistinctcharacters lowestcommonancestorofabinarytree lowestcommonancestorofabst lrucache majorityelementii mapsumpairs matchstickstosquare maxareaofisland maxconsecutiveonesiii maximalrectangle maximalsquare maximumabsolutesumofanysubarray maximumalternatingsubsequencesum maximumaveragesubarrayi maximumdepthofbinarytree maximumgap maximumlengthofrepeatedsubarray maximumlengthofsubarraywithpositiveproduct maximumproductsubarray maximumsubarray maximumsumcircularsubarray maximumunitsonatruck maximumwidthofbinarytree maximumxoroftwonumbersinanarray medianoftwosortedarrays meetingrooms meetingroomsii meetingroomsiii mergeintervals mergeksortedlists mergesortedarray mergetwosortedlists middleofthelinkedlist mincostclimbingstairs mincosttoconnectallpoints minimizemalwarespread minimumabsolutedifferenceinbst minimumcosttocutastick minimumcosttomakeatleastonevalidpathinagrid minimumdepthofbinarytree minimumfallingpathsum minimumheighttrees minimumintervaltoincludeeachquery minimumnumberofarrowstoburstballoons minimumnumberofdaystodisconnectisland minimumnumberofrefuelingstops minimumnumberofworksessionstofinishthetasks minimumoperationstoreducextozero minimumpathsum minimumscoretriangulationofpolygon minimumsizesubarraysum minimumwindowsubstring minstack moststonesremovedwithsameroworcolumn movezeroes movingaveragefromdatastream multiplystrings mycalendari mycalendarii mycalendariii networkdelaytime nextgreaterelementi nextgreaterelementii nonoverlappingintervals nqueens numberof1bits numberofclosedislands numberofislands numberoflongestincreasingsubsequence numberofoperationstomakenetworkconnected numberofprovinces numberofrecentcalls numberofsubarraysofsizekandaveragethreshold numberofwaystostayinthesameplaceaftersomesteps oddevenlinkedlist onesandzeroes onlinestockspan optimizewaterdistributioninavillage pacificatlanticwaterflow palindromelinkedlist palindromepartitioning palindromepartitioningii palindromicsubstrings pancakesorting parallelcourses partitionarrayintotwoarraystominimizesumdifference partitionequalsubsetsum partitionlabels partitiontokequalsumsubsets pathsum pathsumii pathwithmaximumprobability pathwithminimumeffort perfectnumber perfectsquares permutationsii plusone poweroffour poweroftwo powxn profitableschemes queuereconstructionbyheight randompickindex rangesumqueryimmutable rangesumquerymutable ransomnote recoverbinarysearchtree rectangleareaii redundantconnection regionscutbyslashes regularexpressionmatching relativesortarray removealladjacentduplicatesinstring removeboxes removeduplicatesfromsortedarray removeelement removekdigits removenthnodefromendoflist reorganizestring repeatedsubstringpattern remove words restoreipaddresses reversebits reverselinkedlist reverselinkedlistii reversenodesinkgroup reversestring reversevowelsofastring romantointeger rotateimage rotatelist rottingoranges runningsumof1darray russiandollenvelopes sametree satisfiabilityofequalityequations scramblestring searcha2dmatrix searcha2dmatrixii searchinabinarysearchtree searchinrotatedsortedarray searchinrotatedsortedarrayii searchinsertposition searchsuggestionssystem serializeanddeserializebinarytree setmatrixzeroes setmismatch shortestpalindrome shortestpathinbinarymatrix shortestpathvisitingallnodes shortestsubarraywithsumatleastk shuffleanarray singlenumberii singlenumberiii slidingwindowmaximum smallestrangecoveringelementsfromklists smalleststringwithswaps snapshotarray solvingquestionswithbrainpower sortanarray sortcharactersbyfrequency sortcolors sortitemsbygroupsrespectingdependencies sortlist spiralmatrix spiralmatrixii splitarraylargestsum sqrtx squaresofasortedarray strangeprinter streamofcharacters stringcompression stringtointegeratoi subarraysumsdivisiblebyk subarrayswithkdifferentintegers subsets subsetsii sudokusolver sumofsubarrayminimums sumoftwointegers sumroottoleafnumbers superpow surroundedregions swapnodesinpairs swiminrisingwater symmetrictree targetsum taskscheduler theskylineproblem timebasedkeyvaluestore topkfrequentelements transposematrix twosum twosumiiinputarrayissorted triangle uglynumber uncrossedlines uniquepaths uniquepathsii validanagram validatebinarysearchtree validpalindromeii validparentheses wallsandgates wigglesortii wildcardmatching wordbreak wordpattern wordsearch wordsearchii zigzagconversion interleavingstring minimumflipstomakeaorbequaltoc implementtrieprefixtree
`.trim().split(/\s+/));

checklistProblemKeys.delete('remove');
checklistProblemKeys.delete('words');
checklistProblemKeys.add('reshapethematrix');
checklistProblemKeys.add('replacewords');
for (const key of `
4sum asteroidcollision baseballgame besttimetobuyandsellstock boatstosavepeople containsduplicate countcommasinrange countnodesequaltoaverageofsubtree dailytemperatures evaluatereversepolishnotation firstmissingpositive longestrepeatingcharacterreplacement longestsubstringwithoutrepeatingcharacters majorityelement maximumlengthsubstringwithtwooccurrences maximumproductofthreenumbers maximumproductoftwoelementsinanarray missingnumber permutationinstring permutations productofarrayexceptself removeduplicatesfromsortedlist removingminimumandmaximumfromarray reorderlist rotatearray singlenumber smallestdivisibledigitproducti smallestdivisibledigitproductii smallestmissingmultipleofk stonegameiii subarraysumequalsk trappingrainwater validpalindrome
`.trim().split(/\s+/)) checklistProblemKeys.add(key);
const checklistProblemAliases = new Map([
  ['findtheindexofthefirstoccurrenceinastringstrstr', 'implementstrstr'],
  ['lcainbinarysearchtree', 'lowestcommonancestorofabst'],
  ['lowestcommonancestorofabinarysearchtree', 'lowestcommonancestorofabst'],
  ['ipo', 'courseofactionwithaheapipo'],
  ['aliendictionaryorderofcharacters', 'aliendictionary'],
]);

function normalizeQuestionKey(value: string): string {
  return value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
}

function keepChecklistProblems(sections: DSASection[]): DSASection[] {
  return sections.map((section, index) => {
    if (index < 5) return section;
    const keep = (topic: DSATopic) => {
      if (topic.type !== 'problem') return true;
      const urlSlug = topic.leetcodeUrl?.match(/problems\/([^/]+)/)?.[1];
      const keys = [normalizeQuestionKey(topic.title), ...(urlSlug === undefined ? [] : [normalizeQuestionKey(urlSlug)])];
      return keys.some((key) => checklistProblemKeys.has(key) || checklistProblemKeys.has(checklistProblemAliases.get(key) ?? ''));
    };
    return {
      ...section,
      ...(section.topics ? { topics: section.topics.filter(keep) } : {}),
      ...(section.subsections
        ? {
            subsections: section.subsections
              .map((subsection) => ({ ...subsection, topics: subsection.topics.filter(keep) }))
              .filter((subsection) => subsection.topics.length > 0),
          }
        : {}),
    };
  });
}

export const dsaSections: DSASection[] = ensureUniqueTopicRoutes(addCurriculumLessons(keepChecklistProblems([
  complexityFoundationsSection,
  cppBasicsSection,
  stlSection,
  logicalThinkingOrganized,
  patternsSection,
  sortingOrganized,
  arraySection,
  stringSection,
  windowSection,
  hashingCombinedSection,
  binarySearchOrganized,
  linkedListOrganized,
  stacksOrganized,
  recursionCombinedSection,
  treeSectionWithFenwick,
  heapsOrganized,
  greedyOrganized,
  intervalsOrganized,
  bitsOrganized,
  graphOrganized,
  dpSectionWithCutting,
  triesOrganized,
  mathCombinedSection,
  advancedPatternsOrganized,
])));
