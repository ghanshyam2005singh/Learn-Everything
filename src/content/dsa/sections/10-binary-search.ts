import type { DSASection } from '@/types/dsa';

export const binarySearchSection: DSASection = {
  id: 'binary-search',
  slug: 'binary-search',
  title: 'Binary Search [1D, 2D Arrays, Search Space]',
  description: 'Master binary search from classic array search to answer-space problems and 2D matrix search.',
  icon: '🔍',
  color: 'from-indigo-500 to-blue-600',
  subsections: [
    {
      id: 'bs-theory',
      title: 'Theory',
      topics: [
        {
          id: 'binary-search-theory',
          slug: 'binary-search-theory',
          title: 'Binary Search — Theory (Read This First)',
          type: 'lesson',
          difficulty: 'easy',
          introduction: `Binary search finds a value (or a boundary) inside a **sorted** collection by repeatedly cutting the search space **in half** — check the middle, decide which half must contain the answer, discard the other half, repeat. Why it exists: linear search wastes the fact that the data is sorted; binary search is O(log n) instead of O(n) — for a billion elements that's ~30 steps instead of a billion. Real-world usage: database index lookups, "jump to word starting with..." in a dictionary app, git bisect (binary-searching commit history for the one that introduced a bug), and any "find the minimum/maximum X such that condition(X) holds" optimization problem.`,
          theory: `**The one template to learn deeply and reuse everywhere:**\n\`\`\`cpp\nint lo = 0, hi = n - 1;      // inclusive bounds: answer could be anywhere in [lo, hi]\nint ans = -1;\n\nwhile (lo <= hi) {\n    int mid = lo + (hi - lo) / 2;      // see below for why NOT (lo+hi)/2\n\n    if (check(mid)) {                  // mid satisfies our condition\n        ans = mid;\n        hi = mid - 1;                   // keep searching left for an earlier/better answer\n    } else {\n        lo = mid + 1;                   // discard the left half\n    }\n}\n\`\`\`\n**Syntax explained token by token:**\n- \`while (lo <= hi)\` — keep going while the range [lo,hi] still contains at least one index; stop when it's empty (lo > hi).\n- \`int mid = lo + (hi - lo) / 2;\` — NOT \`(lo + hi) / 2\`, because if lo and hi are both large, \`lo + hi\` can overflow a 32-bit int even though the true midpoint is small. \`(hi - lo)\` is always a small range size, so no overflow risk.\n- \`/\` truncates toward zero for ints, so mid always rounds down toward lo.\n- \`hi = mid - 1\` / \`lo = mid + 1\` — after checking mid, never check it again; move strictly past it. Forgetting the ±1 (writing \`hi = mid\`) is the #1 cause of infinite loops in binary search.\n- \`check(mid)\` is the only part that changes per problem — it can be \`arr[mid] == target\`, \`arr[mid] >= target\`, or a custom \`feasible(mid)\` function.\n\n**When to reach for it:** the array is sorted (or sortable), OR the problem describes "find the minimum/maximum X such that some yes/no condition flips exactly once as X increases" — this is called **binary search on the answer** and needs no actual array, just a monotonic condition over a range of candidate answers.\n\n**Binary search on the answer template** (e.g. "minimum eating speed to finish bananas in H hours"):\n\`\`\`cpp\nint lo = minPossibleAnswer, hi = maxPossibleAnswer, ans = hi;\nwhile (lo <= hi) {\n    int mid = lo + (hi - lo) / 2;\n    if (feasible(mid)) { ans = mid; hi = mid - 1; }   // mid works, try smaller\n    else lo = mid + 1;                                  // mid doesn't work, need bigger\n}\n\`\`\`\nRequirement: \`feasible()\` must be monotonic (once true, stays true as mid keeps increasing, or vice versa) — if it flips back and forth, binary search does not apply.`,
          codeExamples: [
            { title: 'Simple: exact value search', language: 'cpp', code: `int search(vector<int>& nums, int target) {\n    int lo = 0, hi = (int)nums.size() - 1;\n    while (lo <= hi) {\n        int mid = lo + (hi - lo) / 2;\n        if (nums[mid] == target) return mid;\n        else if (nums[mid] < target) lo = mid + 1;\n        else hi = mid - 1;\n    }\n    return -1;\n}`, explanation: 'The textbook template — three-way branch on ==, <, >.' },
            { title: 'Practical: first position >= target (lower bound)', language: 'cpp', code: `int lowerBound(vector<int>& nums, int target) {\n    int lo = 0, hi = (int)nums.size() - 1, ans = nums.size();\n    while (lo <= hi) {\n        int mid = lo + (hi - lo) / 2;\n        if (nums[mid] >= target) { ans = mid; hi = mid - 1; }   // candidate, but look further left\n        else lo = mid + 1;\n    }\n    return ans;\n}`, explanation: 'Used to build "find first/last occurrence" and "insert position" problems.', dryRun: 'nums=[1,3,5,7,9,11], target=7 -> mid=5(11)no, mid=2(5)no->lo=3, mid=4(9)yes ans=4 hi=3, mid=3(7)yes ans=3 hi=2 -> loop ends, ans=3' },
            { title: 'Industry-style: binary search on the answer (rate limiting / capacity planning)', language: 'cpp', code: `// "Minimum server capacity so all requests finish within T minutes" — same shape as Koko Eating Bananas\nbool feasible(int capacity, vector<int>& jobs, int T) {\n    int timeNeeded = 0;\n    for (int job : jobs) timeNeeded += (job + capacity - 1) / capacity;  // ceil division\n    return timeNeeded <= T;\n}\nint minCapacity(vector<int>& jobs, int T) {\n    int lo = 1, hi = *max_element(jobs.begin(), jobs.end()), ans = hi;\n    while (lo <= hi) {\n        int mid = lo + (hi - lo) / 2;\n        if (feasible(mid, jobs, T)) { ans = mid; hi = mid - 1; }\n        else lo = mid + 1;\n    }\n    return ans;\n}`, explanation: 'Capacity-planning/throughput problems in real systems are frequently solved by binary searching over a range of possible capacities and checking feasibility at each guess.' },
          ],
          commonMistakes: [
            'Writing (lo + hi) / 2 instead of lo + (hi - lo) / 2 — silent overflow bug on large ranges.',
            'Running binary search on unsorted data — it does not crash, it just silently returns wrong answers.',
            'Writing hi = mid or lo = mid instead of mid ± 1 in a branch that must strictly shrink the range — causes an infinite loop.',
            'Mixing up a while(lo <= hi) template with a while(lo < hi) template copied from elsewhere — their boundary-update rules differ; pick one and be consistent.',
            'Forgetting edge cases: empty array, target smaller/larger than every element, single-element array.',
          ],
          revisionNotes: [
            'lo + (hi - lo) / 2 avoids overflow — never (lo + hi) / 2.',
            'while (lo <= hi), and every branch must move a bound strictly past mid (mid±1).',
            'Binary search on the answer: same template, replace arr[mid] with a monotonic feasible(mid).',
            'Time: O(log n). Space: O(1) iterative.',
          ],
          interviewQuestions: [
            { question: 'Why is lo + (hi - lo) / 2 preferred over (lo + hi) / 2?', answer: '(lo + hi) can overflow a 32-bit int if both are large, even though the true midpoint is a small, valid number — because addition happens before division. lo + (hi - lo) / 2 never adds two large numbers together since (hi - lo) is bounded by the (small) size of the remaining range, so it avoids overflow while computing the same midpoint.', difficulty: 'medium' },
            { question: 'What condition must a problem satisfy for "binary search on the answer" to be valid, even without a sorted array?', answer: 'The feasibility check over the candidate answers must be monotonic — as the candidate value increases, the yes/no answer to "does this work" must flip at most once (either false→true or true→false) and never oscillate. That single flip point is exactly what binary search locates in O(log(range)) checks.', difficulty: 'medium' },
          ],
          keyTakeaways: ['One template (inclusive lo/hi, mid ± 1 updates) solves nearly every binary search variant.', 'Binary search on the answer only needs a monotonic feasible() function, not a sorted array.'],
        },
      ],
    },
    {
      id: 'bs-1d',
      title: 'BS on 1D Arrays',
      topics: [
        {
          id: 'search-x-sorted',
          slug: 'search-x-sorted',
          title: 'Binary Search — Search X in Sorted Array',
          type: 'problem',
          difficulty: 'easy',
          pattern: 'Binary Search',
          conceptsRequired: ['arrays', 'binary search'],
          leetcodeUrl: 'https://leetcode.com/problems/binary-search/',
          approaches: [
            {
              name: 'Classic Binary Search',
              intuition: 'Compare the target with the middle element. If equal, found. If less, search left half. If greater, search right half. Repeat.',
              steps: ['lo=0, hi=n-1.', 'While lo<=hi: mid=(lo+hi)/2.', 'If arr[mid]==target return mid.', 'If arr[mid]<target: lo=mid+1. Else: hi=mid-1.', 'Return -1.'],
              complexity: { time: 'O(log N)', space: 'O(1)' },
              code: `int search(vector<int>& nums, int target) {
    int lo = 0, hi = nums.size() - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (nums[mid] == target) return mid;
        else if (nums[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}`,
            },
          ],
          hints: ['Use lo + (hi-lo)/2 to avoid integer overflow.', 'The search space halves each iteration, giving O(log N).', 'Always include both lo and hi in the search range (lo <= hi).'],
          solution: `int search(vector<int>& nums, int target) { int lo=0,hi=nums.size()-1; while(lo<=hi){int m=lo+(hi-lo)/2;if(nums[m]==target)return m;nums[m]<target?lo=m+1:hi=m-1;} return -1; }`,

          problemStatement: "Given a sorted integer array and a target, return the target index if present or -1 otherwise.",
          examples: [{ input: "nums = [-1,0,3,5,9,12], target = 9", output: "4" }]
        },
        {
          id: 'search-insert-position',
          slug: 'search-insert-position',
          title: 'Search Insert Position',
          type: 'problem',
          difficulty: 'easy',
          pattern: 'Binary Search / Lower Bound',
          conceptsRequired: ['arrays', 'binary search'],
          leetcodeUrl: 'https://leetcode.com/problems/search-insert-position/',
          approaches: [
            {
              name: 'Lower Bound',
              intuition: 'The insert position is the lower bound of target — first index where arr[i] >= target.',
              steps: ['Standard lower bound binary search.', 'Return the first index where arr[mid] >= target.'],
              complexity: { time: 'O(log N)', space: 'O(1)' },
              code: `int searchInsert(vector<int>& nums, int target) {
    int lo = 0, hi = nums.size() - 1, ans = nums.size();
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (nums[mid] >= target) { ans = mid; hi = mid - 1; }
        else lo = mid + 1;
    }
    return ans;
}`,
            },
          ],
          hints: ['This is exactly the lower bound problem.', 'If target exists, return its index. If not, return where it would be inserted.', 'The answer is the first index where nums[i] >= target.'],
          solution: `int searchInsert(vector<int>&a,int t){int lo=0,hi=a.size()-1,ans=a.size();while(lo<=hi){int m=lo+(hi-lo)/2;if(a[m]>=t){ans=m;hi=m-1;}else lo=m+1;}return ans;}`,

          problemStatement: "Given a sorted array of distinct integers and a target, return its index if present or the index where it should be inserted to preserve order.",
          examples: [{ input: "nums = [1,3,5,6], target = 2", output: "1" }]
        },
        {
          id: 'first-last-occurrence',
          slug: 'first-last-occurrence',
          title: 'First and Last Occurrence of Element',
          type: 'problem',
          difficulty: 'easy',
          pattern: 'Binary Search',
          conceptsRequired: ['arrays', 'binary search'],
          leetcodeUrl: 'https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/',
          approaches: [
            {
              name: 'Two Binary Searches',
              intuition: 'For first occurrence: when found, store index and search left. For last occurrence: when found, store index and search right.',
              steps: ['First occurrence: on match, ans=mid, hi=mid-1.', 'Last occurrence: on match, ans=mid, lo=mid+1.'],
              complexity: { time: 'O(log N)', space: 'O(1)' },
              code: `vector<int> searchRange(vector<int>& nums, int target) {
    auto find = [&](bool first) {
        int lo = 0, hi = nums.size() - 1, ans = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (nums[mid] == target) {
                ans = mid;
                if (first) hi = mid - 1; else lo = mid + 1;
            } else if (nums[mid] < target) lo = mid + 1;
            else hi = mid - 1;
        }
        return ans;
    };
    return {find(true), find(false)};
}`,
            },
          ],
          hints: ['Run two binary searches: one biased left (first), one biased right (last).', 'On finding the target, do not stop — narrow the window further.', 'First: narrow right (hi=mid-1). Last: narrow left (lo=mid+1).'],
          solution: `vector<int> searchRange(vector<int>&a,int t){auto f=[&](bool first){int lo=0,hi=a.size()-1,ans=-1;while(lo<=hi){int m=lo+(hi-lo)/2;if(a[m]==t){ans=m;first?hi=m-1:lo=m+1;}else if(a[m]<t)lo=m+1;else hi=m-1;}return ans;};return{f(true),f(false)};}`,

          problemStatement: "Given a sorted array that may contain duplicates, return the first and last index of target, or [-1,-1] when absent.",
          examples: [{ input: "nums = [5,7,7,8,8,10], target = 8", output: "[3,4]" }]
        },
        {
          id: 'search-rotated-1',
          slug: 'search-rotated-1',
          title: 'Search in Rotated Sorted Array (No Duplicates)',
          type: 'problem',
          difficulty: 'medium',
          pattern: 'Binary Search on Rotated Array',
          conceptsRequired: ['arrays', 'binary search'],
          leetcodeUrl: 'https://leetcode.com/problems/search-in-rotated-sorted-array/',
          approaches: [
            {
              name: 'Identify Sorted Half',
              intuition: 'In a rotated array, at least one half of any midpoint split is always sorted. Determine which half is sorted, check if target lies in it, and narrow accordingly.',
              steps: ['If arr[lo] <= arr[mid]: left half is sorted.', '  If target in [arr[lo], arr[mid]]: hi=mid-1. Else: lo=mid+1.', 'Else: right half is sorted.', '  If target in (arr[mid], arr[hi]]: lo=mid+1. Else: hi=mid-1.'],
              complexity: { time: 'O(log N)', space: 'O(1)' },
              code: `int search(vector<int>& nums, int target) {
    int lo = 0, hi = nums.size() - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (nums[mid] == target) return mid;
        if (nums[lo] <= nums[mid]) {
            if (target >= nums[lo] && target < nums[mid]) hi = mid - 1;
            else lo = mid + 1;
        } else {
            if (target > nums[mid] && target <= nums[hi]) lo = mid + 1;
            else hi = mid - 1;
        }
    }
    return -1;
}`,
            },
          ],
          hints: ['One of the two halves is always sorted after a rotation.', 'Check if the left half is sorted: arr[lo] <= arr[mid].', 'If target falls in the sorted half, search there; otherwise search the other half.'],
          solution: `int search(vector<int>&a,int t){int lo=0,hi=a.size()-1;while(lo<=hi){int m=lo+(hi-lo)/2;if(a[m]==t)return m;if(a[lo]<=a[m]){if(t>=a[lo]&&t<a[m])hi=m-1;else lo=m+1;}else{if(t>a[m]&&t<=a[hi])lo=m+1;else hi=m-1;}}return -1;}`,

          problemStatement: "Search for target in a sorted array rotated at an unknown pivot; values are distinct. Return its index or -1.",
          examples: [{ input: "nums = [4,5,6,7,0,1,2], target = 0", output: "4" }]
        },
        {
          id: 'search-rotated-2',
          slug: 'search-rotated-2',
          title: 'Search in Rotated Sorted Array II (With Duplicates)',
          type: 'problem',
          difficulty: 'medium',
          pattern: 'Binary Search on Rotated Array',
          conceptsRequired: ['arrays', 'binary search'],
          leetcodeUrl: 'https://leetcode.com/problems/search-in-rotated-sorted-array-ii/',
          approaches: [
            {
              name: 'Handle Ambiguity with lo++, hi--',
              intuition: 'Duplicates cause ambiguity when arr[lo]==arr[mid]==arr[hi]. In this case, shrink both boundaries by 1 to resolve the ambiguity.',
              steps: ['Same as no-duplicates version.', 'Add: if arr[lo]==arr[mid]==arr[hi]: lo++; hi--; continue.'],
              complexity: { time: 'O(log N) average, O(N) worst', space: 'O(1)' },
              code: `bool search(vector<int>& nums, int target) {
    int lo = 0, hi = nums.size() - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (nums[mid] == target) return true;
        if (nums[lo] == nums[mid] && nums[mid] == nums[hi]) { lo++; hi--; continue; }
        if (nums[lo] <= nums[mid]) {
            if (target >= nums[lo] && target < nums[mid]) hi = mid - 1;
            else lo = mid + 1;
        } else {
            if (target > nums[mid] && target <= nums[hi]) lo = mid + 1;
            else hi = mid - 1;
        }
    }
    return false;
}`,
            },
          ],
          hints: ['Duplicates break the "one half is always sorted" invariant.', 'When arr[lo] == arr[mid] == arr[hi], cannot determine sorted half — increment lo and decrement hi.', 'Worst case degenerates to O(N) when all elements are the same.'],
          solution: `bool search(vector<int>&a,int t){int lo=0,hi=a.size()-1;while(lo<=hi){int m=lo+(hi-lo)/2;if(a[m]==t)return true;if(a[lo]==a[m]&&a[m]==a[hi]){lo++;hi--;continue;}if(a[lo]<=a[m]){if(t>=a[lo]&&t<a[m])hi=m-1;else lo=m+1;}else{if(t>a[m]&&t<=a[hi])lo=m+1;else hi=m-1;}}return false;}`,

          problemStatement: "Search for target in a sorted array rotated at an unknown pivot; duplicates may occur. Return whether target exists.",
          examples: [{ input: "nums = [2,5,6,0,0,1,2], target = 0", output: "true" }]
        },
        {
          id: 'find-min-rotated',
          slug: 'find-min-rotated',
          title: 'Find Minimum in Rotated Sorted Array',
          type: 'problem',
          difficulty: 'medium',
          pattern: 'Binary Search on Rotated Array',
          conceptsRequired: ['arrays', 'binary search'],
          leetcodeUrl: 'https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/',
          approaches: [
            {
              name: 'Binary Search — Eliminate Sorted Half',
              intuition: 'The minimum is at the rotation point. If left half is sorted, the minimum of the left half is arr[lo] but the overall minimum might be in the right. If right half is sorted, right side minimum is arr[mid] but we keep searching left.',
              steps: ['ans = INT_MAX.', 'While lo<=hi: if arr[lo]<=arr[hi]: ans=min(ans,arr[lo]); break.', 'mid=lo+(hi-lo)/2.', 'If arr[lo]<=arr[mid]: left sorted, ans=min(ans,arr[lo]); lo=mid+1. Else: right sorted, ans=min(ans,arr[mid]); hi=mid-1.'],
              complexity: { time: 'O(log N)', space: 'O(1)' },
              code: `int findMin(vector<int>& nums) {
    int lo = 0, hi = nums.size() - 1, ans = INT_MAX;
    while (lo <= hi) {
        if (nums[lo] <= nums[hi]) { ans = min(ans, nums[lo]); break; }
        int mid = lo + (hi - lo) / 2;
        if (nums[lo] <= nums[mid]) { ans = min(ans, nums[lo]); lo = mid + 1; }
        else { ans = min(ans, nums[mid]); hi = mid - 1; }
    }
    return ans;
}`,
            },
          ],
          hints: ['If the current segment is not rotated (arr[lo] <= arr[hi]), the minimum is arr[lo].', 'The minimum always lies in the unsorted half.', 'Track the candidate minimum whenever a sorted portion is found.'],
          solution: `int findMin(vector<int>&a){int lo=0,hi=a.size()-1,ans=INT_MAX;while(lo<=hi){if(a[lo]<=a[hi]){ans=min(ans,a[lo]);break;}int m=lo+(hi-lo)/2;if(a[lo]<=a[m]){ans=min(ans,a[lo]);lo=m+1;}else{ans=min(ans,a[m]);hi=m-1;}}return ans;}`,

          problemStatement: "A sorted array of distinct values was rotated. Return its minimum element.",
          examples: [{ input: "nums = [3,4,5,1,2]", output: "1" }]
        },
        {
          id: 'find-peak-element',
          slug: 'find-peak-element',
          title: 'Find Peak Element',
          type: 'problem',
          difficulty: 'medium',
          pattern: 'Binary Search',
          conceptsRequired: ['arrays', 'binary search'],
          leetcodeUrl: 'https://leetcode.com/problems/find-peak-element/',
          approaches: [
            {
              name: 'Binary Search — Follow the Slope',
              intuition: 'If arr[mid] < arr[mid+1], the peak is to the right (ascending slope leads to a peak). Otherwise it is to the left or at mid.',
              steps: ['lo=0, hi=n-1.', 'While lo<hi: mid=lo+(hi-lo)/2.', 'If arr[mid]<arr[mid+1]: lo=mid+1. Else: hi=mid.', 'Return lo.'],
              complexity: { time: 'O(log N)', space: 'O(1)' },
              code: `int findPeakElement(vector<int>& nums) {
    int lo = 0, hi = nums.size() - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (nums[mid] < nums[mid + 1]) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}`,
            },
          ],
          hints: ['If the slope is rising at mid (arr[mid] < arr[mid+1]), the peak must be to the right.', 'If falling, the peak is at mid or to the left.', 'The boundary condition guarantees a peak always exists (imaginary -inf at both ends).'],
          solution: `int findPeakElement(vector<int>&a){int lo=0,hi=a.size()-1;while(lo<hi){int m=lo+(hi-lo)/2;if(a[m]<a[m+1])lo=m+1;else hi=m;}return lo;}`,

          problemStatement: "Return any index i whose value is greater than its neighbors. Treat missing boundary neighbors as negative infinity.",
          examples: [{ input: "nums = [1,2,3,1]", output: "2" }]
        },
        {
          "id": "first-bad-version",
          "slug": "first-bad-version",
          "title": "First Bad Version",
          "type": "problem",
          "difficulty": "easy",
          "pattern": "Binary Search on a Monotonic Predicate",
          "conceptsRequired": [
            "binary search",
            "monotonic predicate"
          ],
          "problemStatement": "Versions are numbered 1 through n. Once a version is bad, every later version is bad. Using the isBadVersion API, return the first bad version.",
          "examples": [
            {
              "input": "n = 5, first bad = 4",
              "output": "4",
              "explanation": "Versions 4 and 5 are bad, so the boundary is version 4."
            }
          ],
          "leetcodeUrl": "https://leetcode.com/problems/first-bad-version/",
          "approaches": [
            {
              "name": "Lower-bound binary search",
              "intuition": "The API result changes once from false to true. Binary search locates that transition boundary.",
              "steps": [
                "Search inclusive range [1,n].",
                "If mid is bad, keep it and search left.",
                "If mid is good, discard mid and everything left.",
                "Return lo when lo equals hi."
              ],
              "complexity": {
                "time": "O(log N)",
                "space": "O(1)"
              },
              "code": "int firstBadVersion(int n) { int lo=1, hi=n; while(lo<hi) { int mid=lo+(hi-lo)/2; if(isBadVersion(mid)) hi=mid; else lo=mid+1; } return lo; }"
            }
          ],
          "hints": [
            "Treat isBadVersion as a monotonic predicate.",
            "A bad mid remains a candidate, so set hi=mid."
          ],
          "solution": "int firstBadVersion(int n){int l=1,r=n;while(l<r){int m=l+(r-l)/2;if(isBadVersion(m))r=m;else l=m+1;}return l;}",
          "keyTakeaways": [
            "A sorted boundary can be found even when values are hidden behind a monotonic API."
          ]
        },
        {
          "id": "find-k-closest-elements",
          "slug": "find-k-closest-elements",
          "title": "Find K Closest Elements",
          "type": "problem",
          "difficulty": "medium",
          "pattern": "Binary Search on a Window",
          "conceptsRequired": [
            "binary search",
            "sorted arrays"
          ],
          "problemStatement": "Given a sorted array and integers k and x, return the k values closest to x in ascending order. If distances tie, prefer the smaller values.",
          "examples": [
            {
              "input": "arr = [1,2,3,4,5], k = 4, x = 3",
              "output": "[1,2,3,4]",
              "explanation": "The contiguous length-4 window starting at 1 is preferred in the tie."
            }
          ],
          "leetcodeUrl": "https://leetcode.com/problems/find-k-closest-elements/",
          "approaches": [
            {
              "name": "Search the window start",
              "intuition": "The selected k values form a contiguous window. Compare the value just outside its left edge with the value just beyond its right edge to move toward the better window.",
              "steps": [
                "Possible window starts are [0,n-k].",
                "Compare x-arr[mid] and arr[mid+k]-x.",
                "If the left edge is farther, shift right; otherwise keep the left half.",
                "Return the window beginning at lo."
              ],
              "complexity": {
                "time": "O(log(N-K)+K)",
                "space": "O(K) for output"
              },
              "code": "vector<int> findClosestElements(vector<int>& a,int k,int x){int l=0,r=(int)a.size()-k;while(l<r){int m=l+(r-l)/2;if(x-a[m]>a[m+k]-x)l=m+1;else r=m;}return vector<int>(a.begin()+l,a.begin()+l+k);}"
            }
          ],
          "hints": [
            "Binary-search window positions rather than individual values.",
            "Use a strict greater-than so ties retain the smaller, left-side values."
          ],
          "solution": "vector<int> findClosestElements(vector<int>&a,int k,int x){int l=0,r=(int)a.size()-k;while(l<r){int m=l+(r-l)/2;if(x-a[m]>a[m+k]-x)l=m+1;else r=m;}return vector<int>(a.begin()+l,a.begin()+l+k);}",
          "keyTakeaways": [
            "A fixed-size optimal segment can itself be the binary-search answer."
          ]
        },
        {
          "id": "find-in-mountain-array",
          "slug": "find-in-mountain-array",
          "title": "Find in Mountain Array",
          "type": "problem",
          "difficulty": "hard",
          "pattern": "Peak Search + Binary Search",
          "conceptsRequired": [
            "binary search",
            "mountain array"
          ],
          "problemStatement": "A mountain array strictly increases to one peak, then strictly decreases. Using MountainArray.get and length, return the smallest index whose value equals target, or -1.",
          "examples": [
            {
              "input": "mountain = [1,2,3,4,5,3,1], target = 3",
              "output": "2",
              "explanation": "The value appears on both slopes; the ascending-side match has the smaller index."
            }
          ],
          "leetcodeUrl": "https://leetcode.com/problems/find-in-mountain-array/",
          "approaches": [
            {
              "name": "Find peak and search each slope",
              "intuition": "The peak divides the mountain into two sorted ranges. Search the increasing range first, then the decreasing range.",
              "steps": [
                "Binary search for the peak using adjacent slope comparisons.",
                "Search indices [0,peak] in ascending order.",
                "If absent, search [peak+1,n-1] in descending order.",
                "Return the first match or -1."
              ],
              "complexity": {
                "time": "O(log N) API calls",
                "space": "O(1)"
              },
              "code": "int findInMountainArray(int target, MountainArray& a){int n=a.length(),l=0,r=n-1;while(l<r){int m=l+(r-l)/2;if(a.get(m)<a.get(m+1))l=m+1;else r=m;}int p=l;l=0;r=p;while(l<=r){int m=l+(r-l)/2,v=a.get(m);if(v==target)return m;if(v<target)l=m+1;else r=m-1;}l=p+1;r=n-1;while(l<=r){int m=l+(r-l)/2,v=a.get(m);if(v==target)return m;if(v>target)l=m+1;else r=m-1;}return -1;}"
            }
          ],
          "hints": [
            "Locate the peak to separate the two sorted portions.",
            "Search ascending first to guarantee the smallest matching index."
          ],
          "solution": "int findInMountainArray(int t,MountainArray& a){int n=a.length(),l=0,r=n-1;while(l<r){int m=l+(r-l)/2;if(a.get(m)<a.get(m+1))l=m+1;else r=m;}int p=l;l=0;r=p;while(l<=r){int m=l+(r-l)/2,v=a.get(m);if(v==t)return m;if(v<t)l=m+1;else r=m-1;}l=p+1;r=n-1;while(l<=r){int m=l+(r-l)/2,v=a.get(m);if(v==t)return m;if(v>t)l=m+1;else r=m-1;}return -1;}",
          "keyTakeaways": [
            "For repeated values on opposite slopes, search the ascending side first."
          ]
        }
      ],
    },
    {
      id: 'bs-on-answers',
      title: 'BS on Answers (Search Space)',
      topics: [
        {
          id: 'sqrt-number',
          slug: 'sqrt-number',
          title: 'Square Root of a Number',
          type: 'problem',
          difficulty: 'easy',
          pattern: 'Binary Search on Answer',
          conceptsRequired: ['binary search', 'math'],
          leetcodeUrl: 'https://leetcode.com/problems/sqrtx/',
          approaches: [
            {
              name: 'Binary Search on [1..x]',
              intuition: 'The answer lies in [0..x]. Binary search: if mid*mid <= x, candidate is valid (store it, search right). If mid*mid > x, search left.',
              steps: ['lo=0, hi=x, ans=0.', 'While lo<=hi: mid=lo+(hi-lo)/2.', 'If mid*mid<=x: ans=mid; lo=mid+1. Else: hi=mid-1.', 'Return ans.'],
              complexity: { time: 'O(log N)', space: 'O(1)' },
              code: `int mySqrt(int x) {
    long lo = 0, hi = x, ans = 0;
    while (lo <= hi) {
        long mid = lo + (hi - lo) / 2;
        if (mid * mid <= x) { ans = mid; lo = mid + 1; }
        else hi = mid - 1;
    }
    return ans;
}`,
            },
          ],
          hints: ['Search for the largest integer whose square is <= x.', 'Use long to avoid overflow when computing mid*mid.', 'The search space is [0, x].'],
          solution: `int mySqrt(int x){long lo=0,hi=x,ans=0;while(lo<=hi){long m=lo+(hi-lo)/2;if(m*m<=x){ans=m;lo=m+1;}else hi=m-1;}return ans;}`,

          problemStatement: "Given a non-negative integer x, return floor(sqrt(x)) without using a built-in square-root function.",
          examples: [{ input: "x = 8", output: "2" }]
        },
        {
          id: 'koko-eating-bananas',
          slug: 'koko-eating-bananas',
          title: 'Koko Eating Bananas',
          type: 'problem',
          difficulty: 'medium',
          pattern: 'Binary Search on Answer',
          conceptsRequired: ['binary search', 'arrays'],
          leetcodeUrl: 'https://leetcode.com/problems/koko-eating-bananas/',
          approaches: [
            {
              name: 'Binary Search on Eating Speed',
              intuition: 'The answer (speed k) lies between 1 and max(piles). For a given k, we can compute the total hours. Binary search for the minimum k where total hours <= h.',
              steps: ['lo=1, hi=max(piles).', 'For each mid: compute total hours = sum(ceil(pile/mid)) for all piles.', 'If hours<=h: valid speed, try smaller (hi=mid-1). Else: lo=mid+1.', 'Return lo.'],
              complexity: { time: 'O(N log(max_pile))', space: 'O(1)' },
              code: `int minEatingSpeed(vector<int>& piles, int h) {
    int lo = 1, hi = *max_element(piles.begin(), piles.end());
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        long long hours = 0;
        for (int p : piles) hours += (p + mid - 1) / mid;
        if (hours <= h) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}`,
            },
          ],
          hints: ['Binary search on the answer: the eating speed k.', 'The feasibility check: for speed k, hours = sum(ceil(pile/k)).', 'If feasible, try a smaller speed (search left). Otherwise search right.'],
          solution: `int minEatingSpeed(vector<int>&p,int h){int lo=1,hi=*max_element(p.begin(),p.end());while(lo<hi){int m=lo+(hi-lo)/2;long long hr=0;for(int x:p)hr+=(x+m-1)/m;if(hr<=h)hi=m;else lo=m+1;}return lo;}`,

          problemStatement: "Koko has piles of bananas and h hours. Find the minimum integer eating speed that lets her finish all piles within h hours.",
          examples: [{ input: "piles = [3,6,7,11], h = 8", output: "4" }]
        },
        {
          id: 'capacity-ship-packages',
          slug: 'capacity-ship-packages',
          title: 'Capacity to Ship Packages Within D Days',
          type: 'problem',
          difficulty: 'medium',
          pattern: 'Binary Search on Answer',
          conceptsRequired: ['binary search', 'arrays'],
          leetcodeUrl: 'https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/',
          approaches: [
            {
              name: 'Binary Search on Capacity',
              intuition: 'The minimum capacity must be at least max(weights) and at most sum(weights). Binary search for the minimum capacity that allows shipping in <= d days.',
              steps: ['lo=max(weights), hi=sum(weights).', 'For each mid capacity: simulate shipping days needed.', 'If days<=d: hi=mid. Else: lo=mid+1.'],
              complexity: { time: 'O(N log(sum))', space: 'O(1)' },
              code: `int shipWithinDays(vector<int>& weights, int days) {
    int lo = *max_element(weights.begin(), weights.end());
    int hi = accumulate(weights.begin(), weights.end(), 0);
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2, d = 1, cur = 0;
        for (int w : weights) {
            if (cur + w > mid) { d++; cur = 0; }
            cur += w;
        }
        if (d <= days) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}`,
            },
          ],
          hints: ['Lower bound of capacity = max single weight (must carry each package).', 'Upper bound = total weight (ship all in 1 day).', 'For a given capacity, greedily compute days needed.'],
          solution: `int shipWithinDays(vector<int>&w,int d){int lo=*max_element(w.begin(),w.end()),hi=accumulate(w.begin(),w.end(),0);while(lo<hi){int m=lo+(hi-lo)/2,days=1,cur=0;for(int x:w){if(cur+x>m){days++;cur=0;}cur+=x;}days<=d?hi=m:lo=m+1;}return lo;}`,

          problemStatement: "Find the minimum ship capacity that ships packages in order within the given number of days.",
          examples: [{ input: "weights = [1,2,3,4,5,6,7,8,9,10], days = 5", output: "15" }]
        },
        {
          id: 'split-array-largest-sum',
          slug: 'split-array-largest-sum',
          title: 'Split Array Largest Sum',
          type: 'problem',
          difficulty: 'hard',
          pattern: 'Binary Search on Answer',
          conceptsRequired: ['binary search', 'arrays', 'DP'],
          leetcodeUrl: 'https://leetcode.com/problems/split-array-largest-sum/',
          approaches: [
            {
              name: 'Binary Search on the Largest Sum',
              intuition: 'Same as book allocation. Binary search on the largest subarray sum. For a given candidate, check if the array can be split into at most k subarrays each with sum <= candidate.',
              steps: ['lo=max(nums), hi=sum(nums).', 'For mid: count splits needed. If splits<=k: hi=mid. Else: lo=mid+1.'],
              complexity: { time: 'O(N log(sum))', space: 'O(1)' },
              code: `int splitArray(vector<int>& nums, int k) {
    int lo = *max_element(nums.begin(), nums.end());
    int hi = accumulate(nums.begin(), nums.end(), 0);
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2, parts = 1, cur = 0;
        for (int x : nums) {
            if (cur + x > mid) { parts++; cur = 0; }
            cur += x;
        }
        if (parts <= k) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}`,
            },
          ],
          hints: ['Minimize the maximum subarray sum — binary search on the answer.', 'For a given maximum allowed sum, greedily split into minimum parts.', 'This is identical to the book allocation / painters partition problem.'],
          solution: `int splitArray(vector<int>&a,int k){int lo=*max_element(a.begin(),a.end()),hi=accumulate(a.begin(),a.end(),0);while(lo<hi){int m=lo+(hi-lo)/2,p=1,c=0;for(int x:a){if(c+x>m){p++;c=0;}c+=x;}p<=k?hi=m:lo=m+1;}return lo;}`,

          problemStatement: "Split a non-negative array into k non-empty contiguous parts, minimizing the largest part sum.",
          examples: [{ input: "nums = [7,2,5,10,8], k = 2", output: "18" }]
        },
        {
          "id": "median-two-sorted-arrays",
          "slug": "median-two-sorted-arrays",
          "title": "Median of Two Sorted Arrays",
          "type": "problem",
          "difficulty": "hard",
          "pattern": "Binary Search on Partition",
          "conceptsRequired": [
            "binary search",
            "sorted arrays"
          ],
          "problemStatement": "Given two sorted arrays, find the median of their combined sorted values in O(log(min(m,n))) time.",
          "examples": [
            {
              "input": "nums1 = [1,3], nums2 = [2]",
              "output": "2.0",
              "explanation": "The merged order is [1,2,3], whose middle value is 2."
            }
          ],
          "approaches": [
            {
              "name": "Binary-search a balanced partition",
              "intuition": "Choose a cut in the shorter array and a complementary cut in the other. A valid partition has every left value <= every right value and contains half the total elements.",
              "steps": [
                "Binary search i in the shorter array; set j=(m+n+1)/2-i.",
                "Read the four values around the cuts, using infinities at array boundaries.",
                "If left A > right B, move i left; if left B > right A, move i right.",
                "For a valid cut, return the max left value (odd length) or average of max-left and min-right (even length)."
              ],
              "complexity": {
                "time": "O(log(min(M,N)))",
                "space": "O(1)"
              },
              "code": "double findMedianSortedArrays(vector<int>& a,vector<int>& b){if(a.size()>b.size())return findMedianSortedArrays(b,a);int m=a.size(),n=b.size(),lo=0,hi=m;while(lo<=hi){int i=lo+(hi-lo)/2,j=(m+n+1)/2-i;int al=i? a[i-1]:INT_MIN, ar=i<m?a[i]:INT_MAX;int bl=j?b[j-1]:INT_MIN, br=j<n?b[j]:INT_MAX;if(al<=br&&bl<=ar){if((m+n)%2)return max(al,bl);return ((long long)max(al,bl)+min(ar,br))/2.0;}if(al>br)hi=i-1;else lo=i+1;}return 0.0;}"
            }
          ],
          "hints": [
            "Always binary-search the shorter array.",
            "The left partition must contain (m+n+1)/2 values.",
            "Use sentinels at the boundaries so edge cuts need no special branch."
          ],
          "solution": "double findMedianSortedArrays(vector<int>&a,vector<int>&b){if(a.size()>b.size())return findMedianSortedArrays(b,a);int m=a.size(),n=b.size(),l=0,r=m;while(l<=r){int i=l+(r-l)/2,j=(m+n+1)/2-i;int al=i?a[i-1]:INT_MIN,ar=i<m?a[i]:INT_MAX,bl=j?b[j-1]:INT_MIN,br=j<n?b[j]:INT_MAX;if(al<=br&&bl<=ar){if((m+n)%2)return max(al,bl);return ((long long)max(al,bl)+min(ar,br))/2.0;}if(al>br)r=i-1;else l=i+1;}return 0.0;}",
          "leetcodeUrl": "https://leetcode.com/problems/median-of-two-sorted-arrays/",
          "keyTakeaways": [
            "The key is finding a partition, not merging both arrays."
          ]
        }
      ],
    },
    {
      id: 'bs-2d',
      title: 'BS on 2D Arrays',
      topics: [
        {
          id: 'search-2d-matrix-1',
          slug: 'search-2d-matrix-1',
          title: 'Search a 2D Matrix (Rows and Columns Sorted, Rows Continuous)',
          type: 'problem',
          difficulty: 'medium',
          pattern: 'Binary Search on Flattened Matrix',
          conceptsRequired: ['arrays', 'binary search', 'matrix'],
          leetcodeUrl: 'https://leetcode.com/problems/search-a-2d-matrix/',
          approaches: [
            {
              name: 'Treat as 1D Sorted Array',
              intuition: 'The matrix rows concatenated form a sorted array of m*n elements. Binary search on indices 0..m*n-1 and convert mid to (mid/n, mid%n).',
              steps: ['lo=0, hi=m*n-1.', 'mid = lo+(hi-lo)/2. row=mid/n, col=mid%n.', 'Compare mat[row][col] with target. Standard binary search.'],
              complexity: { time: 'O(log(M*N))', space: 'O(1)' },
              code: `bool searchMatrix(vector<vector<int>>& matrix, int target) {
    int m = matrix.size(), n = matrix[0].size();
    int lo = 0, hi = m * n - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        int val = matrix[mid / n][mid % n];
        if (val == target) return true;
        else if (val < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return false;
}`,
            },
          ],
          hints: ['The matrix is essentially a sorted 1D array laid out in 2D.', 'Map 1D index to 2D: row = index/cols, col = index%cols.', 'Standard binary search on the flattened index.'],
          solution: `bool searchMatrix(vector<vector<int>>&mat,int t){int m=mat.size(),n=mat[0].size(),lo=0,hi=m*n-1;while(lo<=hi){int mid=lo+(hi-lo)/2,v=mat[mid/n][mid%n];if(v==t)return true;v<t?lo=mid+1:hi=mid-1;}return false;}`,

          problemStatement: "Search a matrix whose rows are sorted and whose first value in each row is greater than the last value in the previous row.",
          examples: [{ input: "matrix = [[1,3,5],[7,9,11]], target = 9", output: "true" }]
        },
        {
          id: 'search-2d-matrix-2',
          slug: 'search-2d-matrix-2',
          title: 'Search a 2D Matrix II (Rows and Columns Individually Sorted)',
          type: 'problem',
          difficulty: 'medium',
          pattern: 'Staircase Search',
          conceptsRequired: ['arrays', 'matrix', 'binary search'],
          leetcodeUrl: 'https://leetcode.com/problems/search-a-2d-matrix-ii/',
          approaches: [
            {
              name: 'Start from Top-Right Corner',
              intuition: 'Start at top-right. If current > target, move left (eliminates column). If current < target, move down (eliminates row). If equal, found.',
              steps: ['row=0, col=n-1.', 'While row<m and col>=0: compare mat[row][col] with target.', 'If equal: return true. If greater: col--. If less: row++.', 'Return false.'],
              complexity: { time: 'O(M+N)', space: 'O(1)' },
              code: `bool searchMatrix(vector<vector<int>>& matrix, int target) {
    int row = 0, col = matrix[0].size() - 1;
    while (row < matrix.size() && col >= 0) {
        if (matrix[row][col] == target) return true;
        else if (matrix[row][col] > target) col--;
        else row++;
    }
    return false;
}`,
            },
          ],
          hints: ['Start from the top-right corner — it has a unique elimination property.', 'If current > target: the entire column below is too large (move left).', 'If current < target: the entire row to the left is too small (move down).'],
          solution: `bool searchMatrix(vector<vector<int>>&m,int t){int r=0,c=m[0].size()-1;while(r<(int)m.size()&&c>=0){if(m[r][c]==t)return true;m[r][c]>t?c--:r++;}return false;}`,

          problemStatement: "Search a matrix sorted left-to-right in every row and top-to-bottom in every column.",
          examples: [{ input: "matrix = [[1,4,7],[2,5,8],[3,6,9]], target = 6", output: "true" }]
        },
        {
          id: 'peak-element-2d',
          slug: 'peak-element-2d',
          title: "Find Peak Element II",
          type: 'problem',
          difficulty: 'hard',
          pattern: 'Binary Search on Columns',
          conceptsRequired: ['arrays', 'binary search', 'matrix'],
          leetcodeUrl: 'https://leetcode.com/problems/find-a-peak-element-ii/',
          approaches: [
            {
              name: 'Binary Search on Columns — Find Column Max',
              intuition: 'Binary search on mid column. Find the row with maximum element in that column. If it is greater than both neighbors, it is a 2D peak. Otherwise move toward the larger neighbor.',
              steps: ['lo=0, hi=n-1 (columns).', 'mid = column. Find maxRow = row with max element in column mid.', 'If mat[maxRow][mid] is greater than mat[maxRow][mid-1] and mat[maxRow][mid+1]: return [maxRow, mid].', 'Else if left neighbor is larger: hi=mid-1. Else: lo=mid+1.'],
              complexity: { time: 'O(M log N)', space: 'O(1)' },
              code: `vector<int> findPeakGrid(vector<vector<int>>& mat) {
    int m = mat.size(), n = mat[0].size();
    int lo = 0, hi = n - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        int maxRow = 0;
        for (int i = 1; i < m; i++)
            if (mat[i][mid] > mat[maxRow][mid]) maxRow = i;
        bool leftBig = mid > 0 && mat[maxRow][mid-1] > mat[maxRow][mid];
        bool rightBig = mid < n-1 && mat[maxRow][mid+1] > mat[maxRow][mid];
        if (!leftBig && !rightBig) return {maxRow, mid};
        else if (leftBig) hi = mid - 1;
        else lo = mid + 1;
    }
    return {-1, -1};
}`,
            },
          ],
          hints: ['Binary search on columns, not rows.', 'For each candidate column, find the row with the maximum value in that column.', 'Move toward the larger horizontal neighbor to guarantee finding a 2D peak.'],
          solution: `vector<int> findPeakGrid(vector<vector<int>>&m){int R=m.size(),C=m[0].size(),lo=0,hi=C-1;while(lo<=hi){int mid=lo+(hi-lo)/2,mr=0;for(int i=1;i<R;i++)if(m[i][mid]>m[mr][mid])mr=i;bool l=mid>0&&m[mr][mid-1]>m[mr][mid],r=mid<C-1&&m[mr][mid+1]>m[mr][mid];if(!l&&!r)return{mr,mid};else if(l)hi=mid-1;else lo=mid+1;}return{-1,-1};}`,

          problemStatement: "Given a matrix with no equal adjacent cells, return coordinates of any cell strictly greater than its up, down, left, and right neighbors.",
          examples: [{ input: "mat = [[1,4],[3,2]]", output: "[0,1]" }],
        }
      ],
    },
  ],
};
