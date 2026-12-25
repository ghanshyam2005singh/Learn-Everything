import type { DSASection, DSATopic } from '@/types/dsa';

type ConceptProfile = {
  definition: string;
  intuition: string;
  why: string;
  when: string;
  workflow: string[];
  mistakes: string[];
  complexity: string;
  code?: string;
  codeSamples?: Array<{ title: string; code: string; explanation: string }>;
  algorithmDetails?: string;
};

const profiles: Record<string, ConceptProfile> = {
  'sorting-1': {
    definition: 'Comparison sorts put values in order by comparing elements. Bubble sort swaps adjacent inversions, selection sort chooses the smallest remaining value, and insertion sort inserts each value into a sorted prefix.',
    intuition: 'A sort is correct when every earlier value is no greater than every later value. Bubble sort grows a sorted suffix, selection sort grows a sorted prefix, and insertion sort maintains a sorted prefix while shifting larger values.',
    why: 'Sorting turns unordered data into structure. Once ordered, duplicates are adjacent, binary search becomes possible, and greedy choices often become easy to inspect.',
    when: 'Use a comparison sort for arbitrary values or custom ordering. Learn the implementations to understand stability, memory, and worst-case behavior; production C++ normally uses std::sort.',
    workflow: ['Choose a key and ordering, and decide whether equal items must retain their input order.', 'State the invariant after each pass or recursive call.', 'Handle empty and single-element ranges as base cases.', 'Check time, auxiliary memory, stability, and worst-case behavior.'],
    mistakes: ['Confusing stable sorting with sorting equal keys into a deterministic order.', 'Ignoring the comparator strict-weak-order requirement.', 'Claiming O(n log n) for every quicksort input without accounting for its worst case.'],
    complexity: 'Bubble, selection, and insertion sort are O(n^2) average/worst; insertion is O(n) on already sorted input. Merge sort is O(n log n) time and O(n) extra memory. Quick sort is average O(n log n), worst O(n^2).',
    algorithmDetails: '| Algorithm | Core operation | Best | Average/Worst | Extra space | Stable |\n|---|---|---:|---:|---:|---|\n| Bubble | Swap adjacent inversions | O(n) with early exit | O(n^2) | O(1) | Yes |\n| Selection | Select minimum for each position | O(n^2) | O(n^2) | O(1) | Usually no |\n| Insertion | Shift into sorted prefix | O(n) | O(n^2) | O(1) | Yes |',
    codeSamples: [
      {
        title: 'Bubble sort with early exit',
        explanation: 'Each pass moves the largest unsorted value to the end. The flag avoids extra passes when a pass makes no swaps.',
        code: `void bubbleSort(vector<int>& a) {
    for (int end = static_cast<int>(a.size()) - 1; end > 0; --end) {
        bool swapped = false;
        for (int i = 0; i < end; ++i) {
            if (a[i] > a[i + 1]) {
                swap(a[i], a[i + 1]);
                swapped = true;
            }
        }
        if (!swapped) break;
    }
}`,
      },
      {
        title: 'Selection sort',
        explanation: 'At each index, find the smallest value in the unsorted suffix and place it at the boundary.',
        code: `void selectionSort(vector<int>& a) {
    for (int i = 0; i < static_cast<int>(a.size()); ++i) {
        int smallest = i;
        for (int j = i + 1; j < static_cast<int>(a.size()); ++j) {
            if (a[j] < a[smallest]) smallest = j;
        }
        swap(a[i], a[smallest]);
    }
}`,
      },
      {
        title: 'Insertion sort',
        explanation: 'The prefix before i is sorted. Shift larger values right and place the current value into the gap.',
        code: `void insertionSort(vector<int>& a) {
    for (int i = 1; i < static_cast<int>(a.size()); ++i) {
        int value = a[i];
        int j = i;
        while (j > 0 && a[j - 1] > value) {
            a[j] = a[j - 1];
            --j;
        }
        a[j] = value;
    }
}`,
      },
    ],
  },
  'sorting-2': {
    definition: 'Efficient comparison sorts reduce comparisons by dividing and merging (merge sort), partitioning around a pivot (quicksort), or maintaining a heap (heapsort).',
    intuition: 'Merge sort solves two halves and merges their sorted outputs; quicksort partitions values around a pivot; heapsort repeatedly moves the heap maximum into its final suffix position.',
    why: 'Quadratic sorts become impractical as input grows. Divide-and-conquer and heaps provide scalable alternatives with distinct memory and stability tradeoffs.',
    when: 'Use merge sort when stability or linked-list sorting matters; use heap sort for in-place worst-case guarantees; understand quicksort for its common cache-friendly performance.',
    workflow: ['Define the subrange or heap invariant.', 'Prove every partition/merge preserves all input values.', 'Handle duplicate keys and empty partitions.', 'Measure both auxiliary memory and recursion depth.'],
    mistakes: ['Losing values during a merge or partition.', 'Using a pivot strategy that degenerates on sorted or duplicate-heavy input.', 'Forgetting heap child indexes are zero-based: 2*i+1 and 2*i+2.'],
    complexity: 'Merge and heap sort are O(n log n) worst-case. Quick sort is O(n log n) average and O(n^2) worst-case. Merge uses O(n) auxiliary memory; heap sort is O(1) auxiliary memory.',
    algorithmDetails: '| Algorithm | Core operation | Worst time | Extra space | Stable |\n|---|---|---:|---:|---|\n| Merge sort | Recursively split, then merge | O(n log n) | O(n) | Yes |\n| Quicksort | Partition around a pivot | O(n^2), average O(n log n) | O(log n) average stack | Usually no |\n| Heapsort | Extract heap maximum into suffix | O(n log n) | O(1) | No |',
    codeSamples: [
      {
        title: 'Merge sort on a half-open range',
        explanation: 'The range [left,right) is split until size one, then two sorted halves are merged back.',
        code: `void mergeSort(vector<int>& a, int left, int right) {
    if (right - left <= 1) return;
    int mid = left + (right - left) / 2;
    mergeSort(a, left, mid);
    mergeSort(a, mid, right);
    vector<int> merged;
    int i = left, j = mid;
    while (i < mid && j < right) {
        if (a[i] <= a[j]) merged.push_back(a[i++]);
        else merged.push_back(a[j++]);
    }
    while (i < mid) merged.push_back(a[i++]);
    while (j < right) merged.push_back(a[j++]);
    copy(merged.begin(), merged.end(), a.begin() + left);
}`,
      },
      {
        title: 'Three-way quicksort partition',
        explanation: 'The partition creates < pivot, == pivot, and > pivot regions. Recursion skips the equal region, which handles duplicate-heavy input well.',
        code: `void quickSort(vector<int>& a, int left, int right) {
    if (left >= right) return;
    int pivot = a[left + (right - left) / 2];
    int less = left, current = left, greater = right;
    while (current <= greater) {
        if (a[current] < pivot) swap(a[less++], a[current++]);
        else if (a[current] > pivot) swap(a[current], a[greater--]);
        else ++current;
    }
    quickSort(a, left, less - 1);
    quickSort(a, greater + 1, right);
}`,
      },
      {
        title: 'Heapsort',
        explanation: 'Build a max heap, then repeatedly swap its root with the last heap item and restore the heap over the shorter prefix.',
        code: `void siftDown(vector<int>& a, int size, int root) {
    while (2 * root + 1 < size) {
        int child = 2 * root + 1;
        if (child + 1 < size && a[child] < a[child + 1]) ++child;
        if (a[root] >= a[child]) break;
        swap(a[root], a[child]);
        root = child;
    }
}
void heapSort(vector<int>& a) {
    int n = static_cast<int>(a.size());
    for (int i = n / 2 - 1; i >= 0; --i) siftDown(a, n, i);
    for (int end = n - 1; end > 0; --end) {
        swap(a[0], a[end]);
        siftDown(a, end, 0);
    }
}`,
      },
    ],
  },
  'sorting-linear-and-interview': {
    definition: 'Counting sort counts occurrences in a bounded integer range; radix sort stably processes digits; bucket sort distributes values into ranges and sorts within buckets.',
    intuition: 'If values are small integers, count how often each occurs. If values have digits or fit buckets, process those structured positions instead of comparing whole values.',
    why: 'Comparison sorting has an Omega(n log n) lower bound in the general case. Counting/radix/bucket methods can beat it only by using extra assumptions.',
    when: 'Use counting sort when the integer range k is manageable; radix sort for fixed-width keys; bucket sort when values distribute suitably and bucket sorting remains cheap.',
    workflow: ['Identify the domain assumption and range size.', 'Build counts or buckets without losing duplicates.', 'Reconstruct output in the required order.', 'Include range/bucket memory in complexity.'],
    mistakes: ['Using a frequency array when max-min is huge.', 'Assuming bucket sort is always linear regardless of distribution.', 'Ignoring negative values or digit-width details.'],
    complexity: 'Counting sort takes O(n+k) time and O(k) auxiliary memory for a range of k values. Radix sort takes O(d(n+b)) for d digits and base b.',
    algorithmDetails: '| Algorithm | Required assumption | Typical time | Extra space |\n|---|---|---:|---:|\n| Counting sort | Manageable integer range k | O(n+k) | O(n+k) |\n| Radix sort | Fixed-width/nonnegative keys and stable digit pass | O(d(n+b)) | O(n+b) |\n| Bucket sort | Values distribute reasonably across buckets | Expected O(n+k) | O(n+k) |',
    codeSamples: [
      {
        title: 'Counting sort for a manageable integer range',
        explanation: 'Offset by the minimum value so negative values map to valid count indexes, then write each value back according to its frequency.',
        code: `void countingSort(vector<int>& a) {
    if (a.empty()) return;
    auto [minimum, maximum] = minmax_element(a.begin(), a.end());
    int offset = *minimum;
    vector<int> count(static_cast<size_t>(*maximum - *minimum + 1), 0);
    for (int value : a) ++count[static_cast<size_t>(value - offset)];
    int write = 0;
    for (size_t i = 0; i < count.size(); ++i) {
        while (count[i]-- > 0) a[write++] = static_cast<int>(i) + offset;
    }
}`,
      },
      {
        title: 'Stable radix sort for nonnegative integers',
        explanation: 'Each digit pass is stable, so the ordering established by less-significant digits is preserved.',
        code: `void radixSort(vector<int>& a) {
    if (a.empty()) return;
    int maximum = *max_element(a.begin(), a.end());
    vector<int> output(a.size());
    for (long long place = 1; maximum / place > 0; place *= 10) {
        int count[10] = {};
        for (int value : a) ++count[(value / place) % 10];
        for (int digit = 1; digit < 10; ++digit) count[digit] += count[digit - 1];
        for (int i = static_cast<int>(a.size()) - 1; i >= 0; --i) {
            int digit = (a[i] / place) % 10;
            output[--count[digit]] = a[i];
        }
        a.swap(output);
    }
}`,
      },
      {
        title: 'Bucket sort for values in [0,1)',
        explanation: 'The range assumption maps each value to a bucket. Insertion sort orders each bucket; a skewed distribution can reduce the expected-time advantage.',
        code: `void bucketSort(vector<double>& a) {
    vector<vector<double>> buckets(a.size());
    for (double value : a) {
        size_t index = static_cast<size_t>(value * a.size());
        buckets[index].push_back(value);
    }
    size_t write = 0;
    for (auto& bucket : buckets) {
        sort(bucket.begin(), bucket.end());
        for (double value : bucket) a[write++] = value;
    }
}`,
      },
    ],
  },
  'array-traversal': {
    definition: 'An array stores elements in contiguous memory and supports constant-time indexed access.',
    intuition: 'An index is an offset from the first element. Scanning indices in order is predictable and cache-friendly; a write pointer can compact selected values into the prefix.',
    why: 'Arrays are the base representation for many algorithms. Correct index boundaries and in-place updates are prerequisites for matrices, windows, sorting, and dynamic programming.',
    when: 'Use an array/vector when the collection is indexed, dense, and mostly processed by position. Prefer linked structures only when their update/access tradeoffs actually fit.',
    workflow: ['Write the valid index range as [0,n).', 'Choose read and write indexes and state what each prefix means.', 'Check empty and one-element inputs before using front/back indexes.', 'Use a sufficiently wide type for sums and products.'],
    mistakes: ['Reading index n, which is one past the end.', 'Overwriting unread elements during compaction.', 'Starting accumulation with int zero when the sum can overflow int.'],
    complexity: 'Index access/update is O(1); a full scan is O(n). In-place algorithms use O(1) auxiliary memory, while a new result array uses O(n).',
    code: `int removeValue(vector<int>& a, int value) {
    int write = 0;
    for (int read = 0; read < static_cast<int>(a.size()); ++read) {
        if (a[read] == value) continue;
        a[write] = a[read];
        ++write;
    }
    return write;
}`,
  },
  'array-prefix-sums': {
    definition: 'A prefix sum stores cumulative totals so a range query becomes the difference of two cumulative values. A suffix sum stores cumulative totals from the other direction.',
    intuition: 'The total before a boundary minus the total before an earlier boundary leaves only the range between them. Prefix/suffix products use the same idea for values on either side of an index.',
    why: 'Repeatedly summing every queried range costs O(n) per query. Preprocessing cumulative values makes each static range-sum query O(1). Difference arrays similarly turn many range updates into boundary changes.',
    when: 'Use prefix sums for static range queries and subarray sums; frequency maps of prefix states when values can be negative; suffix/prefix products when division is disallowed; difference arrays for offline range additions.',
    workflow: ['Choose a half-open convention: prefix[0]=0 and prefix[i+1] includes a[i].', 'For inclusive [l,r], calculate prefix[r+1]-prefix[l].', 'For subarray target k, at running sum s look for a previous s-k.', 'For suffix data, state clearly whether suffix[i] includes a[i].'],
    mistakes: ['Mixing inclusive and half-open boundaries.', 'Assuming a sliding window works when negative numbers can break monotonicity.', 'Using int for potentially large cumulative sums.', 'Forgetting duplicate prefix sums represent multiple earlier choices.'],
    complexity: 'Build takes O(n) time and O(n) space; static range queries are O(1). Prefix-frequency counting is O(n) expected time and O(n) space.',
    code: `vector<int> a = {3, 1, 4, 2};
vector<long long> prefix(a.size() + 1, 0), suffix(a.size() + 1, 0);
for (size_t i = 0; i < a.size(); ++i)
    prefix[i + 1] = prefix[i] + a[i];
for (size_t i = a.size(); i > 0; --i)
    suffix[i - 1] = suffix[i] + a[i - 1];
long long sumFromLeft = prefix[3] - prefix[1]; // a[1] + a[2]
long long sumFromRight = suffix[1]; // a[1] + a[2] + a[3]`,
  },
  'array-kadane': {
    definition: 'Kadane’s algorithm finds the maximum sum of a non-empty contiguous subarray by retaining the best subarray that ends at the current position.',
    intuition: 'At each value x, any best subarray ending here either starts fresh at x or extends the best one ending just before x. A negative running sum can only hurt future sums, so discard it.',
    why: 'Enumerating all O(n^2) ranges is unnecessary because the best state at each endpoint summarizes every earlier choice relevant to the future.',
    when: 'Use for maximum contiguous-subarray sums. Track both maximum and minimum products for product variants because multiplying by a negative swaps their roles; handle circular arrays by excluding a minimum-sum middle range.',
    workflow: ['Initialize current and best from the first element for a non-empty answer.', 'For each next value, choose max(value, current+value).', 'Update the global best after extending or restarting.', 'For product, keep max-ending and min-ending states; for circular sum, guard the all-negative case.'],
    mistakes: ['Initializing best to zero when all values may be negative.', 'Confusing a subsequence with a contiguous subarray.', 'Tracking only the maximum product when a negative can turn a minimum into a maximum.'],
    complexity: 'Maximum subarray sum is O(n) time and O(1) extra space.',
    code: `long long maxSubarraySum(const vector<int>& a) {
    long long current = a[0], best = a[0];
    for (size_t i = 1; i < a.size(); ++i) {
        current = max<long long>(a[i], current + a[i]);
        best = max(best, current);
    }
    return best;
}`,
  },
  'array-matrices': {
    definition: 'A matrix is a two-dimensional array addressed by row and column; in a vector-of-vectors, each row is separately stored.',
    intuition: 'Treat each cell as a coordinate (r,c), define allowed neighbor directions, and keep row and column bounds explicit.',
    why: 'Grids model images, boards, maps, and tabular dynamic-programming states. Most bugs are boundary or visitation errors, not the core idea.',
    when: 'Use row/column scans for transformations; BFS/DFS for connectivity; boundary shrinking for spiral traversal; ordered search from a matrix corner when rows and columns are sorted.',
    workflow: ['Read dimensions and handle empty matrices before accessing row zero.', 'Use 0<=r<rows and 0<=c<cols for every neighbor.', 'Mark visited when enqueuing/pushing to prevent duplicates.', 'For in-place transforms, preserve original markers before writing new values.'],
    mistakes: ['Using rows for the column bound in non-square matrices.', 'Marking cells only when removed from the queue and enqueueing duplicates.', 'Letting newly written zeroes trigger more row/column updates.'],
    complexity: 'A full traversal is O(rows*columns); visited storage is O(rows*columns), while many transforms can be done in O(1) extra space.',
    code: `long long sumMatrix(const vector<vector<int>>& matrix) {
    long long total = 0;
    for (size_t row = 0; row < matrix.size(); ++row) {
        for (size_t col = 0; col < matrix[row].size(); ++col) {
            total += matrix[row][col];
        }
    }
    return total;
}`,
  },
  'array-cyclic-sort': {
    definition: 'Cyclic sort places values directly at their matching indexes when the value range has a known correspondence to positions.',
    intuition: 'If value x belongs at index x-1, swap it there and keep examining the value displaced into the current position.',
    why: 'The input itself can serve as the placement table, avoiding a separate set when values are constrained to a compact range.',
    when: 'Use only when constraints establish the value/index mapping (often values in [1,n] or [0,n]).',
    workflow: ['Check whether each value maps to a valid index.', 'While the current value is not in its correct slot, swap it into that slot.', 'Guard duplicates to avoid swapping the same values forever.', 'Scan afterward to find positions whose value is missing or misplaced.'],
    mistakes: ['Applying the method without the required value range.', 'Forgetting duplicate-value guards.', 'Using value as an index without validating its bounds.'],
    complexity: 'O(n) time because each successful swap places an item, and O(1) auxiliary space.',
  },
  'array-math-greedy': {
    definition: 'Array math/greedy problems use a global invariant, counting argument, or local choice rather than a single traversal template.',
    intuition: 'Ask what information about the processed prefix is sufficient to determine the next decision: a candidate/count, a hash set, a sorted pair of pointers, or a running best.',
    why: 'A clever invariant can replace brute force while using constant or linear memory.',
    when: 'Choose the pattern from the constraint and required result: voting for guaranteed majorities, hashing for complements, sorting/pointers for unique tuples, XOR for paired values.',
    workflow: ['Write the brute-force search and its complexity first.', 'Identify the invariant that removes repeated work.', 'Prove why each element/choice can be discarded or retained.', 'Test duplicates, negative values, and overflow.'],
    mistakes: ['Using a majority-candidate algorithm when the input does not guarantee a majority without verifying the candidate.', 'Forgetting duplicate suppression in tuple output.', 'Assuming a greedy choice is optimal without proof.'],
    complexity: 'Varies by invariant: common methods are O(n) expected time with hashing, O(n log n) with sorting, or O(n) time and O(1) extra space.',
  },
  'string-fundamentals': {
    definition: 'A string is an ordered sequence of characters; common tasks compare character frequencies, prefixes, mappings, and parsed tokens.',
    intuition: 'Treat a string like an array of symbols, but define whether indexing means bytes, code units, or user-perceived characters.',
    why: 'Text problems often become simple once the needed state is identified: a frequency table, two-way mapping, or scan boundary.',
    when: 'Use a frequency array for a known alphabet, a hash map for arbitrary symbols, and two maps when a mapping must be one-to-one.',
    workflow: ['Check lengths and character domain.', 'Choose counts, mappings, or direct scan based on the requirement.', 'State whether case, spaces, or Unicode matter.', 'Test empty strings, repeated characters, and boundary tokens.'],
    mistakes: ['Assuming arbitrary text is lowercase English.', 'Checking only one direction for a bijection.', 'Indexing a frequency array with an unchecked character offset.'],
    complexity: 'Most one-pass string algorithms are O(n) time; auxiliary space is O(alphabet) for a fixed alphabet or O(distinct characters) with a map.',
  },
  'string-palindromes': {
    definition: 'A palindrome reads the same forward and backward. A substring is contiguous; a subsequence may skip characters.',
    intuition: 'Every palindrome has a center: one character for odd length or a gap between characters for even length.',
    why: 'Expanding around centers explores all possible palindrome centers in linear extra space, unlike checking every substring independently.',
    when: 'Use center expansion for longest/count palindromic substrings; use interval DP for palindromic subsequences or partition costs.',
    workflow: ['Try both odd and even centers at each position.', 'Expand while endpoints are in bounds and characters match.', 'Update the answer before moving the center.', 'Distinguish contiguous substring tasks from subsequence tasks.'],
    mistakes: ['Checking only odd-length centers.', 'Confusing substring and subsequence.', 'Updating the best range with an off-by-one endpoint.'],
    complexity: 'Center expansion is O(n^2) worst-case time and O(1) extra space; DP variants commonly use O(n^2) time and memory.',
    code: `int expand(const string& s, int left, int right) {
    while (left >= 0 && right < static_cast<int>(s.size())
           && s[left] == s[right]) {
        --left;
        ++right;
    }
    return right - left - 1;
}`,
  },
  'string-matching': {
    definition: 'String matching searches for a pattern inside a text while avoiding unnecessary re-comparisons.',
    intuition: 'When a partial match fails, previously matched characters can reveal how far the pattern may safely shift.',
    why: 'Naively restarting at every text position can repeat work and take O(n*m). Prefix-function/KMP retains useful matched-prefix state.',
    when: 'Use built-in find for a simple library solution; learn KMP for deterministic linear-time matching and repeated-pattern problems.',
    workflow: ['Build the pattern prefix/failure table.', 'Compare the current text character with the current pattern state.', 'On mismatch, fall back using the table rather than restarting.', 'Report the start index when the whole pattern matches.'],
    mistakes: ['Advancing the text after a mismatch when fallback should reuse it.', 'Building the prefix table with the wrong prefix length.', 'Forgetting empty-pattern behavior.'],
    complexity: 'KMP builds the prefix table in O(m), scans in O(n), and uses O(m) auxiliary space.',
  },
  'string-construction': {
    definition: 'Parsing and construction problems scan text while maintaining a compact state such as a number, stack, or output prefix.',
    intuition: 'Consume each character exactly when its meaning is known; keep the output or state that future characters depend on.',
    why: 'Explicit state makes token boundaries, sign handling, escaping, and overflow behavior predictable.',
    when: 'Use a single scan for simple grammars, a stack for nested structure, and a tokenizer/state machine when syntax has multiple modes.',
    workflow: ['Write the grammar and stopping rules.', 'Define state variables and valid transitions.', 'Guard arithmetic before overflow occurs.', 'Test leading spaces, signs, empty input, nesting, and invalid boundaries.'],
    mistakes: ['Continuing after the first invalid character when parsing rules require stopping.', 'Overflowing before checking the next digit.', 'Using repeated string concatenation in a large loop.'],
    complexity: 'Typically O(n) scan time and O(n) output/state space; stack-based parsing uses O(n) worst-case stack memory.',
  },
  'window-two-pointers': {
    definition: 'Two pointers maintain two positions in a sequence and move them according to an invariant, often exploiting sorted order.',
    intuition: 'A decision at the endpoints eliminates many candidate pairs at once. The proof is usually that moving the other pointer cannot improve the answer.',
    why: 'This reduces pair enumeration from O(n^2) to a linear scan after sorting or when input order provides the needed structure.',
    when: 'Use on sorted arrays, pair/triplet sums, deduplication, and opposing-boundary optimization. Sorting may add O(n log n) and mutate order.',
    workflow: ['State what the pointer interval still represents.', 'Choose a monotonic decision that safely discards candidates.', 'Move at least one pointer each iteration.', 'Skip duplicates when results must be unique.'],
    mistakes: ['Using opposing pointers on unsorted input without a valid invariant.', 'Moving both pointers when only one is justified.', 'Forgetting duplicate skipping or index distinctness.'],
    complexity: 'A two-pointer scan is O(n); sorting first makes common tuple problems O(n log n) or O(n^2) for three/four-sum with nested scans.',
  },
  'window-fixed': {
    definition: 'A fixed-size sliding window maintains a statistic for the last k contiguous elements.',
    intuition: 'Adjacent windows share k-1 elements, so remove the departing value and add the entering value instead of recomputing the whole window.',
    why: 'It reduces repeated range work from O(n*k) to O(n).',
    when: 'Use when every candidate range has the same known length; frequency windows work for anagram/permutation checks.',
    workflow: ['Compute the first window state.', 'For each step, remove the leftmost outgoing element.', 'Add the incoming element.', 'Evaluate only after the window reaches size k.'],
    mistakes: ['Evaluating partial windows as full windows.', 'Removing index i-k+1 instead of i-k.', 'Comparing frequency arrays before the first complete window.'],
    complexity: 'O(n) time; O(1) state for sums or O(alphabet) for frequency windows.',
  },
  'window-variable': {
    definition: 'A variable-size sliding window expands and contracts while maintaining a condition over a contiguous range.',
    intuition: 'When the condition is monotone under removing elements, grow until valid/invalid, then shrink while preserving the answer or counting valid ranges.',
    why: 'It can replace checking all O(n^2) subarrays with an O(n) two-pointer scan.',
    when: 'Use for nonnegative-sum constraints, distinct-count limits, and minimum/maximum valid windows. Prefix sums or other methods may be needed with negative values.',
    workflow: ['Define exactly what the window contains.', 'Add the new right element and update its state.', 'Shrink from the left under the condition required by the task.', 'Update best length or count at the correct point in the loop.'],
    mistakes: ['Assuming validity is monotone when negative numbers are present.', 'Counting windows before or after shrinking incorrectly.', 'Forgetting to remove zero-frequency keys from a map.'],
    complexity: 'O(n) time when each pointer only moves forward; state memory is O(distinct values in the window).',
  },
  'window-monotonic-deque': {
    definition: 'A monotonic deque stores candidate indexes in order while their values remain increasing or decreasing.',
    intuition: 'A newer value that is at least as large as an older candidate dominates it for future maximum windows because it expires later.',
    why: 'It supports sliding-window minimum/maximum in amortized O(1) per element instead of scanning each window.',
    when: 'Use for sliding-window max/min and constrained subarray problems that need a monotone candidate frontier.',
    workflow: ['Remove expired indexes from the front.', 'Remove dominated values from the back.', 'Insert the current index.', 'Read the best candidate from the front once a full window exists.'],
    mistakes: ['Storing values instead of indexes when expiration depends on position.', 'Using <= versus < without deciding how equal values are handled.', 'Forgetting each index is inserted and removed at most once.'],
    complexity: 'O(n) amortized time and O(k) deque memory for a window of size k.',
  },
  'hashing-foundations': {
    definition: 'A hash table maps keys to buckets so membership, insertion, and lookup are average O(1).',
    intuition: 'Store a summary of what has already been seen so a later item can query it instead of rescanning the prefix.',
    why: 'Hashing trades memory for expected constant-time lookup, enabling complements, frequencies, and prefix-state counting.',
    when: 'Use unordered_map/set for lookup-heavy tasks with hashable keys; use ordered map/set when sorted iteration or bounds are required.',
    workflow: ['Choose a key representing the needed state.', 'Query the prior state before inserting the current one when empty-prefix cases matter.', 'Store counts or earliest/latest indexes according to the question.', 'Account for collisions and worst-case behavior.'],
    mistakes: ['Inserting before querying and counting the current item when it should not qualify.', 'Overwriting the earliest index when longest-range logic needs it.', 'Using a hash table when deterministic ordered operations are required.'],
    complexity: 'Expected O(n) total for n hash operations, with O(n) space; a single operation can degrade under heavy collisions.',
  },
  'hashing-problems': {
    definition: 'Hashing problems turn values or prefix states into keys for fast existence, count, or grouping queries.',
    intuition: 'Ask what would make two prefixes or elements compatible; store exactly that normalized key.',
    why: 'A set can recognize sequence starts, a map can count complements, and a canonical key can group equivalent objects.',
    when: 'Use for duplicates, anagrams, subarray sums, and average-linear connectivity/grouping tasks.',
    workflow: ['Define key and value meaning precisely.', 'Handle empty/initial state explicitly.', 'Update in the correct query-before-insert order.', 'Consider integer overflow in key arithmetic.'],
    mistakes: ['Using raw prefix sums instead of the required difference/remainder.', 'Failing to normalize equivalent keys.', 'Ignoring negative modulo behavior in C++.'],
    complexity: 'Most hash-based solutions use O(n) expected time and O(n) additional space.',
  },
  'bs-theory': {
    definition: 'Binary search repeatedly removes half of a sorted or monotone search space.',
    intuition: 'The comparison tells which half cannot contain the answer; maintain a boundary invariant so the remaining interval always contains the candidate.',
    why: 'It reduces linear search to logarithmic time and can search not only arrays but any monotone yes/no condition.',
    when: 'Use on sorted data, first/last true boundaries, rotated arrays with a proven split rule, or a monotone answer feasibility predicate.',
    workflow: ['Define the search domain and invariant.', 'Choose inclusive or half-open bounds and keep them consistent.', 'Ensure every iteration shrinks the interval.', 'Prove the answer boundary and handle no-solution cases.'],
    mistakes: ['Infinite loops from wrong midpoint updates.', 'Overflow in (left+right)/2.', 'Binary-searching an answer without proving feasibility is monotone.'],
    complexity: 'O(log n) comparisons and O(1) iterative auxiliary space; answer search costs O(log range * feasibility-check cost).',
    code: `int lowerBound(const vector<int>& a, int target) {
    int left = 0, right = static_cast<int>(a.size());
    while (left < right) {
        int mid = left + (right - left) / 2;
        if (a[mid] < target) left = mid + 1;
        else right = mid;
    }
    return left;
}`,
  },
  'bs-1d': {
    definition: 'Searching a sorted one-dimensional array finds exact values or boundary positions such as first >= target.',
    intuition: 'Each comparison eliminates the half that cannot contain the requested boundary.',
    why: 'Sorted order makes candidate membership monotone across indexes.',
    when: 'Use lower_bound/upper_bound for duplicate ranges and classic binary search for exact membership.',
    workflow: ['Decide whether result means any match, first >= x, or first > x.', 'Use a half-open [left,right) interval for lower_bound.', 'Test target below, inside, and above the array and duplicate runs.'],
    mistakes: ['Returning an arbitrary equal position when the first occurrence is required.', 'Dereferencing end().', 'Forgetting insertion position can equal n.'],
    complexity: 'O(log n) time and O(1) extra space.',
  },
  'bs-on-answers': {
    definition: 'Binary search on the answer searches a numeric range where a feasibility predicate changes monotonically from false to true or true to false.',
    intuition: 'For a guessed answer, run a checker. If it is feasible, decide whether a better answer can lie on one side; otherwise discard that side.',
    why: 'Optimization problems often hide a monotone decision version that is easier to test than directly optimize.',
    when: 'Use for minimum capacity/speed/time or maximum achievable value when a greedy/check routine evaluates a candidate.',
    workflow: ['Write `feasible(x)` and prove its monotonic direction.', 'Find valid low/high bounds.', 'Binary-search the first feasible or last feasible value.', 'Check integer overflow and answer-boundary termination.'],
    mistakes: ['Using a checker whose result is not monotone.', 'Wrong binary-search direction for minimum versus maximum.', 'Bounds that exclude a valid answer.'],
    complexity: 'O(log R * C), where R is answer-range size and C is one feasibility check.',
  },
  'bs-2d': {
    definition: 'Two-dimensional binary search exploits order across rows, columns, or a flattened matrix.',
    intuition: 'If rows are sorted and each next row begins after the previous, a matrix is one sorted virtual array; if rows and columns are sorted separately, a corner walk can eliminate a row or column.',
    why: 'The matrix ordering lets each comparison discard a large region.',
    when: 'Use flattening only when the entire matrix is globally sorted; use staircase search when both dimensions are independently sorted.',
    workflow: ['Identify the exact row/column ordering guarantee.', 'Map a virtual index to row/column if globally sorted.', 'For staircase search, start at top-right or bottom-left.', 'Handle ragged/empty dimensions if input allows them.'],
    mistakes: ['Flattening a matrix that is only row-and-column sorted.', 'Using columns as row bounds.', 'Off-by-one while mapping virtual indexes.'],
    complexity: 'O(log(rows*columns)) for globally sorted matrices; O(rows+columns) for staircase search.',
  },
  'linked-list-foundations': {
    definition: 'A linked list stores nodes connected by pointers rather than contiguous indexes.',
    intuition: 'You can reach a node only by following links, but insertion/removal around a known node does not shift the rest of the collection.',
    why: 'Lists demonstrate pointer ownership, safe rewiring, and cases where sequential access is acceptable but array insertion costs are not.',
    when: 'Use when node identity and local relinking matter; avoid choosing a list solely for O(1) insertion if locating the position is O(n).',
    workflow: ['Draw next pointers before changing them.', 'Save a successor before overwriting a link.', 'Use a dummy head to simplify head insertion/removal.', 'Define who owns and deletes allocated nodes.'],
    mistakes: ['Losing the remaining list after overwriting next.', 'Dereferencing null at the tail.', 'Forgetting to update the head or terminate the final node.'],
    complexity: 'Search/index access is O(n); insertion/deletion is O(1) once the predecessor/node is known; traversal uses O(1) extra space.',
  },
  'linked-list-operations': {
    definition: 'List operations transform node links while preserving reachability and required node order.',
    intuition: 'Keep references to the part already processed, the next unprocessed node, and the boundary where the lists reconnect.',
    why: 'Careful pointer invariants allow reversal, merging, and deletion without copying values or shifting elements.',
    when: 'Use pointer rewiring for reverse, merge, partition, and removal problems where node identity should remain intact.',
    workflow: ['Use a dummy node when the head may change.', 'Save `next` before rewiring.', 'Advance only after the current node is fully connected.', 'Trace lists of length 0, 1, and 2.'],
    mistakes: ['Creating a cycle by linking before saving the old successor.', 'Returning the dummy instead of dummy.next.', 'Leaving stale tail links.'],
    complexity: 'Most full-list transformations are O(n) time and O(1) extra space.',
  },
  'linked-list-cycles': {
    definition: 'Cycle detection/intersection uses pointer identity and traversal speed to find shared structure without extra memory.',
    intuition: 'In a cycle, a fast pointer gains one node per step on a slow pointer and eventually catches it. For intersections, align path lengths or compare cycle-aware structure.',
    why: 'A visited set works but costs O(n) memory; pointer techniques can often achieve O(1) extra space.',
    when: 'Use Floyd’s algorithm for cycle presence/entry and pointer switching for acyclic list intersection.',
    workflow: ['Check null links before advancing multiple steps.', 'For cycle entry, reset one pointer after the meeting and move both one step.', 'For intersection, compare node addresses, not node values.'],
    mistakes: ['Comparing values instead of node identity.', 'Advancing fast without checking fast->next.', 'Applying the acyclic intersection method to cyclic lists.'],
    complexity: 'O(n) time and O(1) extra space.',
  },
  'linked-list-advanced': {
    definition: 'Advanced list patterns combine pointer invariants with temporary boundaries, dummy nodes, or auxiliary structures.',
    intuition: 'Make the next group or node explicit before changing the links of the current group.',
    why: 'The pattern avoids accidental loss of nodes and makes local transformations composable.',
    when: 'Use for k-group reversal, random-pointer copying, sorted merges, or operations requiring a temporary pointer map.',
    workflow: ['Locate the exact segment boundary.', 'Save the successor outside the segment.', 'Transform only the segment, then reconnect both ends.', 'Test incomplete final groups and null boundaries.'],
    mistakes: ['Reversing a partial group when the problem says leave it unchanged.', 'Not reconnecting the prior group to the new head.', 'Copying a random pointer to the original node.'],
    complexity: 'Typically O(n) time; auxiliary memory ranges from O(1) to O(n) depending on whether a node map is used.',
  },
  'sq-learning': {
    definition: 'A stack is last-in-first-out; a queue is first-in-first-out. Both restrict which end can be accessed.',
    intuition: 'A stack remembers the most recent unfinished work; a queue schedules work in arrival order, which is why BFS explores by distance layers.',
    why: 'Restricted access gives predictable ordering and supports parsing, undo, traversal, and task scheduling.',
    when: 'Use stacks for nested syntax and monotonic candidates; queues for BFS and fair processing.',
    workflow: ['State what each stored item represents.', 'Push/enqueue when work becomes pending.', 'Pop/dequeue exactly once when processing starts.', 'Mark graph nodes visited when scheduled.'],
    mistakes: ['Using the wrong end of deque.', 'Marking BFS nodes only after processing and queuing duplicates.', 'Assuming a stack preserves input order.'],
    complexity: 'Push/pop/front operations are O(1); a traversal is O(V+E) when each node and edge is processed once.',
  },
  'sq-monotonic-stack': {
    definition: 'A monotonic stack keeps indexes in increasing or decreasing value order to find nearest greater/smaller boundaries.',
    intuition: 'When a new value violates the stack order, it resolves the answer for values popped from the top.',
    why: 'Each index is pushed and popped at most once, replacing repeated scans of the remaining suffix.',
    when: 'Use for next greater element, histogram rectangles, daily temperatures, and contribution-counting problems.',
    workflow: ['Choose increasing/decreasing order from the requested neighbor.', 'Before pushing current index, pop all candidates it resolves.', 'Compute distance or contribution using the new stack top.', 'Decide strict versus non-strict comparison for duplicates.'],
    mistakes: ['Storing values when indexes are needed for distances.', 'Wrong equality handling leading to duplicate-count errors.', 'Failing to flush unresolved indexes if needed.'],
    complexity: 'O(n) time and O(n) worst-case stack space.',
  },
  'sq-queue-deque': {
    definition: 'A deque supports insertion/removal at both ends; a monotonic deque keeps only undominated candidates.',
    intuition: 'The front is the current answer and the back is where new candidates can eliminate older, weaker ones.',
    why: 'It combines expiration by index with ordered best-candidate lookup.',
    when: 'Use a regular queue for BFS; use a deque for sliding extrema and 0-1 BFS.',
    workflow: ['Define candidate dominance and expiration.', 'Remove expired front indexes.', 'Remove dominated back indexes.', 'Insert current state and query the front.'],
    mistakes: ['Mixing value order with index expiration.', 'Forgetting ties policy.', 'Using a priority queue where deque amortized O(1) is sufficient.'],
    complexity: 'Deque operations are O(1); monotonic-window scans are O(n) amortized.',
  },
  'recursion-foundations': {
    definition: 'Recursion solves a problem by calling the same function on smaller inputs until a base case is reached.',
    intuition: 'Each call owns a smaller subproblem and relies on its recursive calls to return correct answers.',
    why: 'Recursive structure mirrors trees, divide-and-conquer, and backtracking choices.',
    when: 'Use when the problem naturally decomposes; convert to iteration or memoization when depth or repeated work is large.',
    workflow: ['Define the function contract.', 'Write the smallest base case first.', 'Ensure each call makes progress toward it.', 'Combine returned results and bound recursion depth.'],
    mistakes: ['Missing a base case.', 'Recursive call does not shrink the input.', 'Recomputing overlapping states exponentially.'],
    complexity: 'Depends on the recursion tree; stack space is O(depth), and memoization can reduce repeated states to O(number of states).',
  },
  'recursion-subsets': {
    definition: 'Subset/subsequence recursion makes a take-or-skip decision for each item.',
    intuition: 'Every valid subset has exactly one path through the decision tree: include or exclude each position.',
    why: 'This gives a complete search space and a natural starting point for pruning or DP.',
    when: 'Use for combinations, subset sums, and counting choices where order is not significant.',
    workflow: ['Choose an index and decide include/exclude.', 'Advance the index so each subset is generated once.', 'Prune when remaining constraints cannot be met.', 'Skip equal choices at the same depth when unique output is required.'],
    mistakes: ['Reusing an item accidentally in 0/1 choice problems.', 'Treating subsequences as contiguous.', 'Not undoing a choice during backtracking.'],
    complexity: 'There are O(2^n) subsets; output may itself require O(2^n) space.',
  },
  'recursion-permutations': {
    definition: 'Permutation recursion chooses the next position from the remaining unused values.',
    intuition: 'A `used` set or swap boundary describes which elements have already been fixed.',
    why: 'It systematically enumerates ordered arrangements without missing a valid order.',
    when: 'Use when order matters and n is small enough for factorial growth.',
    workflow: ['Track the current partial arrangement.', 'Choose one unused candidate.', 'Recurse and then undo the choice.', 'Skip equal candidates at the same depth when unique permutations are required.'],
    mistakes: ['Forgetting to backtrack `used` or swaps.', 'Not accounting for n! output size.', 'Skipping duplicates globally instead of per recursion level.'],
    complexity: 'O(n*n!) time when copying each permutation and O(n) recursion/path space, excluding output.',
  },
  'recursion-backtracking': {
    definition: 'Backtracking explores partial candidates and abandons a branch as soon as it cannot lead to a valid solution.',
    intuition: 'The recursion path is the current decision; undoing the last choice restores the state for the next branch.',
    why: 'Constraint checks can prune huge parts of a combinatorial search tree.',
    when: 'Use for N-Queens, Sudoku, word search, and constrained combinations.',
    workflow: ['Define state and constraints.', 'Enumerate legal next choices.', 'Apply a choice, recurse, then undo it.', 'Stop early when one solution suffices; collect when all are requested.'],
    mistakes: ['Failing to restore state after recursion.', 'Checking a constraint too late.', 'Underestimating exponential worst-case work.'],
    complexity: 'Usually exponential in input size; pruning improves practical work but does not always change the worst-case bound.',
  },
  'tree-fundamentals': {
    definition: 'A binary tree node has at most a left and right child; traversal order determines when each node is processed.',
    intuition: 'Preorder handles a node before children, inorder between children, postorder after children, and level order uses a queue by depth.',
    why: 'Many tree tasks reduce to returning a summary from each child and combining those summaries at the parent.',
    when: 'Use DFS for subtree structure and path summaries; BFS for level-based outputs and unweighted depth.',
    workflow: ['Define what a recursive call returns.', 'Choose traversal order based on dependencies.', 'Handle null nodes as the base case.', 'Distinguish node count from edge count.'],
    mistakes: ['Updating global path answers with a value that cannot be returned to the parent.', 'Confusing height measured in nodes versus edges.', 'Recursing indefinitely on malformed/cyclic structures.'],
    complexity: 'A traversal is O(n) time; recursion stack is O(h), where h is tree height (O(n) in a skewed tree).',
  },
  'tree-paths': {
    definition: 'Path problems combine values along root-to-leaf paths, arbitrary paths, or ancestor/descendant relationships.',
    intuition: 'A DFS carries the state accumulated from ancestors; when returning, it communicates only the best contribution the parent can extend.',
    why: 'Each path has a highest/lowest structural point that lets it be counted or optimized during a traversal.',
    when: 'Use recursion for path sums and LCA; use backtracking when all qualifying paths must be returned.',
    workflow: ['Specify whether path must start at root/end at leaf.', 'Carry remaining sum or current path explicitly.', 'Update global best at the path’s turning point.', 'Backtrack mutable path vectors.'],
    mistakes: ['Accepting a partial path where a leaf is required.', 'Counting the same path twice.', 'Returning a two-sided path to a parent, which would branch.'],
    complexity: 'Single optimization traversals are O(n); materializing all paths can require O(total output size).',
  },
  'tree-bst': {
    definition: 'A binary search tree orders keys so values in the left subtree are smaller and values in the right subtree are larger, subject to duplicate policy.',
    intuition: 'The ordering invariant lets each comparison eliminate an entire subtree.',
    why: 'Search, insertion, and range queries can avoid visiting every node when the tree is balanced.',
    when: 'Use BST properties for ordered lookup, kth element, predecessor/successor, and range traversal. Balance matters for guaranteed performance.',
    workflow: ['Define duplicate handling.', 'Carry valid lower/upper bounds when validating/building.', 'Use inorder traversal for sorted order.', 'Account for height h rather than assuming log n.'],
    mistakes: ['Checking only parent-child relations instead of full subtree bounds.', 'Assuming an unbalanced BST has O(log n) operations.', 'Using int bounds that exclude extreme node values.'],
    complexity: 'Search/insert are O(h), where h can be n; balanced trees provide O(log n).',
  },
  'tree-advanced': {
    definition: 'Advanced tree problems use serialization, construction, indexing, or augmentation to add structure beyond ordinary traversal.',
    intuition: 'Every extra structure (parent map, index, segment summary) must preserve a clear invariant as nodes are visited or updated.',
    why: 'The right representation can convert repeated tree queries into efficient lookups or dynamic programming.',
    when: 'Use parent maps for distance-from-node queries, traversal indexes for reconstruction, and augmented summaries for repeated queries.',
    workflow: ['Identify the extra query/update requirement.', 'Build metadata in one traversal when possible.', 'Prove stored summaries are sufficient.', 'Test skewed trees, duplicate values, and missing nodes.'],
    mistakes: ['Assuming unique values when reconstruction does not guarantee them.', 'Not handling absent targets.', 'Using O(n) recursion depth on adversarial trees without considering stack limits.'],
    complexity: 'Most preprocessing traversals are O(n) time and O(n) metadata space; individual query cost depends on the augmentation.',
  },
  'heap-fundamentals': {
    definition: 'A binary heap is a complete tree stored in an array where each parent is ordered relative to its children.',
    intuition: 'The root is the current minimum or maximum, while the rest of the array is only partially ordered.',
    why: 'A heap supports repeated best-element selection without sorting the entire collection after every update.',
    when: 'Use priority_queue for streaming top elements, scheduling, and best-first graph search.',
    workflow: ['Choose min-heap or max-heap ordering.', 'Push candidates as they become available.', 'Pop the best candidate and ignore stale entries when the source state may change.', 'Track heap size for top-k memory bounds.'],
    mistakes: ['Assuming all heap elements are sorted.', 'Using the default max-heap when minimum is needed.', 'Failing to discard stale distance entries in Dijkstra.'],
    complexity: 'Top/pop/push are O(log n); reading top is O(1); building a heap is O(n).',
  },
  'heap-top-k': {
    definition: 'Top-K methods keep only the candidates needed to produce the k best or kth-ranked elements.',
    intuition: 'A size-k heap discards the weakest candidate whenever it grows past k.',
    why: 'It avoids sorting all n items when k is small.',
    when: 'Use a min-heap for the k largest values (root is weakest retained) or a max-heap for the k smallest.',
    workflow: ['Choose which candidate is weakest at the heap root.', 'Insert each value and evict when size exceeds k.', 'For frequency ties, specify a deterministic tie rule.', 'Validate k against input size.'],
    mistakes: ['Choosing the opposite heap polarity.', 'Returning heap order as sorted output.', 'Ignoring duplicate and tie requirements.'],
    complexity: 'O(n log k) time and O(k) memory; full sorting is O(n log n).',
  },
  'heap-merge': {
    definition: 'K-way merge keeps one current item from each sorted source in a min-heap.',
    intuition: 'The smallest next output must be one of the current source heads, so extract it and replace it with that source’s next item.',
    why: 'It merges k sorted streams without scanning all k heads for every output.',
    when: 'Use for merging sorted lists/arrays and smallest-range problems across multiple sorted lists.',
    workflow: ['Seed the heap with each nonempty source head.', 'Pop the smallest and emit it.', 'Push the next value from that same source.', 'Store source and position to advance correctly.'],
    mistakes: ['Forgetting the source index in heap entries.', 'Pushing past the end of a source.', 'Using O(nk) head scans instead of O(log k) heap updates.'],
    complexity: 'O(N log k) time for N total elements and O(k) heap memory.',
  },
  'heap-scheduling': {
    definition: 'Scheduling algorithms use heaps to choose the next available task, resource, deadline, or best project.',
    intuition: 'Events change which choices are eligible; maintain only eligible candidates in a heap and select the best one.',
    why: 'Repeatedly sorting all candidates after each event is wasteful; a heap updates the frontier incrementally.',
    when: 'Use when choices become available over time or resources are reused based on earliest finish.',
    workflow: ['Sort events by the time they become eligible.', 'Add all newly eligible choices.', 'Pop the best candidate according to the objective.', 'Handle empty candidate sets and delayed resources.'],
    mistakes: ['Selecting an ineligible task.', 'Wrong tie-breaking on equal times.', 'Confusing project capital requirement with profit priority.'],
    complexity: 'Usually O(n log n) time and O(n) heap space.',
  },
  'greedy-fundamentals': {
    definition: 'A greedy algorithm commits to a locally preferred choice and never revisits it.',
    intuition: 'The challenge is not writing the choice but proving an optimal solution can be transformed to include it.',
    why: 'When an exchange or stays-ahead argument holds, greedy avoids exploring every combination.',
    when: 'Use for interval scheduling, reachability, resource allocation, and sorted-choice problems with a proven exchange argument.',
    workflow: ['State the local choice rule.', 'Prove exchange: replace an optimal first choice without worsening it.', 'Show the remaining subproblem has the same form.', 'Test ties and boundary conditions.'],
    mistakes: ['Assuming a plausible local choice is optimal.', 'Sorting by the wrong endpoint/key.', 'Ignoring a choice that changes future feasibility.'],
    complexity: 'Often O(n log n) for sorting plus O(n) scanning; the proof, not the complexity, is the key prerequisite.',
  },
  'greedy-jumps': {
    definition: 'Reachability greedy tracks the farthest position reachable from the explored prefix.',
    intuition: 'If every position before the current frontier is reachable, inspect its outgoing reach and extend the frontier.',
    why: 'The exact path is unnecessary when only reachability or minimum number of jumps is asked.',
    when: 'Use for Jump Game and layer/frontier variants where reachability ranges are continuous.',
    workflow: ['Track the farthest reachable index.', 'Fail if the scan moves beyond the frontier.', 'For minimum jumps, treat the current frontier as one BFS-like layer.', 'Stop once the destination is covered.'],
    mistakes: ['Incrementing jump count for every index.', 'Returning success before proving the last index reachable.', 'Overflowing index + jump length.'],
    complexity: 'O(n) time and O(1) extra space.',
  },
  'greedy-intervals': {
    definition: 'Interval greedy selects or discards ranges according to endpoints to maximize compatibility or minimize resources.',
    intuition: 'Choosing the interval that ends earliest leaves the largest remaining space for future choices.',
    why: 'Endpoint ordering yields an exchange argument that a locally optimal interval can be part of a global optimum.',
    when: 'Use for maximum non-overlap, minimum arrows, and scheduling; use a heap/sweep when intervals consume simultaneous resources.',
    workflow: ['Define whether endpoints are closed or half-open.', 'Sort by the endpoint relevant to the proof.', 'Track the boundary of the last accepted interval.', 'Test touching intervals and equal endpoints.'],
    mistakes: ['Mixing `<` and `<=` for touching intervals.', 'Sorting by start when the proof needs earliest finish.', 'Confusing selecting maximum compatible intervals with assigning rooms.'],
    complexity: 'Usually O(n log n) sorting and O(n) scanning.',
  },
  'greedy-optimization': {
    definition: 'Greedy optimization uses a locally ranked choice to improve an objective under a feasibility constraint.',
    intuition: 'Sort or maintain choices by value, then prove that taking the current best feasible option cannot hurt an optimal completion.',
    why: 'A valid exchange argument replaces combinatorial search with a scan and heap.',
    when: 'Use for fractional decisions, project selection with changing eligibility, and resource assignment where the objective is separable.',
    workflow: ['Separate eligibility from priority.', 'Maintain the currently feasible choices.', 'Pick according to objective and update remaining capacity/state.', 'Prove exchange and handle no-feasible-choice cases.'],
    mistakes: ['Ranking all choices before filtering eligibility.', 'Treating a 0/1 choice like a fractional one.', 'Skipping the optimality proof.'],
    complexity: 'Often O(n log n) with sorting or a heap.',
  },
  'intervals-foundations': {
    definition: 'An interval represents a continuous or discrete range with explicit endpoint inclusion rules.',
    intuition: 'Sorting one endpoint makes overlap relationships local; a sweep line tracks how many ranges are active at each coordinate.',
    why: 'Calendar, meeting, event, and range-query problems all depend on precise overlap semantics.',
    when: 'Use merging for union coverage, greedy endpoints for selection, and heaps/sweep lines for simultaneous resources.',
    workflow: ['Normalize endpoint convention.', 'Sort by start or finish according to the goal.', 'State whether touching intervals overlap.', 'Track the active end/count as you scan.'],
    mistakes: ['Treating [a,b] and [a,b) as equivalent.', 'Updating the active set in the wrong order at equal endpoints.', 'Overflowing when representing end+1.'],
    complexity: 'Sorting intervals is O(n log n); a subsequent scan is O(n).',
  },
  'intervals-problems': {
    definition: 'Interval algorithms merge, intersect, schedule, or index ranges using sorted endpoints and active candidates.',
    intuition: 'The next start can only interact with the currently active interval/frontier, so sorted order makes distant intervals irrelevant.',
    why: 'It avoids pairwise O(n^2) overlap checks.',
    when: 'Use a min-heap for resource reuse, a sweep for counts, and endpoint greedy for minimum removals/arrows.',
    workflow: ['Sort once using the proof-relevant key.', 'Maintain merged end or active end heap.', 'Emit output only when a component/range closes.', 'Test nested, touching, duplicate, and empty intervals.'],
    mistakes: ['Mutating caller input unexpectedly when not allowed.', 'Failing to flush final active ranges.', 'Incorrect tie handling.'],
    complexity: 'Most interval solutions are O(n log n) time; heap/output memory can be O(n).',
  },
  'bit-learn': {
    definition: 'Bit manipulation treats an integer as a fixed-width sequence of binary digits.',
    intuition: 'Bitwise operators update many boolean flags at once; XOR cancels pairs and masks isolate selected positions.',
    why: 'Bit operations are compact and efficient for parity, subsets, flags, and low-level arithmetic.',
    when: 'Use when values fit a known bit width or the state is a subset of a small universe.',
    workflow: ['Choose signed/unsigned width deliberately.', 'Use masks with explicit shifts.', 'Check shift count is within the type width.', 'Use unsigned values for bit-level arithmetic when sign behavior is unwanted.'],
    mistakes: ['Shifting into or beyond the sign bit.', 'Confusing logical and bitwise operators.', 'Assuming XOR can recover more than the information preserved.'],
    complexity: 'A fixed-width bit operation is O(1); iterating all bits is O(W), where W is the integer width.',
  },
  'bit-interview': {
    definition: 'Bitwise interview problems encode parity, membership, or small subsets as binary masks.',
    intuition: 'A mask’s i-th bit answers whether item i is selected; XOR toggles a bit and AND tests it.',
    why: 'Masks compactly represent up to a few dozen boolean choices and enable fast subset transitions.',
    when: 'Use for single-number XOR, counting bits, range AND, Gray code, and bitmask DP on small n.',
    workflow: ['Write the bit meaning.', 'Derive each operator algebraically.', 'Use unsigned masks and safe shifts.', 'Test zero and highest-bit cases.'],
    mistakes: ['Using signed shifts for high bits.', 'Forgetting XOR is not addition when carries matter.', 'Using bitmask DP when n is too large for 2^n states.'],
    complexity: 'Most single-word operations are O(1); subset enumeration is O(2^n) states.',
  },
  'graph-representation-traversal': {
    definition: 'A graph consists of vertices and edges. An adjacency list stores neighbors and is efficient for sparse graphs.',
    intuition: 'BFS explores a frontier in layers; DFS follows one branch until it ends. Both need visited state to avoid cycles.',
    why: 'Graphs model relationships that are not naturally linear or hierarchical, including networks, dependencies, and grids.',
    when: 'Use BFS for unweighted shortest paths, DFS for components/path structure, and adjacency matrices only for dense graphs or constant-time edge checks.',
    workflow: ['Choose directed/undirected and weighted/unweighted representation.', 'Build adjacency list with the correct edge direction.', 'Mark visited when adding to worklist.', 'Start a traversal from every vertex if disconnected components matter.'],
    mistakes: ['Forgetting the reverse edge for undirected graphs.', 'Marking only when removing from BFS queue.', 'Assuming one source reaches every component.'],
    complexity: 'Adjacency-list traversal is O(V+E) time and O(V+E) graph storage.',
    code: `void bfs(const vector<vector<int>>& graph, int source) {
    vector<bool> visited(graph.size(), false);
    queue<int> q;
q.push(source);
visited[source] = true;
while (!q.empty()) {
    int node = q.front();
    q.pop();
    for (int next : graph[node]) {
        if (visited[next]) continue;
        visited[next] = true;
        q.push(next);
    }
    }
}`,
  },
  'graph-topological-sorting': {
    definition: 'A topological ordering places every prerequisite vertex before the vertices that depend on it in a directed acyclic graph.',
    intuition: 'A node with indegree zero has no remaining prerequisites, so it is safe to schedule next.',
    why: 'Dependency resolution and build systems need an order that respects directed constraints and must detect cycles.',
    when: 'Use Kahn’s algorithm or DFS postorder for DAGs; if fewer than V nodes are output, a cycle exists.',
    workflow: ['Build directed edges and indegree counts.', 'Enqueue all zero-indegree nodes.', 'Remove one, append it, and decrement its outgoing neighbors.', 'Compare output length to V.'],
    mistakes: ['Reversing prerequisite edge direction.', 'Treating an incomplete ordering as valid.', 'Dropping isolated vertices from the initial queue.'],
    complexity: 'O(V+E) time and O(V+E) space.',
  },
  'graph-shortest-paths': {
    definition: 'Shortest-path algorithms minimize path cost from a source under assumptions about edge weights.',
    intuition: 'BFS finalizes distance by layers for unit weights; Dijkstra finalizes the smallest tentative distance for nonnegative weights; Bellman-Ford supports negative edges.',
    why: 'The right algorithm depends on weight structure; using an invalid one can silently return wrong paths.',
    when: 'Use BFS for unweighted edges, Dijkstra for nonnegative weights, Bellman-Ford for negative edges and cycle detection, and Floyd-Warshall for small all-pairs graphs.',
    workflow: ['Inspect edge weights and required sources.', 'Initialize distances and predecessor/source state.', 'Relax edges according to the algorithm’s correctness condition.', 'Detect unreachable vertices and negative cycles if required.'],
    mistakes: ['Using Dijkstra with negative edges.', 'Not skipping stale heap entries.', 'Applying ordinary BFS to non-unit weights.'],
    complexity: 'Dijkstra with a binary heap is O((V+E) log V); Bellman-Ford is O(VE); BFS is O(V+E).',
  },
  'graph-dsu': {
    definition: 'Disjoint Set Union maintains a partition of elements into connected components with find and union operations.',
    intuition: 'Each component is represented by a root. Path compression shortens future searches; union by size/rank keeps trees shallow.',
    why: 'It supports incremental connectivity without repeatedly traversing the whole graph.',
    when: 'Use for Kruskal MST, connectivity under added edges, account merging, and cycle detection in undirected graphs.',
    workflow: ['Initialize every node as its own parent.', 'Find roots with path compression.', 'Union roots only when distinct.', 'Count components or detect redundant edges from failed unions.'],
    mistakes: ['Unioning node ids without finding their roots.', 'Forgetting component size/rank update.', 'Using DSU for deletions or directed reachability without a suitable offline method.'],
    complexity: 'With path compression and union by size, operations are amortized O(alpha(n)); storage is O(n).',
  },
  'graph-mst': {
    definition: 'A minimum spanning tree connects every vertex of a connected undirected weighted graph with minimum total edge weight and no cycles.',
    intuition: 'Kruskal repeatedly takes the lightest safe edge; Prim grows one tree by selecting its cheapest outgoing edge.',
    why: 'MST provides the cheapest infrastructure connecting all locations.',
    when: 'Use Kruskal with DSU for edge lists; Prim with a heap for adjacency lists and sparse graphs.',
    workflow: ['Confirm graph is undirected and connected requirement.', 'Sort edges or initialize a start vertex.', 'Add only safe minimum edges.', 'Check whether exactly V-1 edges were selected.'],
    mistakes: ['Applying MST to directed graphs.', 'Forgetting disconnected input yields a forest, not one spanning tree.', 'Confusing shortest path tree with minimum spanning tree.'],
    complexity: 'Kruskal is O(E log E); Prim with a binary heap is O((V+E) log V).',
  },
  'graph-scc-bridges': {
    definition: 'Strongly connected components group vertices mutually reachable in a directed graph; a bridge is an edge whose removal disconnects an undirected graph.',
    intuition: 'DFS discovery times and low-link values reveal whether a subtree can reach an ancestor without using its parent edge.',
    why: 'These structures identify one-way dependency regions and fragile connectivity.',
    when: 'Use Tarjan/Kosaraju for SCCs and low-link DFS for bridges/articulation points.',
    workflow: ['Track discovery index and low-link value.', 'Distinguish tree edges from back edges.', 'For undirected graphs, skip the parent edge by edge identity.', 'Use the algorithm-specific root condition for articulation points.'],
    mistakes: ['Skipping every edge to the parent vertex when parallel edges exist.', 'Updating low-link from discovery time incorrectly.', 'Confusing SCC algorithms with undirected component traversal.'],
    complexity: 'Tarjan/Kosaraju and bridge-finding DFS run in O(V+E) time and space.',
  },
  'dp-fundamentals': {
    definition: 'Dynamic programming stores answers to overlapping subproblems when a problem has optimal substructure or repeated state transitions.',
    intuition: 'A state is a precise question. A recurrence expresses its answer using smaller states; evaluation order ensures those answers already exist.',
    why: 'Memoization avoids recomputing repeated recursion branches; tabulation makes dependencies and memory explicit.',
    when: 'Look for repeated subproblems and a finite state representation. Compare with greedy, which commits to one choice and needs a stronger proof.',
    workflow: ['Define `dp[state]` in one sentence.', 'Derive the transition from the final decision.', 'Set base cases from the smallest inputs.', 'Choose memoization or topological tabulation order.', 'Return the state that answers the original question; then optimize space if safe.'],
    mistakes: ['Vague state definitions.', 'Missing base cases or impossible states.', 'Wrong iteration direction for 0/1 versus unbounded choices.', 'Optimizing memory before confirming the recurrence.'],
    complexity: 'Time is number of states times transitions per state; memory is number of stored states, often reducible when only recent layers are needed.',
    code: `int fibonacci(int n) {
    if (n <= 1) return n;
    int previousTwo = 0, previousOne = 1;
    for (int i = 2; i <= n; ++i) {
        int current = previousTwo + previousOne;
        previousTwo = previousOne;
        previousOne = current;
    }
    return previousOne;
}`,
  },
  'dp-one-dimensional-fallback': {
    definition: 'One-dimensional DP stores a result for an index, prefix, amount, or remaining position and builds larger answers from smaller states.',
    intuition: 'For many sequence problems, the current position depends on a small set of previous positions or on taking/skipping the current item.',
    why: 'The recurrence avoids recomputing the same prefixes and often turns exponential recursion into a single pass.',
    when: 'Use for sequence choices, stair/jump transitions, stock states, decoding, and amount-based combinations.',
    workflow: ['Define exactly what dp[i] means.', 'Write each predecessor transition and base case.', 'Choose loop order to control whether items can be reused.', 'Trace the first few states and then reduce memory if only recent states are needed.'],
    mistakes: ['Mixing index and prefix-length meanings.', 'Using a loop direction that changes 0/1 selection into unlimited reuse.', 'Treating impossible states as a valid zero answer.'],
    complexity: 'Usually O(n) time for a fixed number of transitions per state; memory is O(n) or O(1) after safe compression.',
  },
  'graph-other-traversals': {
    definition: 'Graph traversal variants adapt BFS or DFS to connectivity, coloring, grids, and state spaces.',
    intuition: 'A traversal worklist contains the discovered frontier; visited state guarantees each node is processed at most once.',
    why: 'Many graph problems differ only in what a node/state represents and which neighbors are legal.',
    when: 'Use BFS for unweighted distance, DFS for component exploration, multi-source BFS for nearest-source distance, and state-expanded traversal when position alone is insufficient.',
    workflow: ['Define vertices and edges, even when they are implicit grid moves.', 'Seed one or more starting states.', 'Mark a state when it is scheduled.', 'Add every disconnected component or required state dimension.'],
    mistakes: ['Omitting part of the state from the visited key.', 'Using DFS when shortest unweighted distance is required.', 'Failing to validate grid neighbors before indexing.'],
    complexity: 'For explicit adjacency lists, O(V+E) time and O(V) traversal memory; implicit state graphs are proportional to reachable states and transitions.',
  },
  'dp-one-dimensional': {
    definition: 'One-dimensional DP stores a result for a prefix, index, amount, or remaining position.',
    intuition: 'The current answer often depends on a small set of earlier positions, such as take/skip or one-step/two-step choices.',
    why: 'State compression turns repeated recursion over positions into a linear pass.',
    when: 'Use for stairs, take/skip, decoding, coin amount, jump reachability/counting, and linear state machines.',
    workflow: ['Define what index i means.', 'List all legal previous states.', 'Initialize prefix/base states.', 'Choose ascending/descending loop order to control reuse.', 'Compress to a few variables only after deriving the table.'],
    mistakes: ['Off-by-one between item count and index.', 'Loop order accidentally reuses an item in 0/1 DP.', 'Not handling impossible states separately from valid zero.'],
    complexity: 'Usually O(n) time; memory is O(n) or O(1) after safe state compression.',
  },
  'dp-grid': {
    definition: 'Grid DP defines a state at each cell and combines predecessor cells allowed by movement rules.',
    intuition: 'When scanning row by row, top and left states are already computed for right/down movement.',
    why: 'A grid path problem can have exponentially many paths but only rows*columns states.',
    when: 'Use for path counts, minimum/maximum path cost, obstacles, and multi-agent grid states.',
    workflow: ['Define `dp[r][c]` precisely.', 'Identify predecessor cells from allowed moves.', 'Set start/obstacle base cases.', 'Choose full table or rolling row and preserve needed values.'],
    mistakes: ['Using a blocked cell as a valid predecessor.', 'Updating a rolling array in the wrong direction.', 'Not handling empty or one-row grids.'],
    complexity: 'Single-agent grid DP is typically O(RC) time and O(RC) space, reducible to O(C) for local transitions.',
  },
  'dp-knapsack-subset': {
    definition: 'Knapsack/subset DP tracks which totals or capacities are achievable/optimal after considering items.',
    intuition: 'For each item, either skip it or take it. In a 1D 0/1 table, iterate totals downward so one item cannot be reused in the same iteration.',
    why: 'The subset search has 2^n combinations, but a bounded sum/capacity creates a smaller reusable state space.',
    when: 'Use for partition, target sum, subset sum, and 0/1/unbounded knapsack variations.',
    workflow: ['Define item index and capacity/sum state.', 'Derive take and skip transitions.', 'Use descending totals for 0/1 items and ascending totals for unbounded reuse.', 'Check state range and count overflow.'],
    mistakes: ['Wrong iteration direction.', 'Initializing dp[0] incorrectly.', 'Treating zero-valued items as ordinary positive values in counting problems.'],
    complexity: 'Commonly O(n*capacity) time and O(capacity) memory, pseudo-polynomial in the numeric capacity.',
  },
  'dp-lis-sequences': {
    definition: 'Sequence DP asks for optimal subsequences or alignments by comparing positions and previously computed prefixes.',
    intuition: 'For LIS, a state can be the best subsequence ending at i; binary-search tails compresses the state for length only.',
    why: 'Comparing earlier compatible positions exposes a reusable recurrence instead of enumerating subsequences.',
    when: 'Use O(n^2) DP when reconstructing/richer constraints matter; use patience-sorting tails for LIS length; use 2D DP for two-sequence alignment.',
    workflow: ['Decide whether the answer ends at an index or spans two prefixes.', 'Define compatibility/match transition.', 'Keep predecessor indexes if reconstruction is required.', 'Distinguish strict and non-decreasing comparisons.'],
    mistakes: ['Thinking the tails array itself is the LIS.', 'Using lower_bound versus upper_bound inconsistently.', 'Confusing subsequences with contiguous subarrays.'],
    complexity: 'LIS is O(n log n) for length with tails, O(n^2) for basic DP; two-string LCS is O(nm) time.',
  },
  'dp-strings': {
    definition: 'String DP uses indexes in one or more strings as states to model matching, edits, or subsequence choices.',
    intuition: 'The last characters either match or the solution chooses an operation such as insert, delete, replace, or skip.',
    why: 'The same prefixes are revisited across many candidate alignments; memoizing prefix pairs removes exponential branching.',
    when: 'Use for edit distance, LCS, distinct subsequences, wildcard/regex matching, and palindromic subsequence.',
    workflow: ['Define whether indexes represent prefix lengths or character positions.', 'Set empty-prefix base cases.', 'Write match and mismatch transitions.', 'Check operation costs and iteration dependencies.'],
    mistakes: ['Mixing i and i-1 conventions.', 'Forgetting empty-string transitions.', 'Using boolean OR where counts should add.'],
    complexity: 'Two-string DP commonly uses O(nm) time and memory; rolling rows can reduce memory to O(min(n,m)).',
  },
  'dp-interval': {
    definition: 'Interval DP solves subranges by trying a split or first/last operation and combining smaller intervals.',
    intuition: 'The choice that happens first divides the interval into independent parts whose answers have already been computed.',
    why: 'Some choices affect the cost of later operations, so a simple left-to-right prefix state is insufficient.',
    when: 'Use for burst balloons, triangulation, stick cutting, matrix-chain multiplication, and interval partitioning.',
    workflow: ['Define dp[l][r] with exact endpoint meaning.', 'Choose a split/first operation k.', 'Write cost + left state + right state.', 'Fill by increasing interval length so dependencies are ready.'],
    mistakes: ['Incorrectly including/excluding endpoints in the state.', 'Filling intervals in an order before child states.', 'Using too-small integer types for combined costs.'],
    complexity: 'Typical split-point interval DP is O(n^3) time and O(n^2) memory.',
  },
  'dp-trees-graphs': {
    definition: 'Tree/graph DP stores a small state per node or vertex and combines states along edges or a DAG order.',
    intuition: 'A tree has no cycles, so child states can be computed before the parent; a DAG uses topological order for the same reason.',
    why: 'The state can summarize all subtrees/paths without enumerating every global selection.',
    when: 'Use tree take/skip states, path contributions, DAG path counts, or bitmask states for small-vertex graph tours.',
    workflow: ['Root the tree or topologically order the DAG.', 'Define state for each node and parent context.', 'Combine child/neighbor states without double-counting.', 'Memoize visited states when the graph state includes a subset mask.'],
    mistakes: ['Returning a two-branch path to a parent.', 'Forgetting to exclude parent in undirected tree DFS.', 'Applying DAG DP to a cyclic graph without cycle handling.'],
    complexity: 'Tree/DAG DP is often O(V+E) times states per node; bitmask graph DP is commonly O(2^V * V^2).',
  },
  'tries-theory': {
    definition: 'A trie is a prefix tree where each edge represents a character and each root-to-node path represents a prefix.',
    intuition: 'Words sharing a prefix share the same initial path, so lookup work depends on word length rather than dictionary size.',
    why: 'It supports prefix search and lexicographic traversal efficiently.',
    when: 'Use for autocomplete, dictionary search, word search, and prefix-based maximum XOR with a binary trie.',
    workflow: ['Choose child representation from alphabet size.', 'Insert each character and mark word endings.', 'Search by following the same path.', 'Prune nodes only when no stored words depend on them.'],
    mistakes: ['Treating a prefix node as a complete word.', 'Allocating a large fixed child array for a huge alphabet.', 'Forgetting to mark end-of-word.'],
    complexity: 'Insert/search is O(L) for word length L; memory is proportional to total trie nodes times child representation size.',
  },
  'tries-problems': {
    definition: 'Trie problems use shared prefixes to prune search or store compact character paths.',
    intuition: 'If no dictionary word has a prefix, every longer candidate extending it can be rejected immediately.',
    why: 'Prefix pruning reduces repeated string comparisons in dictionary and grid-search problems.',
    when: 'Use a trie when many words share prefixes or one search must check many candidate words.',
    workflow: ['Insert all query words once.', 'Traverse text/grid while following trie edges.', 'Record and remove found terminal words when duplicate work is possible.', 'Bound neighbor exploration and restore visited cells.'],
    mistakes: ['Searching each word independently in a grid.', 'Failing to prune exhausted trie branches.', 'Mutating the grid without restoring it when required.'],
    complexity: 'Trie construction is O(total characters); search depends on explored text paths and pruning effectiveness.',
  },
  'math-number-theory': {
    definition: 'Number theory studies integer divisibility, primes, greatest common divisors, modular arithmetic, and factorization.',
    intuition: 'Use algebraic structure to count or reduce a problem before iterating individual candidates.',
    why: 'GCD, sieves, and modular identities turn large integer ranges into efficient reusable calculations.',
    when: 'Use Euclid for GCD, a sieve for many primality queries, and modular arithmetic for bounded residues or large counts.',
    workflow: ['Confirm input bounds and sign.', 'Choose the smallest relevant arithmetic representation.', 'Use long long before multiplication when overflow is possible.', 'Prove modulo transformations preserve the answer.'],
    mistakes: ['Overflow before modulo.', 'Negative remainder assumptions in C++.', 'Using trial division for many large primality tests.'],
    complexity: 'Euclid is O(log min(a,b)); sieve through N is O(N log log N) time and O(N) memory.',
  },
  'math-combinatorics': {
    definition: 'Combinatorics counts selections, arrangements, and paths using structured formulas or recurrences.',
    intuition: 'Count disjoint cases and avoid enumerating every outcome; symmetry often lets equivalent choices share one count.',
    why: 'Many counting problems have exponentially many outcomes but a compact mathematical recurrence.',
    when: 'Use combinations for order-independent selection, permutations when order matters, and DP when constraints/weights prevent a closed formula.',
    workflow: ['Decide whether order matters and whether repetition is allowed.', 'Partition outcomes into non-overlapping cases.', 'Apply modulo at safe points and use wide intermediates.', 'Check small values by explicit enumeration.'],
    mistakes: ['Double-counting symmetric outcomes.', 'Using factorials that overflow.', 'Applying a formula outside its assumptions.'],
    complexity: 'Depends on the formula; modular binomial coefficients often use O(n) preprocessing and O(1) per query.',
  },
  'advanced-meet-in-middle': {
    definition: 'Meet in the middle splits an exponential search into two halves, enumerates each half, and combines compatible partial results.',
    intuition: '2^n work becomes about 2^(n/2) generated states, which is practical for modest n around a few dozen.',
    why: 'It bridges brute force and DP when n is moderate but the numeric state range is too large for a sum-indexed table.',
    when: 'Use for subset sum/closest sum or partition difference with around 40 elements and manageable memory.',
    workflow: ['Split input nearly evenly.', 'Enumerate subset summaries for both halves.', 'Sort one half when nearest/complement queries are needed.', 'Combine while retaining duplicate choices and overflow safety.'],
    mistakes: ['Assuming the approach is polynomial.', 'Generating 2^n instead of 2^(n/2) subsets per half.', 'Dropping duplicate sums that correspond to distinct selections.'],
    complexity: 'O(2^(n/2) log 2^(n/2)) time and O(2^(n/2)) memory for sorted combination.',
  },
  'advanced-sweep-line': {
    definition: 'A sweep-line algorithm sorts event coordinates and maintains the state active at the current position.',
    intuition: 'Relationships change only at endpoints, so process those changes in order instead of comparing every pair of objects.',
    why: 'It makes overlap, skyline, and calendar problems efficient even when coordinates are large or sparse.',
    when: 'Use for maximum overlap, area/skyline geometry, and offline interval processing.',
    workflow: ['Convert starts/ends into events.', 'Specify tie ordering from open/closed endpoint rules.', 'Update active state and accumulate the interval/area contribution.', 'Use coordinate compression if a range data structure is needed.'],
    mistakes: ['Wrong ordering of equal-coordinate start/end events.', 'Forgetting active state between consecutive event coordinates.', 'Using a dense array over huge coordinate ranges.'],
    complexity: 'Usually O(n log n) for event sorting plus O(n) sweep work.',
  },
  'advanced-bitmask-dp': {
    definition: 'Bitmask DP encodes a subset of a small universe as bits in an integer and stores a result for each subset/state.',
    intuition: 'A set of up to W items fits in W bits; setting/testing a bit represents adding/checking one selected item.',
    why: 'It turns permutation/subset search into a structured recurrence with reusable states.',
    when: 'Use when n is small (often <=20) and the state includes which items have been used.',
    workflow: ['Define what each mask bit means.', 'Define any additional endpoint/resource state.', 'Transition only to unset/valid bits.', 'Estimate 2^n * extra states before implementation.'],
    mistakes: ['Using an oversized n that makes 2^n infeasible.', 'Wrong bit shift or signed mask.', 'Forgetting the start/empty-mask base state.'],
    complexity: 'Often O(2^n*n) or O(2^n*n^2) time and O(2^n*n) memory.',
  },
  'advanced-randomization': {
    definition: 'Reservoir sampling selects a uniform sample from a stream whose length may be unknown in advance.',
    intuition: 'When the i-th item arrives, keep it with probability 1/i; each earlier item’s chance of surviving all later replacements stays equal.',
    why: 'It samples uniformly without storing the whole stream.',
    when: 'Use for a random linked-list node, random stream item, or one-pass sampling.',
    workflow: ['Initialize a seen count and current sample.', 'For item i (1-indexed), draw uniformly from [1,i].', 'Replace the sample only when the draw selects i.', 'Use a proper unbiased random distribution.'],
    mistakes: ['Using modulo-biased random numbers.', 'Starting i at zero.', 'Assuming repeated calls need identical or independent state without defining it.'],
    complexity: 'O(n) time for n streamed items and O(1) extra memory.',
  },
  'advanced-design': {
    definition: 'Design problems implement an API by combining data structures whose operations satisfy required time and behavior.',
    intuition: 'Translate every operation into a table of required costs, then choose structures that make all updates and lookups cooperate.',
    why: 'A correct design must preserve invariants across operation sequences, not just return one answer.',
    when: 'Use hash map plus doubly linked list for LRU, vector plus index map for random deletion, or ordered history plus binary search for time-based lookups.',
    workflow: ['List operations and target complexity.', 'Choose a representation and write its invariant.', 'For each operation, list every structure it mutates.', 'Test duplicates, missing keys, capacity boundaries, and long sequences.'],
    mistakes: ['Optimizing one operation while making another linear.', 'Not updating both structures after removal.', 'Ignoring duplicate values or tie semantics.'],
    complexity: 'Targeted operations are commonly O(1) average or O(log n); state memory is usually O(number of stored items).',
  },
};

