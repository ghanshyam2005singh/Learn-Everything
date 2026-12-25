import type { DSASection, DSATopic } from '@/types/dsa';

const addedProblem = (
  id: string,
  title: string,
  difficulty: DSATopic['difficulty'],
  statement: string,
  input: string,
  output: string,
  intuition: string,
  steps: string[],
  time: string,
  space: string,
  code: string,
): DSATopic => ({
  id,
  slug: id,
  title,
  type: 'problem',
  difficulty,
  pattern: 'Sorting',
  problemStatement: statement,
  examples: [{ input, output }],
  approaches: [{ name: 'Sorting-based solution', intuition, steps, complexity: { time, space }, code }],
  hints: steps,
  solution: code,
  solutionExplanation: 'The ordered steps above describe the algorithm; the C++ method implements them directly.',
  leetcodeUrl: `https://leetcode.com/problems/${id}/`,
  keyTakeaways: [intuition],
});

const heapSortLesson: DSATopic = {
  id: 'heap-sort',
  slug: 'heap-sort',
  title: 'Heap Sort',
  type: 'lesson',
  difficulty: 'medium',
  introduction: 'Heap sort uses a binary heap to repeatedly move the largest remaining value into its final position. It provides predictable O(n log n) time without an O(n) auxiliary array.',
  theory: `A max-heap is a complete binary tree in which each parent is at least as large as its children. In an array, children of index i are 2i+1 and 2i+2. First build a max-heap, then swap its root with the last active element and restore the heap over the shorter prefix.\n\nBuilding the heap bottom-up is O(n), not O(n log n): most nodes are close to the leaves and need very little sifting. The repeated extraction costs O(n log n). Heap sort is in-place but not stable.`,
  complexity: { time: 'O(n log n)', space: 'O(1)', best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)' },
  codeExamples: [{
    title: 'In-place heap sort',
    language: 'cpp',
    code: `void heapSort(vector<int>& a) {
    int n = static_cast<int>(a.size());
    auto siftDown = [&](int root, int size) {
        while (2 * root + 1 < size) {
            int child = 2 * root + 1;
            if (child + 1 < size && a[child + 1] > a[child]) ++child;
            if (a[root] >= a[child]) break;
            swap(a[root], a[child]);
            root = child;
        }
    };
    for (int i = n / 2 - 1; i >= 0; --i) siftDown(i, n);
    for (int end = n - 1; end > 0; --end) {
        swap(a[0], a[end]);
        siftDown(0, end);
    }
}`,
  }],
  commonMistakes: ['Using child formulas from a one-based heap with zero-based vector indexes.', 'Continuing to sift through the already-sorted suffix.', 'Assuming heap sort is stable.'],
  revisionNotes: ['Build max-heap bottom-up in O(n), repeatedly swap root to the end.', 'Worst-case O(n log n) time, O(1) auxiliary space; not stable.'],
  keyTakeaways: ['Heap sort trades stability for guaranteed O(n log n) time and in-place storage.'],
};

