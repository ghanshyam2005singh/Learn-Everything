import type { DSASection } from '@/types/dsa';

export const recursionAdvancedSection: DSASection = {
  id: 'recursion-advanced',
  slug: 'recursion-advanced',
  title: 'Recursion [PatternWise]',
  description: 'Pattern-based recursion: strong hold problems, subsequences, backtracking, and hard combinatorial problems.',
  icon: '🌀',
  color: 'from-fuchsia-500 to-purple-600',
  subsections: [
    {
      id: 'recursion-strong-hold',
      title: 'Get a Strong Hold',
      topics: [
        { id: 'pow-x-n', slug: 'pow-x-n', title: 'Pow(x, n)', type: 'problem', difficulty: 'easy', pattern: 'Divide & Conquer / Fast Power', conceptsRequired: ['Recursion', 'Exponentiation by squaring'], problemStatement: 'Implement pow(x, n) — raise x to the power n. n can be negative.', examples: [{ input: 'x=2.0, n=10', output: '1024.0' }, { input: 'x=2.0, n=-2', output: '0.25' }], approaches: [{ name: 'Binary Exponentiation', intuition: 'x^n = (x^(n/2))^2. Halve the exponent each time → O(log n).', steps: ['If n == 0 return 1', 'If n < 0: x = 1/x, n = -n', 'half = pow(x, n/2)', 'If n even: return half*half', 'If n odd: return x*half*half'], complexity: { time: 'O(log N)', space: 'O(log N)' }, code: `double myPow(double x, long long n) {\n    if (n == 0) return 1;\n    if (n < 0) { x = 1.0 / x; n = -n; }\n    double half = myPow(x, n / 2);\n    if (n % 2 == 0) return half * half;\n    return x * half * half;\n}` }], hints: ['x^n = (x^(n/2))^2 when n is even.', 'For odd n: x^n = x * (x^(n/2))^2.', 'Handle negative n: x^(-n) = (1/x)^n.'], solution: `double myPow(double x, long long n) {\n    if (n == 0) return 1;\n    if (n < 0) { x = 1.0/x; n = -n; }\n    double h = myPow(x, n/2);\n    return (n%2 == 0) ? h*h : x*h*h;\n}`, leetcodeUrl: 'https://leetcode.com/problems/powx-n/', keyTakeaways: ['Fast power: x^n in O(log n) by squaring. Must know for interviews.'] }
      ],
    },
    {
      id: 'subsequences-pattern',
      title: 'Subsequences Pattern',
      topics: [
        { id: 'generate-parentheses', slug: 'generate-parentheses', title: 'Generate Parentheses', type: 'problem', difficulty: 'medium', pattern: 'Backtracking', conceptsRequired: ['Recursion', 'Backtracking'], problemStatement: 'Given n, generate all combinations of n pairs of valid parentheses.', examples: [{ input: 'n=3', output: '["((()))","(()())","(())()","()(())","()()()"]' }], approaches: [{ name: 'Backtracking with open/close counts', intuition: 'Track open and close counts. Add ( if open < n. Add ) if close < open.', steps: ['Base: string length == 2n → add to result', 'If open < n: add ( and recurse with open+1', 'If close < open: add ) and recurse with close+1'], complexity: { time: 'O(4^N / √N) — Catalan number', space: 'O(N)' }, code: `void gen(int n, int open, int close, string& cur, vector<string>& res) {\n    if (cur.size() == 2 * n) { res.push_back(cur); return; }\n    if (open < n)  { cur += '('; gen(n, open+1, close, cur, res); cur.pop_back(); }\n    if (close < open) { cur += ')'; gen(n, open, close+1, cur, res); cur.pop_back(); }\n}` }], hints: ['Add ( when open < n. Add ) when close < open.', 'Base case: string is 2n characters long.', 'Backtrack by popping the last character.'], solution: `void gen(int n,int o,int c,string&s,vector<string>&r){if(s.size()==2*n){r.push_back(s);return;}if(o<n){s+='(';gen(n,o+1,c,s,r);s.pop_back();}if(c<o){s+=')';gen(n,o,c+1,s,r);s.pop_back();}}`, leetcodeUrl: 'https://leetcode.com/problems/generate-parentheses/', keyTakeaways: ['Classic backtracking: add ( when open < n, add ) when close < open. Catalan number of solutions.'] },
        { id: 'power-set', slug: 'power-set', title: 'Power Set (All Subsets)', type: 'problem', difficulty: 'medium', pattern: 'Subsequences / Subsets', conceptsRequired: ['Recursion', 'Bit manipulation'], problemStatement: 'Given an array, return all possible subsets (the power set). No duplicates in result.', examples: [{ input: '[1,2,3]', output: '[[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]' }], approaches: [{ name: 'Bit masking', intuition: 'For n elements, there are 2^n subsets. Each subset corresponds to a bitmask 0 to 2^n-1.', steps: ['For mask from 0 to 2^n-1', 'For each bit set in mask, include corresponding element', 'Add to result'], complexity: { time: 'O(N * 2^N)', space: 'O(N * 2^N)' }, code: `vector<vector<int>> subsets(vector<int>& nums) {\n    int n = nums.size();\n    vector<vector<int>> res;\n    for (int mask = 0; mask < (1 << n); mask++) {\n        vector<int> sub;\n        for (int i = 0; i < n; i++) {\n            if (mask & (1 << i)) sub.push_back(nums[i]);\n        }\n        res.push_back(sub);\n    }\n    return res;\n}` }, { name: 'Recursive backtracking', intuition: 'At each index, either include or exclude the element.', steps: ['include element, recurse', 'exclude element, recurse'], complexity: { time: 'O(N * 2^N)', space: 'O(N)' }, code: `void solve(vector<int>& nums, int idx, vector<int>& cur, vector<vector<int>>& res) {\n    res.push_back(cur);\n    for (int i = idx; i < nums.size(); i++) {\n        cur.push_back(nums[i]);\n        solve(nums, i + 1, cur, res);\n        cur.pop_back();\n    }\n}` }], hints: ['There are 2^n subsets for n elements.', 'Include or exclude each element — binary choice.', 'Bit masking approach: mask bit i set → include element i.'], solution: `vector<vector<int>> subsets(vector<int>&nums){int n=nums.size();vector<vector<int>>r;for(int m=0;m<(1<<n);m++){vector<int>s;for(int i=0;i<n;i++)if(m&(1<<i))s.push_back(nums[i]);r.push_back(s);}return r;}`, leetcodeUrl: 'https://leetcode.com/problems/subsets/', keyTakeaways: ['2^n subsets. Bit masking or recursive include/exclude. Foundation of all subsequence problems.'] },
        { id: 'combination-sum', slug: 'combination-sum', title: 'Combination Sum', type: 'problem', difficulty: 'medium', pattern: 'Backtracking / Pick or Not-Pick', conceptsRequired: ['Backtracking', 'Recursion'], problemStatement: 'Find all combinations of numbers from candidates that sum to target. Numbers can be used unlimited times.', examples: [{ input: 'candidates=[2,3,6,7], target=7', output: '[[2,2,3],[7]]' }], approaches: [{ name: 'Backtracking (pick or not-pick)', intuition: 'At each index, either pick the element again (stay at same index) or move to next index without picking.', steps: ['Base: target == 0 → add current combination', 'If target < 0 or idx == n → return', 'Pick: add candidates[idx], recurse with same idx, target-candidates[idx]', 'Not-pick: remove last, recurse with idx+1, original target'], complexity: { time: 'O(2^T/M) where T=target, M=min element', space: 'O(T/M)' }, code: `void solve(vector<int>& c, int idx, int target, vector<int>& cur, vector<vector<int>>& res) {\n    if (target == 0) { res.push_back(cur); return; }\n    if (idx == c.size() || target < 0) return;\n    // Pick current element (can reuse)\n    cur.push_back(c[idx]);\n    solve(c, idx, target - c[idx], cur, res);\n    cur.pop_back();\n    // Skip current element\n    solve(c, idx + 1, target, cur, res);\n}` }], hints: ['You can reuse elements — so recurse with the same index after picking.', 'When target becomes 0, add current combination.', 'When target < 0, backtrack (pruning).'], solution: `void f(vector<int>&c,int i,int t,vector<int>&cur,vector<vector<int>>&r){if(t==0){r.push_back(cur);return;}if(i>=c.size()||t<0)return;cur.push_back(c[i]);f(c,i,t-c[i],cur,r);cur.pop_back();f(c,i+1,t,cur,r);}`, leetcodeUrl: 'https://leetcode.com/problems/combination-sum/', keyTakeaways: ['Pick (reuse, same index) vs not-pick (move to next) — fundamental DP/backtracking pattern.'] },
        { id: 'combination-sum-2', slug: 'combination-sum-2', title: 'Combination Sum II', type: 'problem', difficulty: 'medium', pattern: 'Backtracking with Duplicate Handling', problemStatement: 'Find all unique combinations that sum to target. Each element used at most once. No duplicate combinations.', examples: [{ input: '[10,1,2,7,6,1,5], target=8', output: '[[1,1,6],[1,2,5],[1,7],[2,6]]' }], approaches: [{ name: 'Backtracking + sort + skip duplicates', intuition: 'Sort first. Skip duplicate elements at the same recursion level to avoid duplicate combinations.', steps: ['Sort the array', 'For each position i, skip if i > start and arr[i] == arr[i-1]', 'Include current, recurse with i+1'], complexity: { time: 'O(2^N)', space: 'O(N)' }, code: `void solve(vector<int>& c, int start, int target, vector<int>& cur, vector<vector<int>>& res) {\n    if (target == 0) { res.push_back(cur); return; }\n    for (int i = start; i < c.size() && c[i] <= target; i++) {\n        if (i > start && c[i] == c[i-1]) continue; // skip duplicate\n        cur.push_back(c[i]);\n        solve(c, i + 1, target - c[i], cur, res);\n        cur.pop_back();\n    }\n}` }], hints: ['Sort first to group duplicates together.', 'Skip if i > start and nums[i] == nums[i-1] to avoid duplicate combos.', 'Move to i+1 (not i) since each element used once.'], solution: `void f(vector<int>&c,int s,int t,vector<int>&cur,vector<vector<int>>&r){if(t==0){r.push_back(cur);return;}for(int i=s;i<c.size()&&c[i]<=t;i++){if(i>s&&c[i]==c[i-1])continue;cur.push_back(c[i]);f(c,i+1,t-c[i],cur,r);cur.pop_back();}}`, leetcodeUrl: 'https://leetcode.com/problems/combination-sum-ii/', keyTakeaways: ['Skip duplicates at same level: if (i > start && nums[i] == nums[i-1]) continue.'] },
        { id: 'subsets-2', slug: 'subsets-2', title: 'Subsets II (with duplicates)', type: 'problem', difficulty: 'medium', pattern: 'Backtracking with Duplicate Handling', problemStatement: 'Given an array with possible duplicates, return all unique subsets.', examples: [{ input: '[1,2,2]', output: '[[],[1],[1,2],[1,2,2],[2],[2,2]]' }], approaches: [{ name: 'Sort + skip duplicates', intuition: 'Sort, then at each recursion level skip duplicates (same as Combination Sum II).', steps: ['Sort array', 'For each position, skip if same value used at this level already'], complexity: { time: 'O(2^N)', space: 'O(N)' }, code: `void solve(vector<int>& nums, int start, vector<int>& cur, vector<vector<int>>& res) {\n    res.push_back(cur);\n    for (int i = start; i < nums.size(); i++) {\n        if (i > start && nums[i] == nums[i-1]) continue;\n        cur.push_back(nums[i]);\n        solve(nums, i + 1, cur, res);\n        cur.pop_back();\n    }\n}` }], hints: ['Sort to group duplicates.', 'Skip: if i > start && nums[i] == nums[i-1].', 'Add current subset to result at every call.'], solution: `void f(vector<int>&n,int s,vector<int>&c,vector<vector<int>>&r){r.push_back(c);for(int i=s;i<n.size();i++){if(i>s&&n[i]==n[i-1])continue;c.push_back(n[i]);f(n,i+1,c,r);c.pop_back();}}`, leetcodeUrl: 'https://leetcode.com/problems/subsets-ii/', keyTakeaways: ['Same skip-duplicate pattern as Combination Sum II.'] },
        { id: 'combination-sum-3', slug: 'combination-sum-3', title: 'Combination Sum III', type: 'problem', difficulty: 'medium', pattern: 'Backtracking', problemStatement: 'Find all combinations of k numbers from 1-9 that sum to n. Each number used at most once.', examples: [{ input: 'k=3, n=7', output: '[[1,2,4]]' }], approaches: [{ name: 'Backtracking', intuition: 'Try each digit 1-9, include if current count < k and remaining sum allows.', steps: ['For i from start to 9', 'Include i, recurse (i+1, k-1, n-i)', 'Base: k==0 and n==0 → add to result'], complexity: { time: 'O(C(9,k))', space: 'O(k)' }, code: `void solve(int start, int k, int n, vector<int>& cur, vector<vector<int>>& res) {\n    if (k == 0 && n == 0) { res.push_back(cur); return; }\n    for (int i = start; i <= 9 && i <= n; i++) {\n        cur.push_back(i);\n        solve(i + 1, k - 1, n - i, cur, res);\n        cur.pop_back();\n    }\n}` }], hints: ['Digits are 1-9, each used once.', 'Stop early if i > remaining sum.', 'Base case: k==0 AND sum==0.'], solution: `void f(int s,int k,int n,vector<int>&c,vector<vector<int>>&r){if(!k&&!n){r.push_back(c);return;}for(int i=s;i<=9&&i<=n;i++){c.push_back(i);f(i+1,k-1,n-i,c,r);c.pop_back();}}`, leetcodeUrl: 'https://leetcode.com/problems/combination-sum-iii/', keyTakeaways: [] },
        { id: 'letter-combinations-phone', slug: 'letter-combinations-phone', title: 'Letter Combinations of a Phone Number', type: 'problem', difficulty: 'hard', pattern: 'Backtracking / Digit Mapping', problemStatement: 'Given a string of digits (2-9), return all possible letter combinations using phone keypad mapping.', examples: [{ input: '"23"', output: '["ad","ae","af","bd","be","bf","cd","ce","cf"]' }], approaches: [{ name: 'Backtracking with mapping', intuition: 'Map each digit to its letters. At each position, try all letters for that digit.', steps: ['Create digit-to-letters mapping', 'Recurse through each digit position', 'For each letter of current digit, add and recurse'], complexity: { time: 'O(4^N * N)', space: 'O(N)' }, code: `string mapping[] = {"","","abc","def","ghi","jkl","mno","pqrs","tuv","wxyz"};\nvoid solve(string& digits, int idx, string& cur, vector<string>& res) {\n    if (idx == digits.size()) { res.push_back(cur); return; }\n    string letters = mapping[digits[idx] - '0'];\n    for (char c : letters) {\n        cur += c;\n        solve(digits, idx + 1, cur, res);\n        cur.pop_back();\n    }\n}` }], hints: ['Map each digit to its phone letters.', 'For each position, try all letters for that digit.', 'Add to result when all digits are processed.'], solution: `string mp[]={"","","abc","def","ghi","jkl","mno","pqrs","tuv","wxyz"};\nvoid f(string&d,int i,string&c,vector<string>&r){if(i==d.size()){r.push_back(c);return;}for(char ch:mp[d[i]-'0']){c+=ch;f(d,i+1,c,r);c.pop_back();}}`, leetcodeUrl: 'https://leetcode.com/problems/letter-combinations-of-a-phone-number/', keyTakeaways: ['Digit mapping + backtracking. Each digit adds one character from its mapped letters.'] },
        { id: 'subsequences-theory', slug: 'subsequences-theory', title: 'Learn All Patterns of Subsequences (Theory)', type: 'lesson', difficulty: 'easy', introduction: 'Subsequences, subsets, and permutations form the core of backtracking problems. Understanding the include/exclude pattern unlocks all of them.', theory: '**Three key patterns:**\n\n1. **Subsets/Subsequences:** Include or exclude each element. 2^n possibilities.\n2. **Combinations:** Choose k from n. C(n,k) possibilities. Use index i+1 to avoid duplicates.\n3. **Permutations:** Every arrangement. n! possibilities. Use visited array or swap-based.\n\n**The Recursion Tree:**\nAt each level you make a choice. Visualize the tree — leaf nodes are answers, internal nodes are partial solutions.\n\n**Pruning:** Cut branches early when constraints are violated (e.g., sum exceeded, count exceeded).', keyTakeaways: ['Subsets: 2^n. Combinations C(n,k). Permutations: n!.', 'Always visualize the recursion tree before coding.', 'Pruning = early return to avoid exploring invalid paths.'] },
        {
          "id": "permutations",
          "slug": "permutations",
          "title": "Permutations",
          "type": "problem",
          "difficulty": "medium",
          "pattern": "Backtracking",
          "conceptsRequired": [
            "recursion",
            "backtracking"
          ],
          "problemStatement": "Given an array of distinct integers, return every possible ordering of its elements.",
          "examples": [
            {
              "input": "nums = [1,2,3]",
              "output": "[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]"
            }
          ],
          "approaches": [
            {
              "name": "Choose, explore, undo",
              "intuition": "At each position, choose any value not used earlier in this path. Mark it, recurse, then unmark it so sibling choices remain available.",
              "steps": [
                "Maintain a used array and a current permutation.",
                "Try every unused value, mark and recurse.",
                "When the path length equals n, save it; undo each choice."
              ],
              "complexity": {
                "time": "O(N·N!)",
                "space": "O(N) auxiliary, excluding output"
              },
              "code": "void dfs(vector<int>&a,vector<int>&cur,vector<int>&used,vector<vector<int>>&out){if(cur.size()==a.size()){out.push_back(cur);return;}for(int i=0;i<a.size();i++)if(!used[i]){used[i]=1;cur.push_back(a[i]);dfs(a,cur,used,out);cur.pop_back();used[i]=0;}} vector<vector<int>> permute(vector<int>&a){vector<vector<int>>out;vector<int>cur,used(a.size());dfs(a,cur,used,out);return out;}"
            }
          ],
          "hints": [
            "Maintain a used array and a current permutation.",
            "Try every unused value, mark and recurse.",
            "When the path length equals n, save it; undo each choice."
          ],
          "solution": "void dfs(vector<int>&a,vector<int>&cur,vector<int>&used,vector<vector<int>>&out){if(cur.size()==a.size()){out.push_back(cur);return;}for(int i=0;i<a.size();i++)if(!used[i]){used[i]=1;cur.push_back(a[i]);dfs(a,cur,used,out);cur.pop_back();used[i]=0;}} vector<vector<int>> permute(vector<int>&a){vector<vector<int>>out;vector<int>cur,used(a.size());dfs(a,cur,used,out);return out;}",
          "leetcodeUrl": "https://leetcode.com/problems/permutations/",
          "keyTakeaways": [
            "At each position, choose any value not used earlier in this path. Mark it, recurse, then unmark it so sibling choices remain available."
          ]
        },
        {
          "id": "permutations-ii",
          "slug": "permutations-ii",
          "title": "Permutations II",
          "type": "problem",
          "difficulty": "medium",
          "pattern": "Backtracking",
          "conceptsRequired": [
            "recursion",
            "backtracking"
          ],
          "problemStatement": "Given an array that may contain duplicates, return all unique permutations.",
          "examples": [
            {
              "input": "nums = [1,1,2]",
              "output": "[[1,1,2],[1,2,1],[2,1,1]]"
            }
          ],
          "approaches": [
            {
              "name": "Choose, explore, undo",
              "intuition": "Sort equal values together. At each depth, skip an equal value if its previous equal copy was not used in the current path; this avoids producing the same branch twice.",
              "steps": [
                "Sort the input and track used indices.",
                "Skip i when nums[i] == nums[i-1] and the previous copy is unused.",
                "Choose, recurse, then backtrack; save a path when its length is n."
              ],
              "complexity": {
                "time": "O(N·N!)",
                "space": "O(N) auxiliary, excluding output"
              },
              "code": "void dfs(vector<int>&a,vector<int>&cur,vector<int>&used,vector<vector<int>>&out){if(cur.size()==a.size()){out.push_back(cur);return;}for(int i=0;i<a.size();i++){if(used[i])continue;if(i>0&&a[i]==a[i-1]&&!used[i-1])continue;used[i]=1;cur.push_back(a[i]);dfs(a,cur,used,out);cur.pop_back();used[i]=0;}} vector<vector<int>> permuteUnique(vector<int>&a){sort(a.begin(),a.end());vector<vector<int>>out;vector<int>cur,used(a.size());dfs(a,cur,used,out);return out;}"
            }
          ],
          "hints": [
            "Sort the input and track used indices.",
            "Skip i when nums[i] == nums[i-1] and the previous copy is unused.",
            "Choose, recurse, then backtrack; save a path when its length is n."
          ],
          "solution": "void dfs(vector<int>&a,vector<int>&cur,vector<int>&used,vector<vector<int>>&out){if(cur.size()==a.size()){out.push_back(cur);return;}for(int i=0;i<a.size();i++){if(used[i])continue;if(i>0&&a[i]==a[i-1]&&!used[i-1])continue;used[i]=1;cur.push_back(a[i]);dfs(a,cur,used,out);cur.pop_back();used[i]=0;}} vector<vector<int>> permuteUnique(vector<int>&a){sort(a.begin(),a.end());vector<vector<int>>out;vector<int>cur,used(a.size());dfs(a,cur,used,out);return out;}",
          "leetcodeUrl": "https://leetcode.com/problems/permutations-ii/",
          "keyTakeaways": [
            "Sort equal values together. At each depth, skip an equal value if its previous equal copy was not used in the current path; this avoids producing the same branch twice."
          ]
        },
        {
          "id": "combinations",
          "slug": "combinations",
          "title": "Combinations",
          "type": "problem",
          "difficulty": "medium",
          "pattern": "Backtracking",
          "conceptsRequired": [
            "recursion",
            "backtracking"
          ],
          "problemStatement": "Given integers n and k, return all ways to choose k distinct numbers from 1 through n. Order within a combination does not matter.",
          "examples": [
            {
              "input": "n = 4, k = 2",
              "output": "[[1,2],[1,3],[1,4],[2,3],[2,4],[3,4]]"
            }
          ],
          "approaches": [
            {
              "name": "Choose, explore, undo",
              "intuition": "Build combinations in increasing order. The next recursive call begins at i+1, so values are never reused and each set appears once.",
              "steps": [
                "Start choosing at value start.",
                "Append each i from start through n and recurse with i+1.",
                "When the current path has k values, add it to results."
              ],
              "complexity": {
                "time": "O(k·C(n,k))",
                "space": "O(k) auxiliary, excluding output"
              },
              "code": "void dfs(int start,int n,int k,vector<int>&cur,vector<vector<int>>&out){if(cur.size()==k){out.push_back(cur);return;}for(int i=start;i<=n-(k-(int)cur.size())+1;i++){cur.push_back(i);dfs(i+1,n,k,cur,out);cur.pop_back();}} vector<vector<int>> combine(int n,int k){vector<vector<int>>out;vector<int>cur;dfs(1,n,k,cur,out);return out;}"
            }
          ],
          "hints": [
            "Start choosing at value start.",
            "Append each i from start through n and recurse with i+1.",
            "When the current path has k values, add it to results."
          ],
          "solution": "void dfs(int start,int n,int k,vector<int>&cur,vector<vector<int>>&out){if(cur.size()==k){out.push_back(cur);return;}for(int i=start;i<=n-(k-(int)cur.size())+1;i++){cur.push_back(i);dfs(i+1,n,k,cur,out);cur.pop_back();}} vector<vector<int>> combine(int n,int k){vector<vector<int>>out;vector<int>cur;dfs(1,n,k,cur,out);return out;}",
          "leetcodeUrl": "https://leetcode.com/problems/combinations/",
          "keyTakeaways": [
            "Build combinations in increasing order. The next recursive call begins at i+1, so values are never reused and each set appears once."
          ]
        }
      ],
    },
    {
      id: 'hard-backtracking',
      title: 'Trying Out All Combos / Hard',
      topics: [
        { id: 'palindrome-partitioning', slug: 'palindrome-partitioning', title: 'Palindrome Partitioning', type: 'problem', difficulty: 'hard', pattern: 'Backtracking', conceptsRequired: ['Backtracking', 'Palindrome check', 'String partitioning'], problemStatement: 'Partition a string such that every substring is a palindrome. Return all possible ways.', examples: [{ input: '"aab"', output: '[["a","a","b"],["aa","b"]]' }], approaches: [{ name: 'Backtracking + palindrome check', intuition: 'At each position, try all possible end positions. If substring is palindrome, include and recurse.', steps: ['For each end i from start to n', 'Check if s[start..i] is palindrome', 'If yes: add to current, recurse from i+1', 'Backtrack'], complexity: { time: 'O(2^N * N)', space: 'O(N²)' }, code: `bool isPalin(string& s, int l, int r) {\n    while (l < r) if (s[l++] != s[r--]) return false;\n    return true;\n}\nvoid solve(string& s, int start, vector<string>& cur, vector<vector<string>>& res) {\n    if (start == s.size()) { res.push_back(cur); return; }\n    for (int end = start; end < s.size(); end++) {\n        if (isPalin(s, start, end)) {\n            cur.push_back(s.substr(start, end - start + 1));\n            solve(s, end + 1, cur, res);\n            cur.pop_back();\n        }\n    }\n}` }], hints: ['Try every possible cut point from current start.', 'Only recurse if the cut produces a palindrome.', 'Add to result when start reaches end of string.'], solution: `bool ip(string&s,int l,int r){while(l<r)if(s[l++]!=s[r--])return false;return true;}\nvoid f(string&s,int st,vector<string>&c,vector<vector<string>>&r){if(st==s.size()){r.push_back(c);return;}for(int e=st;e<s.size();e++){if(ip(s,st,e)){c.push_back(s.substr(st,e-st+1));f(s,e+1,c,r);c.pop_back();}}}`, leetcodeUrl: 'https://leetcode.com/problems/palindrome-partitioning/', keyTakeaways: ['Partitioning = try all cuts + check constraint + recurse on remainder.'] },
        { id: 'n-queens', slug: 'n-queens', title: 'N-Queens', type: 'problem', difficulty: 'hard', pattern: 'Backtracking', conceptsRequired: ['Backtracking', 'Constraint checking'], problemStatement: 'Place N queens on an N×N chessboard such that no two queens attack each other. Return all solutions.', examples: [{ input: 'n=4', output: '[[".Q..","...Q","Q...","..Q."],["..Q.","Q...","...Q",".Q.."]]' }], approaches: [{ name: 'Row-by-row backtracking', intuition: 'Place one queen per row. For each row, try each column. Check if placement is safe (no conflicts in column, upper-left diagonal, upper-right diagonal).', steps: ['For each row, try columns 0 to n-1', 'Check: column not used, upper-left diag not used, upper-right diag not used', 'Place queen, recurse for next row', 'Backtrack'], complexity: { time: 'O(N!)', space: 'O(N²)' }, code: `void solve(int row, int n, vector<string>& board,\n           vector<bool>& col, vector<bool>& diag1, vector<bool>& diag2,\n           vector<vector<string>>& res) {\n    if (row == n) { res.push_back(board); return; }\n    for (int c = 0; c < n; c++) {\n        if (col[c] || diag1[row-c+n-1] || diag2[row+c]) continue;\n        board[row][c] = 'Q';\n        col[c] = diag1[row-c+n-1] = diag2[row+c] = true;\n        solve(row+1, n, board, col, diag1, diag2, res);\n        board[row][c] = '.';\n        col[c] = diag1[row-c+n-1] = diag2[row+c] = false;\n    }\n}` }], hints: ['Place one queen per row — reduces search space to N^N possibilities.', 'Track used columns and both diagonals with boolean arrays.', 'Diagonal trick: row-col+n-1 for top-left to bottom-right, row+col for top-right to bottom-left.'], solution: `void f(int r,int n,vector<string>&b,vector<bool>&c,vector<bool>&d1,vector<bool>&d2,vector<vector<string>>&res){if(r==n){res.push_back(b);return;}for(int col=0;col<n;col++){if(c[col]||d1[r-col+n-1]||d2[r+col])continue;b[r][col]='Q';c[col]=d1[r-col+n-1]=d2[r+col]=1;f(r+1,n,b,c,d1,d2,res);b[r][col]='.';c[col]=d1[r-col+n-1]=d2[r+col]=0;}}`, leetcodeUrl: 'https://leetcode.com/problems/n-queens/', keyTakeaways: ['N-Queens: place row by row, track col + 2 diagonals. Classic backtracking.'] },
        { id: 'sudoku-solver', slug: 'sudoku-solver', title: 'Sudoku Solver', type: 'problem', difficulty: 'hard', pattern: 'Backtracking', conceptsRequired: ['Backtracking', 'Constraint satisfaction'], problemStatement: 'Solve a Sudoku puzzle by filling the empty cells. Each row, column, and 3×3 box must contain digits 1-9 exactly once.', examples: [{ input: 'Standard 9×9 board with some cells filled', output: 'Completed board' }], approaches: [{ name: 'Backtracking', intuition: 'Fill empty cells one by one. For each cell, try digits 1-9. Check if valid. Recurse. If stuck, backtrack.', steps: ['Find next empty cell (value \'.\')' , 'Try digits 1-9', 'Check if valid in row, col, and 3×3 box', 'Place digit and recurse', 'If recursion fails, clear cell and try next digit'], complexity: { time: 'O(9^(empty cells))', space: 'O(1)' }, code: `bool isValid(vector<vector<char>>& b, int r, int c, char d) {\n    for (int i = 0; i < 9; i++) {\n        if (b[r][i] == d || b[i][c] == d) return false;\n        int br = 3*(r/3) + i/3, bc = 3*(c/3) + i%3;\n        if (b[br][bc] == d) return false;\n    }\n    return true;\n}\nbool solve(vector<vector<char>>& board) {\n    for (int r = 0; r < 9; r++) {\n        for (int c = 0; c < 9; c++) {\n            if (board[r][c] == '.') {\n                for (char d = '1'; d <= '9'; d++) {\n                    if (isValid(board, r, c, d)) {\n                        board[r][c] = d;\n                        if (solve(board)) return true;\n                        board[r][c] = '.';\n                    }\n                }\n                return false; // no valid digit found\n            }\n        }\n    }\n    return true; // all filled\n}` }], hints: ['Find the first empty cell.', 'Try digits 1-9, checking row, column, and 3×3 box validity.', 'Backtrack if no digit works in a cell.'], solution: `// See above — isValid + recursive solve`, leetcodeUrl: 'https://leetcode.com/problems/sudoku-solver/', keyTakeaways: ['Sudoku = constraint satisfaction via backtracking. isValid check in O(1) with tracking arrays.'] },
        { id: 'word-search', slug: 'word-search', title: 'Word Search', type: 'problem', difficulty: 'hard', pattern: 'Backtracking on Grid', conceptsRequired: ['Backtracking', 'DFS on grid'], problemStatement: 'Given an m×n grid of characters and a word, return true if the word exists in the grid. Word must be formed by sequentially adjacent cells (horizontal/vertical).', examples: [{ input: 'board=[["A","B","C"],["S","F","C"],["A","D","E"]], word="ABCCED"', output: 'true' }], approaches: [{ name: 'DFS Backtracking', intuition: 'Start DFS from each cell that matches word[0]. At each step, explore 4 directions. Mark cell as visited. Backtrack.', steps: ['For each cell matching word[0], call DFS', 'DFS: if all chars matched → true', 'Mark cell visited (e.g., replace with #)', 'Try 4 directions', 'Unmark (backtrack)'], complexity: { time: 'O(M*N * 4^L) where L=word length', space: 'O(L)' }, code: `bool dfs(vector<vector<char>>& b, string& w, int i, int j, int k) {\n    if (k == w.size()) return true;\n    if (i<0||i>=b.size()||j<0||j>=b[0].size()||b[i][j]!=w[k]) return false;\n    char tmp = b[i][j]; b[i][j] = '#'; // mark visited\n    bool found = dfs(b,w,i+1,j,k+1)||dfs(b,w,i-1,j,k+1)||\n                 dfs(b,w,i,j+1,k+1)||dfs(b,w,i,j-1,k+1);\n    b[i][j] = tmp; // unmark\n    return found;\n}` }], hints: ['Start DFS from every cell matching the first character.', 'Mark cells as visited during DFS (e.g., replace with #).', 'Restore the cell value after backtracking.'], solution: `bool dfs(vector<vector<char>>&b,string&w,int i,int j,int k){if(k==w.size())return true;if(i<0||i>=b.size()||j<0||j>=b[0].size()||b[i][j]!=w[k])return false;char t=b[i][j];b[i][j]='#';bool f=dfs(b,w,i+1,j,k+1)||dfs(b,w,i-1,j,k+1)||dfs(b,w,i,j+1,k+1)||dfs(b,w,i,j-1,k+1);b[i][j]=t;return f;}`, leetcodeUrl: 'https://leetcode.com/problems/word-search/', keyTakeaways: ['Grid backtracking: mark visited in-place, explore 4 dirs, unmark on backtrack.'] },
        { id: 'expression-add-operators', slug: 'expression-add-operators', title: 'Expression Add Operators', type: 'problem', difficulty: 'hard', pattern: 'Backtracking', problemStatement: 'Given a string of digits and a target, add +, -, or * operators to make the expression evaluate to target. Return all valid expressions.', examples: [{ input: '"123", target=6', output: '["1+2+3","1*2*3"]' }], approaches: [{ name: 'Backtracking with evaluation', intuition: 'At each position, try all possible numbers (single digit, double digit, etc.) and all 3 operators. Track current value and last multiplied value for * precedence.', steps: ['Recurse with position, current expression, current eval value, and last multiplied term', 'If end of string and value == target → add to result', 'Try each possible next number, then try each operator'], complexity: { time: 'O(N * 4^N)', space: 'O(N)' }, code: `void solve(string& num, int idx, string& expr, long long val, long long mulVal, int target, vector<string>& res) {\n    if (idx == num.size()) {\n        if (val == target) res.push_back(expr);\n        return;\n    }\n    for (int len = 1; idx + len <= num.size(); len++) {\n        string part = num.substr(idx, len);\n        if (part.size() > 1 && part[0] == '0') break; // no leading zeros\n        long long n = stoll(part);\n        if (expr.empty()) {\n            expr = part;\n            solve(num, idx+len, expr, n, n, target, res);\n            expr.clear();\n        } else {\n            expr += '+'; expr += part;\n            solve(num, idx+len, expr, val+n, n, target, res);\n            expr.resize(expr.size()-part.size()-1);\n            expr += '-'; expr += part;\n            solve(num, idx+len, expr, val-n, -n, target, res);\n            expr.resize(expr.size()-part.size()-1);\n            expr += '*'; expr += part;\n            solve(num, idx+len, expr, val-mulVal+mulVal*n, mulVal*n, target, res);\n            expr.resize(expr.size()-part.size()-1);\n        }\n    }\n}` }], hints: ['Track current value AND last multiplication term (for * precedence).', 'No leading zeros in multi-digit numbers.', 'For multiplication: val - lastMul + lastMul*n (undo last add, redo with multiplication).'], solution: "vector<string> addOperators(string num, int target) {\n    vector<string> answer; string expr;\n    function<void(int,long long,long long)> dfs = [&](int pos, long long value, long long last) {\n        if (pos == (int)num.size()) { if (value == target) answer.push_back(expr); return; }\n        for (int end = pos; end < (int)num.size(); ++end) {\n            if (end > pos && num[pos] == '0') break;\n            string part = num.substr(pos, end - pos + 1);\n            long long cur = stoll(part); int oldSize = expr.size();\n            if (pos == 0) { expr += part; dfs(end + 1, cur, cur); expr.resize(oldSize); }\n            else {\n                expr += '+'; expr += part; dfs(end + 1, value + cur, cur); expr.resize(oldSize);\n                expr += '-'; expr += part; dfs(end + 1, value - cur, -cur); expr.resize(oldSize);\n                expr += '*'; expr += part; dfs(end + 1, value - last + last * cur, last * cur); expr.resize(oldSize);\n            }\n        }\n    };\n    dfs(0, 0, 0);\n    return answer;\n}", leetcodeUrl: 'https://leetcode.com/problems/expression-add-operators/', keyTakeaways: ['Hard backtracking — track last multiplied value for correct * operator precedence.'] },
        {
          "id": "restore-ip-addresses",
          "slug": "restore-ip-addresses",
          "title": "Restore IP Addresses",
          "type": "problem",
          "difficulty": "medium",
          "pattern": "Backtracking",
          "conceptsRequired": [
            "recursion",
            "backtracking"
          ],
          "problemStatement": "Given a digit string, insert three dots to create all valid IPv4 addresses. Each segment is 0..255 and cannot have leading zeros unless it is exactly 0.",
          "examples": [
            {
              "input": "s = \"25525511135\"",
              "output": "[\"255.255.11.135\",\"255.255.111.35\"]"
            }
          ],
          "approaches": [
            {
              "name": "Choose, explore, undo",
              "intuition": "An IPv4 address has exactly four segments. Try lengths 1 through 3, reject invalid numeric ranges and leading zeros, and prune when remaining digits cannot fill remaining segments.",
              "steps": [
                "Recursively choose a segment of 1 to 3 digits.",
                "Reject multi-digit segments beginning with 0 or values above 255.",
                "At four segments, accept only if all digits were consumed."
              ],
              "complexity": {
                "time": "O(1) bounded choices (at most 3^4 paths)",
                "space": "O(1) auxiliary, excluding output"
              },
              "code": "void dfs(const string&s,int pos,int parts,string cur,vector<string>&out){if(parts==4){if(pos==(int)s.size())out.push_back(cur);return;}int remain=(int)s.size()-pos;if(remain<4-parts||remain>3*(4-parts))return;for(int len=1;len<=3&&pos+len<=(int)s.size();len++){if(len>1&&s[pos]=='0')break;string part=s.substr(pos,len);if(stoi(part)>255)break;dfs(s,pos+len,parts+1,cur.empty()?part:cur+'.'+part,out);}} vector<string> restoreIpAddresses(string s){vector<string>out;dfs(s,0,0,\"\",out);return out;}"
            }
          ],
          "hints": [
            "Recursively choose a segment of 1 to 3 digits.",
            "Reject multi-digit segments beginning with 0 or values above 255.",
            "At four segments, accept only if all digits were consumed."
          ],
          "solution": "void dfs(const string&s,int pos,int parts,string cur,vector<string>&out){if(parts==4){if(pos==(int)s.size())out.push_back(cur);return;}int remain=(int)s.size()-pos;if(remain<4-parts||remain>3*(4-parts))return;for(int len=1;len<=3&&pos+len<=(int)s.size();len++){if(len>1&&s[pos]=='0')break;string part=s.substr(pos,len);if(stoi(part)>255)break;dfs(s,pos+len,parts+1,cur.empty()?part:cur+'.'+part,out);}} vector<string> restoreIpAddresses(string s){vector<string>out;dfs(s,0,0,\"\",out);return out;}",
          "leetcodeUrl": "https://leetcode.com/problems/restore-ip-addresses/",
          "keyTakeaways": [
            "An IPv4 address has exactly four segments. Try lengths 1 through 3, reject invalid numeric ranges and leading zeros, and prune when remaining digits cannot fill remaining segments."
          ]
        },
        {
          "id": "matchsticks-to-square",
          "slug": "matchsticks-to-square",
          "title": "Matchsticks to Square",
          "type": "problem",
          "difficulty": "medium",
          "pattern": "Backtracking",
          "conceptsRequired": [
            "recursion",
            "backtracking"
          ],
          "problemStatement": "Given matchstick lengths, determine whether all sticks can be used exactly once to form four equal sides.",
          "examples": [
            {
              "input": "matchsticks = [1,1,2,2,2]",
              "output": "true",
              "explanation": "The sticks can form four sides of length 2."
            }
          ],
          "approaches": [
            {
              "name": "Choose, explore, undo",
              "intuition": "Every side must sum to total/4. Sort longest-first to fail early, assign each stick to a side that does not exceed the target, and skip symmetric empty/equal side choices.",
              "steps": [
                "If total is not divisible by 4, return false.",
                "Sort descending and reject a stick longer than target.",
                "Backtrack by placing each stick on a side that stays within target.",
                "Skip equivalent side states and stop after a failed empty-side choice."
              ],
              "complexity": {
                "time": "O(4^N) worst case, heavily pruned",
                "space": "O(N) recursion"
              },
              "code": "bool dfs(vector<int>&a,int i,vector<int>&side,int target){if(i==(int)a.size())return side[0]==target&&side[1]==target&&side[2]==target;for(int s=0;s<4;s++){if(side[s]+a[i]>target)continue;side[s]+=a[i];if(dfs(a,i+1,side,target))return true;side[s]-=a[i];if(side[s]==0)break;}return false;} bool makesquare(vector<int>&a){long long sum=accumulate(a.begin(),a.end(),0LL);if(a.size()<4||sum%4)return false;int target=sum/4;sort(a.rbegin(),a.rend());if(a[0]>target)return false;vector<int>side(4);return dfs(a,0,side,target);}"
            }
          ],
          "hints": [
            "If total is not divisible by 4, return false.",
            "Sort descending and reject a stick longer than target.",
            "Backtrack by placing each stick on a side that stays within target."
          ],
          "solution": "bool dfs(vector<int>&a,int i,vector<int>&side,int target){if(i==(int)a.size())return side[0]==target&&side[1]==target&&side[2]==target;for(int s=0;s<4;s++){if(side[s]+a[i]>target)continue;side[s]+=a[i];if(dfs(a,i+1,side,target))return true;side[s]-=a[i];if(side[s]==0)break;}return false;} bool makesquare(vector<int>&a){long long sum=accumulate(a.begin(),a.end(),0LL);if(a.size()<4||sum%4)return false;int target=sum/4;sort(a.rbegin(),a.rend());if(a[0]>target)return false;vector<int>side(4);return dfs(a,0,side,target);}",
          "leetcodeUrl": "https://leetcode.com/problems/matchsticks-to-square/",
          "keyTakeaways": [
            "Every side must sum to total/4. Sort longest-first to fail early, assign each stick to a side that does not exceed the target, and skip symmetric empty/equal side choices."
          ]
        }
      ],
    },
  ],
};
