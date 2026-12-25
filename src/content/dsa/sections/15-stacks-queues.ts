import type { DSASection, DSATopic } from '@/types/dsa';

type ProblemSeed = {
  id: string;
  title: string;
  difficulty: 'easy' | 'medium' | 'hard';
  statement: string;
  input: string;
  output: string;
  intuition: string;
  steps: string[];
  time: string;
  space: string;
  code: string;
  url: string;
};

const makeProblem = (p: ProblemSeed): DSATopic => ({
  id: p.id,
  slug: p.id,
  title: p.title,
  type: 'problem',
  difficulty: p.difficulty,
  problemStatement: p.statement,
  examples: [{ input: p.input, output: p.output }],
  pattern: 'Stack, Queue, or Monotonic Structure',
  conceptsRequired: ['stack or queue', 'C++ STL'],
  approaches: [{
    name: 'Pattern-based solution',
    intuition: p.intuition,
    steps: p.steps,
    complexity: { time: p.time, space: p.space },
    code: p.code,
  }],
  hints: p.steps.slice(0, 3),
  solution: p.code,
  leetcodeUrl: p.url,
  keyTakeaways: [p.intuition],
});

const stackProblems: DSATopic[] = [
  makeProblem({
    id: 'balanced-parentheses', title: 'Valid Parentheses', difficulty: 'easy',
    statement: 'Given a string containing only (), {}, and [], decide whether brackets are correctly matched, properly nested, and closed in the right order.',
    input: 's = "([]){}"', output: 'true',
    intuition: 'The most recently opened bracket must be the first one closed. A stack remembers that opening bracket while the string is scanned.',
    steps: ['Push every opening bracket.', 'For a closing bracket, require the matching opener at the stack top, then pop it.', 'The string is valid only when no mismatch occurred and the stack is empty.'],
    time: 'O(N)', space: 'O(N)',
    code: `bool isValid(string s) {
    stack<char> st;
    for (char c : s) {
        if (c == '(' || c == '[' || c == '{') st.push(c);
        else {
            if (st.empty()) return false;
            char open = st.top(); st.pop();
            if ((c == ')' && open != '(') || (c == ']' && open != '[') ||
                (c == '}' && open != '{')) return false;
        }
    }
    return st.empty();
}`,
    url: 'https://leetcode.com/problems/valid-parentheses/',
  }),
  makeProblem({
    id: 'min-stack', title: 'Min Stack', difficulty: 'medium',
    statement: 'Design a stack supporting push, pop, top, and retrieving the minimum element, with every operation running in O(1).',
    input: 'push(-2), push(0), push(-3), getMin(), pop(), top(), getMin()', output: '-3, 0, -2',
    intuition: 'Store the minimum that applies to each stack entry alongside its value. When the top is removed, the previous minimum is automatically restored.',
    steps: ['Push a pair (value, minimum-so-far).', 'The new minimum is min(value, current minimum).', 'Pop, top, and getMin read the top pair.'],
    time: 'O(1) per operation', space: 'O(N)',
    code: `class MinStack {
    stack<pair<int,int>> st;
public:
    void push(int val) {
        int mn = st.empty() ? val : min(val, st.top().second);
        st.push({val, mn});
    }
    void pop() { st.pop(); }
    int top() { return st.top().first; }
    int getMin() { return st.top().second; }
};`,
    url: 'https://leetcode.com/problems/min-stack/',
  }),
  makeProblem({
    id: 'evaluate-reverse-polish-notation', title: 'Evaluate Reverse Polish Notation', difficulty: 'medium',
    statement: 'Evaluate an arithmetic expression written in postfix (Reverse Polish) notation. Division truncates toward zero.',
    input: 'tokens = ["2","1","+","3","*"]', output: '9',
    intuition: 'An operator applies to the two most recently seen operands, so keep partial results on a stack.',
    steps: ['Push numeric tokens.', 'For an operator, pop right then left operand and compute left op right.', 'Push the result; the last stack value is the answer.'],
    time: 'O(N)', space: 'O(N)',
    code: `int evalRPN(vector<string>& tokens) {
    stack<long long> st;
    for (const string& t : tokens) {
        if (t == "+" || t == "-" || t == "*" || t == "/") {
            long long right = st.top(); st.pop();
            long long left = st.top(); st.pop();
            if (t == "+") st.push(left + right);
            else if (t == "-") st.push(left - right);
            else if (t == "*") st.push(left * right);
            else st.push(left / right);
        } else st.push(stoll(t));
    }
    return (int)st.top();
}`,
    url: 'https://leetcode.com/problems/evaluate-reverse-polish-notation/',
  }),
  makeProblem({
    id: 'baseball-game', title: 'Baseball Game', difficulty: 'easy',
    statement: 'Process a sequence of score operations: an integer records a score, C cancels the previous score, D doubles it, and + records the sum of the previous two scores.',
    input: 'ops = ["5","2","C","D","+"]', output: '30',
    intuition: 'Every operation refers to the most recent valid scores, exactly the history kept by a stack.',
    steps: ['Push integer scores.', 'For C, pop; for D, push twice the top; for +, push the sum of the top two.', 'Sum the remaining scores.'],
    time: 'O(N)', space: 'O(N)',
    code: `int calPoints(vector<string>& ops) {
    vector<int> st;
    for (const string& op : ops) {
        if (op == "C") st.pop_back();
        else if (op == "D") st.push_back(2 * st.back());
        else if (op == "+") st.push_back(st[st.size()-1] + st[st.size()-2]);
        else st.push_back(stoi(op));
    }
    return accumulate(st.begin(), st.end(), 0);
}`,
    url: 'https://leetcode.com/problems/baseball-game/',
  }),
  makeProblem({
    id: 'daily-temperatures', title: 'Daily Temperatures', difficulty: 'medium',
    statement: 'For each day, return how many days must pass until a warmer temperature; use 0 when no warmer day exists.',
    input: 'temperatures = [73,74,75,71,69,72,76,73]', output: '[1,1,4,2,1,1,0,0]',
    intuition: 'Keep unresolved day indices in a decreasing-temperature stack. A warmer day resolves every cooler day at the top.',
    steps: ['Scan temperatures from left to right.', 'While current temperature is warmer than the stack-top day, pop and fill its wait.', 'Push the current index; unanswered positions remain zero.'],
    time: 'O(N)', space: 'O(N)',
    code: `vector<int> dailyTemperatures(vector<int>& t) {
    vector<int> ans(t.size());
    stack<int> st;
    for (int i = 0; i < (int)t.size(); ++i) {
        while (!st.empty() && t[i] > t[st.top()]) {
            int j = st.top(); st.pop();
            ans[j] = i - j;
        }
        st.push(i);
    }
    return ans;
}`,
    url: 'https://leetcode.com/problems/daily-temperatures/',
  }),
  makeProblem({
    id: 'next-greater-element-i', title: 'Next Greater Element I', difficulty: 'easy',
    statement: 'For every value in nums1 (a subset of unique nums2 values), find the first greater value to its right in nums2, or -1.',
    input: 'nums1 = [4,1,2], nums2 = [1,3,4,2]', output: '[-1,3,-1]',
    intuition: 'As nums2 is scanned, a new larger value answers the next-greater query for smaller values still waiting on the stack.',
    steps: ['Maintain indices of unresolved nums2 values in a decreasing stack.', 'When the current value is larger, record it as the answer for popped values.', 'Map each nums2 value to its answer, then look up nums1.'],
    time: 'O(N+M)', space: 'O(N)',
    code: `vector<int> nextGreaterElement(vector<int>& nums1, vector<int>& nums2) {
    unordered_map<int,int> next;
    stack<int> st;
    for (int x : nums2) {
        while (!st.empty() && st.top() < x) { next[st.top()] = x; st.pop(); }
        st.push(x);
    }
    vector<int> ans;
    for (int x : nums1) ans.push_back(next.count(x) ? next[x] : -1);
    return ans;
}`,
    url: 'https://leetcode.com/problems/next-greater-element-i/',
  }),
  makeProblem({
    id: 'next-greater-element-ii', title: 'Next Greater Element II', difficulty: 'medium',
    statement: 'For each element in a circular array, return the first greater element encountered while moving right, or -1.',
    input: 'nums = [1,2,1]', output: '[2,-1,2]',
    intuition: 'Scan the array twice to simulate wrapping around, but push each index only on the first pass.',
    steps: ['Iterate i over [0,2N).', 'Use i % N as the circular index and resolve smaller values from the decreasing stack.', 'Push indices only when i < N.'],
    time: 'O(N)', space: 'O(N)',
    code: `vector<int> nextGreaterElements(vector<int>& a) {
    int n = a.size(); vector<int> ans(n, -1); stack<int> st;
    for (int i = 0; i < 2*n; ++i) {
        int j = i % n;
        while (!st.empty() && a[st.top()] < a[j]) { ans[st.top()] = a[j]; st.pop(); }
        if (i < n) st.push(j);
    }
    return ans;
}`,
    url: 'https://leetcode.com/problems/next-greater-element-ii/',
  }),
  makeProblem({
    id: 'online-stock-span', title: 'Online Stock Span', difficulty: 'medium',
    statement: 'For each new daily price, return the span: the number of consecutive days ending today whose prices are no greater than today’s price.',
    input: 'prices = [100,80,60,70,60,75,85]', output: '[1,1,1,2,1,4,6]',
    intuition: 'Keep a decreasing stack of (price, span) pairs. A new price absorbs every lower or equal price’s already-computed span.',
    steps: ['Start the new span at 1.', 'Pop while the top price is <= current and add each popped span.', 'Push (current price, combined span) and return the span.'],
    time: 'O(1) amortized per next', space: 'O(N)',
    code: `class StockSpanner {
    stack<pair<int,int>> st;
public:
    int next(int price) {
        int span = 1;
        while (!st.empty() && st.top().first <= price) {
            span += st.top().second; st.pop();
        }
        st.push({price, span});
        return span;
    }
};`,
    url: 'https://leetcode.com/problems/online-stock-span/',
  }),
  makeProblem({
    id: 'asteroid-collision', title: 'Asteroid Collision', difficulty: 'medium',
    statement: 'Asteroids move in array order; positive values move right and negative values move left. Simulate collisions, removing the smaller asteroid, or both when equal.',
    input: 'asteroids = [5,10,-5]', output: '[5,10]',
    intuition: 'Only a right-moving asteroid already kept on the stack can collide with the current left-moving asteroid.',
    steps: ['Process asteroids left to right.', 'While top is positive and current is negative, compare magnitudes and resolve the collision.', 'Push current only if it survived; return the stack.'],
    time: 'O(N)', space: 'O(N)',
    code: `vector<int> asteroidCollision(vector<int>& a) {
    vector<int> st;
    for (int x : a) {
        bool alive = true;
        while (alive && x < 0 && !st.empty() && st.back() > 0) {
            if (st.back() < -x) st.pop_back();
            else if (st.back() == -x) { st.pop_back(); alive = false; }
            else alive = false;
        }
        if (alive) st.push_back(x);
    }
    return st;
}`,
    url: 'https://leetcode.com/problems/asteroid-collision/',
  }),
  makeProblem({
    id: 'remove-adjacent-duplicates-string', title: 'Remove All Adjacent Duplicates in String', difficulty: 'easy',
    statement: 'Repeatedly remove adjacent equal character pairs from a string until no such pair remains.',
    input: 's = "abbaca"', output: '"ca"',
    intuition: 'The reduced prefix is a stack: a new character cancels the last one exactly when they match.',
    steps: ['Scan characters in order.', 'If the stack top matches, pop it; otherwise push the character.', 'The stack content is the remaining string.'],
    time: 'O(N)', space: 'O(N)',
    code: `string removeDuplicates(string s) {
    string st;
    for (char c : s) {
        if (!st.empty() && st.back() == c) st.pop_back();
        else st.push_back(c);
    }
    return st;
}`,
    url: 'https://leetcode.com/problems/remove-all-adjacent-duplicates-in-string/',
  }),
  makeProblem({
    id: 'decode-string', title: 'Decode String', difficulty: 'medium',
    statement: 'Decode an encoded string of the form k[encoded_string], where the bracketed substring is repeated k times. Encodings may be nested.',
    input: 's = "3[a2[c]]"', output: '"accaccacc"',
    intuition: 'Nested brackets require saving the outer prefix and repetition count while decoding an inner substring.',
    steps: ['Accumulate digits into the repeat count.', 'On [, push the current prefix and count, then start a fresh inner string.', 'On ], repeat the inner string and append it to the saved prefix.'],
    time: 'O(decoded output length)', space: 'O(N + decoded output)',
    code: `string decodeString(string s) {
    stack<int> counts; stack<string> prefixes;
    string cur; int k = 0;
    for (char c : s) {
        if (isdigit(c)) k = k * 10 + (c - '0');
        else if (c == '[') { counts.push(k); prefixes.push(cur); k = 0; cur.clear(); }
        else if (c == ']') {
            string part = cur; cur = prefixes.top(); prefixes.pop();
            int times = counts.top(); counts.pop();
            while (times--) cur += part;
        } else cur += c;
    }
    return cur;
}`,
    url: 'https://leetcode.com/problems/decode-string/',
  }),
  makeProblem({
    id: 'largest-rectangle-histogram', title: 'Largest Rectangle in Histogram', difficulty: 'hard',
    statement: 'Given non-negative bar heights with unit width, find the largest rectangular area contained in the histogram.',
    input: 'heights = [2,1,5,6,2,3]', output: '10',
    intuition: 'For each bar, the widest valid rectangle ends at the nearest strictly shorter bar on either side. A monotonic increasing stack finds these boundaries.',
    steps: ['Scan one extra zero-height sentinel at the end.', 'When the current bar is lower, pop a bar and compute width from the new stack top.', 'Push the current index and keep the maximum area.'],
    time: 'O(N)', space: 'O(N)',
    code: `int largestRectangleArea(vector<int>& h) {
    stack<int> st; long long best = 0; int n = h.size();
    for (int i = 0; i <= n; ++i) {
        int cur = (i == n ? 0 : h[i]);
        while (!st.empty() && h[st.top()] > cur) {
            int height = h[st.top()]; st.pop();
            int left = st.empty() ? -1 : st.top();
            best = max(best, 1LL * height * (i - left - 1));
        }
        st.push(i);
    }
    return (int)best;
}`,
    url: 'https://leetcode.com/problems/largest-rectangle-in-histogram/',
  }),
  makeProblem({
    id: 'maximal-rectangle', title: 'Maximal Rectangle', difficulty: 'hard',
    statement: 'Given a binary matrix, find the largest rectangle containing only 1s.',
    input: 'matrix = [["1","0","1","0","0"],["1","0","1","1","1"],["1","1","1","1","1"],["1","0","0","1","0"]]', output: '6',
    intuition: 'Treat each row as the bottom of a histogram. Heights count consecutive 1s above, and the histogram solution finds the best rectangle ending there.',
    steps: ['Maintain one height per column.', 'For each row, increment heights for 1 and reset heights for 0.', 'Compute largest histogram area and keep the best.'],
    time: 'O(R·C)', space: 'O(C)',
    code: `int maximalRectangle(vector<vector<char>>& matrix) {
    if (matrix.empty()) return 0;
    int cols = matrix[0].size(), best = 0;
    vector<int> h(cols);
    for (auto& row : matrix) {
        for (int c = 0; c < cols; ++c) h[c] = row[c] == '1' ? h[c] + 1 : 0;
        stack<int> st;
        for (int i = 0; i <= cols; ++i) {
            int cur = i == cols ? 0 : h[i];
            while (!st.empty() && h[st.top()] > cur) {
                int height = h[st.top()]; st.pop();
                int left = st.empty() ? -1 : st.top();
                best = max(best, height * (i - left - 1));
            }
            st.push(i);
        }
    }
    return best;
}`,
    url: 'https://leetcode.com/problems/maximal-rectangle/',
  }),
  makeProblem({
    id: 'sum-subarray-minimums', title: 'Sum of Subarray Minimums', difficulty: 'medium',
    statement: 'Return the sum of the minimum value of every non-empty subarray, modulo 1,000,000,007.',
    input: 'arr = [3,1,2,4]', output: '17',
    intuition: 'Count how many subarrays use each arr[i] as their minimum. Previous strictly smaller and next smaller-or-equal boundaries assign ties exactly once.',
    steps: ['Find previous strictly smaller and next smaller-or-equal indices with monotonic stacks.', 'Element i is the minimum in (i-left[i])*(right[i]-i) subarrays.', 'Sum each contribution using 64-bit arithmetic and modulo.'],
    time: 'O(N)', space: 'O(N)',
    code: `int sumSubarrayMins(vector<int>& a) {
    const long long MOD = 1000000007; int n = a.size();
    vector<int> left(n), right(n); stack<int> st;
    for (int i=0;i<n;i++) { while(!st.empty() && a[st.top()]>=a[i]) st.pop(); left[i]=st.empty()?-1:st.top(); st.push(i); }
    while(!st.empty()) st.pop();
    for (int i=n-1;i>=0;i--) { while(!st.empty() && a[st.top()]>a[i]) st.pop(); right[i]=st.empty()?n:st.top(); st.push(i); }
    long long ans=0;
    for (int i=0;i<n;i++) ans=(ans+(long long)a[i]*(i-left[i])*(right[i]-i))%MOD;
    return (int)ans;
}`,
    url: 'https://leetcode.com/problems/sum-of-subarray-minimums/',
  }),
  makeProblem({
    id: 'basic-calculator', title: 'Basic Calculator', difficulty: 'hard',
    statement: 'Evaluate a string expression containing non-negative integers, +, -, parentheses, and spaces. Unary signs are allowed through forms such as -(2+3).',
    input: 's = "1 - (2 - 3)"', output: '2',
    intuition: 'A parenthesized expression can be evaluated independently. Save the accumulated outer result and its sign when entering parentheses, then restore them when closing.',
    steps: ['Read multi-digit numbers and accumulate them into the current result with the current sign.', 'On (, push the outer result and sign; reset local state.', 'On ), finalize the inner result and combine it with the saved outer state.'],
    time: 'O(N)', space: 'O(N)',
    code: `int calculate(string s) {
    stack<int> st; long long result=0, number=0; int sign=1;
    for (int i=0;i<(int)s.size();i++) {
        char c=s[i];
        if (isdigit(c)) number=number*10+(c-'0');
        else if (c=='+' || c=='-') { result+=sign*number; number=0; sign=(c=='+')?1:-1; }
        else if (c=='(') { st.push((int)result); st.push(sign); result=0; sign=1; }
        else if (c==')') { result+=sign*number; number=0; result*=st.top(); st.pop(); result+=st.top(); st.pop(); }
    }
    return (int)(result+sign*number);
}`,
    url: 'https://leetcode.com/problems/basic-calculator/',
  }),
];