const sortingChecklistProblems: DSATopic[] = [
  addedProblem('sort-colors', 'Sort Colors', 'medium', 'Given an array containing only 0, 1, and 2, sort it in place without using a library sort.', '[2,0,2,1,1,0]', '[0,0,1,1,2,2]', 'Three regions are maintained: processed zeros, unclassified values, and processed twos.', ['Set low, mid to 0 and high to n-1.', 'If a[mid] is 0, swap it with low and advance both.', 'If a[mid] is 1, advance mid.', 'If a[mid] is 2, swap it with high and decrease high without advancing mid.'], 'O(n)', 'O(1)', `void sortColors(vector<int>& a) {
    int low = 0, mid = 0, high = static_cast<int>(a.size()) - 1;
    while (mid <= high) {
        if (a[mid] == 0) swap(a[low++], a[mid++]);
        else if (a[mid] == 1) ++mid;
        else swap(a[mid], a[high--]);
    }
}`),
  addedProblem('merge-sorted-array', 'Merge Sorted Array', 'easy', 'Merge nums2 into nums1, where nums1 has enough trailing capacity, so the resulting array is sorted in place.', 'nums1=[1,2,3,0,0,0], m=3, nums2=[2,5,6], n=3', '[1,2,2,3,5,6]', 'Fill from the back so unmerged values in nums1 are never overwritten.', ['Point i and j at the last valid values of nums1 and nums2.', 'Write the larger value at the last free position.', 'Continue until nums2 is exhausted; leftover nums1 values are already placed.'], 'O(m+n)', 'O(1)', `void merge(vector<int>& a, int m, vector<int>& b, int n) {
    int i = m - 1, j = n - 1, write = m + n - 1;
    while (j >= 0) {
        if (i >= 0 && a[i] > b[j]) a[write--] = a[i--];
        else a[write--] = b[j--];
    }
}`),
  addedProblem('sort-list', 'Sort List', 'medium', 'Sort a singly linked list in ascending order in O(n log n) time and constant auxiliary space apart from recursion.', '4->2->1->3', '1->2->3->4', 'Merge sort works well on linked lists because splitting and merging need sequential traversal, not random access.', ['Return when the list has zero or one node.', 'Find the midpoint with slow and fast pointers and split the list.', 'Recursively sort both halves.', 'Merge the sorted lists by relinking the smaller head each time.'], 'O(n log n)', 'O(log n) recursion', `ListNode* sortList(ListNode* head) {
    if (!head || !head->next) return head;
    ListNode *slow = head, *fast = head->next;
    while (fast && fast->next) { slow = slow->next; fast = fast->next->next; }
    ListNode* right = slow->next;
    slow->next = nullptr;
    ListNode* left = sortList(head);
    right = sortList(right);
    ListNode dummy(0), *tail = &dummy;
    while (left && right) {
        if (left->val <= right->val) { tail->next = left; left = left->next; }
        else { tail->next = right; right = right->next; }
        tail = tail->next;
    }
    tail->next = left ? left : right;
    return dummy.next;
}`),
  addedProblem('meeting-rooms', 'Meeting Rooms', 'easy', 'Given meeting intervals, determine whether a person can attend every meeting.', '[[0,30],[5,10],[15,20]]', 'false', 'After sorting by start time, any overlap must occur between neighboring intervals.', ['Sort intervals by start time.', 'Scan adjacent meetings.', 'Return false if the next start is earlier than the previous end; otherwise return true.'], 'O(n log n)', 'O(1) extra', `bool canAttendMeetings(vector<vector<int>>& intervals) {
    sort(intervals.begin(), intervals.end());
    for (int i = 1; i < static_cast<int>(intervals.size()); ++i)
        if (intervals[i][0] < intervals[i - 1][1]) return false;
    return true;
}`),
  addedProblem('meeting-rooms-ii', 'Meeting Rooms II', 'medium', 'Find the minimum number of rooms required to hold all half-open meeting intervals.', '[[0,30],[5,10],[15,20]]', '2', 'The answer is the maximum number of meetings active at the same time; sorted start and end events reveal that overlap count.', ['Sort all start times and end times separately.', 'Advance through starts; when a meeting begins before the earliest current meeting ends, allocate a room.', 'Otherwise reuse the room whose meeting ended and advance the end pointer.', 'Track the maximum rooms in use.'], 'O(n log n)', 'O(n)', `int minMeetingRooms(vector<vector<int>>& intervals) {
    vector<int> starts, ends;
    for (auto& x : intervals) { starts.push_back(x[0]); ends.push_back(x[1]); }
    sort(starts.begin(), starts.end());
    sort(ends.begin(), ends.end());
    int rooms = 0, end = 0, best = 0;
    for (int start : starts) {
        if (start < ends[end]) ++rooms;
        else ++end;
        best = max(best, rooms);
    }
    return best;
}`),
];