const sectionIntros: Record<string, ConceptProfile> = {
  arrays: profiles['array-traversal'],
  sorting: profiles['sorting-1'],
  'strings-basic': profiles['string-fundamentals'],
  'sliding-window': profiles['window-two-pointers'],
  'basic-hashing': profiles['hashing-foundations'],
  'binary-search': profiles['bs-theory'],
  'linked-list': profiles['linked-list-foundations'],
  'stacks-queues': profiles['sq-learning'],
  'basic-recursion': profiles['recursion-foundations'],
  trees: profiles['tree-fundamentals'],
  heaps: profiles['heap-fundamentals'],
  greedy: profiles['greedy-fundamentals'],
  intervals: profiles['intervals-foundations'],
  'bit-manipulation': profiles['bit-learn'],
  graphs: profiles['graph-representation-traversal'],
  'dynamic-programming': profiles['dp-fundamentals'],
  tries: profiles['tries-theory'],
  'basic-maths': profiles['math-number-theory'],
  'advanced-patterns': profiles['advanced-meet-in-middle'],
};

function lessonTopic(
  section: DSASection,
  id: string,
  title: string,
  profile: ConceptProfile,
  supportingTopics: DSATopic[],
): DSATopic {
  const problems = supportingTopics.filter((topic) => topic.type === 'problem');
  const examples = supportingTopics.find((topic) => topic.type === 'problem')?.examples?.[0];
  const codeExamples = [
    ...(profile.codeSamples ?? []).map((sample) => ({
      ...sample,
      language: 'cpp' as const,
    })),
    ...(profile.code
      ? [{
          title: `${title}: core C++ pattern`,
          language: 'cpp' as const,
          code: profile.code,
          explanation: profile.intuition,
          ...(examples ? { dryRun: `Connect this pattern to ${supportingTopics.find((topic) => topic.type === 'problem')?.title}: ${examples.explanation ?? `${examples.input} produces ${examples.output}.`}` } : {}),
        }]
      : []),
  ];
  const theory = [
    '## Definition',
    profile.definition,
    '',
    '## Intuition',
    profile.intuition,
    '',
    '## Why this exists',
    profile.why,
    ...(profile.algorithmDetails ? ['', '## Algorithm comparison', profile.algorithmDetails] : []),
    '',
    '## When to use it',
    profile.when,
    '',
    '## How to implement it',
    ...profile.workflow.map((step, index) => `${index + 1}. ${step}`),
    '',
    '## Common mistakes',
    ...profile.mistakes.map((mistake) => `- ${mistake}`),
    '',
    '## Complexity',
    profile.complexity,
    '',
    '## Learn by solving',
    problems.length
      ? `This concept is practised by ${problems.map((topic) => topic.title).join(', ')}. Open a problem after understanding the invariant above; use its test cases to trace how the state changes.`
      : 'Use the C++ example to trace the invariant by hand on a small input, then test empty and boundary cases.',
    '',
    '## Practice progression',
    `- Beginner: trace the invariant for ${title.toLowerCase()} by hand on a small input.`,
    '- Intermediate: implement the pattern and test empty, single-item, duplicate, and boundary cases that apply.',
    '- Advanced: adapt the state or invariant to a changed constraint, then justify correctness and complexity.',
    '',
    '## Interview questions with short answers',
    `- What makes ${title.toLowerCase()} correct? Identify the invariant and explain why each update preserves it.`,
    `- What assumptions does this technique need? Check ordering, value range, weight constraints, or state size before applying it.`,
    `- How do you analyze it? Count how many times each item/state is processed and include auxiliary data structures and recursion stack.`,
  ].join('\n');

  return {
    id: `learn-${section.slug}-${id}`,
    slug: `learn-${section.slug}-${id}`,
    title,
    type: 'lesson',
    difficulty: 'easy',
    introduction: profile.definition,
    theory,
    codeExamples,
    commonMistakes: profile.mistakes,
    revisionNotes: [profile.intuition, profile.complexity],
    keyTakeaways: [profile.when, `Practice with: ${problems.slice(0, 5).map((topic) => topic.title).join(', ') || 'the C++ pattern above'}.`],
    relatedTopics: problems.map((topic) => topic.slug),
  };
}

