import type { DSASection, DSATopic } from '@/types/dsa';

const hashingProblem = (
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
  pattern: 'Hashing',
  problemStatement: statement,
  examples: [{ input, output }],
  approaches: [{ name: 'Hash-based solution', intuition, steps, complexity: { time, space }, code }],
  hints: steps,
  solution: code,
  solutionExplanation: 'The hash structure stores the information needed to avoid repeatedly scanning prior values.',
  leetcodeUrl: `https://leetcode.com/problems/${id.replace(/^hashing-/, '')}/`,
  keyTakeaways: [intuition],
});

const hashingChecklistProblems: DSATopic[] = [
  hashingProblem('contains-duplicate', 'Contains Duplicate', 'easy', 'Return true if any integer appears at least twice in the array.', '[1,2,3,1]', 'true', 'A set records values already encountered and detects a repeated value on insertion.', ['Create an empty hash set.', 'Scan values in order.', 'If insertion finds the value already present, return true.', 'Return false if the scan finishes.'], 'O(n) average', 'O(n)', `bool containsDuplicate(vector<int>& nums) {
    unordered_set<int> seen;
    for(int x:nums)if(!seen.insert(x).second)return true;
    return false;
}`),
  hashingProblem('hashing-two-sum', 'Two Sum', 'easy', 'Return the indices of two distinct array elements whose values sum to target.', 'nums=[2,7,11,15], target=9', '[0,1]', 'At each value x, look for target-x among earlier values, then store x with its index.', ['Create a map from value to index.', 'For each index i, compute complement=target-nums[i].', 'If complement is in the map, return its index and i.', 'Otherwise store nums[i] and i.'], 'O(n) average', 'O(n)', `vector<int> twoSum(vector<int>& nums,int target) {
    unordered_map<int,int> index;
    for(int i=0;i<static_cast<int>(nums.size());++i){
        int need=target-nums[i];
        if(index.count(need))return {index[need],i};
        index[nums[i]]=i;
    }
    return {};
}`),
  hashingProblem('valid-anagram', 'Valid Anagram', 'easy', 'Determine whether two lowercase strings contain the same characters with the same frequencies.', 's="anagram", t="nagaram"', 'true', 'Anagrams have equal character-count vectors.', ['Return false if lengths differ.', 'Increment counts for s and decrement for t.', 'Return true only if every count is zero.'], 'O(n)', 'O(1)', `bool isAnagram(string s,string t) {
    if(s.size()!=t.size())return false;
    int f[26]={};for(char c:s)++f[c-'a'];for(char c:t)--f[c-'a'];
    for(int x:f)if(x)return false;return true;
}`),
  hashingProblem('group-anagrams', 'Group Anagrams', 'medium', 'Group strings that are anagrams of one another.', '["eat","tea","tan","ate","nat","bat"]', '[["eat","tea","ate"],["tan","nat"],["bat"]]', 'Anagrams share a canonical key, such as their sorted character sequence.', ['Create a map from sorted string key to group.', 'Sort a copy of each word to form its key.', 'Append the original word to that key’s group.', 'Return all groups.'], 'O(n*k log k)', 'O(n*k)', `vector<vector<string>> groupAnagrams(vector<string>& strs) {
    unordered_map<string,vector<string>> groups;
    for(string word:strs){string key=word;sort(key.begin(),key.end());groups[key].push_back(word);}
    vector<vector<string>> out;for(auto& entry:groups)out.push_back(move(entry.second));return out;
}`),
  hashingProblem('top-k-frequent-elements', 'Top K Frequent Elements', 'medium', 'Return the k most frequent values; output order may be arbitrary.', 'nums=[1,1,1,2,2,3], k=2', '[1,2]', 'Count values once, then retain only the k largest frequencies in a min-heap.', ['Build a frequency map.', 'Push each (frequency,value) into a min-heap.', 'If the heap grows beyond k, remove its smallest frequency.', 'Return the values left in the heap.'], 'O(n log k)', 'O(n)', `vector<int> topKFrequent(vector<int>& nums,int k) {
    unordered_map<int,int> freq;for(int x:nums)++freq[x];
    priority_queue<pair<int,int>,vector<pair<int,int>>,greater<pair<int,int>>> q;
    for(auto [x,count]:freq){q.push({count,x});if(q.size()>k)q.pop();}
    vector<int> out;while(!q.empty()){out.push_back(q.top().second);q.pop();}return out;
}`),
  hashingProblem('hashing-longest-consecutive-sequence', 'Longest Consecutive Sequence', 'medium', 'Return the length of the longest sequence of consecutive values, regardless of their positions in the input.', '[100,4,200,1,3,2]', '4', 'Only begin a sequence at values with no predecessor; each value is then visited once across its run.', ['Insert every number into a hash set.', 'For each x with no x-1, expand x+1, x+2, and so on.', 'Track the longest run length.'], 'O(n) average', 'O(n)', `int longestConsecutive(vector<int>& nums) {
    unordered_set<int> values(nums.begin(),nums.end());int best=0;
    for(int x:values)if(!values.count(x-1)){int y=x;while(values.count(y))++y;best=max(best,y-x);}
    return best;
}`),
  hashingProblem('intersection-of-two-arrays', 'Intersection of Two Arrays', 'easy', 'Return the unique values present in both integer arrays.', 'nums1=[1,2,2,1], nums2=[2,2]', '[2]', 'A set removes duplicates and supports average constant-time membership tests.', ['Insert nums1 values into a set.', 'Scan nums2; when a value exists, add it to the answer set.', 'Return the answer set as a vector.'], 'O(n+m) average', 'O(n+m)', `vector<int> intersection(vector<int>& a,vector<int>& b) {
    unordered_set<int> first(a.begin(),a.end()),answer;
    for(int x:b)if(first.count(x))answer.insert(x);
    return vector<int>(answer.begin(),answer.end());
}`),
  hashingProblem('hashing-isomorphic-strings', 'Isomorphic Strings', 'easy', 'Determine whether characters in s can be consistently replaced to produce t, with no two source characters mapping to the same target character.', 's="egg", t="add"', 'true', 'A bijection requires checking both source-to-target and target-to-source mappings.', ['Reject unequal lengths.', 'For each character pair, verify existing mappings in both directions.', 'Add both mappings when neither exists.', 'Return true if every pair is consistent.'], 'O(n)', 'O(1) for a fixed character alphabet', `bool isIsomorphic(string s,string t) {
      if(s.size()!=t.size())return false;
      int a[256],b[256];fill(begin(a),end(a),-1);fill(begin(b),end(b),-1);
    for(int i=0;i<static_cast<int>(s.size());++i){
        unsigned char x=s[i],y=t[i];
        if(a[x]!=-1&&a[x]!=y)return false;if(b[y]!=-1&&b[y]!=x)return false;
        a[x]=y;b[y]=x;
    }
    return true;
}`),
  hashingProblem('subarray-sum-equals-k', 'Subarray Sum Equals K', 'medium', 'Count nonempty contiguous subarrays whose sum equals k; values may be negative.', 'nums=[1,1,1], k=2', '2', 'If current prefix sum is p, each earlier prefix p-k forms a valid subarray ending here.', ['Initialize prefix frequency with {0:1}.', 'Update the prefix sum for each value.', 'Add frequency[prefix-k] to the answer.', 'Increment frequency[prefix].'], 'O(n) average', 'O(n)', `int subarraySum(vector<int>& nums,int k) {
    unordered_map<long long,int> freq{{0,1}};long long sum=0;int answer=0;
    for(int x:nums){sum+=x;answer+=freq[sum-k];++freq[sum];}
    return answer;
}`),
  hashingProblem('hashing-contiguous-array', 'Contiguous Array', 'medium', 'Return the maximum length of a contiguous subarray with equal numbers of 0 and 1.', '[0,1,0]', '2', 'Treat 0 as -1; a repeated prefix balance marks a balanced subarray.', ['Set the initial balance 0 at index -1.', 'Add 1 for a 1 and subtract 1 for a 0.', 'Use the earliest index for each balance to maximize range length.', 'Return the largest length.'], 'O(n)', 'O(n)', `int findMaxLength(vector<int>& nums) {
    unordered_map<int,int> first{{0,-1}};int sum=0,best=0;
    for(int i=0;i<static_cast<int>(nums.size());++i){sum+=nums[i]?1:-1;
        if(first.count(sum))best=max(best,i-first[sum]);else first[sum]=i;}
    return best;
}`),
  hashingProblem('4sum-ii', '4Sum II', 'medium', 'Count index quadruples (i,j,k,l) such that nums1[i]+nums2[j]+nums3[k]+nums4[l] equals zero.', 'A=[1,2], B=[-2,-1], C=[-1,2], D=[0,2]', '2', 'Store pair sums from the first two arrays, then complement them with pair sums from the other two.', ['Count every a+b pair sum.', 'For each c+d pair, add the frequency of -(c+d).', 'Return the accumulated count.'], 'O(n²)', 'O(n²)', `int fourSumCount(vector<int>& a,vector<int>& b,vector<int>& c,vector<int>& d) {
    unordered_map<int,int> sums;for(int x:a)for(int y:b)++sums[x+y];
    int answer=0;for(int x:c)for(int y:d)answer+=sums[-x-y];return answer;
}`),
  hashingProblem('design-hashmap', 'Design HashMap', 'easy', 'Implement put, get, and remove for integer keys and values without using a built-in hash map.', 'put(1,10), get(1), remove(1), get(1)', '10, then -1', 'Separate chaining stores colliding keys in the same bucket while supporting expected constant-time operations.', ['Hash a key to one of 1009 buckets.', 'For put, update an existing key or append a new pair.', 'For get, scan its bucket and return the value or -1.', 'For remove, erase the matching pair from its bucket.'], 'Average O(1), worst O(n) per operation', 'O(capacity+number of keys)', `class MyHashMap {
    static const int N=1009;
    vector<vector<pair<int,int>>> bucket=vector<vector<pair<int,int>>>(N);
    int hash(int key){return key%N;}
public:
    void put(int key,int value){auto& b=bucket[hash(key)];for(auto& p:b)if(p.first==key){p.second=value;return;}b.push_back({key,value});}
    int get(int key){for(auto p:bucket[hash(key)])if(p.first==key)return p.second;return -1;}
    void remove(int key){auto& b=bucket[hash(key)];for(auto it=b.begin();it!=b.end();++it)if(it->first==key){b.erase(it);return;}}
}`),
  hashingProblem('design-hashset', 'Design HashSet', 'easy', 'Implement add, contains, and remove for integer keys without using a built-in hash set.', 'add(1), add(2), contains(1), remove(1), contains(1)', 'true, then false', 'A set is a hash table whose entries store keys only; separate chaining handles collisions.', ['Hash each key to one of 1009 buckets.', 'For add, insert only if absent.', 'For contains, search that bucket.', 'For remove, erase the key if present.'], 'Average O(1), worst O(n) per operation', 'O(capacity+number of keys)', `class MyHashSet {
    static const int N=1009;vector<vector<int>> bucket=vector<vector<int>>(N);
public:
    void add(int key){auto& b=bucket[key%N];if(find(b.begin(),b.end(),key)==b.end())b.push_back(key);}
    void remove(int key){auto& b=bucket[key%N];auto it=find(b.begin(),b.end(),key);if(it!=b.end())b.erase(it);}
    bool contains(int key){auto& b=bucket[key%N];return find(b.begin(),b.end(),key)!=b.end();}
}`),
  hashingProblem('insert-delete-getrandom-o1', 'Insert Delete GetRandom O(1)', 'medium', 'Design a collection supporting insert, remove, and random retrieval in average O(1) time.', 'insert(1), insert(2), getRandom()', 'returns 1 or 2 with equal probability', 'A vector supports random indexing; a value-to-index map enables deletion by swapping with the last element.', ['For insert, reject existing values; otherwise map to the current vector end and append.', 'For remove, find the index and overwrite it with the last value.', 'Update the moved value’s index, then pop the vector and erase the removed key.', 'Choose a uniform random vector index for getRandom.'], 'Average O(1) per operation', 'O(n)', `class RandomizedSet {
    vector<int> values;unordered_map<int,int> index;
    mt19937 rng{random_device{}()};
public:
    bool insert(int val){if(index.count(val))return false;index[val]=values.size();values.push_back(val);return true;}
    bool remove(int val){if(!index.count(val))return false;int i=index[val],last=values.back();values[i]=last;index[last]=i;values.pop_back();index.erase(val);return true;}
    int getRandom(){uniform_int_distribution<int> pick(0,static_cast<int>(values.size())-1);return values[pick(rng)];}
}`),
];