export const sortingSection: DSASection = {
  id: 'sorting',
  slug: 'sorting',
  title: 'Learn Important Sorting Techniques',
  description: 'Learn comparison sorts, linear-time sorting techniques, their assumptions, and how to select the right sort for an interview problem.',
  icon: '↕️',
  color: 'from-violet-500 to-purple-600',
  subsections: [
    {
      id: 'sorting-1',
      title: 'Sorting I — Basic Sorts',
      topics: [
        {
          id: 'selection-sort',
          slug: 'selection-sort',
          title: 'Selection Sort',
          type: 'lesson',
          difficulty: 'easy',
          introduction: `Selection sort repeatedly finds the minimum element from the unsorted portion and places it at the beginning. It is intuitive but inefficient for large datasets.`,
          theory: `**Idea:** Divide the array into sorted (left) and unsorted (right) portions. In each pass, find the minimum of the unsorted portion and swap it to the beginning of the unsorted portion.\n\n**When to use:** Only when memory writes are expensive (selection sort does at most N swaps). Never in practice.`,
          complexity: { time: 'O(N²)', space: 'O(1)', best: 'O(N²)', average: 'O(N²)', worst: 'O(N²)', note: 'Always O(N²) — no early exit. Not stable.' },
          codeExamples: [
            {
              title: 'Selection Sort',
              language: 'cpp',
              code: `void selectionSort(vector<int>& arr) {\n    int n = arr.size();\n    for (int i = 0; i < n - 1; i++) {\n        int minIdx = i;  // assume current is min\n        for (int j = i + 1; j < n; j++) {\n            if (arr[j] < arr[minIdx]) minIdx = j;\n        }\n        swap(arr[i], arr[minIdx]);\n    }\n}`,
              explanation: 'Each outer iteration finds the minimum of arr[i..n-1] and swaps it to position i.',
            },
          ],
          revisionNotes: ['Always O(N²). At most N swaps (good if write is expensive). Not stable.'],
          keyTakeaways: ['Selection sort: find min, swap to front. O(N²) always.'],
        },
        {
          id: 'bubble-sort',
          slug: 'bubble-sort',
          title: 'Bubble Sort',
          type: 'lesson',
          difficulty: 'easy',
          introduction: `Bubble sort repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order. Larger elements "bubble up" to the end.`,
          theory: `**Idea:** In each pass, compare adjacent pairs. The largest unsorted element reaches its correct position at the end.\n\n**Optimization:** If no swaps occur in a pass, the array is sorted — break early. This makes best case O(N) for already sorted arrays.`,
          complexity: { time: 'O(N²)', space: 'O(1)', best: 'O(N) — already sorted with optimization', average: 'O(N²)', worst: 'O(N²)', note: 'Stable sort.' },
          codeExamples: [
            {
              title: 'Bubble Sort with early exit',
              language: 'cpp',
              code: `void bubbleSort(vector<int>& arr) {\n    int n = arr.size();\n    for (int i = 0; i < n - 1; i++) {\n        bool swapped = false;\n        for (int j = 0; j < n - i - 1; j++) {\n            if (arr[j] > arr[j + 1]) {\n                swap(arr[j], arr[j + 1]);\n                swapped = true;\n            }\n        }\n        if (!swapped) break;  // sorted early\n    }\n}`,
            },
          ],
          revisionNotes: ['Best O(N) if already sorted. Add swapped flag for optimization. Stable.'],
          keyTakeaways: ['Bubble sort: adjacent swaps. Add "swapped" flag for O(N) best case.'],
        },
        {
          id: 'insertion-sort',
          slug: 'insertion-sort',
          title: 'Insertion Sort',
          type: 'lesson',
          difficulty: 'easy',
          introduction: `Insertion sort builds the sorted array one element at a time by inserting each element into its correct position. Like sorting playing cards in hand.`,
          theory: `**Idea:** Maintain a sorted subarray on the left. For each new element, shift elements in the sorted portion to make room, then insert.\n\n**Used in practice:** For small arrays (n < 20), insertion sort beats quicksort because of lower overhead. Many library sorts use insertion sort for small subarrays.`,
          complexity: { time: 'O(N²)', space: 'O(1)', best: 'O(N) — already sorted', average: 'O(N²)', worst: 'O(N²)', note: 'Stable. Excellent for nearly sorted arrays and small n.' },
          codeExamples: [
            {
              title: 'Insertion Sort',
              language: 'cpp',
              code: `void insertionSort(vector<int>& arr) {\n    int n = arr.size();\n    for (int i = 1; i < n; i++) {\n        int key = arr[i];  // element to insert\n        int j = i - 1;\n        // shift elements greater than key to the right\n        while (j >= 0 && arr[j] > key) {\n            arr[j + 1] = arr[j];\n            j--;\n        }\n        arr[j + 1] = key;  // place key in correct position\n    }\n}`,
            },
          ],
          revisionNotes: ['Best O(N) for nearly sorted. Stable. Used for small sub-arrays in practice.'],
          keyTakeaways: ['Insertion sort: pick element, shift larger ones right, insert. Great for small/nearly-sorted arrays.'],
        },
      ],
    },
    {
      id: 'sorting-2',
      title: 'Sorting II — Efficient Sorts',
      topics: [
        {
          id: 'merge-sort',
          slug: 'merge-sort',
          title: 'Merge Sort',
          type: 'lesson',
          difficulty: 'medium',
          introduction: `Merge sort is a divide-and-conquer algorithm that divides the array in half, sorts each half recursively, and merges the sorted halves. It guarantees O(N log N) in all cases and is stable.`,
          theory: `**Divide:** Split array into two halves.\n**Conquer:** Recursively sort each half.\n**Merge:** Combine the two sorted halves into one sorted array.\n\n**Merge step:** Use two pointers on the two halves. At each step, pick the smaller element.\n\n**Why O(N log N)?** log N levels of recursion, each level does O(N) work in the merge step.\n\n**Key applications:**\n- Counting inversions (modified merge sort)\n- External sorting (when data doesn't fit in memory)\n- Sorting linked lists (preferred over quicksort for LL)`,
          complexity: { time: 'O(N log N)', space: 'O(N) — temporary array for merge', best: 'O(N log N)', average: 'O(N log N)', worst: 'O(N log N)', note: 'Stable. Preferred for linked lists.' },
          codeExamples: [
            {
              title: 'Merge Sort — Full Implementation',
              language: 'cpp',
              code: `void merge(vector<int>& arr, int left, int mid, int right) {\n    vector<int> temp;\n    int i = left, j = mid + 1;\n\n    while (i <= mid && j <= right) {\n        if (arr[i] <= arr[j]) temp.push_back(arr[i++]);\n        else temp.push_back(arr[j++]);\n    }\n    while (i <= mid) temp.push_back(arr[i++]);\n    while (j <= right) temp.push_back(arr[j++]);\n\n    for (int k = left; k <= right; k++) {\n        arr[k] = temp[k - left];\n    }\n}\n\nvoid mergeSort(vector<int>& arr, int left, int right) {\n    if (left >= right) return;  // base case: 0 or 1 element\n\n    int mid = left + (right - left) / 2;  // avoid overflow\n    mergeSort(arr, left, mid);    // sort left half\n    mergeSort(arr, mid + 1, right); // sort right half\n    merge(arr, left, mid, right); // merge sorted halves\n}\n\n// Call: mergeSort(arr, 0, arr.size()-1);`,
              dryRun: '[3,1,4,1,5,9]: divide to [3,1,4] and [1,5,9]. [3,1,4]→[1,3,4]. [1,5,9]→[1,5,9]. Merge: [1,1,3,4,5,9].',
            },
          ],
          revisionNotes: ['Always O(N log N). Stable. Extra O(N) space. Good for LL and counting inversions.'],
          keyTakeaways: ['Merge sort: divide in half, sort recursively, merge. Always O(N log N), requires O(N) extra space.'],
          interviewQuestions: [
            {
              question: 'Why is merge sort preferred for linked lists over quicksort?',
              answer: 'For linked lists, merge sort requires no random access — it can split the list by traversal and merge by pointer manipulation. Quicksort requires random access for efficient pivot selection and swapping, making it poorly suited for linked lists. Also, merge sort is stable.',
              difficulty: 'medium',
            },
          ],
        },
        {
          id: 'quick-sort',
          slug: 'quick-sort',
          title: 'Quick Sort',
          type: 'lesson',
          difficulty: 'easy',
          introduction: `Quick sort is the fastest practical sorting algorithm in most real-world scenarios. It divides the array around a pivot element and sorts the sub-arrays recursively. Average O(N log N), but worst case O(N²) — which is rare with good pivot selection.`,
          theory: `**Idea:** Pick a pivot. Partition the array so all elements < pivot are to its left and all > pivot are to its right. Recursively sort both sides.\n\n**Partition (Lomuto scheme):** Use the last element as pivot. Maintain a boundary j — elements before j+1 are ≤ pivot.\n\n**Partition (Hoare scheme):** Use two pointers from both ends. Generally performs fewer swaps.\n\n**Pivot selection strategies:**\n- Last element: simple but O(N²) on sorted arrays\n- Random pivot: expected O(N log N) always (recommended)\n- Median of three: good in practice`,
          complexity: { time: 'O(N log N) average', space: 'O(log N) — recursion stack', best: 'O(N log N)', average: 'O(N log N)', worst: 'O(N²) — already sorted with bad pivot', note: 'NOT stable. Use random pivot to avoid worst case.' },
          codeExamples: [
            {
              title: 'Quick Sort (Lomuto partition)',
              language: 'cpp',
              code: `int partition(vector<int>& arr, int low, int high) {\n    int pivot = arr[high];  // last element as pivot\n    int i = low - 1;       // boundary of smaller elements\n\n    for (int j = low; j < high; j++) {\n        if (arr[j] <= pivot) {\n            i++;\n            swap(arr[i], arr[j]);\n        }\n    }\n    swap(arr[i + 1], arr[high]);  // place pivot correctly\n    return i + 1;                  // pivot's final position\n}\n\nvoid quickSort(vector<int>& arr, int low, int high) {\n    if (low < high) {\n        int pi = partition(arr, low, high);  // pivot index\n        quickSort(arr, low, pi - 1);         // sort left\n        quickSort(arr, pi + 1, high);        // sort right\n    }\n}\n\n// Randomized pivot (recommended)\nint partitionRandom(vector<int>& arr, int low, int high) {\n    int randIdx = low + rand() % (high - low + 1);\n    swap(arr[randIdx], arr[high]);  // move random to end\n    return partition(arr, low, high);\n}`,
              dryRun: '[3,1,4,1,5]: pivot=5, no swaps, pivot stays at end. Left=[3,1,4,1]. Recurse. Eventually sorted.',
            },
          ],
          revisionNotes: ['Quick sort is fastest in practice (cache-friendly). Use random pivot for worst-case avoidance.', 'Not stable. O(log N) stack space average.'],
          interviewQuestions: [
            {
              question: 'Why is quicksort generally faster than merge sort even though both are O(N log N)?',
              answer: 'Quicksort is cache-friendly — it operates in-place without extra arrays, so data stays in CPU cache. Merge sort requires an O(N) temp array, causing cache misses. The constant factor in quicksort is much lower. However, quicksort has O(N²) worst case and is not stable.',
              difficulty: 'medium',
            },
          ],
          keyTakeaways: ['Quick sort is fastest in practice. Always use random pivot to avoid O(N²) worst case. Not stable.'],
        },
      ],
    },
    {
      id: 'sorting-linear-and-interview',
      title: 'Linear-Time Sorts and Interview Questions',
      topics: [
        {
          id: 'counting-sort',
          slug: 'counting-sort',
          title: 'Counting Sort',
          type: 'lesson',
          difficulty: 'medium',
          introduction: 'Counting sort orders values by counting their occurrences instead of comparing every pair. It is useful when integer keys come from a reasonably small range.',
          theory: `**How it works:** Find the smallest and largest values, count each value, and write the values back in order. With n items and a value range of k, the time and space are O(n+k). If k is much larger than n, comparison sorting is usually better.\n\nThis simple form supports negative values by shifting each value by the minimum. It is not stable as written; a stable counting sort uses cumulative counts and writes to an output array.`,
          complexity: { time: 'O(n+k)', space: 'O(k)', note: 'k is the value range max-min+1.' },
          codeExamples: [{
            title: 'Counting sort for a bounded integer range',
            language: 'cpp',
            code: `void countingSort(vector<int>& values) {
    if (values.empty()) return;
    auto [minimum, maximum] = minmax_element(values.begin(), values.end());
    long long range = static_cast<long long>(*maximum) - *minimum + 1;
    vector<int> counts(static_cast<size_t>(range), 0);
    for (int value : values) ++counts[static_cast<size_t>(value - *minimum)];

    size_t index = 0;
    for (size_t offset = 0; offset < counts.size(); ++offset)
        while (counts[offset]-- > 0)
            values[index++] = static_cast<int>(*minimum + static_cast<long long>(offset));
}`,
            explanation: 'The offset `value - minimum` maps negative and positive values to valid zero-based count indexes. The time and memory depend on the input range, so only use this when that range is manageable.',
          }],
          commonMistakes: ['Allocating a count array for a huge sparse value range.', 'Forgetting to offset negative values.', 'Calling the simple rewrite-back version stable.'],
          revisionNotes: ['Counting sort is non-comparison sorting: O(n+k).', 'Use for small bounded integer ranges; use cumulative counts and output storage if stability is required.'],
          keyTakeaways: ['The value-domain size k matters as much as the input size n.', 'Counting sort trades comparison work for range-sized memory.'],
        },
        {
          id: 'radix-sort',
          slug: 'radix-sort',
          title: 'Radix Sort',
          type: 'lesson',
          difficulty: 'medium',
          introduction: 'Radix sort orders integers one digit at a time. It relies on a stable sort for each digit so earlier digit ordering is preserved.',
          theory: `**Least-significant-digit (LSD) approach:** Start at the ones place, stably sort by that digit, then repeat for tens, hundreds, and so on. If there are d digits and each stable counting pass costs O(n+b), where b is the base, total time is O(d(n+b)).\n\nThe implementation below handles nonnegative integers. Negative values require a deliberate signed-number strategy (for example, sort negatives by magnitude separately and reverse their order); do not apply this code unchanged to signed input.`,
          complexity: { time: 'O(d(n+b))', space: 'O(n+b)', note: 'd is digit count and b is the numeric base, often 10.' },
          codeExamples: [{
            title: 'LSD radix sort for nonnegative integers',
            language: 'cpp',
            code: `#include <stdexcept>

void radixSort(vector<int>& values) {
    if (values.empty()) return;
    if (*min_element(values.begin(), values.end()) < 0)
        throw invalid_argument("radixSort expects nonnegative integers");
    int maximum = *max_element(values.begin(), values.end());

    for (long long place = 1; maximum / place > 0; place *= 10) {
        vector<int> output(values.size());
        int count[10] = {};
        for (int value : values) ++count[(value / place) % 10];
        for (int digit = 1; digit < 10; ++digit) count[digit] += count[digit - 1];
        for (int i = static_cast<int>(values.size()) - 1; i >= 0; --i) {
            int digit = (values[i] / place) % 10;
            output[--count[digit]] = values[i];
        }
        values.swap(output);
    }
}`,
            explanation: 'Cumulative counts reserve digit ranges. Scanning input right-to-left makes each digit pass stable. The `long long` place value prevents overflow when advancing beyond the most significant digit.',
          }],
          commonMistakes: ['Using a non-stable digit pass, which loses the ordering from previous digits.', 'Ignoring negative values or overflow in the place multiplier.', 'Assuming radix sort is independent of the number of digits.'],
          revisionNotes: ['Radix sort performs stable digit passes.', 'LSD radix sort for integers takes O(d(n+b)) time.'],
          keyTakeaways: ['Stability at each digit pass is what makes the final order correct.', 'The shown implementation explicitly requires nonnegative input.'],
        },
        {
          id: 'bucket-sort',
          slug: 'bucket-sort',
          title: 'Bucket Sort',
          type: 'lesson',
          difficulty: 'medium',
          introduction: 'Bucket sort distributes values into ranges, sorts each bucket, then concatenates them. It can be linear on average when values are distributed reasonably evenly across buckets.',
          theory: `For values in [0,1), map each value to a bucket by multiplying by the bucket count. Sort each bucket and concatenate them. Expected work is O(n+k) under a suitable distribution, but a poor distribution can put nearly every item in one bucket and degrade to O(n log n) when each bucket uses comparison sorting.\n\nBucket sort is not a guaranteed linear-time replacement for comparison sorting. The input range and distribution assumption are part of the algorithm’s contract.`,
          complexity: { time: 'Expected O(n+k); worst O(n²) with insertion sort', space: 'O(n+k)' },
          codeExamples: [{
            title: 'Bucket sort for real values in [0,1)',
            language: 'cpp',
            code: `#include <stdexcept>

void bucketSort(vector<double>& values) {
    const size_t n = values.size();
    vector<vector<double>> buckets(n);
    for (double value : values) {
        if (!(value >= 0.0 && value < 1.0))
            throw invalid_argument("bucketSort expects values in [0, 1)");
        size_t index = static_cast<size_t>(value * n);
        buckets[index].push_back(value);
    }

    size_t output = 0;
    for (auto& bucket : buckets) {
        sort(bucket.begin(), bucket.end());
        for (double value : bucket) values[output++] = value;
    }
}`,
            explanation: 'Uniformly distributed values tend to spread across buckets, keeping each local sort small. The bounds check prevents an input of 1.0 from indexing past the final bucket.',
          }],
          commonMistakes: ['Treating the expected runtime as a worst-case guarantee.', 'Choosing a bucket formula that fails at the upper endpoint.', 'Forgetting the assumptions on the input range and distribution.'],
          revisionNotes: ['Bucket sort distributes values, sorts locally, then concatenates.', 'Its performance depends on how evenly values are distributed.'],
          keyTakeaways: ['State the domain and distribution assumptions whenever claiming expected linear time.'],
        },
        {
          id: 'sort-an-array',
          slug: 'sort-an-array',
          title: 'Sort an Array',
          type: 'problem',
          difficulty: 'medium',
          pattern: 'Comparison Sorting',
          problemStatement: 'Return the input integers in ascending order. The input may contain negative values and duplicates.',
          examples: [{ input: '[5,2,3,1]', output: '[1,2,3,5]', explanation: 'Comparison sorting places each integer before all larger values.' }],
          approaches: [{
            name: 'C++ introspective sort',
            intuition: 'Use the standard library sort for production code. It combines quicksort-like partitioning with fallback strategies to provide O(n log n) worst-case comparison complexity.',
            steps: ['Pass the beginning and end iterators to `sort`.', 'The default comparator sorts in ascending order.', 'Return the reordered vector.'],
            complexity: { time: 'O(n log n)', space: 'O(log n) typical stack usage' },
            code: `vector<int> sortArray(vector<int> values) {
    sort(values.begin(), values.end());
    return values;
}`,
          }],
          hints: ['The input is not guaranteed to have a small value range.', 'The standard library comparison sort handles negative values and duplicates.'],
          leetcodeUrl: 'https://leetcode.com/problems/sort-an-array/',
          keyTakeaways: ['Use the standard library unless the problem specifically asks you to implement a sorting algorithm.'],
        },
        {
          id: 'largest-number',
          slug: 'largest-number',
          title: 'Largest Number',
          type: 'problem',
          difficulty: 'medium',
          pattern: 'Custom Comparator + Sorting',
          problemStatement: 'Arrange nonnegative integers so their concatenation forms the largest possible number.',
          constraints: ['The result may exceed the range of built-in integer types.', 'Return "0" when every input value is zero.'],
          examples: [{ input: '[3,30,34,5,9]', output: '"9534330"', explanation: 'For each pair x,y, place x first when xy is lexicographically greater than yx.' }],
          approaches: [{
            name: 'Sort by concatenation order',
            intuition: 'For two number strings a and b, the better local order is the one producing the larger concatenation: a+b or b+a.',
            steps: ['Convert every integer to a string.', 'Sort with comparator a+b > b+a.', 'If the first string is "0", return "0".', 'Concatenate the sorted strings.'],
            complexity: { time: 'O(n log n · m)', space: 'O(nm)' },
            code: `string largestNumber(vector<int>& numbers) {
    vector<string> parts;
    for (int value : numbers) parts.push_back(to_string(value));
    sort(parts.begin(), parts.end(), [](const string& a, const string& b) {
        return a + b > b + a;
    });
    if (!parts.empty() && parts[0] == "0") return "0";
    string result;
    for (const string& part : parts) result += part;
    return result;
}`,
          }],
          hints: ['Do not compare the integers numerically.', 'Compare the two possible concatenations for a pair.'],
          leetcodeUrl: 'https://leetcode.com/problems/largest-number/',
          keyTakeaways: ['The comparator must encode the objective; numeric descending order is not sufficient.'],
        },
        {
          id: 'relative-sort-array',
          slug: 'relative-sort-array',
          title: 'Relative Sort Array',
          type: 'problem',
          difficulty: 'easy',
          pattern: 'Counting Sort + Custom Order',
          problemStatement: 'Sort values so that elements appearing in `arr2` follow its order; values absent from `arr2` appear afterward in ascending order.',
          examples: [{ input: 'arr1=[2,3,1,3,2,4,6,7,9,2,19], arr2=[2,1,4,3,9,6]', output: '[2,2,2,1,4,3,3,9,6,7,19]', explanation: 'Count values, emit each arr2 value in its specified order, then emit remaining values ascending.' }],
          approaches: [{
            name: 'Frequency table',
            intuition: 'The bounded value range makes counting simpler than a comparator. Emit counts in the requested order, then scan remaining values in numeric order.',
            steps: ['Count each value in arr1.', 'For each value in arr2, append its copies and clear its count.', 'Scan the count table from small to large and append remaining copies.'],
            complexity: { time: 'O(n+k)', space: 'O(k)' },
            code: `vector<int> relativeSortArray(vector<int>& arr1, vector<int>& arr2) {
    vector<int> count(1001, 0);
    for (int value : arr1) ++count[value];
    vector<int> result;
    for (int value : arr2) {
        while (count[value]-- > 0) result.push_back(value);
    }
    for (int value = 0; value < static_cast<int>(count.size()); ++value)
        while (count[value]-- > 0) result.push_back(value);
    return result;
}`,
          }],
          hints: ['Use counts because the problem bounds the values.', 'Emit arr2 values before scanning the rest in ascending order.'],
          leetcodeUrl: 'https://leetcode.com/problems/relative-sort-array/',
          keyTakeaways: ['A counting array can directly encode a custom order over a bounded domain.'],
        },
        {
          id: 'maximum-gap',
          slug: 'maximum-gap',
          title: 'Maximum Gap',
          type: 'problem',
          difficulty: 'medium',
          pattern: 'Pigeonhole Principle + Buckets',
          problemStatement: 'Return the largest difference between adjacent values after sorting. Use linear time and space for the constrained integer inputs.',
          constraints: ['Values are nonnegative integers.', 'For fewer than two values, return 0.'],
          examples: [{ input: '[3,6,9,1]', output: '3', explanation: 'Sorted values are [1,3,6,9]; the largest adjacent gap is 3.' }],
          approaches: [{
            name: 'Bucket by range and compare bucket boundaries',
            intuition: 'The average gap is (max-min)/(n-1). At least one adjacent maximum gap is no smaller than this average, so buckets smaller than that cannot contain the answer internally; compare each nonempty bucket’s min and max.',
            steps: ['Find minimum and maximum.', 'Choose bucket width ceil((max-min)/(n-1)).', 'Store the minimum and maximum per bucket.', 'Scan nonempty buckets and compare each minimum with the previous nonempty maximum.'],
            complexity: { time: 'O(n)', space: 'O(n)' },
            code: `int maximumGap(vector<int>& values) {
    int n = static_cast<int>(values.size());
    if (n < 2) return 0;
    auto [minimum, maximum] = minmax_element(values.begin(), values.end());
    if (*minimum == *maximum) return 0;
    long long width = max(1LL,
        (static_cast<long long>(*maximum) - *minimum + n - 2) / (n - 1));
    int bucketCount = static_cast<int>(
        (static_cast<long long>(*maximum) - *minimum) / width + 1);
    vector<int> low(bucketCount, INT_MAX), high(bucketCount, INT_MIN);
    vector<bool> used(bucketCount, false);
    for (int value : values) {
        int index = static_cast<int>((value - *minimum) / width);
        low[index] = min(low[index], value);
        high[index] = max(high[index], value);
        used[index] = true;
    }
    int answer = 0, previous = *minimum;
    for (int i = 0; i < bucketCount; ++i) {
        if (!used[i]) continue;
        answer = max(answer, low[i] - previous);
        previous = high[i];
    }
    return answer;
}`,
          }],
          hints: ['The answer is at least the average gap between min and max.', 'A sufficiently narrow bucket cannot contain the maximum gap internally.', 'Compare the current bucket minimum with the previous nonempty bucket maximum.'],
          leetcodeUrl: 'https://leetcode.com/problems/maximum-gap/',
          keyTakeaways: ['The pigeonhole principle lets bucket boundaries expose the maximum adjacent gap without fully sorting.'],
        },
        {
          id: 'pancake-sorting',
          slug: 'pancake-sorting',
          title: 'Pancake Sorting',
          type: 'problem',
          difficulty: 'medium',
          pattern: 'Sorting + Prefix Reversal',
          problemStatement: 'Sort a permutation by repeatedly reversing a prefix. Return the prefix lengths used.',
          examples: [{ input: '[3,2,4,1]', output: 'any valid sequence of at most 10 flips', explanation: 'Move the largest unsorted value to the front, then flip it into its final position.' }],
          approaches: [{
            name: 'Place the next maximum with two flips',
            intuition: 'Find the largest value in the unsorted prefix. Flip it to the front, then flip the whole unsorted prefix to place it at the end.',
            steps: ['For each unsorted prefix length, find its maximum index.', 'If already at the end, skip it.', 'Flip the prefix through the maximum to bring it to index 0.', 'Flip the full unsorted prefix to place it at its final index.'],
            complexity: { time: 'O(n²)', space: 'O(n) for returned flips' },
            code: `vector<int> pancakeSort(vector<int>& values) {
    vector<int> flips;
    for (int size = static_cast<int>(values.size()); size > 1; --size) {
        int maximumIndex = max_element(values.begin(), values.begin() + size) - values.begin();
        if (maximumIndex == size - 1) continue;
        if (maximumIndex > 0) {
            reverse(values.begin(), values.begin() + maximumIndex + 1);
            flips.push_back(maximumIndex + 1);
        }
        reverse(values.begin(), values.begin() + size);
        flips.push_back(size);
    }
    return flips;
}`,
          }],
          hints: ['Fix positions from right to left.', 'A prefix reversal can move a chosen maximum to the front.', 'One additional flip places that maximum at the end of the active range.'],
          leetcodeUrl: 'https://leetcode.com/problems/pancake-sorting/',
          keyTakeaways: ['Use two prefix reversals to place each active maximum in its final position.'],
        },
        {
          id: 'wiggle-sort-ii',
          slug: 'wiggle-sort-ii',
          title: 'Wiggle Sort II',
          type: 'problem',
          difficulty: 'medium',
          pattern: 'Sorting + Interleaving',
          problemStatement: 'Rearrange values so they follow nums[0] < nums[1] > nums[2] < nums[3]... The problem guarantees a valid arrangement exists.',
          examples: [{ input: '[1,5,1,1,6,4]', output: 'one valid result: [1,4,1,5,1,6]', explanation: 'The lower half fills even indexes in reverse order and the upper half fills odd indexes in reverse order.' }],
          approaches: [{
            name: 'Sort, split, and interleave from the ends',
            intuition: 'Sorting separates smaller and larger values. Interleave the lower and upper halves in reverse order so duplicate boundary values are less likely to become adjacent at a peak.',
            steps: ['Sort a copy.', 'Set the first half pointer to the lower-half end.', 'Set the second pointer to the upper-half end.', 'Fill even positions from the lower half and odd positions from the upper half, each in reverse.'],
            complexity: { time: 'O(n log n)', space: 'O(n)' },
            code: `void wiggleSort(vector<int>& values) {
    vector<int> sorted = values;
    sort(sorted.begin(), sorted.end());
    int n = static_cast<int>(values.size());
    int lower = (n - 1) / 2;
    int upper = n - 1;
    for (int i = 0; i < n; ++i) {
        values[i] = (i % 2 == 0) ? sorted[lower--] : sorted[upper--];
    }
}`,
          }],
          hints: ['A sorted copy makes the low and high values easy to separate.', 'Fill peaks from the largest half and valleys from the smallest half.', 'Reverse each half while interleaving to handle repeated values.'],
          leetcodeUrl: 'https://leetcode.com/problems/wiggle-sort-ii/',
          keyTakeaways: ['The guaranteed-valid-input condition matters; the simple partition-and-interleave method relies on it.'],
        },
        heapSortLesson,
        ...sortingChecklistProblems,
      ],
    },
  ],
};