function fallbackProfile(section: DSASection, subsectionTitle: string, topics: DSATopic[]): ConceptProfile {
  const lesson = topics.find((topic) => topic.type === 'lesson');
  const problem = topics.find((topic) => topic.type === 'problem');
  const approach = problem?.approaches?.[0];

  return {
    definition: `${subsectionTitle} is a collection of related techniques for solving ${section.title.toLowerCase()} problems.`,
    intuition: approach?.intuition ?? lesson?.introduction ?? `Use the shared invariant of ${subsectionTitle.toLowerCase()} to avoid repeating work and make each transition explicit.`,
    why: `The listed techniques provide reusable ways to represent state and reduce brute-force work in ${section.title.toLowerCase()} problems.`,
    when: `${section.description} Select a technique by matching its invariant to the input constraints and required output.`,
    workflow: approach?.steps?.length
      ? approach.steps
      : ['Write a small brute-force version or state the direct scan.', 'Identify the data/state that can be reused.', 'Maintain that state as input is processed.', 'Trace a normal case and a boundary case before relying on the result.'],
    mistakes: [
      'Using a pattern without checking the assumptions that make its invariant valid.',
      'Updating state in the wrong order and accidentally reusing or skipping an input item.',
      'Ignoring duplicates, empty input, or the problem-specific boundary convention.',
    ],
    complexity: approach
      ? `A representative solution takes ${approach.complexity.time} time and ${approach.complexity.space} space. Check each problem’s constraints because related techniques can have different bounds.`
      : 'Derive complexity from the number of states and the work performed per state; include recursion stack and auxiliary data structures.',
    ...(approach?.code ? { code: approach.code } : {}),
  };
}