const queueProblems: DSATopic[] = [
  makeProblem({
    id: 'queue-using-stack', title: 'Implement Queue using Stacks', difficulty: 'easy',
    statement: 'Implement FIFO queue push, peek, pop, and empty using only stack operations.',
    input: 'push(1), push(2), peek(), pop(), empty()', output: '1, 1, false',
    intuition: 'Two stacks reverse order: moving the inbox to the outbox makes the oldest item the next one to remove. Each item moves at most once in each direction.',
    steps: ['Push new values onto the input stack.', 'For pop/peek, transfer input to output only when output is empty.', 'Read or remove the top of output.'],
    time: 'Amortized O(1) per operation', space: 'O(N)',
    code: `class MyQueue {
    stack<int> in, out;
    void transfer() { if (out.empty()) while (!in.empty()) { out.push(in.top()); in.pop(); } }
public:
    void push(int x) { in.push(x); }
    int pop() { transfer(); int x=out.top(); out.pop(); return x; }
    int peek() { transfer(); return out.top(); }
    bool empty() { return in.empty() && out.empty(); }
};`,
    url: 'https://leetcode.com/problems/implement-queue-using-stacks/',
  }),
  makeProblem({
    id: 'stack-using-queue', title: 'Implement Stack using Queues', difficulty: 'easy',
    statement: 'Implement LIFO stack push, top, pop, and empty using queue operations.',
    input: 'push(1), push(2), top(), pop(), top()', output: '2, 2, 1',
    intuition: 'After enqueueing a value, rotate the old queue contents behind it so the newest item is always at the front.',
    steps: ['Enqueue the new value.', 'Move all previous elements from front to back.', 'The queue front implements stack top and pop.'],
    time: 'Push O(N), other operations O(1)', space: 'O(N)',
    code: `class MyStack {
    queue<int> q;
public:
    void push(int x) { q.push(x); for(int n=q.size()-1;n>0;--n){q.push(q.front());q.pop();} }
    int pop() { int x=q.front(); q.pop(); return x; }
    int top() { return q.front(); }
    bool empty() { return q.empty(); }
};`,
    url: 'https://leetcode.com/problems/implement-stack-using-queues/',
  }),
  makeProblem({
    id: 'design-circular-queue', title: 'Design Circular Queue', difficulty: 'medium',
    statement: 'Implement a fixed-capacity circular queue with enqueue, dequeue, front, rear, isEmpty, and isFull operations.',
    input: 'k=3; enQueue(1), enQueue(2), enQueue(3), enQueue(4), Rear()', output: 'true, true, true, false, 3',
    intuition: 'Modulo arithmetic wraps front and rear indices to the beginning, reusing array slots after dequeue.',
    steps: ['Store k values and track front plus current size.', 'Rear is (front+size-1)%k; the next free slot is (front+size)%k.', 'Update size on successful insertion/removal and reject full/empty operations.'],
    time: 'O(1) per operation', space: 'O(K)',
    code: `class MyCircularQueue {
    vector<int> a; int frontIdx=0, size=0;
public:
    MyCircularQueue(int k):a(k){}
    bool enQueue(int value){if(isFull())return false;a[(frontIdx+size)%a.size()]=value;++size;return true;}
    bool deQueue(){if(isEmpty())return false;frontIdx=(frontIdx+1)%a.size();--size;return true;}
    int Front(){return isEmpty()?-1:a[frontIdx];}
    int Rear(){return isEmpty()?-1:a[(frontIdx+size-1)%a.size()];}
    bool isEmpty(){return size==0;}
    bool isFull(){return size==(int)a.size();}
};`,
    url: 'https://leetcode.com/problems/design-circular-queue/',
  }),
  makeProblem({
    id: 'design-circular-deque', title: 'Design Circular Deque', difficulty: 'medium',
    statement: 'Implement a fixed-capacity double-ended queue supporting insertion and deletion at both ends, plus front/rear and empty/full checks.',
    input: 'k=3; insertLast(1), insertFront(2), getFront(), getRear()', output: 'true, true, 2, 1',
    intuition: 'A circular array stores both ends compactly; decrementing front wraps around using modulo arithmetic.',
    steps: ['Track the front index and size.', 'Insert at front by moving front backward modulo capacity; insert at rear at front+size.', 'For deletion, move the corresponding boundary and decrease size.'],
    time: 'O(1) per operation', space: 'O(K)',
    code: `class MyCircularDeque {
    vector<int> a; int frontIdx=0,size=0;
public:
    MyCircularDeque(int k):a(k){}
    bool insertFront(int v){if(isFull())return false;frontIdx=(frontIdx-1+(int)a.size())%a.size();a[frontIdx]=v;++size;return true;}
    bool insertLast(int v){if(isFull())return false;a[(frontIdx+size)%a.size()]=v;++size;return true;}
    bool deleteFront(){if(isEmpty())return false;frontIdx=(frontIdx+1)%a.size();--size;return true;}
    bool deleteLast(){if(isEmpty())return false;--size;return true;}
    int getFront(){return isEmpty()?-1:a[frontIdx];}
    int getRear(){return isEmpty()?-1:a[(frontIdx+size-1)%a.size()];}
    bool isEmpty(){return size==0;}
    bool isFull(){return size==(int)a.size();}
};`,
    url: 'https://leetcode.com/problems/design-circular-deque/',
  }),
  makeProblem({
    id: 'number-of-recent-calls', title: 'Number of Recent Calls', difficulty: 'easy',
    statement: 'For each ping at time t, report how many pings occurred in the inclusive time interval [t-3000,t].',
    input: 'ping(1), ping(100), ping(3001), ping(3002)', output: '1, 2, 3, 3',
    intuition: 'Ping times arrive in increasing order. A queue contains exactly the candidate times; discard those older than the rolling 3000-unit window.',
    steps: ['Append t to the queue.', 'Remove front timestamps smaller than t-3000.', 'Return the queue size.'],
    time: 'O(1) amortized per ping', space: 'O(number of pings in the window)',
    code: `class RecentCounter {
    queue<int> q;
public:
    int ping(int t) { q.push(t); while(q.front()<t-3000)q.pop(); return q.size(); }
};`,
    url: 'https://leetcode.com/problems/number-of-recent-calls/',
  }),
  makeProblem({
    id: 'dota2-senate', title: 'Dota2 Senate', difficulty: 'medium',
    statement: 'Senators from Radiant and Dire take turns banning one opposing senator. The next round preserves the order. Return the winning party.',
    input: 'senate = "RDD"', output: '"Dire"',
    intuition: 'Store each senator’s next turn in a queue. When two parties meet, the earlier index acts first and is re-enqueued one full round later.',
    steps: ['Put each senator index in its party queue.', 'Compare front indices; smaller index bans the opponent and returns at index+n.', 'The non-empty queue identifies the winner.'],
    time: 'O(N)', space: 'O(N)',
    code: `string predictPartyVictory(string senate) {
    queue<int> r,d; int n=senate.size();
    for(int i=0;i<n;i++)(senate[i]=='R'?r:d).push(i);
    while(!r.empty()&&!d.empty()){
        int ri=r.front();r.pop();int di=d.front();d.pop();
        if(ri<di)r.push(ri+n);else d.push(di+n);
    }
    return r.empty()?"Dire":"Radiant";
}`,
    url: 'https://leetcode.com/problems/dota2-senate/',
  }),
  makeProblem({
    id: 'moving-average-data-stream', title: 'Moving Average from Data Stream', difficulty: 'easy',
    statement: 'Design a class that returns the average of the most recent at most size values each time a new value arrives.',
    input: 'size=3; next(1), next(10), next(3), next(5)', output: '1.0, 5.5, 4.67, 6.0',
    intuition: 'A queue stores only the active window. Maintain a running sum so computing the average does not require rescanning it.',
    steps: ['Push the incoming value and add it to the sum.', 'If the queue exceeds the window size, remove its front from the sum.', 'Return sum divided by the current queue size.'],
    time: 'O(1) per next', space: 'O(size)',
    code: `class MovingAverage {
    int capacity; long long sum=0; queue<int> q;
public:
    MovingAverage(int size):capacity(size){}
    double next(int val){q.push(val);sum+=val;if((int)q.size()>capacity){sum-=q.front();q.pop();}return (double)sum/q.size();}
};`,
    url: 'https://leetcode.com/problems/moving-average-from-data-stream/',
  }),
  makeProblem({
    id: 'sliding-window-maximum', title: 'Sliding Window Maximum', difficulty: 'hard',
    statement: 'Given an array and window size k, return the maximum value for every contiguous window of size k.',
    input: 'nums = [1,3,-1,-3,5,3,6,7], k = 3', output: '[3,3,5,5,6,7]',
    intuition: 'A decreasing deque of indices keeps the maximum at its front and discards indices that are expired or dominated by newer larger values.',
    steps: ['Remove indices outside the current window from the front.', 'Remove smaller-or-equal values from the back.', 'Append current index; once a full window exists, record the front value.'],
    time: 'O(N)', space: 'O(K)',
    code: `vector<int> maxSlidingWindow(vector<int>& a,int k){
    deque<int> dq;vector<int> out;
    for(int i=0;i<(int)a.size();i++){
        while(!dq.empty()&&dq.front()<=i-k)dq.pop_front();
        while(!dq.empty()&&a[dq.back()]<=a[i])dq.pop_back();
        dq.push_back(i);if(i>=k-1)out.push_back(a[dq.front()]);
    }
    return out;
}`,
    url: 'https://leetcode.com/problems/sliding-window-maximum/',
  }),
];