export const hashingSection: DSASection = {
  id: 'basic-hashing',
  slug: 'basic-hashing',
  title: 'Learn Basic Hashing',
  description: 'Use hash maps and arrays to count frequencies, find missing elements, and solve O(n) lookup problems.',
  icon: '#',
  color: 'from-pink-500 to-rose-600',
  topics: [
    {
      id: 'hashing-intro',
      slug: 'hashing-intro',
      title: 'Basic Hashing — Concept & Why',
      type: 'lesson',
      difficulty: 'easy',
      introduction: `Hashing allows O(1) average-time lookup, insertion, and deletion. Instead of searching linearly, a hash function maps a value directly to a bucket. This transforms many O(n²) problems into O(n).`,
      theory: `**Hashing with arrays (pre-hashing):** When values are bounded (0 to 10^6), use a direct array where index = value.\n\`count[x]++\` to mark x as seen. O(1) lookup and insert.\n\n**Hashing with unordered_map:** For arbitrary keys, use a hash map. O(1) average, but O(n) worst case (hash collisions).\n\n**Collision:** Two keys hash to the same bucket. STL handles this internally (chaining).\n\n**Common patterns using hashing:**\n- Count frequencies: \`freq[x]++\`\n- Check existence: \`freq.count(x) > 0\`\n- Two Sum: store seen values in hash set\n- Anagram check: compare frequency maps\n- Subarray sum: prefix sum + hash map

**Ordered versus unordered:** \`map\` and \`set\` keep keys sorted and provide deterministic O(log n) lookup, insertion, and deletion; use them when sorted iteration, predecessor/successor, or range queries matter. \`unordered_map\` and \`unordered_set\` provide average O(1) operations but no ordering, with O(n) worst-case behavior. For custom keys such as pairs, define a hash that combines each field, or use \`map<pair<int,int>, ...>\` when ordering is useful. For performance-sensitive workloads, reserve expected capacity in an unordered container to reduce rehashing.`,
      codeExamples: [
        {
          title: 'Frequency count with array vs map',
          language: 'cpp',
          code: `// Method 1: Array (when values are small, bounded)
int arr[] = {1, 3, 2, 1, 3, 1};
int count[10] = {0};  // all zeros
for (int x : arr) count[x]++;
// count[1]=3, count[2]=1, count[3]=2

// Method 2: unordered_map (for arbitrary values)
unordered_map<int, int> freq;
for (int x : arr) freq[x]++;
// Works for any integer values`,
        },
        {
          title: 'Hashing a pair of integers',
          language: 'cpp',
          code: `struct PairHash {
    size_t operator()(const pair<int,int>& p) const {
        size_t a = hash<int>{}(p.first);
        size_t b = hash<int>{}(p.second);
        return a ^ (b + 0x9e3779b9 + (a << 6) + (a >> 2));
    }
};
unordered_map<pair<int,int>, int, PairHash> counts;
++counts[{row, column}];`,
          explanation: 'A custom hasher combines the hashes of both fields so an unordered_map can use the pair as a key. The equality operator for pair still confirms that keys are truly equal when hashes collide.',
        },
      ],
      keyTakeaways: ['Hashing enables O(1) lookup. Use arrays for small bounded values, unordered_map for arbitrary.'],
    },
    ...hashingChecklistProblems,
  ],
};
