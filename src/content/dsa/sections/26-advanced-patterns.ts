import type { DSASection } from '@/types/dsa';

export const advancedPatternsSection: DSASection = {
  id: 'advanced-patterns',
  slug: 'advanced-patterns',
  title: 'Advanced Interview Patterns',
  description: 'Combine familiar techniques for constrained search, event processing, subset states, streaming data, and data-structure design.',
  icon: '🧩',
  color: 'from-fuchsia-600 to-purple-700',
  subsections: [
    {
      id: 'advanced-patterns-techniques',
      title: 'Techniques',
      topics: [
        {
          id: 'meet-in-the-middle',
          slug: 'meet-in-the-middle',
          title: 'Meet in the Middle',
          type: 'lesson',
          difficulty: 'hard',
          introduction: 'Meet in the middle is useful when exhaustive search over n items is too expensive, but splitting the input into two halves makes each half small enough to enumerate. It trades an O(2ⁿ) search for roughly O(2ⁿ⁄²) generated states plus the cost of combining them.',
          theory: `## When to split the search\n\nFor a subset problem with around 40 items, enumerating all 2⁴⁰ subsets is usually impractical. Split the items into two groups of about 20. Enumerate each group’s subset sums, then combine one left sum with a compatible right sum.\n\nFor a target sum, sort one list and use binary search for the complement of each sum in the other list. For minimizing an absolute difference, inspect the nearest right-side sums around the desired complement. The key is that every full solution is formed by exactly one subset from each half.\n\nThis technique is most useful when n is too large for full enumeration but small enough that 2ⁿ⁄² states fit in memory. It is not a general replacement for dynamic programming when a compact state already exists.`,
          codeExamples: [
            {
              title: 'Generate all subset sums for one half',
              language: 'cpp',
              code: `vector<long long> subsetSums(const vector<int>& values) {
    vector<long long> sums{0};
    for (int value : values) {
        int oldSize = static_cast<int>(sums.size());
        for (int i = 0; i < oldSize; ++i) {
            sums.push_back(sums[i] + value);
        }
    }
    return sums;
}`,
              explanation: 'For every item, each old subset either excludes it (the existing sum) or includes it (the old sum plus the item). A half with k items produces 2^k sums and uses O(2^k) memory.',
              dryRun: 'For [2, 5], the sums start as [0], then become [0,2], then [0,2,5,7].',
            },
          ],
          commonMistakes: [
            'Using meet-in-the-middle when the input is too large for either half’s exponential list.',
            'Forgetting that duplicate subset sums can represent different choices.',
            'Combining sums without checking integer overflow or the exact target boundary.',
          ],
          revisionNotes: ['Split the input, enumerate each half, and combine complementary states.', 'Expect O(2ⁿ⁄²) time and memory, not polynomial time.', 'Use binary search or a two-pointer merge to combine the halves efficiently.'],
          interviewQuestions: [
            { question: 'What kind of input size suggests meet in the middle?', answer: 'A size too large for O(2ⁿ) enumeration but small enough that each half can produce roughly 2ⁿ⁄² states, often around a few dozen elements depending on memory and time limits.', difficulty: 'hard' },
            { question: 'How does meet in the middle differ from dynamic programming?', answer: 'Meet in the middle explicitly enumerates partial choices from two halves and matches them. Dynamic programming combines repeated subproblems through a reusable state table. Which is better depends on n, the state domain, and the constraints.', difficulty: 'hard' },
          ],
          keyTakeaways: ['Use when the search space is exponential but the input can be split into manageable halves.', 'Prove that every complete candidate has exactly one representation as a left-half and right-half choice.'],
        },
        {
          id: 'sweep-line',
          slug: 'sweep-line',
          title: 'Sweep Line and Event Processing',
          type: 'lesson',
          difficulty: 'medium',
          introduction: 'A sweep-line algorithm sorts important coordinates or times, then moves through them while maintaining only the state that is currently active. It avoids comparing every pair of objects when their relationships change only at a small set of events.',
          theory: `## Convert ranges into events\n\nFor each interval, create an event at its start and another at its end. Sort events, update the active state as the sweep passes each coordinate, and record the result between events. This is used for maximum overlap, calendar bookings, skyline-like geometry, and offline range queries.\n\nThe order of equal-coordinate events matters. If intervals are half-open \`[start, end)\`, process an ending event before a starting event at the same coordinate when computing simultaneous occupancy. For closed intervals, endpoint behavior may require the opposite order. Make this rule explicit before implementing the comparator.\n\nA difference array is a discrete sweep: add a change at the beginning of a range and remove it just after the range; a prefix sum reconstructs the active value at every position.`,
          codeExamples: [
            {
              title: 'Count the maximum number of simultaneous half-open meetings',
              language: 'cpp',
              code: `int maximumOverlap(const vector<vector<int>>& intervals) {
    vector<pair<int, int>> events;
    for (const auto& interval : intervals) {
        events.push_back({interval[0], 1});
        events.push_back({interval[1], -1});
    }

    // At equal times, end events (-1) sort before start events (+1).
    sort(events.begin(), events.end());
    int active = 0;
    int maximumActive = 0;
    for (const auto& [time, change] : events) {
        (void)time;
        active += change;
        maximumActive = max(maximumActive, active);
    }
    return maximumActive;
}`,
              explanation: 'Each start adds one active meeting and each end removes one. Lexicographic pair sorting places -1 before +1 at equal times, matching half-open intervals where a meeting ending at t does not overlap one starting at t.',
            },
          ],
          commonMistakes: [
            'Processing tied events in an order that contradicts inclusive or exclusive endpoint semantics.',
            'Forgetting to sort the events or to update the active state at every coordinate.',
            'Using a sweep line when the coordinate domain is small enough for a simpler difference array, or vice versa.',
          ],
          revisionNotes: ['Create start/end events, sort, and maintain the active state.', 'Define the order of tied events from the interval boundary rules.', 'Use event sorting for sparse coordinates and difference arrays for compact discrete ranges.'],
          interviewQuestions: [
            { question: 'Why can event sorting replace checking every pair of intervals?', answer: 'The active set changes only at interval boundaries. Sorting those O(n) boundaries lets the algorithm process every change in order, rather than comparing all O(n²) pairs.', difficulty: 'medium' },
            { question: 'Why must equal-time events have a deliberate tie-break rule?', answer: 'The tie order determines whether an interval ending at the same coordinate as another starts is considered overlapping. It must match whether the ranges include or exclude their endpoints.', difficulty: 'hard' },
          ],
          keyTakeaways: ['Think in terms of state changes at sorted events.', 'Tie ordering is part of correctness, not a cosmetic sorting choice.'],
        },
        {
          id: 'bitmask-dp',
          slug: 'bitmask-dp',
          title: 'Bitmask Dynamic Programming',
          type: 'lesson',
          difficulty: 'hard',
          introduction: 'Bitmask DP stores a small subset of items in the bits of an integer. It is useful when the input has a small number of elements and the future depends on both a position and which elements have already been used.',
          theory: `## Design the state\n\nFor n items, an integer mask can represent each subset: bit i is 1 when item i is included. There are 2ⁿ masks. A common state is \`dp[mask][last]\`: the best cost of reaching a state that has visited exactly the items in mask and ends at last.\n\nTo add an unused next item, test whether its bit is off, then transition to the larger mask. The running time is often O(n² 2ⁿ), so this is appropriate only for small n. State definition and transition should be written down before allocating the table.\n\nUse unsigned shifts such as \`1 << i\` only when i is within the width of the type. For larger masks, choose an appropriate unsigned integer type and respect its bit width.`,
          codeExamples: [
            {
              title: 'Subset membership and adding one item',
              language: 'cpp',
              code: `bool isSelected(int mask, int item) {
    return (mask & (1 << item)) != 0;
}

int addItem(int mask, int item) {
    return mask | (1 << item);
}`,
              explanation: 'A bitwise AND checks whether the item bit is set. A bitwise OR sets it without changing other bits. In a DP transition, skip an item whose bit is already set.',
            },
          ],
          commonMistakes: [
            'Using a bitmask when n is too large for 2ⁿ states or the integer bit width.',
            'Defining a state that omits information needed to determine future transitions.',
            'Mixing signed shifts, invalid shift counts, or sentinel values that overflow when extended.',
          ],
          revisionNotes: ['A mask encodes a subset; a DP state often pairs that mask with a current position.', 'The state space is exponential, so check n first.', 'Transitions set one previously unset bit and update the new state.'],
          interviewQuestions: [
            { question: 'What does the mask represent in a bitmask DP state?', answer: 'Usually a subset of a small set of items. Each bit records whether one item has been selected, visited, or assigned.', difficulty: 'medium' },
            { question: 'Why is bitmask DP limited to small n?', answer: 'There are 2ⁿ possible subsets, so both runtime and memory can grow exponentially even though the state representation itself is compact.', difficulty: 'hard' },
          ],
          keyTakeaways: ['Use bitmasks to represent subsets compactly when n is small.', 'The DP transition must preserve exactly the information future decisions need.'],
        },
        {
          id: 'reservoir-sampling',
          slug: 'reservoir-sampling',
          title: 'Reservoir Sampling',
          type: 'lesson',
          difficulty: 'hard',
          introduction: 'Reservoir sampling chooses a uniformly random item from a stream whose length may be unknown, using constant extra memory. It is useful when the data cannot be stored in full or when items arrive incrementally.',
          theory: `## Why the replacement probability works\n\nKeep the first item as the current sample. When the i-th item arrives (using one-based indexing), select it with probability 1/i. If selected, replace the current sample.\n\nAfter processing i items, every item has probability 1/i of being selected: the newest item is selected with probability 1/i; an earlier item survives with probability \((1/(i-1)) × ((i-1)/i) = 1/i\). This gives a uniform sample without knowing the stream length in advance.\n\nUse a random-number generator that is appropriate for the application. This method is for sampling, not for security-sensitive randomness.`,
          codeExamples: [
            {
              title: 'Select one item uniformly from a stream',
              language: 'cpp',
              code: `#include <random>
#include <stdexcept>
#include <vector>
using namespace std;

int chooseOne(const vector<int>& stream, mt19937& randomEngine) {
    if (stream.empty()) {
        throw invalid_argument("cannot sample an empty stream");
    }

    int chosen = 0;
    for (int i = 0; i < static_cast<int>(stream.size()); ++i) {
        uniform_int_distribution<int> pick(1, i + 1);
        if (pick(randomEngine) == 1) {
            chosen = stream[i];
        }
    }
    return chosen;
}`,
              explanation: 'At item i (zero-based), the distribution chooses uniformly from 1 through i+1. Replacing only when it returns 1 gives the new item a 1/(i+1) chance while preserving equal probability for every previous item. The caller supplies and seeds the random engine.',
            },
          ],
          commonMistakes: [
            'Choosing every arriving item with the same fixed replacement probability instead of 1/i.',
            'Using modulo reduction on random values when uniformity matters.',
            'Using a general-purpose pseudorandom generator for cryptographic secrets.',
          ],
          revisionNotes: ['At the i-th item, replace the sample with probability 1/i.', 'The invariant is that each processed item has equal selection probability.', 'Time is O(n), extra space is O(1), and the stream length need not be known ahead of time.'],
          interviewQuestions: [
            { question: 'How does reservoir sampling select one element uniformly from a stream?', answer: 'Keep the first element. For each later element i, replace the current sample with probability 1/i. The replacement chance preserves an equal 1/n probability for every item after n items.', difficulty: 'hard' },
            { question: 'What is the extra space complexity of one-item reservoir sampling?', answer: 'O(1), because it stores only the current sample and a count or index.', difficulty: 'medium' },
          ],
          keyTakeaways: ['Reservoir sampling handles unknown-length streams with constant memory.', 'The probability at step i must be tied to the number of items seen so far.'],
        },
        {
          id: 'data-structure-design',
          slug: 'data-structure-design',
          title: 'Design Problems: Combine Structures to Meet Operations',
          type: 'lesson',
          difficulty: 'medium',
          introduction: 'Design questions ask you to implement a small API with target operation costs. The main skill is choosing a combination of structures whose strengths complement one another, then maintaining their invariants after every update.',
          theory: `## Start from the operation table\n\nWrite down every operation and its required complexity before choosing a representation. For an LRU cache, a hash map gives average O(1) lookup by key while a doubly linked list gives O(1) removal and movement to the most-recent position. For a running median, two heaps divide the values into lower and upper halves. For random selection, a vector supports O(1) indexing and a map can locate an item's current index.\n\n| Need | Useful combination | Invariant to preserve |\n| --- | --- | --- |\n| O(1) key lookup + recency order | Hash map + doubly linked list | List order is least- to most-recent |\n| Running median | Max-heap + min-heap | Heap sizes differ by at most one |\n| O(1) insert/remove/random item | Vector + index map | Map points to the item's current vector index |\n| Time-based key lookup | Ordered history + binary search | Timestamps remain sorted per key |\n\nFor each operation, describe what changes in every structure. Test repeated keys, missing values, capacity limits, duplicate values, and updates that move an item between partitions.`,
          codeExamples: [
            {
              title: 'LRU cache: hash map plus recency list',
              language: 'cpp',
              code: `#include <list>
#include <unordered_map>
#include <utility>
using namespace std;

class LRUCache {
    int capacity;
    list<pair<int, int>> recency;
    unordered_map<int, list<pair<int, int>>::iterator> byKey;

public:
    explicit LRUCache(int maxItems) : capacity(maxItems) {}

    int get(int key) {
        auto found = byKey.find(key);
        if (found == byKey.end()) return -1;
        recency.splice(recency.begin(), recency, found->second);
        return found->second->second;
    }

    void put(int key, int value) {
        if (capacity <= 0) return;
        auto found = byKey.find(key);
        if (found != byKey.end()) {
            found->second->second = value;
            recency.splice(recency.begin(), recency, found->second);
            return;
        }

        recency.emplace_front(key, value);
        byKey[key] = recency.begin();
        if (static_cast<int>(recency.size()) > capacity) {
            byKey.erase(recency.back().first);
            recency.pop_back();
        }
    }
};`,
              explanation: 'The list keeps the most-recent item at the front; `splice` moves a node without invalidating its iterator. The hash map finds that node in average O(1) time. When capacity is exceeded, the list back is least-recent and can be evicted in O(1).',
            },
          ],
          commonMistakes: [
            'Choosing structures from familiarity rather than from the required operation costs.',
            'Updating one structure while forgetting to update the index or ordering in another.',
            'Not defining behavior for duplicate keys, missing items, or empty state.',
          ],
          revisionNotes: ['Translate the API into required operations and complexity targets.', 'Combine data structures when one structure cannot satisfy all targets.', 'State and re-check the representation invariant after every operation.'],
          interviewQuestions: [
            { question: 'Why does an LRU cache commonly combine a hash map with a doubly linked list?', answer: 'The map locates a key in average O(1) time. The doubly linked list can remove or move the corresponding node in O(1), while its ends represent least- and most-recent entries.', difficulty: 'medium' },
            { question: 'What should you do when a design problem gives operation complexity requirements?', answer: 'List the operations and target costs first, choose structures that meet those costs, define their shared invariants, and verify that every operation updates all structures consistently.', difficulty: 'easy' },
          ],
          keyTakeaways: ['Design the API around explicit complexity goals.', 'Multiple structures are powerful only when their shared invariants stay synchronized.'],
        },
      ],
    },
  ],
};