const monotonicProblems: DSATopic[] = [
  makeProblem({
    id: 'trapping-rain-water', title: 'Trapping Rain Water', difficulty: 'hard',
    statement: 'Given non-negative bar heights, compute how much rainwater can be trapped between the bars.',
    input: 'height = [0,1,0,2,1,0,1,3,2,1,2,1]', output: '6',
    intuition: 'When a right wall closes a basin, a decreasing stack provides its bottom and previous left wall; water is bounded by the shorter wall.',
    steps: ['Scan bars left to right and keep indices of decreasing heights.', 'When current is taller than the stack top, pop the basin bottom.', 'If a left wall remains, add bounded height times the distance between walls.'],
    time: 'O(N)', space: 'O(N)',
    code: `int trap(vector<int>& h){
    stack<int> st;long long water=0;
    for(int i=0;i<(int)h.size();i++){
        while(!st.empty()&&h[i]>h[st.top()]){
            int bottom=st.top();st.pop();if(st.empty())break;
            int width=i-st.top()-1;
            int bounded=min(h[i],h[st.top()])-h[bottom];
            water+=1LL*width*bounded;
        }
        st.push(i);
    }
    return (int)water;
}`,
    url: 'https://leetcode.com/problems/trapping-rain-water/',
  }),
  makeProblem({
    id: 'remove-k-digits', title: 'Remove K Digits', difficulty: 'medium',
    statement: 'Given a non-negative number as a string, remove k digits so the resulting number is as small as possible.',
    input: 'num = "1432219", k = 3', output: '"1219"',
    intuition: 'For the smallest number, remove a digit when a smaller digit appears to its right. A monotonic increasing stack makes these local removals optimal.',
    steps: ['Scan digits and pop larger previous digits while removals remain.', 'Push the current digit.', 'Remove any remaining digits from the end, strip leading zeros, and return 0 if empty.'],
    time: 'O(N)', space: 'O(N)',
    code: `string removeKdigits(string num,int k){
    string st;
    for(char c:num){while(k>0&&!st.empty()&&st.back()>c){st.pop_back();--k;}st.push_back(c);}
    while(k-->0&&!st.empty())st.pop_back();
    int i=0;while(i<(int)st.size()&&st[i]=='0')++i;
    string ans=st.substr(i);return ans.empty()?"0":ans;
}`,
    url: 'https://leetcode.com/problems/remove-k-digits/',
  }),
  makeProblem({
    id: 'create-maximum-number', title: 'Create Maximum Number', difficulty: 'hard',
    statement: 'Choose k digits from two arrays while preserving each array’s relative order, then interleave them to form the lexicographically largest possible number.',
    input: 'nums1 = [3,4,6,5], nums2 = [9,1,2,5,8,3], k = 5', output: '[9,8,6,5,3]',
    intuition: 'Try every feasible split of selected digits between arrays. For each, use a monotonic stack to select the best subsequence and greedily merge by taking from the lexicographically larger remaining suffix.',
    steps: ['For each count i selected from nums1, select k-i from nums2 when feasible.', 'Build each maximum subsequence by dropping smaller digits when enough drops remain.', 'Merge by comparing remaining suffixes lexicographically; keep the best candidate.'],
    time: 'O(K·(M+N)^2) with suffix comparisons', space: 'O(K+M+N)',
    code: `class Solution {
    vector<int> pick(vector<int>& a,int k){
        int drop=a.size()-k;vector<int> st;
        for(int x:a){while(drop&&!st.empty()&&st.back()<x){st.pop_back();--drop;}st.push_back(x);}
        st.resize(k);return st;
    }
    bool greaterFrom(vector<int>& a,int i,vector<int>& b,int j){
        while(i<(int)a.size()&&j<(int)b.size()&&a[i]==b[j]){++i;++j;}
        return j==(int)b.size()||(i<(int)a.size()&&a[i]>b[j]);
    }
    vector<int> merge(vector<int> a,vector<int> b){
        vector<int> out;
        while(!a.empty()||!b.empty()){
            if(greaterFrom(a,0,b,0)){out.push_back(a.front());a.erase(a.begin());}
            else{out.push_back(b.front());b.erase(b.begin());}
        }
        return out;
    }
public:
    vector<int> maxNumber(vector<int>& nums1,vector<int>& nums2,int k){
        vector<int> best;int m=nums1.size(),n=nums2.size();
        for(int take=max(0,k-n);take<=min(k,m);take++){
            auto a=pick(nums1,take),b=pick(nums2,k-take),cand=merge(a,b);
            if(greaterFrom(cand,0,best,0))best=cand;
        }
        return best;
    }
};`,
    url: 'https://leetcode.com/problems/create-maximum-number/',
  }),
];