export function addCurriculumLessons(sections: DSASection[]): DSASection[] {
  return sections.map((section) => {
    if (['complexity-foundations', 'cpp-basics', 'stl', 'logical-thinking', 'patterns'].includes(section.slug)) {
      return section;
    }

    if (section.subsections?.length) {
      const subsections = section.subsections.map((subsection) => {
        const profile = profiles[subsection.id] ?? fallbackProfile(section, subsection.title, subsection.topics);
        const alreadyCovered = subsection.topics.some((topic) =>
          topic.type === 'lesson'
          && topic.title.toLowerCase().includes(subsection.title.toLowerCase().replace(/^\d+(\.\d+)?\s*/, '')),
        );
        if (alreadyCovered) return subsection;

        const lesson = lessonTopic(section, subsection.id, `Learn: ${subsection.title}`, profile, subsection.topics);
        return { ...subsection, topics: [lesson, ...subsection.topics] };
      });
      const overviewProfile = sectionIntros[section.slug] ?? fallbackProfile(section, section.title, subsections.flatMap((subsection) => subsection.topics));
      const overview = lessonTopic(
        section,
        'foundations',
        `${section.title}: Foundations and How to Think`,
        overviewProfile,
        subsections.flatMap((subsection) => subsection.topics),
      );

      return {
        ...section,
        subsections: [{ id: `learn-${section.slug}-foundations`, title: `${section.title} foundations`, topics: [overview] }, ...subsections],
      };
    }

    const topics = section.topics ?? [];
    const profile = sectionIntros[section.slug] ?? fallbackProfile(section, section.title, topics);
    const overview = lessonTopic(section, 'foundations', `${section.title}: Foundations and How to Think`, profile, topics);
    return { ...section, topics: [overview, ...topics] };
  });
}