type AdvancedDetails = {
  statement: string;
  input: string;
  output: string;
  intuition: string;
  steps: string[];
  time: string;
  space: string;
};

const advancedProblem = (
  id: string,
  title: string,
  difficulty: 'easy' | 'medium' | 'hard',
  pattern: string,
  code: string,
  url: string,
  details: AdvancedDetails,
) => ({
  id,
  slug: id,
  title,
  type: 'problem' as const,
  difficulty,
  pattern,
  problemStatement: details.statement,
  examples: [{ input: details.input, output: details.output, explanation: details.intuition }],
  approaches: [{
    name: 'Recommended approach',
    intuition: details.intuition,
    steps: details.steps,
    complexity: { time: details.time, space: details.space },
    code,
  }],
  hints: [details.intuition, ...details.steps.slice(0, 2)],
  solution: code,
  solutionExplanation: details.steps.join(' '),
  leetcodeUrl: url,
  keyTakeaways: [pattern, details.intuition],
});

const advancedChecklistTopics = [
  advancedProblem('partition-array-minimize-difference','Partition Array Into Two Arrays to Minimize Sum Difference','hard','Meet in the middle',
`long long minimumDifference(vector<int>&nums){int n=nums.size()/2;vector<vector<long long>>a(n+1),b(n+1);auto gen=[&](int l,vector<vector<long long>>&out){int len=n;for(int mask=0;mask<(1<<len);mask++){long long s=0;int c=0;for(int i=0;i<len;i++)if(mask>>i&1)s+=nums[l+i],c++;out[c].push_back(s);}};gen(0,a);gen(n,b);for(auto&v:b)sort(v.begin(),v.end());long long total=accumulate(nums.begin(),nums.end(),0LL),ans=LLONG_MAX;for(int c=0;c<=n;c++)for(long long x:a[c]){auto&v=b[n-c];long long target=total/2-x;auto it=lower_bound(v.begin(),v.end(),target);for(auto jt:{it,it==v.begin()?it:prev(it)})if(jt!=v.end())ans=min(ans,llabs(total-2*(x+*jt)));}return ans;}`,
'https://leetcode.com/problems/partition-array-into-two-arrays-to-minimize-sum-difference/',
{statement:'Split an even-length array into two equal-size groups and minimize the absolute difference between their sums.',input:'[3,9,7,3]',output:'2',intuition:'Enumerate each half by selected-item count and find complementary sums nearest half the total.',steps:['Enumerate subset sums for both halves, grouped by subset size.','Sort right-half sums in each size group.','For each left sum, binary-search for the closest complementary right sum.'],time:'O(n·2ⁿ⁄²)',space:'O(2ⁿ⁄²)'}),
  advancedProblem('closest-subsequence-sum','Closest Subsequence Sum','hard','Meet in the middle',
`int minAbsDifference(vector<int>&nums,int goal){int n=nums.size(),m=n/2;auto sums=[&](int l,int r){vector<long long>v{0};for(int i=l;i<r;i++){int z=v.size();for(int j=0;j<z;j++)v.push_back(v[j]+nums[i]);}return v;};auto a=sums(0,m),b=sums(m,n);sort(b.begin(),b.end());long long ans=llabs(goal);for(long long x:a){auto it=lower_bound(b.begin(),b.end(),goal-x);if(it!=b.end())ans=min(ans,llabs(x+*it-goal));if(it!=b.begin())ans=min(ans,llabs(x+*prev(it)-goal));}return ans;}`,
'https://leetcode.com/problems/closest-subsequence-sum/',
{statement:'Choose any subsequence whose sum is closest to goal and return the absolute difference.',input:'nums=[5,-7,3,5], goal=6',output:'0',intuition:'Split the choices in half, enumerate subset sums, and binary-search the best complement.',steps:['Generate all subset sums for each half.','Sort one half’s sums.','For every sum in the other half, inspect lower_bound and its predecessor for the closest target.'],time:'O(2ⁿ⁄² log 2ⁿ⁄²)',space:'O(2ⁿ⁄²)'}),
  advancedProblem('skyline-problem','The Skyline Problem','hard','Sweep line + max heap',
`vector<vector<int>> getSkyline(vector<vector<int>>&buildings){vector<pair<int,pair<int,int>>>e;for(auto&b:buildings)e.push_back({b[0],{ -b[2],b[1]}}),e.push_back({b[1],{0,0}});sort(e.begin(),e.end());priority_queue<pair<int,int>>q;q.push({0,INT_MAX});vector<vector<int>>ans;for(auto&x:e){int pos=x.first;while(!q.empty()&&q.top().second<=pos)q.pop();if(x.second.first<0)q.push({-x.second.first,x.second.second});while(!q.empty()&&q.top().second<=pos)q.pop();int h=q.top().first;if(ans.empty()||ans.back()[1]!=h)ans.push_back({pos,h});}return ans;}`,
'https://leetcode.com/problems/the-skyline-problem/',
{statement:'Return key points describing the visible outline of overlapping rectangular buildings.',input:'[[2,9,10],[3,7,15],[5,12,12]]',output:'[[2,10],[3,15],[7,12],[12,0]]',intuition:'At each x-coordinate, add starting buildings, discard ended buildings, and the tallest active building determines the outline.',steps:['Sort building start/end events by x.','Maintain active heights and their right endpoints in a max heap.','Emit a key point whenever the maximum active height changes.'],time:'O(n log n)',space:'O(n)'}),
  advancedProblem('meeting-rooms-ii','Meeting Rooms II','medium','Sweep line',
`int minMeetingRooms(vector<vector<int>>&a){vector<pair<int,int>>e;for(auto&x:a)e.push_back({x[0],1}),e.push_back({x[1],-1});sort(e.begin(),e.end());int cur=0,best=0;for(auto[t,d]:e)best=max(best,cur+=d);return best;}`,
'https://leetcode.com/problems/meeting-rooms-ii/',
{statement:'Return the minimum number of rooms needed to hold all meetings without overlap.',input:'[[0,30],[5,10],[15,20]]',output:'2',intuition:'The number of rooms required is the maximum number of simultaneous half-open intervals.',steps:['Create +1 start and -1 end events.','Sort so meeting end events happen before starts at equal times.','Sweep the event deltas and track the maximum active count.'],time:'O(n log n)',space:'O(n)'}),
  advancedProblem('my-calendar-iii','My Calendar III','hard','Sweep line and ordered events',
`class MyCalendarThree{map<int,int>d;public:int book(int s,int e){d[s]++;d[e]--;int active=0,best=0;for(auto[x,v]:d)best=max(best,active+=v);return best;}};`,
'https://leetcode.com/problems/my-calendar-iii/',
{statement:'Implement book(start,end), returning the maximum number of overlapping bookings after each half-open interval is added.',input:'book(10,20), book(50,60), book(10,40)',output:'1, 1, 2',intuition:'Store endpoint deltas in sorted order and prefix-sum them to find the maximum overlap.',steps:['Add +1 at start and -1 at end.','Sweep ordered event coordinates, accumulating active bookings.','Return the maximum prefix sum.'],time:'O(n²) per book in this simple map sweep',space:'O(n)'}),
  advancedProblem('rectangle-area-ii','Rectangle Area II','hard','Sweep line with coordinate compression',
`int rectangleArea(vector<vector<int>>&rects){const int M=1e9+7;vector<int>ys;for(auto&r:rects)ys.push_back(r[1]),ys.push_back(r[3]);sort(ys.begin(),ys.end());ys.erase(unique(ys.begin(),ys.end()),ys.end());vector<tuple<int,int,int,int>>ev;for(auto&r:rects)ev.push_back({r[0],1,r[1],r[3]}),ev.push_back({r[2],-1,r[1],r[3]});sort(ev.begin(),ev.end());vector<int>cnt(ys.size());long long ans=0,prevX=get<0>(ev[0]);for(int i=0;i<ev.size();){int x=get<0>(ev[i]);long long covered=0;for(int k=0;k+1<ys.size();k++)if(cnt[k])covered+=ys[k+1]-ys[k];ans=(ans+covered*(x-prevX))%M;while(i<ev.size()&&get<0>(ev[i])==x){auto[xx,delta,y1,y2]=ev[i++];for(int k=lower_bound(ys.begin(),ys.end(),y1)-ys.begin();k<lower_bound(ys.begin(),ys.end(),y2)-ys.begin();k++)cnt[k]+=delta;}prevX=x;}return ans;}`,
'https://leetcode.com/problems/rectangle-area-ii/',
{statement:'Return the area covered by the union of axis-aligned rectangles modulo 1e9+7.',input:'[[0,0,2,2],[1,0,2,3],[1,0,3,1]]',output:'6',intuition:'Sweep between successive x-coordinates while maintaining the total covered y-length.',steps:['Compress all rectangle y-boundaries and create x start/end events.','For each x-slab, compute covered y-length from active intervals and add width times length.','Apply all events at the current x before moving to the next slab.'],time:'O(n² log n) for this direct compressed scan',space:'O(n)'}),
  advancedProblem('divide-intervals-minimum-groups','Divide Intervals Into Minimum Number of Groups','medium','Sweep line / min heap',
`int minGroups(vector<vector<int>>&a){sort(a.begin(),a.end());priority_queue<int,vector<int>,greater<int>>q;for(auto&x:a){if(!q.empty()&&q.top()<x[0])q.pop();q.push(x[1]);}return q.size();}`,
'https://leetcode.com/problems/divide-intervals-into-minimum-number-of-groups/',
{statement:'Partition closed intervals into the fewest groups so intervals in each group are disjoint.',input:'[[5,10],[6,8],[1,5],[2,3]]',output:'3',intuition:'Sort by start and reuse a group only when its previous closed interval ends strictly before the next begins.',steps:['Sort intervals by start.','Keep group end times in a min-heap.','Reuse the earliest-ending group when it is disjoint; otherwise allocate another group.'],time:'O(n log n)',space:'O(n)'}),
  advancedProblem('partition-to-k-equal-sum-subsets','Partition to K Equal Sum Subsets','medium','Bitmask DP',
`bool canPartitionKSubsets(vector<int>&a,int k){int sum=accumulate(a.begin(),a.end(),0);if(sum%k)return false;int target=sum/k,n=a.size(),N=1<<n;vector<int>d(N,-1);d[0]=0;for(int m=0;m<N;m++)if(d[m]>=0)for(int i=0;i<n;i++)if(!(m>>i&1)&&d[m]+a[i]<=target)d[m|1<<i]=(d[m]+a[i])%target;return d[N-1]==0;}`,
'https://leetcode.com/problems/partition-to-k-equal-sum-subsets/',
{statement:'Determine whether all array elements can be partitioned into k non-empty subsets with equal sum.',input:'nums=[4,3,2,3,5,2,1], k=4',output:'true',intuition:'A mask records selected elements; the current bucket sum is determined by total selected sum modulo target.',steps:['Reject when total is not divisible by k or any item exceeds target.','Run subset-mask DP, adding an unused item if it does not overflow the current bucket.','The full mask is valid when its completed bucket sum is zero.'],time:'O(n·2ⁿ)',space:'O(2ⁿ)'}),
  advancedProblem('matchsticks-to-square','Matchsticks to Square','medium','Bitmask subset DP',
`bool makesquare(vector<int>&a){int sum=accumulate(a.begin(),a.end(),0);if(sum%4)return false;int t=sum/4,n=a.size(),N=1<<n;vector<int>d(N,-1);d[0]=0;for(int m=0;m<N;m++)if(d[m]>=0)for(int i=0;i<n;i++)if(!(m>>i&1)&&d[m]+a[i]<=t)d[m|1<<i]=(d[m]+a[i])%t;return d[N-1]==0;}`,
'https://leetcode.com/problems/matchsticks-to-square/',
{statement:'Use every matchstick exactly once to form four equal-length sides.',input:'[1,1,2,2,2]',output:'true',intuition:'A subset mask records used sticks; each completed side resets the partial length to zero.',steps:['Check that the total length is divisible by four.','Use mask DP to append an unused stick without exceeding one side length.','The full mask is feasible if the partial side length is zero.'],time:'O(n·2ⁿ)',space:'O(2ⁿ)'}),
  advancedProblem('minimum-work-sessions','Minimum Number of Work Sessions to Finish the Tasks','medium','Bitmask DP',
`int minSessions(vector<int>&tasks,int sessionTime){int n=tasks.size(),N=1<<n;vector<pair<int,int>>d(N,{n+1,0});d[0]={1,0};for(int m=0;m<N;m++)for(int i=0;i<n;i++)if(!(m>>i&1)){auto[s,t]=d[m];if(t+tasks[i]<=sessionTime)d[m|1<<i]=min(d[m|1<<i],make_pair(s,t+tasks[i]));else d[m|1<<i]=min(d[m|1<<i],make_pair(s+1,tasks[i]));}return d[N-1].first;}`,
'https://leetcode.com/problems/minimum-number-of-work-sessions-to-finish-the-tasks/',
{statement:'Schedule tasks, each fitting in one session, into the fewest sessions of maximum duration sessionTime.',input:'tasks=[1,2,3], sessionTime=3',output:'2',intuition:'For each completed-task mask, store the fewest sessions and used time in the last session.',steps:['Initialize the empty mask as one empty session.','For each unused task, append it to the current session if it fits or start a new session.','Keep the lexicographically better (sessions, current load) state.'],time:'O(n·2ⁿ)',space:'O(2ⁿ)'}),
  advancedProblem('shortest-path-visiting-all-nodes','Shortest Path Visiting All Nodes','hard','BFS over (node, visited mask)',
`int shortestPathLength(vector<vector<int>>&g){int n=g.size(),all=(1<<n)-1;queue<pair<int,int>>q;vector<vector<int>>d(n,vector<int>(1<<n,-1));for(int i=0;i<n;i++)q.push({i,1<<i}),d[i][1<<i]=0;while(!q.empty()){auto[u,m]=q.front();q.pop();if(m==all)return d[u][m];for(int v:g[u]){int nm=m|(1<<v);if(d[v][nm]<0)d[v][nm]=d[u][m]+1,q.push({v,nm});}}return 0;}`,
'https://leetcode.com/problems/shortest-path-visiting-all-nodes/',
{statement:'Return the length of the shortest walk that visits every vertex of a connected undirected graph; vertices and edges may be revisited.',input:'[[1,2,3],[0],[0],[0]]',output:'4',intuition:'The node alone is not enough to describe progress; pair it with a bitmask of visited vertices and BFS this expanded state graph.',steps:['Start BFS from each node with only its bit set.','For every edge transition to the neighbor and OR its bit into the mask.','The first reached state with all bits set has minimum distance.'],time:'O(2^V(V+E))',space:'O(2^V V)'}),
  advancedProblem('insert-delete-getrandom','Insert Delete GetRandom O(1)','medium','Array + hash map design',
`class RandomizedSet{vector<int>a;unordered_map<int,int>pos;mt19937 rng{random_device{}()};public:bool insert(int v){if(pos.count(v))return false;pos[v]=a.size();a.push_back(v);return true;}bool remove(int v){if(!pos.count(v))return false;int i=pos[v],x=a.back();a[i]=x;pos[x]=i;a.pop_back();pos.erase(v);return true;}int getRandom(){uniform_int_distribution<int>d(0,(int)a.size()-1);return a[d(rng)];}};`,
'https://leetcode.com/problems/insert-delete-getrandom-o1/',
{statement:'Design a set supporting insert, remove, and uniformly random element selection in average O(1) time.',input:'insert(1), remove(2), insert(2), getRandom()',output:'true, false, true, 1 or 2',intuition:'A vector provides random indexing; a hash map locates values so deletion can swap with the last element.',steps:['Store values in a vector and map each value to its vector index.','Delete by swapping the target with the last value and popping.','Choose a uniformly random vector index for getRandom.'],time:'O(1) average per operation',space:'O(n)'}),
  advancedProblem('linked-list-random-node','Linked List Random Node','medium','Reservoir sampling',
`class Solution{ListNode*head;mt19937 rng{random_device{}()};public:Solution(ListNode*h):head(h){}int getRandom(){int chosen=0,i=0;for(auto*p=head;p;p=p->next){uniform_int_distribution<int>d(1,++i);if(d(rng)==1)chosen=p->val;}return chosen;}};`,
'https://leetcode.com/problems/linked-list-random-node/',
{statement:'Return a uniformly random node value from a linked list of unknown length using constant extra space.',input:'list=[1,2,3]',output:'Each value selected with probability 1/3',intuition:'Reservoir sampling replaces the current choice at the i-th node with probability 1/i.',steps:['Keep one chosen value and count nodes as you traverse.','For node i, draw uniformly from [1,i].','Replace the choice only when the draw equals one.'],time:'O(n) per sample',space:'O(1)'}),
  advancedProblem('random-pick-index','Random Pick Index','medium','Reservoir sampling',
`class Solution{vector<int>a;mt19937 rng{random_device{}()};public:Solution(vector<int>&nums):a(nums){}int pick(int target){int chosen=-1,count=0;for(int i=0;i<a.size();i++)if(a[i]==target){uniform_int_distribution<int>d(1,++count);if(d(rng)==1)chosen=i;}return chosen;}};`,
'https://leetcode.com/problems/random-pick-index/',
{statement:'For a target value that may occur multiple times, return a uniformly random index containing it.',input:'nums=[1,2,3,3,3], target=3',output:'2, 3, or 4 with equal probability',intuition:'Reservoir sampling uniformly selects among matching indices without storing all matches.',steps:['Scan the array and count only matching values.','At the kth match, replace the chosen index with probability 1/k.','Return the final chosen index.'],time:'O(n)',space:'O(1) beyond stored input'}),
  advancedProblem('shuffle-array','Shuffle an Array','medium','Fisher–Yates randomization',
`class Solution{vector<int>orig;mt19937 rng{random_device{}()};public:Solution(vector<int>&nums):orig(nums){}vector<int> reset(){return orig;}vector<int> shuffle(){vector<int>a=orig;for(int i=a.size()-1;i>0;i--){uniform_int_distribution<int>d(0,i);swap(a[i],a[d(rng)]);}return a;}};`,
'https://leetcode.com/problems/shuffle-an-array/',
{statement:'Support restoring the original array and returning a uniformly random permutation.',input:'[1,2,3]',output:'Any of six permutations with equal probability',intuition:'Fisher–Yates fixes one random remaining element at each position.',steps:['Copy the original array.','For i from the last index down to one, choose j uniformly in [0,i].','Swap positions i and j; return the shuffled copy.'],time:'O(n)',space:'O(n)'}),
  advancedProblem('min-stack','Min Stack','medium','Stack with cached minimum',
`class MinStack{stack<pair<int,int>>s;public:void push(int x){s.push({x,s.empty()?x:min(x,s.top().second)});}void pop(){s.pop();}int top(){return s.top().first;}int getMin(){return s.top().second;}};`,
'https://leetcode.com/problems/min-stack/',
{statement:'Implement push, pop, top, and retrieving the minimum element, all in constant time.',input:'push(-2), push(0), push(-3), getMin(), pop(), top()',output:'-3, 0',intuition:'Store the minimum-so-far beside each stack value so popping restores the previous minimum automatically.',steps:['Push pairs of (value, minimum through this item).','Pop removes one pair.','Top and minimum read the last pair.'],time:'O(1) per operation',space:'O(n)'}),
  advancedProblem('lru-cache','LRU Cache','medium','Hash map + doubly linked list',
`class LRUCache{int cap;list<pair<int,int>>l;unordered_map<int,list<pair<int,int>>::iterator>m;public:LRUCache(int c):cap(c){}int get(int k){if(!m.count(k))return-1;l.splice(l.begin(),l,m[k]);return m[k]->second;}void put(int k,int v){if(!cap)return;if(m.count(k)){m[k]->second=v;l.splice(l.begin(),l,m[k]);return;}l.push_front({k,v});m[k]=l.begin();if(l.size()>cap){m.erase(l.back().first);l.pop_back();}}};`,
'https://leetcode.com/problems/lru-cache/',
{statement:'Implement a fixed-capacity cache where reads and updates make a key most-recently-used and insertion evicts the least-recently-used key.',input:'capacity=2; put(1,1), put(2,2), get(1), put(3,3)',output:'get(1)=1; key 2 is evicted',intuition:'A map locates nodes and a doubly linked list maintains recency order, allowing both operations in average constant time.',steps:['Keep most-recent at the list front and least-recent at the back.','Use the map to locate a key’s list iterator.','Move accessed nodes to front and evict the back when capacity is exceeded.'],time:'O(1) average per operation',space:'O(capacity)'}),
  advancedProblem('lfu-cache','LFU Cache','hard','Frequency buckets + recency lists',
`class LFUCache{struct N{int v,f;list<int>::iterator it;};int cap,minf=0;unordered_map<int,N>nodes;unordered_map<int,list<int>>b;public:LFUCache(int c):cap(c){}int get(int k){if(!nodes.count(k))return-1;auto&x=nodes[k];b[x.f].erase(x.it);if(b[x.f].empty()){b.erase(x.f);if(minf==x.f)minf++;}x.f++;b[x.f].push_front(k);x.it=b[x.f].begin();return x.v;}void put(int k,int v){if(!cap)return;if(nodes.count(k)){nodes[k].v=v;get(k);return;}if(nodes.size()==cap){int x=b[minf].back();b[minf].pop_back();nodes.erase(x);}minf=1;b[1].push_front(k);nodes[k]={v,1,b[1].begin()};}};`,
'https://leetcode.com/problems/lfu-cache/',
{statement:'Implement a cache that evicts the least-frequently-used key, breaking ties by least-recently-used, with average O(1) operations.',input:'capacity=2; put(1,1), put(2,2), get(1), put(3,3)',output:'Key 2 is evicted',intuition:'Map keys to values/frequencies and maintain an LRU list for each frequency plus the minimum frequency.',steps:['Keep each frequency bucket ordered most-recent to least-recent.','On access, move the key from frequency f to f+1 and update min frequency if needed.','On insertion at capacity, evict the tail of the minimum-frequency bucket.'],time:'O(1) average per operation',space:'O(capacity)'}),
  advancedProblem('design-twitter','Design Twitter','medium','Hash maps + bounded k-way merge',
`class Twitter{int time=0;unordered_map<int,vector<pair<int,int>>>tweets;unordered_map<int,unordered_set<int>>follow;public:void postTweet(int u,int id){tweets[u].push_back({time++,id});}vector<int>getNewsFeed(int u){priority_queue<tuple<int,int,int>>q;auto add=[&](int x){auto&v=tweets[x];if(!v.empty())q.push({v.back().first,x,(int)v.size()-1});};add(u);for(int x:follow[u])add(x);vector<int>r;while(!q.empty()&&r.size()<10){auto[t,x,i]=q.top();q.pop();r.push_back(tweets[x][i].second);if(i)q.push({tweets[x][i-1].first,x,i-1});}return r;}void followUser(int a,int b){if(a!=b)follow[a].insert(b);}void unfollowUser(int a,int b){follow[a].erase(b);}};`,
'https://leetcode.com/problems/design-twitter/',
{statement:'Support posting tweets, following/unfollowing users, and retrieving the ten most recent tweets from self and followed accounts.',input:'postTweet(1,5), getNewsFeed(1)',output:'[5]',intuition:'Store each account’s chronological tweets and merge only the newest tweet from each relevant account with a max heap.',steps:['Assign every tweet a global increasing timestamp.','Push each followed user’s latest tweet into a max heap.','Pop up to ten tweets, adding the next older tweet from the same user.'],time:'O(F + 10 log F) per feed',space:'O(T+F)'}),
  advancedProblem('time-based-key-value-store','Time Based Key-Value Store','medium','Per-key sorted history + binary search',
`class TimeMap{unordered_map<string,vector<pair<int,string>>>m;public:void set(string k,string v,int t){m[k].push_back({t,v});}string get(string k,int t){auto it=m.find(k);if(it==m.end())return"";auto&v=it->second;auto p=upper_bound(v.begin(),v.end(),t,[](int x,const auto&a){return x<a.first;});return p==v.begin()?"":prev(p)->second;}};`,
'https://leetcode.com/problems/time-based-key-value-store/',
{statement:'Store values with timestamps and return the value for a key at the greatest timestamp not exceeding the query time.',input:'set("foo","bar",1), get("foo",1), get("foo",3)',output:'"bar", "bar"',intuition:'Timestamps are appended in sorted order per key, so binary search finds the last eligible record.',steps:['Map each key to its timestamp/value history.','Use upper_bound to locate the first timestamp greater than the query.','Return the previous entry or an empty string if none exists.'],time:'set O(1), get O(log n)',space:'O(number of stored versions)'}),
  advancedProblem('design-underground-system','Design Underground System','medium','Hash maps + running aggregates',
`class UndergroundSystem{unordered_map<int,pair<string,int>>in;unordered_map<string,pair<long long,int>>sum;string key(string a,string b){return a+"#"+b;}public:void checkIn(int id,string s,int t){in[id]={s,t};}void checkOut(int id,string e,int t){auto[s,st]=in[id];auto&x=sum[key(s,e)];x.first+=t-st;x.second++;in.erase(id);}double getAverageTime(string s,string e){auto x=sum[key(s,e)];return(double)x.first/x.second;}};`,
'https://leetcode.com/problems/design-underground-system/',
{statement:'Record customer check-ins and check-outs and return average travel time for a start/end station pair.',input:'checkIn(1,"A",3), checkOut(1,"B",8), getAverageTime("A","B")',output:'5.0',intuition:'Keep active trips by passenger ID and aggregate total duration/count by station pair.',steps:['On check-in, store station and time by ID.','On check-out, compute duration and update the route aggregate.','Divide route duration sum by route count for the average.'],time:'O(1) average per operation',space:'O(active trips + routes)'}),
  advancedProblem('design-browser-history','Design Browser History','medium','Array with current cursor',
`class BrowserHistory{vector<string>h;int cur=0,last=0;public:BrowserHistory(string homepage){h.push_back(homepage);}void visit(string url){if(cur+1<h.size())h.resize(cur+1);h.push_back(url);cur++;last=cur;}string back(int steps){cur=max(0,cur-steps);return h[cur];}string forward(int steps){cur=min(last,cur+steps);return h[cur];}};`,
'https://leetcode.com/problems/design-browser-history/',
{statement:'Support visit, back, and forward navigation; visiting a new page discards forward history.',input:'homepage="a", visit("b"), visit("c"), back(1), visit("d"), forward(2)',output:'"b", then "d"',intuition:'An array plus current and furthest-valid indices models the history and truncation behavior.',steps:['Append a visited page after truncating any forward entries.','Move the cursor backward or forward, clamped to valid history.','Keep the last valid index synchronized after visits.'],time:'O(1) navigation, O(history) memory',space:'O(number of visited pages)'}),
  advancedProblem('snapshot-array','Snapshot Array','medium','Persistent per-index histories',
`class SnapshotArray{vector<vector<pair<int,int>>>a;int snapId=0;public:SnapshotArray(int n):a(n){}void set(int i,int v){if(!a[i].empty()&&a[i].back().first==snapId)a[i].back().second=v;else a[i].push_back({snapId,v});}int snap(){return snapId++;}int get(int i,int id){auto&v=a[i];auto p=upper_bound(v.begin(),v.end(),id,[](int x,const auto&y){return x<y.first;});return p==v.begin()?0:prev(p)->second;}};`,
'https://leetcode.com/problems/snapshot-array/',
{statement:'Support set(index,value), creating snapshots, and reading an index’s value from any prior snapshot.',input:'set(0,5), snap(), set(0,6), get(0,0)',output:'0, 5',intuition:'Store only changes per index, tagged with snapshot IDs; binary search retrieves the last change not newer than the requested snapshot.',steps:['Record or overwrite the current snapshot’s value for an index.','Increment the snapshot ID when snap is called.','Use upper_bound in that index’s history to retrieve its value.'],time:'set O(1), snap O(1), get O(log changes)',space:'O(number of changes)'}),
  advancedProblem('all-oone-data-structure','All O`one Data Structure','hard','Frequency buckets + hash maps',
`class AllOne{struct B{int c;list<string>keys;};list<B>bs;struct P{list<B>::iterator b;list<string>::iterator k;};unordered_map<string,P>where;public:void inc(string key){auto it=where.find(key);if(it==where.end()){if(bs.empty()||bs.front().c!=1)bs.push_front({1,{}});bs.front().keys.push_front(key);where[key]={bs.begin(),bs.front().keys.begin()};return;}auto b=it->second.b,nx=next(b);if(nx==bs.end()||nx->c!=b->c+1)nx=bs.insert(nx,{b->c+1,{}});nx->keys.push_front(key);auto kp=nx->keys.begin();b->keys.erase(it->second.k);where[key]={nx,kp};if(b->keys.empty())bs.erase(b);}void dec(string key){auto it=where.find(key);if(it==where.end())return;auto b=it->second.b;if(b->c==1){b->keys.erase(it->second.k);where.erase(it);if(b->keys.empty())bs.erase(b);return;}auto p=b==bs.begin()?bs.end():prev(b);if(p==bs.end()||p->c!=b->c-1)p=bs.insert(b,{b->c-1,{}});p->keys.push_front(key);auto kp=p->keys.begin();b->keys.erase(it->second.k);where[key]={p,kp};if(b->keys.empty())bs.erase(b);}string getMaxKey(){return bs.empty()?\"\":bs.back().keys.front();}string getMinKey(){return bs.empty()?\"\":bs.front().keys.front();}};`,
'https://leetcode.com/problems/all-oone-data-structure/',
{statement:'Implement increment, decrement, and retrieval of a key with minimum or maximum count, all in O(1) average time.',input:'inc("hello"), inc("hello"), getMaxKey(), getMinKey()',output:'"hello", "hello"',intuition:'Maintain keys in frequency-ordered buckets and a map from each key to its bucket; neighboring frequency buckets can be updated locally.',steps:['Store each frequency in a doubly linked list bucket holding its keys.','Use a hash map to locate a key’s bucket.','Move keys one bucket up/down, deleting empty buckets; endpoints give min/max.'],time:'O(1) average per operation',space:'O(number of distinct keys)'}),
];

advancedPatternsSection.subsections![0].topics.push(...advancedChecklistTopics);