export const stacksQueuesSection: DSASection = {
  id: 'stacks-queues',
  slug: 'stacks-queues',
  title: 'Stacks, Queues and Monotonic Structures',
  description: 'Learn stack and queue behavior, expression processing, monotonic boundaries, and deque-based windows through core interview problems.',
  icon: '⟂',
  color: 'from-slate-500 to-gray-600',
  subsections: [
    {
      id: 'sq-learning',
      title: 'Stack and Queue Foundations',
      topics: [
        {
          id: 'stack-array',
          slug: 'stack-array',
          title: 'Stack: LIFO and C++ STL',
          type: 'lesson',
          difficulty: 'easy',
          introduction: 'A stack is a collection where the last item inserted is the first one removed (LIFO). It models nested work and recent history.',
          theory: 'Push adds to the top, pop removes the top, and top/peek reads it without removal. Each operation is O(1) with std::stack. Use a vector when you need iteration; use a stack when only the newest unfinished item matters. Common uses include bracket matching, undo operations, expression evaluation, DFS, and monotonic boundaries.',
          codeExamples: [{
            title: 'Basic stack operations',
            language: 'cpp',
            code: `stack<int> st;
st.push(10);                 // top is now 10
st.push(20);                 // newest item is on top
int value = st.top();        // 20; does not remove it
st.pop();                    // removes 20
bool isEmpty = st.empty();   // false`,
            explanation: 'std::stack intentionally exposes only top-oriented operations, preventing accidental access to elements out of order.',
          }],
          commonMistakes: ['Calling top() or pop() on an empty stack.', 'Expecting stack to support indexing or iteration.', 'Popping the right operand before the left operand in postfix evaluation.'],
          revisionNotes: ['LIFO: last in, first out.', 'Use top() to inspect; pop() removes and returns nothing.', 'Check empty() before top() or pop().'],
          keyTakeaways: ['Use a stack when the most recently added unresolved item must be handled first.'],
        },
        {
          id: 'queue-array',
          slug: 'queue-array',
          title: 'Queue and Deque: FIFO, Circular Buffers, C++ STL',
          type: 'lesson',
          difficulty: 'easy',
          introduction: 'A queue removes items in arrival order (FIFO). A deque supports insertion and removal at both its front and back.',
          theory: 'std::queue provides push, front, back, pop, and empty; pop removes the front but returns no value. std::deque supports push_front/pop_front and push_back/pop_back. A circular array reuses storage by advancing indices modulo capacity, avoiding shifts. Queues are used for scheduling and BFS; deques support both-ended workloads and monotonic sliding windows.',
          codeExamples: [{
            title: 'Queue and deque operations',
            language: 'cpp',
            code: `queue<int> q;
q.push(4); q.push(9);
int first = q.front();       // 4
q.pop();                     // removes 4

deque<int> d;
d.push_back(2);
d.push_front(1);
d.pop_back();               // removes 2`,
            explanation: 'Queue exposes one insertion end and the opposite removal end. Deque exposes both ends.',
          }],
          commonMistakes: ['Using queue::pop() as if it returns the removed element.', 'Forgetting to wrap circular-array indices with modulo.', 'Removing elements while a queue is empty.'],
          revisionNotes: ['Queue = FIFO; deque = add/remove at both ends.', 'A circular buffer wraps indexes to reuse array slots.', 'Check empty() before reading front() or back().'],
          keyTakeaways: ['Choose queue for arrival order and deque when both ends are meaningful.'],
        },
        {
          id: 'stack-ll',
          slug: 'stack-ll',
          title: 'Implementing a Stack with a Linked List',
          type: 'lesson',
          difficulty: 'easy',
          introduction: 'A singly linked list can implement a stack by treating its head as the top.',
          theory: 'Push inserts a node at the head; pop removes the head. Both are O(1), and the structure grows dynamically. The trade-off is one pointer of extra memory per node and explicit memory management in a hand-written implementation.',
          codeExamples: [{ title: 'Stack node and push', language: 'cpp', code: `struct Node { int value; Node* next; };\nNode* topNode = nullptr;\nvoid push(int x) { topNode = new Node{x, topNode}; }`, explanation: 'The new node points to the previous top, then becomes the new top.' }],
          keyTakeaways: ['A linked-list stack pushes and pops at the head in O(1).'],
        },
        {
          id: 'queue-ll',
          slug: 'queue-ll',
          title: 'Implementing a Queue with a Linked List',
          type: 'lesson',
          difficulty: 'easy',
          introduction: 'A linked-list queue keeps pointers to both its front and rear so enqueue and dequeue are both constant time.',
          theory: 'Enqueue appends after rear; dequeue removes front. When the final node is removed, both front and rear must become null. A dummy node can simplify edge cases, but adds an always-present sentinel.',
          codeExamples: [{ title: 'Queue pointer updates', language: 'cpp', code: `// enqueue: tail->next = node; tail = node\n// dequeue: old = head; head = head->next\n// if head becomes null, tail must also become null`, explanation: 'Keeping both ends avoids traversing the list during enqueue.' }],
          keyTakeaways: ['Reset tail when removing the final queue node.'],
        },
        {
          id: 'infix-to-postfix',
          slug: 'infix-to-postfix',
          title: 'Infix to Postfix: Operator-Stack Theory',
          type: 'lesson',
          difficulty: 'medium',
          introduction: 'Infix notation places operators between operands (a+b); postfix places each operator after its operands (ab+).',
          theory: 'The shunting-yard pattern sends operands directly to output and stores operators until precedence and parentheses determine their order. Parentheses delimit a subexpression; exponentiation is usually right-associative, so equal precedence must not always be popped. This same precedence idea appears in parsers and calculators.',
          codeExamples: [{ title: 'Precedence-guided conversion', language: 'cpp', code: `// a + b * c  ->  a b c * +\n// Scan tokens left-to-right; output operands.\n// Before pushing an operator, pop operators of higher\n// precedence (and equal precedence if left-associative).`, explanation: 'Multiplication binds more tightly than addition, so it appears before + in postfix.' }],
          keyTakeaways: ['Operator stacks preserve precedence and grouping without needing parentheses in the output.'],
        },
        ...stackProblems,
      ],
    },
    {
      id: 'sq-monotonic-stack',
      title: 'Monotonic Stack Patterns',
      topics: [
        {
          id: 'monotonic-stack',
          slug: 'monotonic-stack',
          title: 'Monotonic Stacks: Next Greater, Boundaries, Contributions',
          type: 'lesson',
          difficulty: 'medium',
          introduction: 'A monotonic stack keeps values or indices in sorted order. When a new value breaks that order, popped entries have just found their nearest greater or smaller boundary.',
          theory: 'A decreasing stack of indices solves next-greater queries; an increasing stack finds next-smaller boundaries. Each index is pushed once and popped at most once, making a nested-looking scan O(N). For contribution problems, compute how many choices extend left and right while an element remains the minimum/maximum. Be explicit about strict versus non-strict comparisons: this decides which equal value owns a tied range.',
          codeExamples: [{ title: 'Next greater element scan', language: 'cpp', code: `for (int i = 0; i < n; ++i) {\n    while (!st.empty() && a[st.top()] < a[i]) {\n        answer[st.top()] = a[i];\n        st.pop();\n    }\n    st.push(i);\n}`, explanation: 'When a[i] pops an index, it is the first greater value encountered to that index’s right.' }],
          commonMistakes: ['Using values instead of indices when distances or widths are needed.', 'Getting duplicate ownership wrong by using identical strictness on both boundaries.', 'Assuming the stack must be popped only once per input item; one item can resolve many earlier entries.'],
          revisionNotes: ['Choose increasing/decreasing order from the boundary being sought.', 'Store indices for distances and widths.', 'Every element enters and leaves at most once: O(N).'],
          keyTakeaways: ['A monotonic stack is an efficient record of unresolved nearest-boundary questions.'],
        },
        ...monotonicProblems,
      ],
    },
    {
      id: 'sq-queue-deque',
      title: 'Queue and Deque Problems',
      topics: queueProblems,
    },
  ],
};
