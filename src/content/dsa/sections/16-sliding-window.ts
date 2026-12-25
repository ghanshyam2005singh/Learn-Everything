import type { DSASection, DSATopic } from '@/types/dsa';

const windowProblem = (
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
  pattern: 'Two pointers / sliding window',
  problemStatement: statement,
  examples: [{ input, output }],
  approaches: [{ name: 'Pointer or window invariant', intuition, steps, complexity: { time, space }, code }],
  hints: steps,
  solution: code,
  solutionExplanation: 'The code maintains the pointer or window invariant described above.',
  leetcodeUrl: `https://leetcode.com/problems/${id}/`,
  keyTakeaways: [intuition],
});

const pointerWindowChecklistProblems: DSATopic[] = [
  windowProblem('two-sum-ii-input-array-is-sorted', 'Two Sum II – Input Array Is Sorted', 'medium', 'Find the 1-based indices of two values in a nondecreasing array that add to target.', 'numbers=[2,7,11,15], target=9', '[1,2]', 'Sorted order lets each pointer move in a direction that predictably raises or lowers the sum.', ['Place left and right at the ends.', 'If the sum is too small, advance left.', 'If it is too large, retreat right.', 'Return the 1-based pair when it matches.'], 'O(n)', 'O(1)', `vector<int> twoSum(vector<int>& a,int target) {
    int l=0,r=static_cast<int>(a.size())-1;
    while(l<r){int sum=a[l]+a[r];if(sum==target)return {l+1,r+1};if(sum<target)++l;else --r;}
    return {};
}`),
  windowProblem('3sum-closest', '3Sum Closest', 'medium', 'Find the sum of three values closest to target.', 'nums=[-1,2,1,-4], target=1', '2', 'After sorting, fix one value and use opposing pointers to move the sum toward the target.', ['Sort the array.', 'For each first index, initialize left and right around the remaining suffix.', 'Update the best sum; move left if sum is too small and right if too large.', 'Return immediately on an exact match.'], 'O(n²)', 'O(1) extra', `int threeSumClosest(vector<int>& a,int target) {
    sort(a.begin(),a.end());int best=a[0]+a[1]+a[2];
    for(int i=0;i+2<static_cast<int>(a.size());++i){int l=i+1,r=a.size()-1;
        while(l<r){int sum=a[i]+a[l]+a[r];if(abs(target-sum)<abs(target-best))best=sum;
            if(sum<target)++l;else if(sum>target)--r;else return sum;}}
    return best;
}`),
  windowProblem('container-with-most-water', 'Container With Most Water', 'medium', 'Choose two vertical lines that hold the maximum amount of water.', 'height=[1,8,6,2,5,4,8,3,7]', '49', 'The area is limited by the shorter line; moving the taller line cannot improve the width-limited bound.', ['Start at both ends.', 'Compute width times the smaller height and update the best.', 'Move the pointer at the shorter line inward.', 'Continue until the pointers meet.'], 'O(n)', 'O(1)', `int maxArea(vector<int>& h) {
    int l=0,r=static_cast<int>(h.size())-1,best=0;
    while(l<r){best=max(best,(r-l)*min(h[l],h[r]));if(h[l]<h[r])++l;else --r;}
    return best;
}`),
  windowProblem('trapping-rain-water', 'Trapping Rain Water', 'hard', 'Given elevation heights, return how much rainwater can be trapped after raining.', '[0,1,0,2,1,0,1,3,2,1,2,1]', '6', 'At any position, trapped water is bounded by the shorter of its left and right maximums; two pointers can resolve a side once its bound is known.', ['Maintain left and right pointers and their maximum heights.', 'Process the side with the smaller current maximum.', 'Add maxHeight-height at that side and move inward.', 'Return the accumulated water.'], 'O(n)', 'O(1)', `int trap(vector<int>& h) {
    int l=0,r=static_cast<int>(h.size())-1,leftMax=0,rightMax=0,water=0;
    while(l<r){if(h[l]<h[r]){leftMax=max(leftMax,h[l]);water+=leftMax-h[l++];}
        else{rightMax=max(rightMax,h[r]);water+=rightMax-h[r--];}}
    return water;
}`),
  windowProblem('squares-of-a-sorted-array', 'Squares of a Sorted Array', 'easy', 'Return the squares of a nondecreasing integer array in nondecreasing order.', '[-4,-1,0,3,10]', '[0,1,9,16,100]', 'The largest square must come from one of the two endpoints, so fill the result from right to left.', ['Set pointers at both ends and write index n-1.', 'Compare absolute endpoint values.', 'Write the larger square and move that endpoint inward.', 'Continue until all positions are filled.'], 'O(n)', 'O(n)', `vector<int> sortedSquares(vector<int>& a) {
    int n=a.size(),l=0,r=n-1;vector<int> out(n);
      for(int i=n-1;i>=0;--i){
          if(abs(a[l])>abs(a[r])){out[i]=a[l]*a[l];++l;}
          else{out[i]=a[r]*a[r];--r;}
      }
      return out;
  }`),
  windowProblem('maximum-average-subarray-i', 'Maximum Average Subarray I', 'easy', 'Return the maximum average of any contiguous subarray of fixed length k.', 'nums=[1,12,-5,-6,50,3], k=4', '12.75', 'For a fixed-size window, update the sum by adding the entering value and removing the leaving value.', ['Compute the first k-value sum.', 'Slide one step at a time, updating sum and maximum.', 'Divide the maximum sum by k.'], 'O(n)', 'O(1)', `double findMaxAverage(vector<int>& a,int k) {
    long long sum=0;for(int i=0;i<k;++i)sum+=a[i];long long best=sum;
    for(int i=k;i<static_cast<int>(a.size());++i){sum+=a[i]-a[i-k];best=max(best,sum);}
    return static_cast<double>(best)/k;
}`),
  windowProblem('permutation-in-string', 'Permutation in String', 'medium', 'Determine whether s2 contains a contiguous substring that is a permutation of s1.', 's1="ab", s2="eidbaooo"', 'true', 'A permutation has the same frequency vector, so compare a fixed-size window against the target counts.', ['Count s1 characters.', 'Slide a window of length s1.size() across s2.', 'Update the entering and leaving character counts.', 'Return true when the arrays match.'], 'O(n*alphabet) or O(n) with mismatch counter', 'O(alphabet)', `bool checkInclusion(string s1,string s2) {
    if(s1.size()>s2.size())return false;
    vector<int> need(26),win(26);for(char c:s1)++need[c-'a'];
    for(int i=0;i<static_cast<int>(s2.size());++i){++win[s2[i]-'a'];if(i>=static_cast<int>(s1.size()))--win[s2[i-s1.size()]-'a'];
        if(win==need)return true;}
    return false;
}`),
  windowProblem('find-all-anagrams-in-a-string', 'Find All Anagrams in a String', 'medium', 'Return all start indexes of substrings in s that are anagrams of p.', 's="cbaebabacd", p="abc"', '[0,6]', 'Every candidate has fixed length |p|, so a sliding frequency window can be compared to p’s counts.', ['Count characters in p.', 'Slide a window of p.size() over s while updating counts.', 'When the count arrays match, record the window start.', 'Return all recorded indexes.'], 'O(n*alphabet)', 'O(alphabet)', `vector<int> findAnagrams(string s,string p) {
    vector<int> need(26),win(26),out;if(p.size()>s.size())return out;
    for(char c:p)++need[c-'a'];
    for(int i=0;i<static_cast<int>(s.size());++i){++win[s[i]-'a'];if(i>=static_cast<int>(p.size()))--win[s[i-p.size()]-'a'];
        if(i+1>=static_cast<int>(p.size())&&win==need)out.push_back(i-p.size()+1);}
    return out;
}`),
  windowProblem('number-of-sub-arrays-of-size-k-and-average-greater-than-or-equal-to-threshold', 'Number of Sub-arrays of Size K and Average ≥ Threshold', 'medium', 'Count length-k subarrays whose average is at least threshold.', 'arr=[2,2,2,2,5,5,5,8], k=3, threshold=4', '3', 'Compare each fixed-size window sum with k*threshold to avoid floating-point averages.', ['Compute the first k-element sum.', 'Count it if sum >= k*threshold.', 'Slide by adding the new value and removing the old value.', 'Count every qualifying window.'], 'O(n)', 'O(1)', `int numOfSubarrays(vector<int>& a,int k,int threshold) {
    int sum=0,answer=0,target=k*threshold;
    for(int i=0;i<k;++i)sum+=a[i];if(sum>=target)++answer;
    for(int i=k;i<static_cast<int>(a.size());++i){sum+=a[i]-a[i-k];if(sum>=target)++answer;}
    return answer;
}`),
  windowProblem('minimum-size-subarray-sum', 'Minimum Size Subarray Sum', 'medium', 'For positive integers and target, return the shortest nonempty contiguous subarray with sum at least target, or 0.', 'target=7, nums=[2,3,1,2,4,3]', '2', 'With positive values, expanding never decreases the sum; once valid, shrink from the left to find the shortest window.', ['Expand right and add each value to the running sum.', 'While sum >= target, update the minimum length and remove nums[left].', 'Return 0 if no valid window was found.'], 'O(n)', 'O(1)', `int minSubArrayLen(int target,vector<int>& a) {
    int l=0,best=INT_MAX;long long sum=0;
    for(int r=0;r<static_cast<int>(a.size());++r){sum+=a[r];
        while(sum>=target){best=min(best,r-l+1);sum-=a[l++];}}
    return best==INT_MAX?0:best;
}`),
  windowProblem('longest-substring-with-at-most-k-distinct-characters', 'Longest Substring With At Most K Distinct Characters', 'medium', 'Return the maximum length substring containing no more than k distinct characters.', 's="eceba", k=2', '3', 'Keep a frequency map for the active window and shrink until its distinct count is at most k.', ['Expand right and increment its character count.', 'While the map has more than k keys, decrement and remove s[left], then advance left.', 'Update the longest valid window.'], 'O(n)', 'O(alphabet)', `int lengthOfLongestSubstringKDistinct(string s,int k) {
    unordered_map<char,int> count;int l=0,best=0;
    for(int r=0;r<static_cast<int>(s.size());++r){++count[s[r]];
        while(static_cast<int>(count.size())>k){if(--count[s[l]]==0)count.erase(s[l]);++l;}
        best=max(best,r-l+1);}
    return best;
}`),
  windowProblem('maximum-length-substring-with-two-occurrences', 'Maximum Length Substring With Two Occurrences', 'easy', 'Return the longest substring in which every character appears at most twice.', 's="bcbbbcba"', '4', 'The window is valid exactly while every character count is at most two.', ['Expand the right pointer and increment its count.', 'While the new character occurs more than twice, shrink from the left.', 'Record the largest valid window length.'], 'O(n)', 'O(alphabet)', `int maximumLengthSubstring(string s) {
    int count[26]={},l=0,best=0;
    for(int r=0;r<static_cast<int>(s.size());++r){++count[s[r]-'a'];
        while(count[s[r]-'a']>2)--count[s[l++]-'a'];
        best=max(best,r-l+1);}
    return best;
}`),
  windowProblem('minimum-operations-to-reduce-x-to-zero', 'Minimum Operations to Reduce X to Zero', 'medium', 'Remove values from either end until their sum is x; return the minimum removals or -1.', 'nums=[1,1,4,2,3], x=5', '2', 'Removing a prefix and suffix totaling x is equivalent to keeping the longest middle subarray with sum total-x.', ['Compute total and target=total-x.', 'Find the longest subarray with sum target using a sliding window because values are nonnegative.', 'Return n-longest, with special handling for target 0 and no match.', 'Return -1 if no such subarray exists.'], 'O(n)', 'O(1)', `int minOperations(vector<int>& nums,int x) {
    int target=accumulate(nums.begin(),nums.end(),0)-x,n=nums.size();
    if(target<0)return -1;if(target==0)return n;
    int l=0,sum=0,best=-1;
    for(int r=0;r<n;++r){sum+=nums[r];while(sum>target)sum-=nums[l++];
        if(sum==target)best=max(best,r-l+1);}
    return best<0?-1:n-best;
}`),
  windowProblem('sliding-window-maximum', 'Sliding Window Maximum', 'hard', 'Return the maximum value for each contiguous window of size k.', 'nums=[1,3,-1,-3,5,3,6,7], k=3', '[3,3,5,5,6,7]', 'A decreasing deque of indices keeps the largest candidate at the front and expires indices outside the window.', ['Remove indices outside the current window from the front.', 'Remove smaller or equal values from the back.', 'Append the current index.', 'Once the first full window exists, record the front value.'], 'O(n)', 'O(k)', `vector<int> maxSlidingWindow(vector<int>& a,int k) {
    deque<int> q;vector<int> out;
    for(int i=0;i<static_cast<int>(a.size());++i){
        while(!q.empty()&&q.front()<=i-k)q.pop_front();
        while(!q.empty()&&a[q.back()]<=a[i])q.pop_back();q.push_back(i);
        if(i>=k-1)out.push_back(a[q.front()]);
    }
    return out;
}`),
  windowProblem('shortest-subarray-with-sum-at-least-k', 'Shortest Subarray with Sum at Least K', 'hard', 'Return the shortest nonempty subarray whose sum is at least k; values may be negative.', 'nums=[2,-1,2], k=3', '3', 'Prefix sums plus a monotonic deque handle negative numbers, where ordinary sum-based shrinking is invalid.', ['Build prefix sums.', 'For each prefix index, remove deque-front prefixes that reach the target and update the length.', 'Remove deque-back prefixes that are no smaller than the current prefix.', 'Append the current index.'], 'O(n)', 'O(n)', `int shortestSubarray(vector<int>& a,int k) {
    int n=a.size(),best=n+1;vector<long long> p(n+1);
    for(int i=0;i<n;++i)p[i+1]=p[i]+a[i];
    deque<int> q;
    for(int i=0;i<=n;++i){
        while(!q.empty()&&p[i]-p[q.front()]>=k){best=min(best,i-q.front());q.pop_front();}
        while(!q.empty()&&p[q.back()]>=p[i])q.pop_back();q.push_back(i);
    }
    return best==n+1?-1:best;
}`),
  windowProblem('jump-game-vi', 'Jump Game VI', 'medium', 'Starting at index 0, jump at most k positions each time. Return the maximum score reaching the last index.', 'nums=[1,-1,-2,4,-7,3], k=2', '7', 'Dynamic programming gives the best score at each index; a decreasing deque maintains the best score among the last k positions.', ['Set dp[0]=nums[0] and store index 0 in a deque.', 'Before processing i, remove indices more than k positions behind.', 'Set dp[i]=nums[i]+dp[deque.front()].', 'Remove deque-back indices with dp no larger than dp[i], then append i.'], 'O(n)', 'O(k)', `int maxResult(vector<int>& nums,int k) {
    int n=nums.size();vector<int> dp(n);dp[0]=nums[0];deque<int> q{0};
    for(int i=1;i<n;++i){while(q.front()<i-k)q.pop_front();dp[i]=nums[i]+dp[q.front()];
        while(!q.empty()&&dp[q.back()]<=dp[i])q.pop_back();q.push_back(i);}
    return dp[n-1];
}`),
];

export const slidingWindowSection: DSASection = {
  id: 'sliding-window', slug: 'sliding-window',
  title: 'Sliding Window & Two Pointer [Patterns]',
  description: 'Efficient O(N) solutions for subarray/substring problems using sliding window and two-pointer technique.',
  icon: '🪟', color: 'from-cyan-500 to-sky-600',
  subsections: [
    {
      id: 'sliding-window-theory', title: 'Theory',
      topics: [
        { id:'sliding-window-theory-lesson', slug:'sliding-window-theory-lesson', title:'Sliding Window & Two Pointer — Theory (Read This First)', type:'lesson', difficulty:'easy',
          introduction: `A **window** is a contiguous slice \`[left, right]\` of an array/string. "Sliding" it means moving \`left\`/\`right\` forward to expand or shrink the range, instead of recomputing everything from scratch for every possible window. It is a specialised **Two Pointer** technique where both pointers only ever move forward together, describing one contiguous range at all times. Why it exists: brute-forcing every (start, end) pair for a "longest/shortest contiguous subarray/substring satisfying X" question costs O(n^2) or worse; sliding window notices you don't need to recompute the whole window's sum/count from scratch each step — just remove what leaves and add what enters — turning it into O(n). Two Pointer more broadly (opposite-ends, not just windows) turns O(n^2) pair-search on sorted data into O(n). Real-world usage: rate limiters (requests in the last N seconds), streaming analytics (moving averages), and text search over a bounded window all use this exact idea.`,
          theory: `**Two Pointer — opposite ends (sorted array, pair-sum, palindrome):**\n\`\`\`cpp\nint left = 0, right = arr.size() - 1;\nwhile (left < right) {\n    if (/* sum too small */) left++;   // only moving left can increase the sum (array is sorted)\n    else right--;                       // only moving right can decrease it\n}\n\`\`\`\nThis only works because the array is sorted: moving \`left\` forward can only increase \`arr[left]\`, and moving \`right\` backward can only decrease \`arr[right]\` — that guarantee is what lets you skip checking every pair, turning O(n^2) into O(n).\n\n**Sliding Window — variable-size (the workhorse pattern):**\n\`\`\`cpp\nint left = 0, runningState = 0, best = 0;\nfor (int right = 0; right < arr.size(); right++) {\n    runningState += arr[right];                 // 1. expand: bring arr[right] INTO the window\n    while (/* window now invalid */) {\n        runningState -= arr[left];                // 2. shrink: remove arr[left] to fix it\n        left++;\n    }\n    best = max(best, right - left + 1);          // 3. window [left, right] is valid — record it\n}\n\`\`\`\n**Why is this O(n) and not O(n^2)** despite the nested while-inside-for? Because \`left\` only ever moves forward and can move at most n times **total across the entire run**, not per outer iteration — so total work across both loops combined is O(n) + O(n) = O(n). This "amortized" analysis is the key insight; don't be fooled by the nested-loop shape.\n\n**Syntax notes:**\n- \`right - left + 1\` is the window length ([left,right] inclusive) — the single most common off-by-one spot; verify against a 1-element window (left==right should give 1).\n- \`unordered_map<char,int> freq;\` / \`unordered_set<char> st;\` — track window contents; \`freq[s[left]]--; if (freq[s[left]]==0) freq.erase(s[left]);\` keeps the map exactly matching what's currently inside the window.\n- Use \`while\`, not \`if\`, for the shrink step whenever more than one shrink might be needed to restore validity.\n\n**Fixed-size window** (size k given directly): build the first window's sum, then for each new right, add the entering element and subtract the one leaving exactly k positions back — no inner while loop needed.\n\n**Monotonic deque:** When a window asks for its maximum or minimum, rescanning every item makes the total O(nk). Keep indices in a deque whose values are decreasing for a maximum (or increasing for a minimum). Remove expired indexes from the front; remove dominated values from the back because a newer, better value means they can never become the answer. The front is then the answer in O(1) per step. Prefix sums plus an increasing deque also solve shortest-subarray problems when negative values make an ordinary sliding window invalid.\n\n**Requirement:** sliding window generally assumes non-negative values, so adding an element never decreases the running sum and removing one never increases it. With negative numbers present, sliding window usually does not directly apply — reach for prefix sum + hash map instead.`,
          codeExamples: [
            { title: 'Simple: fixed-size window sum', language: 'cpp', code: `int maxSumWindowK(vector<int>& arr, int k) {\n    int windowSum = 0;\n    for (int i = 0; i < k; i++) windowSum += arr[i];\n    int best = windowSum;\n    for (int right = k; right < arr.size(); right++) {\n        windowSum += arr[right];          // element entering\n        windowSum -= arr[right - k];       // element leaving\n        best = max(best, windowSum);\n    }\n    return best;\n}`, explanation: 'O(1) per step to slide the window instead of re-summing k elements each time.' },
            { title: 'Practical: longest substring without repeating characters', language: 'cpp', code: `int lengthOfLongestSubstring(string s) {\n    unordered_set<char> st;\n    int left = 0, ans = 0;\n    for (int right = 0; right < s.size(); right++) {\n        while (st.count(s[right])) { st.erase(s[left]); left++; }   // shrink until duplicate is gone\n        st.insert(s[right]);\n        ans = max(ans, right - left + 1);\n    }\n    return ans;\n}`, explanation: 'Variable-size window: expand right always, shrink left only when the window becomes invalid (a duplicate appears).', dryRun: 's="abba": r=0 "a" ans=1; r=1 "ab" ans=2; r=2 dup b -> erase a,l=1 still has b -> erase b,l=2, insert b, ans stays 2; r=3 "ba" ans stays 2 -> final 2' },
            { title: 'Industry-style: sliding rate limiter (requests per time window)', language: 'cpp', code: `// Same expand/shrink skeleton powers "max N requests per rolling W-second window" rate limiters\nbool allowRequest(deque<long long>& timestamps, long long now, int windowMs, int maxRequests) {\n    timestamps.push_back(now);\n    while (timestamps.front() <= now - windowMs) timestamps.pop_front();   // shrink: drop expired timestamps\n    return timestamps.size() <= maxRequests;\n}`, explanation: 'A production rate limiter is a sliding window over time instead of over array indices — expand by pushing the new request, shrink by dropping anything older than the window.' },
          ],
          commonMistakes: [
            'Using sliding window when the subsequence does not need to be contiguous — that is a DP or two-pointer-on-sorted-data problem instead.',
            'Off-by-one on window length: always right - left + 1, not right - left.',
            'Recording the answer before shrinking back to a valid window — the window must be valid first.',
            'Using if instead of while for the shrink step when multiple shrinks might be needed to restore validity.',
            'Applying standard sliding window to arrays with negative numbers, where adding an element does not guarantee the running sum only increases.',
          ],
          revisionNotes: [
            'Two pointer opposite-ends: sorted array, O(n), moving one pointer based on a comparison.',
            'Sliding window: expand right always; shrink left only while invalid; both pointers only move forward — O(n) amortized.',
            'right - left + 1 = window length. Use while for shrinking, not if.',
            'Needs non-negative values (or a monotone running state) to work correctly.',
            'A monotonic deque keeps only useful candidate indexes and exposes the window extreme at its front.',
          ],
          interviewQuestions: [
            { question: 'Why is a sliding-window solution with a while loop inside a for loop still O(n) and not O(n^2)?', answer: 'The inner while loop only advances the left pointer, and left can only move forward — it never resets backward. Across the entire outer loop\'s execution, left can therefore move at most n times in total (not n times per outer iteration), so the combined work of both loops is O(n) + O(n) = O(n), an amortized analysis rather than a per-iteration worst case.', difficulty: 'medium' },
            { question: 'When does sliding window NOT apply to a subarray-sum problem?', answer: 'When the array contains negative numbers, because adding an element to the window no longer guarantees the running sum increases (and removing one no longer guarantees it decreases) — the "shrink when too big" logic breaks down. In that case, a prefix-sum-plus-hashmap approach (counting how many times each prefix sum has occurred) is the correct O(n) technique instead.', difficulty: 'medium' },
          ],
          keyTakeaways: ['Sliding window = two pointers that only move forward, describing one contiguous range — expand right, shrink left, record when valid.', 'The amortized O(n) argument is the reason this beats brute force, not just "fewer loops".'],
        },
      ],
    },
    {
      id: 'medium-problems-sw', title: 'Medium Problems',
      topics: [
        { id:'max-consecutive-ones-3', slug:'max-consecutive-ones-3', title:'Max Consecutive Ones III (at most K zeros)', type:'problem', difficulty:'medium', pattern:'Sliding Window',
          problemStatement:'Given binary array, find maximum length subarray with at most K zeros (you can flip K zeros to ones).',
          examples:[{input:'[1,1,1,0,0,0,1,1,1,1,0], K=2', output:'6'}],
          approaches:[{name:'Sliding Window',intuition:'Window [l,r] is valid while zeros count <= K. Expand r. If zeros > K, shrink l.',steps:['zeros=0, l=0, maxLen=0','r from 0 to n: if arr[r]==0: zeros++','While zeros>K: if arr[l]==0: zeros--; l++','maxLen=max(maxLen,r-l+1)'],complexity:{time:'O(N)',space:'O(1)'},code:`int longestOnes(vector<int>& a, int k) {\n    int l=0,zeros=0,res=0;\n    for(int r=0;r<a.size();r++){\n        if(a[r]==0) zeros++;\n        while(zeros>k){if(a[l++]==0)zeros--;}\n        res=max(res,r-l+1);\n    }\n    return res;\n}`}],
          hints:['Count zeros in window. Shrink when zeros > K.','Equivalent to: find longest window with at most K zeros.','Generalizes to "at most K of something" pattern.'],
          solution:`int f(vector<int>&a,int k){int l=0,z=0,r=0;for(int i=0;i<a.size();i++){if(!a[i])z++;while(z>k)if(!a[l++])z--;r=max(r,i-l+1);}return r;}`,
          leetcodeUrl:'https://leetcode.com/problems/max-consecutive-ones-iii/',
          keyTakeaways:['Sliding window "at most K violations" pattern — appears in many forms.'] },
        { id:'fruits-into-baskets', slug:'fruits-into-baskets', title:'Fruits into Baskets', type:'problem', difficulty:'medium', pattern:'Sliding Window',
          problemStatement:'You have two baskets (each holds one fruit type). Find max fruits you can collect consecutively (longest subarray with at most 2 distinct values).',
          examples:[{input:'[1,2,1,2,3]', output:'4', explanation:'[1,2,1,2]'}],
          approaches:[{name:'Sliding Window + map',intuition:'Maintain window with at most 2 distinct fruits. Shrink when 3rd type enters.',steps:['map of fruit→count, l=0','For r: add arr[r] to map','While map.size()>2: remove arr[l] from map; l++','res=max(res,r-l+1)'],complexity:{time:'O(N)',space:'O(1)'},code:`int totalFruit(vector<int>& a) {\n    unordered_map<int,int> cnt;\n    int l=0, res=0;\n    for(int r=0;r<a.size();r++){\n        cnt[a[r]]++;\n        while(cnt.size()>2){\n            if(--cnt[a[l]]==0) cnt.erase(a[l]);\n            l++;\n        }\n        res=max(res,r-l+1);\n    }\n    return res;\n}`}],
          hints:['Two baskets = at most 2 distinct values in window.','Use a map to track counts. Shrink when distinct > 2.','Remove key from map when count reaches 0.'],
          solution:`int f(vector<int>&a){unordered_map<int,int>c;int l=0,r=0;for(int i=0;i<a.size();i++){c[a[i]]++;while(c.size()>2){if(--c[a[l]]==0)c.erase(a[l]);l++;}r=max(r,i-l+1);}return r;}`,
          leetcodeUrl:'https://leetcode.com/problems/fruit-into-baskets/',
          keyTakeaways:['At most K distinct values in window — sliding window with map.'] },
        { id:'longest-substring-no-repeat', slug:'longest-substring-no-repeat', title:'Longest Substring Without Repeating Characters', type:'problem', difficulty:'medium', pattern:'Sliding Window',
          problemStatement:'Find the length of the longest substring without repeating characters.',
          examples:[{input:'"abcabcbb"', output:'3', explanation:'"abc"'}],
          approaches:[{name:'Sliding Window + HashSet',intuition:'Window [l,r] has all unique chars. Expand r. If repeat found, shrink l until no repeat.',steps:['set for window chars, l=0','For r: while arr[r] in set: remove arr[l], l++','Add arr[r] to set','res=max(res,r-l+1)'],complexity:{time:'O(N)',space:'O(min(N,charset))'},code:`int lengthOfLongestSubstring(string s) {\n    unordered_set<char> st;\n    int l=0, res=0;\n    for(int r=0;r<s.size();r++){\n        while(st.count(s[r])) st.erase(s[l++]);\n        st.insert(s[r]);\n        res=max(res,r-l+1);\n    }\n    return res;\n}`}],
          hints:['Use a set to track chars in current window.','When duplicate found, remove from left until no duplicate.','Alternatively, use map<char,lastIndex> for O(1) left jump.'],
          solution:`int f(string s){unordered_set<char>st;int l=0,r=0;for(int i=0;i<s.size();i++){while(st.count(s[i]))st.erase(s[l++]);st.insert(s[i]);r=max(r,i-l+1);}return r;}`,
          leetcodeUrl:'https://leetcode.com/problems/longest-substring-without-repeating-characters/',
          keyTakeaways:['Classic sliding window. Use set for uniqueness. O(N) overall.'] },
        { id:'min-window-substring', slug:'min-window-substring', title:'Minimum Window Substring', type:'problem', difficulty:'hard', pattern:'Sliding Window',
          problemStatement:'Find the minimum window in string s that contains all characters of string t.',
          examples:[{input:'s="ADOBECODEBANC", t="ABC"', output:'"BANC"'}],
          approaches:[{name:'Sliding Window with two maps',intuition:'Expand window until all chars of t are included. Then shrink from left to minimize.',steps:['Count chars needed (tMap)','Expand r: decrement need count','When all chars present: shrink l, update min window','Expand again'],complexity:{time:'O(S+T)',space:'O(S+T)'},code:`string minWindow(string s, string t) {\n    unordered_map<char,int> need;\n    for(char c:t) need[c]++;\n    int have=0, total=need.size(), l=0, minLen=INT_MAX, start=0;\n    unordered_map<char,int> window;\n    for(int r=0;r<s.size();r++){\n        char c=s[r]; window[c]++;\n        if(need.count(c)&&window[c]==need[c]) have++;\n        while(have==total){\n            if(r-l+1<minLen){minLen=r-l+1;start=l;}\n            window[s[l]]--;\n            if(need.count(s[l])&&window[s[l]]<need[s[l]]) have--;\n            l++;\n        }\n    }\n    return minLen==INT_MAX?\"\":s.substr(start,minLen);\n}`}],
          hints:['Track "have" (chars satisfied) vs "need" (distinct chars in t).','Shrink only when all chars of t are in window.','Update answer at each valid window.'],
          solution:`// See above — two maps, have/need counters`,
          leetcodeUrl:'https://leetcode.com/problems/minimum-window-substring/',
          keyTakeaways:['Minimum window: expand until valid, shrink while valid, track minimum.'] },
        ...pointerWindowChecklistProblems.filter((topic) => topic.difficulty !== 'hard'),
      ],
    },
    {
      id: 'hard-problems-sw', title: 'Hard Problems',
      topics: [
        { id:'count-distinct-subarrays-k', slug:'count-distinct-subarrays-k', title:'Count Subarrays with exactly K Distinct', type:'problem', difficulty:'hard', pattern:'Sliding Window',
          problemStatement:'Count subarrays with exactly K distinct elements. Array [1,2,1,2,3], K=2 → 7.',
          examples:[{input:'[1,2,1,2,3], K=2', output:'7'}],
          approaches:[{name:'atMost(K) - atMost(K-1)',intuition:'Exactly K = atMost(K) - atMost(K-1). AtMost is a standard sliding window.',steps:['Write atMostK(arr,k): count subarrays with <=k distinct','Answer = atMostK(arr,k) - atMostK(arr,k-1)'],complexity:{time:'O(N)',space:'O(N)'},code:`int atMost(vector<int>&a, int k){\n    unordered_map<int,int> cnt;\n    int l=0,res=0;\n    for(int r=0;r<a.size();r++){\n        cnt[a[r]]++;\n        while(cnt.size()>k){if(--cnt[a[l]]==0)cnt.erase(a[l]);l++;}\n        res+=r-l+1; // all subarrays ending at r with <=k distinct\n    }\n    return res;\n}\nint exactlyK(vector<int>&a,int k){return atMost(a,k)-atMost(a,k-1);}`}],
          hints:['"Exactly K" = "at most K" - "at most K-1".','atMost(K): for each r, add r-l+1 (subarrays ending at r).','This trick converts hard "exactly" to easy "at most".'],
          solution:`int atMost(vector<int>&a,int k){unordered_map<int,int>c;int l=0,r=0;for(int i=0;i<a.size();i++){c[a[i]]++;while(c.size()>k){if(--c[a[l]]==0)c.erase(a[l]);l++;}r+=i-l+1;}return r;}\nint f(vector<int>&a,int k){return atMost(a,k)-atMost(a,k-1);}`,
          leetcodeUrl:'https://leetcode.com/problems/subarrays-with-k-different-integers/',
          keyTakeaways:['Exactly K = atMost(K) - atMost(K-1). Key trick for window problems.'] },
        { id:'longest-repeating-char-replacement', slug:'longest-repeating-char-replacement', title:'Longest Repeating Character Replacement', type:'problem', difficulty:'medium', pattern:'Sliding Window',
          problemStatement:'Replace at most K chars. Find the longest substring with all same characters.',
          examples:[{input:'s="AABABBA", K=1', output:'4'}],
          approaches:[{name:'Sliding Window with maxFreq',intuition:'Window is valid if (windowLen - maxFreqChar) <= K. Maintain max frequency.',steps:['Track char frequencies in window','if (r-l+1 - maxFreq > k): shrink window','Track maxFreq (never decrease for optimization)'],complexity:{time:'O(N)',space:'O(26)'},code:`int characterReplacement(string s, int k) {\n    int cnt[26]={}, maxFreq=0, l=0, res=0;\n    for(int r=0;r<s.size();r++){\n        maxFreq=max(maxFreq,++cnt[s[r]-'A']);\n        if(r-l+1-maxFreq>k){cnt[s[l++]-'A']--;}\n        res=max(res,r-l+1);\n    }\n    return res;\n}`}],
          hints:['Window valid when: length - max_frequency <= K.','Never shrink maxFreq — only care about max valid window found so far.','26-char frequency array.'],
          solution:`int f(string s,int k){int c[26]={},mf=0,l=0,r=0;for(int i=0;i<s.size();i++){mf=max(mf,++c[s[i]-'A']);if(i-l+1-mf>k)c[s[l++]-'A']--;r=max(r,i-l+1);}return r;}`,
          leetcodeUrl:'https://leetcode.com/problems/longest-repeating-character-replacement/',
          keyTakeaways:['Key insight: windowSize - maxFreq <= K means window is valid.'] },
        ...pointerWindowChecklistProblems.filter((topic) => topic.difficulty === 'hard'),
      ],
    },
  ],
};
