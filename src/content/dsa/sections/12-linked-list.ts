import type { DSASection } from '@/types/dsa';

export const linkedListSection: DSASection = {
  id: 'linked-list',
  slug: 'linked-list',
  title: 'Learn LinkedList',
  description: 'From basic node operations to advanced techniques — tortoise-hare, reversal, cycle detection, merging, and flattening.',
  icon: '↔',
  color: 'from-rose-500 to-pink-600',
  subsections: [
    {
      id: 'learn-1d-ll',
      title: 'Learn 1D Linked List',
      topics: [
        {
          id: 'll-intro',
          slug: 'll-intro',
          title: 'Introduction to Linked Lists',
          type: 'lesson',
          difficulty: 'easy',
          introduction: 'A linked list is a linear data structure where elements (nodes) are stored in separate memory locations, each holding data and a pointer to the next node. Unlike arrays, linked lists allow O(1) insertion and deletion at known positions without shifting elements.',
          theory: `A singly linked list node has two fields: data and next pointer.

Head pointer: points to the first node.
Tail: last node with next = nullptr.

Advantages over arrays:
- Dynamic size — no fixed allocation
- O(1) insert/delete at head
- No memory waste from pre-allocation

Disadvantages:
- O(N) access (no random access)
- Extra memory for pointer storage
- Poor cache locality

Types:
1. Singly Linked List — next pointer only
2. Doubly Linked List — prev and next pointers
3. Circular Linked List — tail points to head`,
          codeExamples: [
            {
              title: 'Linked List Node Definition and Basic Operations',
              language: 'cpp',
              code: `struct ListNode {
    int val;
    ListNode* next;
    ListNode(int v) : val(v), next(nullptr) {}
};

// Create list from vector
ListNode* createList(vector<int>& arr) {
    if (arr.empty()) return nullptr;
    ListNode* head = new ListNode(arr[0]);
    ListNode* curr = head;
    for (int i = 1; i < arr.size(); i++) {
        curr->next = new ListNode(arr[i]);
        curr = curr->next;
    }
    return head;
}

// Print list
void printList(ListNode* head) {
    while (head) {
        cout << head->val;
        if (head->next) cout << " -> ";
        head = head->next;
    }
    cout << endl;
}`,
              explanation: 'Standard node definition and helper functions used throughout all LL problems.',
            },
          ],
          keyTakeaways: [
            'Linked lists excel at frequent insertions/deletions at the front.',
            'Always handle the nullptr (empty list) case.',
            'Traversal is O(N) — there is no random access.',
          ],
          revisionNotes: ['Node = data + next pointer', 'Head = first node, next of last = nullptr', 'O(1) insert at head, O(N) access by index'],
        }
      ],
    },
    {
      id: 'learn-dll',
      title: 'Learn Doubly Linked List',
      topics: [
        {
          id: 'dll-intro',
          slug: 'dll-intro',
          title: 'Introduction to Doubly Linked List',
          type: 'lesson',
          difficulty: 'easy',
          introduction: 'A doubly linked list (DLL) has nodes with both a next pointer and a prev pointer, allowing bidirectional traversal.',
          theory: `DLL Node: val, prev, next.

Advantages over SLL:
- Bidirectional traversal
- O(1) deletion given a pointer (no need to track previous)
- Easier to implement certain algorithms (e.g., LRU cache)

Disadvantages:
- Extra space for prev pointer
- More complex insertion/deletion logic (must maintain both pointers)

Operations:
- Insert at head: set new->next=head, head->prev=new, update head
- Delete head: head=head->next, head->prev=null`,
          codeExamples: [
            {
              title: 'DLL Node Definition',
              language: 'cpp',
              code: `struct DLLNode {
    int val;
    DLLNode* prev;
    DLLNode* next;
    DLLNode(int v) : val(v), prev(nullptr), next(nullptr) {}
};`,
            },
          ],
          keyTakeaways: ['DLL allows O(1) deletion with only a node pointer.', 'Both prev and next must be updated on every insertion/deletion.', 'DLL is the backbone of LRU/LFU cache implementations.'],
          revisionNotes: ['Node has prev and next pointers', 'Head->prev = nullptr, Tail->next = nullptr', 'Both pointers must be updated on modification'],
        }
      ],
    },
    {
      id: 'medium-ll',
      title: 'Medium Problems of LL',
      topics: [
        {
          id: 'll-middle',
          slug: 'll-middle',
          title: 'Middle of Linked List (Tortoise and Hare)',
          type: 'problem',
          difficulty: 'easy',
          pattern: 'Fast & Slow Pointers',
          conceptsRequired: ['linked list', 'two pointers'],
          leetcodeUrl: 'https://leetcode.com/problems/middle-of-the-linked-list/',
          approaches: [
            {
              name: 'Floyd Tortoise and Hare',
              intuition: 'Move slow by 1 and fast by 2. When fast reaches the end, slow is at the middle.',
              steps: ['slow = head, fast = head.', 'While fast && fast->next: slow=slow->next, fast=fast->next->next.', 'Return slow.'],
              complexity: { time: 'O(N)', space: 'O(1)' },
              code: `ListNode* middleNode(ListNode* head) {
    ListNode* slow = head, *fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
    }
    return slow;
}`,
            },
          ],
          hints: ['Slow pointer moves 1 step, fast pointer moves 2 steps.', 'When fast reaches null or last node, slow is at the middle.', 'For even-length lists, this gives the second middle node.'],
          solution: `ListNode* middleNode(ListNode* h){ListNode* s=h,*f=h;while(f&&f->next){s=s->next;f=f->next->next;}return s;}`,

          problemStatement: "Return the middle node of a singly linked list; if there are two middle nodes, return the second one.",
          examples: [{ input: "head = [1,2,3,4,5]", output: "node with value 3" }]
        },
        {
          id: 'll-reverse-iterative',
          slug: 'll-reverse-iterative',
          title: 'Reverse Linked List (Iterative)',
          type: 'problem',
          difficulty: 'easy',
          pattern: 'Three Pointers',
          conceptsRequired: ['linked list', 'pointers'],
          leetcodeUrl: 'https://leetcode.com/problems/reverse-linked-list/',
          approaches: [
            {
              name: 'Three-Pointer Iterative Reversal',
              intuition: 'Maintain prev, curr, and next. For each node, reverse the link (curr->next = prev), then advance all pointers.',
              steps: ['prev = null, curr = head.', 'While curr: next = curr->next. curr->next = prev. prev = curr. curr = next.', 'Return prev (new head).'],
              complexity: { time: 'O(N)', space: 'O(1)' },
              code: `ListNode* reverseList(ListNode* head) {
    ListNode* prev = nullptr, *curr = head;
    while (curr) {
        ListNode* next = curr->next;
        curr->next = prev;
        prev = curr;
        curr = next;
    }
    return prev;
}`,
            },
          ],
          hints: ['Save next before overwriting it.', 'Redirect current node backward (curr->next = prev).', 'Advance all three pointers before moving to next iteration.'],
          solution: `ListNode* reverseList(ListNode* h){ListNode* p=nullptr,*c=h;while(c){auto n=c->next;c->next=p;p=c;c=n;}return p;}`,

          problemStatement: "Reverse a singly linked list and return the new head.",
          examples: [{ input: "head = [1,2,3,4,5]", output: "[5,4,3,2,1]" }]
        },
        {
          id: 'll-reverse-recursive',
          slug: 'll-reverse-recursive',
          title: 'Reverse Linked List (Recursive)',
          type: 'problem',
          difficulty: 'medium',
          pattern: 'Recursion',
          conceptsRequired: ['linked list', 'recursion'],
          leetcodeUrl: 'https://leetcode.com/problems/reverse-linked-list/',
          approaches: [
            {
              name: 'Recursive Tail-Fix',
              intuition: 'Recurse to the end of the list. On returning, fix each link: make head->next->next point back to head, nullify head->next.',
              steps: ['Base: if head or head->next is null, return head.', 'newHead = reverseList(head->next).', 'head->next->next = head. head->next = nullptr.', 'Return newHead.'],
              complexity: { time: 'O(N)', space: 'O(N) recursion stack' },
              code: `ListNode* reverseList(ListNode* head) {
    if (!head || !head->next) return head;
    ListNode* newHead = reverseList(head->next);
    head->next->next = head;
    head->next = nullptr;
    return newHead;
}`,
            },
          ],
          hints: ['Recurse all the way to the last node first.', 'On the way back, fix each link to point backward.', 'Nullify head->next to avoid cycles.'],
          solution: `ListNode* reverseList(ListNode* h){if(!h||!h->next)return h;auto nh=reverseList(h->next);h->next->next=h;h->next=nullptr;return nh;}`,

          problemStatement: "Reverse a singly linked list using recursion and return the new head.",
          examples: [{ input: "head = [1,2,3]", output: "[3,2,1]" }]
        },
        {
          id: 'll-detect-cycle',
          slug: 'll-detect-cycle',
          title: 'Detect Cycle in Linked List',
          type: 'problem',
          difficulty: 'easy',
          pattern: 'Fast & Slow Pointers',
          conceptsRequired: ['linked list', 'two pointers'],
          leetcodeUrl: 'https://leetcode.com/problems/linked-list-cycle/',
          approaches: [
            {
              name: "Floyd's Cycle Detection",
              intuition: 'If a cycle exists, fast and slow will eventually meet inside the cycle. If no cycle, fast reaches null first.',
              steps: ['slow = head, fast = head.', 'While fast && fast->next: slow=slow->next, fast=fast->next->next. If slow==fast: return true.', 'Return false.'],
              complexity: { time: 'O(N)', space: 'O(1)' },
              code: `bool hasCycle(ListNode* head) {
    ListNode* slow = head, *fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) return true;
    }
    return false;
}`,
            },
          ],
          hints: ['Slow moves 1 step, fast moves 2. In a cycle they must meet.', 'If fast reaches null, there is no cycle.', 'Mathematical proof: when they meet, the distance from head to cycle start equals the distance from meeting point to cycle start.'],
          solution: `bool hasCycle(ListNode* h){ListNode* s=h,*f=h;while(f&&f->next){s=s->next;f=f->next->next;if(s==f)return true;}return false;}`,

          problemStatement: "Determine whether a singly linked list contains a cycle.",
          examples: [{ input: "head = [3,2,0,-4], tail connects to index 1", output: "true" }]
        },
        {
          id: 'll-cycle-start',
          slug: 'll-cycle-start',
          title: 'Find Start of Cycle in Linked List',
          type: 'problem',
          difficulty: 'medium',
          pattern: 'Fast & Slow Pointers',
          conceptsRequired: ['linked list', 'two pointers', 'math'],
          leetcodeUrl: 'https://leetcode.com/problems/linked-list-cycle-ii/',
          approaches: [
            {
              name: "Floyd's Algorithm - Phase 2",
              intuition: 'After slow and fast meet inside the cycle, reset one pointer to head. Move both one step at a time — they meet at the cycle start. Proof: distance from head to cycle_start == distance from meeting_point to cycle_start.',
              steps: ['Phase 1: detect meeting point using slow/fast.', 'Phase 2: reset one pointer to head. Move both 1 step until they meet. Meeting point = cycle start.'],
              complexity: { time: 'O(N)', space: 'O(1)' },
              code: `ListNode* detectCycle(ListNode* head) {
    ListNode* slow = head, *fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) {
            slow = head;
            while (slow != fast) { slow = slow->next; fast = fast->next; }
            return slow;
        }
    }
    return nullptr;
}`,
            },
          ],
          hints: ['First find the meeting point (phase 1 of Floyd).', 'Then reset one pointer to head and move both at speed 1.', 'They will meet exactly at the cycle start.'],
          solution: `ListNode* detectCycle(ListNode* h){ListNode* s=h,*f=h;while(f&&f->next){s=s->next;f=f->next->next;if(s==f){s=h;while(s!=f){s=s->next;f=f->next;}return s;}}return nullptr;}`,

          problemStatement: "Return the node where a linked-list cycle begins, or null if there is no cycle.",
          examples: [{ input: "head = [3,2,0,-4], tail connects to index 1", output: "node at index 1" }]
        },
        {
          id: 'll-palindrome',
          slug: 'll-palindrome',
          title: 'Check Palindrome Linked List',
          type: 'problem',
          difficulty: 'medium',
          pattern: 'Fast & Slow + Reversal',
          conceptsRequired: ['linked list', 'two pointers', 'reversal'],
          leetcodeUrl: 'https://leetcode.com/problems/palindrome-linked-list/',
          approaches: [
            {
              name: 'Find Middle, Reverse Second Half, Compare',
              intuition: 'Find the middle of the list using slow/fast. Reverse the second half. Compare the two halves node by node.',
              steps: ['Find middle with slow/fast.', 'Reverse from slow (second half).', 'Compare head... with reversed second half.', 'Return true if all match.'],
              complexity: { time: 'O(N)', space: 'O(1)' },
              code: `bool isPalindrome(ListNode* head) {
    ListNode* slow = head, *fast = head;
    while (fast && fast->next) { slow = slow->next; fast = fast->next->next; }
    // Reverse second half
    ListNode* prev = nullptr, *curr = slow;
    while (curr) { auto next = curr->next; curr->next = prev; prev = curr; curr = next; }
    // Compare
    ListNode* left = head, *right = prev;
    while (right) {
        if (left->val != right->val) return false;
        left = left->next; right = right->next;
    }
    return true;
}`,
            },
          ],
          hints: ['Find the middle, then reverse the second half in-place.', 'Compare the original first half with the reversed second half.', 'The second half may be shorter for odd-length lists — compare until right is null.'],
          solution: `bool isPalindrome(ListNode* h){ListNode* s=h,*f=h;while(f&&f->next){s=s->next;f=f->next->next;}ListNode* p=nullptr,*c=s;while(c){auto n=c->next;c->next=p;p=c;c=n;}ListNode* l=h,*r=p;while(r){if(l->val!=r->val)return false;l=l->next;r=r->next;}return true;}`,

          problemStatement: "Determine whether a singly linked list reads the same forward and backward.",
          examples: [{ input: "head = [1,2,2,1]", output: "true" }]
        },
        {
          id: 'll-segregate-odd-even',
          slug: 'll-segregate-odd-even',
          title: 'Odd Even Linked List',
          type: 'problem',
          difficulty: 'medium',
          pattern: 'Two Pointer Partitioning',
          conceptsRequired: ['linked list', 'pointers'],
          leetcodeUrl: 'https://leetcode.com/problems/odd-even-linked-list/',
          approaches: [
            {
              name: 'Separate into Two Lists, Connect',
              intuition: 'Maintain two separate chains: one for odd-indexed nodes and one for even-indexed nodes. Connect odd chain end to even chain start.',
              steps: ['odd=head, even=head->next, evenHead=even.', 'While even && even->next: odd->next=even->next; odd=odd->next; even->next=odd->next; even=even->next.', 'odd->next=evenHead.'],
              complexity: { time: 'O(N)', space: 'O(1)' },
              code: `ListNode* oddEvenList(ListNode* head) {
    if (!head || !head->next) return head;
    ListNode* odd = head, *even = head->next, *evenHead = even;
    while (even && even->next) {
        odd->next = even->next;
        odd = odd->next;
        even->next = odd->next;
        even = even->next;
    }
    odd->next = evenHead;
    return head;
}`,
            },
          ],
          hints: ['Maintain two pointers for odd and even chains.', 'Connect each odd node to the next odd, each even to the next even.', 'Connect the tail of the odd chain to the head of the even chain.'],
          solution: `ListNode* oddEvenList(ListNode* h){if(!h||!h->next)return h;ListNode* o=h,*e=h->next,*eh=e;while(e&&e->next){o->next=e->next;o=o->next;e->next=o->next;e=e->next;}o->next=eh;return h;}`,

          problemStatement: "Group nodes at odd indices followed by nodes at even indices, preserving relative order within each group.",
          examples: [{ input: "head = [1,2,3,4,5]", output: "[1,3,5,2,4]" }]
        },
        {
          id: 'll-remove-nth-back',
          slug: 'll-remove-nth-back',
          title: 'Remove Nth Node from End of List',
          type: 'problem',
          difficulty: 'medium',
          pattern: 'Fast & Slow Pointers',
          conceptsRequired: ['linked list', 'two pointers'],
          leetcodeUrl: 'https://leetcode.com/problems/remove-nth-node-from-end-of-list/',
          approaches: [
            {
              name: 'Two Pointers with N Gap',
              intuition: 'Advance fast pointer n+1 steps ahead. Then advance both slow and fast together until fast is null. Slow is now just before the node to delete.',
              steps: ['Use dummy node before head.', 'fast = dummy. Advance fast n+1 times.', 'Advance slow and fast together until fast is null.', 'slow->next = slow->next->next.'],
              complexity: { time: 'O(N)', space: 'O(1)' },
              code: `ListNode* removeNthFromEnd(ListNode* head, int n) {
    ListNode dummy(0);
    dummy.next = head;
    ListNode* slow = &dummy, *fast = &dummy;
    for (int i = 0; i <= n; i++) fast = fast->next;
    while (fast) { slow = slow->next; fast = fast->next; }
    ListNode* del = slow->next;
    slow->next = slow->next->next;
    delete del;
    return dummy.next;
}`,
            },
          ],
          hints: ['Use a dummy node to simplify edge cases (removing the head).', 'Advance fast n+1 steps (not n) so slow stops just before the target.', 'When fast is null, slow->next is the node to remove.'],
          solution: `ListNode* removeNthFromEnd(ListNode* h,int n){ListNode d(0);d.next=h;auto s=&d,f=&d;for(int i=0;i<=n;i++)f=f->next;while(f){s=s->next;f=f->next;}auto t=s->next;s->next=s->next->next;delete t;return d.next;}`,

          problemStatement: "Remove the nth node from the end of a singly linked list and return the head.",
          examples: [{ input: "head = [1,2,3,4,5], n = 2", output: "[1,2,3,5]" }]
        },
        {
          id: 'll-sort',
          slug: 'll-sort',
          title: 'Sort Linked List (Merge Sort)',
          type: 'problem',
          difficulty: 'medium',
          pattern: 'Merge Sort',
          conceptsRequired: ['linked list', 'divide and conquer', 'merge sort'],
          leetcodeUrl: 'https://leetcode.com/problems/sort-list/',
          approaches: [
            {
              name: 'Merge Sort on Linked List',
              intuition: 'Find the middle, split into two halves, recursively sort each, then merge the two sorted halves.',
              steps: ['Base case: 0 or 1 node.', 'Find middle, split list at middle.', 'Recursively sort left and right.', 'Merge sorted halves.'],
              complexity: { time: 'O(N log N)', space: 'O(log N) stack' },
              code: `ListNode* merge(ListNode* l1, ListNode* l2) {
    ListNode dummy(0); ListNode* cur = &dummy;
    while (l1 && l2) {
        if (l1->val <= l2->val) { cur->next = l1; l1 = l1->next; }
        else { cur->next = l2; l2 = l2->next; }
        cur = cur->next;
    }
    cur->next = l1 ? l1 : l2;
    return dummy.next;
}

ListNode* sortList(ListNode* head) {
    if (!head || !head->next) return head;
    ListNode* slow = head, *fast = head->next;
    while (fast && fast->next) { slow = slow->next; fast = fast->next->next; }
    ListNode* mid = slow->next;
    slow->next = nullptr;
    return merge(sortList(head), sortList(mid));
}`,
            },
          ],
          hints: ['Split using slow/fast (fast starts at head->next to get correct split for even length).', 'Merge is the standard merge of two sorted lists.', 'This achieves O(N log N) time with O(log N) space for recursion.'],
          solution: `ListNode* sortList(ListNode* h){if(!h||!h->next)return h;ListNode* s=h,*f=h->next;while(f&&f->next){s=s->next;f=f->next->next;}auto m=s->next;s->next=nullptr;auto merge=[](auto& self,ListNode* a,ListNode* b)->ListNode*{ListNode d(0);auto c=&d;while(a&&b){if(a->val<=b->val){c->next=a;a=a->next;}else{c->next=b;b=b->next;}c=c->next;}c->next=a?a:b;return d.next;};return merge(merge,sortList(h),sortList(m));}`,

          problemStatement: "Sort a singly linked list in O(N log N) time.",
          examples: [{ input: "head = [4,2,1,3]", output: "[1,2,3,4]" }]
        },
        {
          id: 'll-intersection',
          slug: 'll-intersection',
          title: 'Intersection Point of Two Linked Lists',
          type: 'problem',
          difficulty: 'easy',
          pattern: 'Two Pointers',
          conceptsRequired: ['linked list', 'two pointers'],
          leetcodeUrl: 'https://leetcode.com/problems/intersection-of-two-linked-lists/',
          approaches: [
            {
              name: 'Two Pointers with Cross-Swap',
              intuition: 'Pointer a traverses list A then B; pointer b traverses B then A. They meet at the intersection after traveling the same total distance.',
              steps: ['a = headA, b = headB.', 'While a != b: a = a ? a->next : headB. b = b ? b->next : headA.', 'Return a.'],
              complexity: { time: 'O(M+N)', space: 'O(1)' },
              code: `ListNode* getIntersectionNode(ListNode* headA, ListNode* headB) {
    ListNode* a = headA, *b = headB;
    while (a != b) {
        a = a ? a->next : headB;
        b = b ? b->next : headA;
    }
    return a;
}`,
            },
          ],
          hints: ['Both pointers travel M+N total distance before meeting at the intersection (or both reach null simultaneously).', 'When a pointer reaches null, redirect it to the other list head.', 'They meet at the intersection or both become null if no intersection.'],
          solution: `ListNode* getIntersectionNode(ListNode* a,ListNode* b){auto p=a,q=b;while(p!=q){p=p?p->next:b;q=q?q->next:a;}return p;}`,

          problemStatement: "Return the first shared node by reference in two singly linked lists, or null if they do not intersect.",
          examples: [{ input: "A = [4,1,8,4,5], B = [5,6,1,8,4,5]", output: "shared node with value 8" }]
        },
        {
          id: 'll-add-two-numbers',
          slug: 'll-add-two-numbers',
          title: 'Add Two Numbers (as Linked Lists)',
          type: 'problem',
          difficulty: 'medium',
          pattern: 'Simulation / Carry Propagation',
          conceptsRequired: ['linked list', 'math'],
          leetcodeUrl: 'https://leetcode.com/problems/add-two-numbers/',
          approaches: [
            {
              name: 'Simultaneous Traversal with Carry',
              intuition: 'Both lists store digits in reverse order. Traverse simultaneously, summing digits and propagating carry. Create result nodes.',
              steps: ['carry = 0, dummy head.', 'While l1 || l2 || carry: sum = carry + (l1?l1->val:0) + (l2?l2->val:0). Create node with sum%10. carry = sum/10.', 'Return dummy->next.'],
              complexity: { time: 'O(max(M,N))', space: 'O(max(M,N))' },
              code: `ListNode* addTwoNumbers(ListNode* l1, ListNode* l2) {
    ListNode dummy(0);
    ListNode* cur = &dummy;
    int carry = 0;
    while (l1 || l2 || carry) {
        int sum = carry;
        if (l1) { sum += l1->val; l1 = l1->next; }
        if (l2) { sum += l2->val; l2 = l2->next; }
        cur->next = new ListNode(sum % 10);
        cur = cur->next;
        carry = sum / 10;
    }
    return dummy.next;
}`,
            },
          ],
          hints: ['Lists are already in reverse order — process from head (least significant digit).', 'Sum both current digits plus carry. New digit = sum%10, new carry = sum/10.', 'Continue while either list has remaining nodes or carry is non-zero.'],
          solution: `ListNode* addTwoNumbers(ListNode* l1,ListNode* l2){ListNode d(0);auto c=&d;int carry=0;while(l1||l2||carry){int s=carry;if(l1){s+=l1->val;l1=l1->next;}if(l2){s+=l2->val;l2=l2->next;}c->next=new ListNode(s%10);c=c->next;carry=s/10;}return d.next;}`,

          problemStatement: "Two linked lists store non-negative integers in reverse digit order. Add them and return the sum in the same representation.",
          examples: [{ input: "l1 = [2,4,3], l2 = [5,6,4]", output: "[7,0,8]" }]
        },
        {
          "id": "ll-merge-two-sorted",
          "slug": "ll-merge-two-sorted",
          "title": "Merge Two Sorted Lists",
          "type": "problem",
          "difficulty": "easy",
          "pattern": "Linked List",
          "conceptsRequired": [
            "linked list",
            "pointers"
          ],
          "problemStatement": "Given the heads of two sorted singly linked lists, merge them into one sorted list by reusing the existing nodes. Return the merged head.",
          "examples": [
            {
              "input": "list1 = [1,2,4], list2 = [1,3,4]",
              "output": "[1,1,2,3,4]"
            }
          ],
          "leetcodeUrl": "https://leetcode.com/problems/merge-two-sorted-lists/",
          "approaches": [
            {
              "name": "Pointer manipulation",
              "intuition": "At each step the smallest remaining value must be one of the two current heads. A dummy node gives a stable place to attach the result.",
              "steps": [
                "Create a dummy head and a tail pointer.",
                "Attach the smaller current node and advance that input.",
                "Attach the remaining suffix and return dummy.next."
              ],
              "complexity": {
                "time": "O(M+N)",
                "space": "O(1)"
              },
              "code": "ListNode* mergeTwoLists(ListNode* a,ListNode* b){ListNode d(0),*t=&d;while(a&&b){if(a->val<=b->val){t->next=a;a=a->next;}else{t->next=b;b=b->next;}t=t->next;}t->next=a?a:b;return d.next;}"
            }
          ],
          "hints": [
            "Create a dummy head and a tail pointer.",
            "Attach the smaller current node and advance that input.",
            "Attach the remaining suffix and return dummy.next."
          ],
          "solution": "ListNode* mergeTwoLists(ListNode* a,ListNode* b){ListNode d(0),*t=&d;while(a&&b){if(a->val<=b->val){t->next=a;a=a->next;}else{t->next=b;b=b->next;}t=t->next;}t->next=a?a:b;return d.next;}",
          "keyTakeaways": [
            "At each step the smallest remaining value must be one of the two current heads. A dummy node gives a stable place to attach the result."
          ]
        },
        {
          "id": "ll-remove-duplicates",
          "slug": "ll-remove-duplicates",
          "title": "Remove Duplicates from Sorted List",
          "type": "problem",
          "difficulty": "easy",
          "pattern": "Linked List",
          "conceptsRequired": [
            "linked list",
            "pointers"
          ],
          "problemStatement": "Given the head of a sorted list, remove repeated values so that each value appears once, and return the head.",
          "examples": [
            {
              "input": "head = [1,1,2,3,3]",
              "output": "[1,2,3]"
            }
          ],
          "leetcodeUrl": "https://leetcode.com/problems/remove-duplicates-from-sorted-list/",
          "approaches": [
            {
              "name": "Pointer manipulation",
              "intuition": "Sorted duplicates are adjacent, so compare each node with its successor and bypass equal nodes in place.",
              "steps": [
                "Walk while curr and curr->next exist.",
                "If their values match, link curr to curr->next->next.",
                "Otherwise advance curr."
              ],
              "complexity": {
                "time": "O(N)",
                "space": "O(1)"
              },
              "code": "ListNode* deleteDuplicates(ListNode* head){for(ListNode* c=head;c&&c->next;){if(c->val==c->next->val)c->next=c->next->next;else c=c->next;}return head;}"
            }
          ],
          "hints": [
            "Walk while curr and curr->next exist.",
            "If their values match, link curr to curr->next->next.",
            "Otherwise advance curr."
          ],
          "solution": "ListNode* deleteDuplicates(ListNode* head){for(ListNode* c=head;c&&c->next;){if(c->val==c->next->val)c->next=c->next->next;else c=c->next;}return head;}",
          "keyTakeaways": [
            "Sorted duplicates are adjacent, so compare each node with its successor and bypass equal nodes in place."
          ]
        },
        {
          "id": "ll-reorder-list",
          "slug": "ll-reorder-list",
          "title": "Reorder List",
          "type": "problem",
          "difficulty": "medium",
          "pattern": "Linked List",
          "conceptsRequired": [
            "linked list",
            "pointers"
          ],
          "problemStatement": "Reorder a list from L0→L1→…→Ln to L0→Ln→L1→Ln-1→… in place, without changing node values.",
          "examples": [
            {
              "input": "head = [1,2,3,4,5]",
              "output": "[1,5,2,4,3]"
            }
          ],
          "leetcodeUrl": "https://leetcode.com/problems/reorder-list/",
          "approaches": [
            {
              "name": "Pointer manipulation",
              "intuition": "Split at the middle, reverse the second half, then weave one node from each half.",
              "steps": [
                "Find the middle with slow/fast pointers and split the list.",
                "Reverse the second half.",
                "Alternately connect nodes from the first and reversed second halves."
              ],
              "complexity": {
                "time": "O(N)",
                "space": "O(1)"
              },
              "code": "void reorderList(ListNode* head){if(!head||!head->next)return;ListNode* slow=head,*fast=head;while(fast->next&&fast->next->next){slow=slow->next;fast=fast->next->next;}ListNode* second=slow->next;slow->next=nullptr;ListNode* prev=nullptr;while(second){ListNode* n=second->next;second->next=prev;prev=second;second=n;}ListNode* a=head,*b=prev;while(b){ListNode* an=a->next,*bn=b->next;a->next=b;b->next=an;a=an;b=bn;}}"
            }
          ],
          "hints": [
            "Find the middle with slow/fast pointers and split the list.",
            "Reverse the second half.",
            "Alternately connect nodes from the first and reversed second halves."
          ],
          "solution": "void reorderList(ListNode* head){if(!head||!head->next)return;ListNode* slow=head,*fast=head;while(fast->next&&fast->next->next){slow=slow->next;fast=fast->next->next;}ListNode* second=slow->next;slow->next=nullptr;ListNode* prev=nullptr;while(second){ListNode* n=second->next;second->next=prev;prev=second;second=n;}ListNode* a=head,*b=prev;while(b){ListNode* an=a->next,*bn=b->next;a->next=b;b->next=an;a=an;b=bn;}}",
          "keyTakeaways": [
            "Split at the middle, reverse the second half, then weave one node from each half."
          ]
        },
        {
          "id": "ll-swap-pairs",
          "slug": "ll-swap-pairs",
          "title": "Swap Nodes in Pairs",
          "type": "problem",
          "difficulty": "medium",
          "pattern": "Linked List",
          "conceptsRequired": [
            "linked list",
            "pointers"
          ],
          "problemStatement": "Swap every adjacent pair of nodes and return the new head. Nodes must be relinked rather than swapping values.",
          "examples": [
            {
              "input": "head = [1,2,3,4]",
              "output": "[2,1,4,3]"
            }
          ],
          "leetcodeUrl": "https://leetcode.com/problems/swap-nodes-in-pairs/",
          "approaches": [
            {
              "name": "Pointer manipulation",
              "intuition": "A dummy node keeps the pointer to the first pair stable. Rewire the two nodes, then advance to the next pair.",
              "steps": [
                "Set prev to a dummy node before head.",
                "For each pair a,b, connect prev→b→a→the following node.",
                "Advance prev to a and continue."
              ],
              "complexity": {
                "time": "O(N)",
                "space": "O(1)"
              },
              "code": "ListNode* swapPairs(ListNode* head){ListNode dummy(0);dummy.next=head;ListNode* prev=&dummy;while(prev->next&&prev->next->next){ListNode* a=prev->next,*b=a->next;a->next=b->next;b->next=a;prev->next=b;prev=a;}return dummy.next;}"
            }
          ],
          "hints": [
            "Set prev to a dummy node before head.",
            "For each pair a,b, connect prev→b→a→the following node.",
            "Advance prev to a and continue."
          ],
          "solution": "ListNode* swapPairs(ListNode* head){ListNode dummy(0);dummy.next=head;ListNode* prev=&dummy;while(prev->next&&prev->next->next){ListNode* a=prev->next,*b=a->next;a->next=b->next;b->next=a;prev->next=b;prev=a;}return dummy.next;}",
          "keyTakeaways": [
            "A dummy node keeps the pointer to the first pair stable. Rewire the two nodes, then advance to the next pair."
          ]
        },
        {
          "id": "ll-merge-k-sorted-lists",
          "slug": "ll-merge-k-sorted-lists",
          "title": "Merge k Sorted Lists",
          "type": "problem",
          "difficulty": "hard",
          "pattern": "Linked List",
          "conceptsRequired": [
            "linked list",
            "pointers"
          ],
          "problemStatement": "Given k sorted linked lists, merge them into one sorted linked list.",
          "examples": [
            {
              "input": "lists = [[1,4,5],[1,3,4],[2,6]]",
              "output": "[1,1,2,3,4,4,5,6]"
            }
          ],
          "leetcodeUrl": "https://leetcode.com/problems/merge-k-sorted-lists/",
          "approaches": [
            {
              "name": "Pointer manipulation",
              "intuition": "A min-heap always exposes the smallest current head among all lists. After removing one node, insert only its successor.",
              "steps": [
                "Push each non-null head into a min-priority queue.",
                "Pop the smallest node and append it to the output.",
                "Push its next node, if present; repeat until empty."
              ],
              "complexity": {
                "time": "O(N log K)",
                "space": "O(K)"
              },
              "code": "ListNode* mergeKLists(vector<ListNode*>& lists){auto cmp=[](ListNode* a,ListNode* b){return a->val>b->val;};priority_queue<ListNode*,vector<ListNode*>,decltype(cmp)> q(cmp);for(auto p:lists)if(p)q.push(p);ListNode dummy(0),*tail=&dummy;while(!q.empty()){ListNode* p=q.top();q.pop();tail->next=p;tail=p;if(p->next)q.push(p->next);}return dummy.next;}"
            }
          ],
          "hints": [
            "Push each non-null head into a min-priority queue.",
            "Pop the smallest node and append it to the output.",
            "Push its next node, if present; repeat until empty."
          ],
          "solution": "ListNode* mergeKLists(vector<ListNode*>& lists){auto cmp=[](ListNode* a,ListNode* b){return a->val>b->val;};priority_queue<ListNode*,vector<ListNode*>,decltype(cmp)> q(cmp);for(auto p:lists)if(p)q.push(p);ListNode dummy(0),*tail=&dummy;while(!q.empty()){ListNode* p=q.top();q.pop();tail->next=p;tail=p;if(p->next)q.push(p->next);}return dummy.next;}",
          "keyTakeaways": [
            "A min-heap always exposes the smallest current head among all lists. After removing one node, insert only its successor."
          ]
        },
        {
          "id": "ll-reverse-between",
          "slug": "ll-reverse-between",
          "title": "Reverse Linked List II",
          "type": "problem",
          "difficulty": "medium",
          "pattern": "In-place Sublist Reversal",
          "conceptsRequired": [
            "linked list",
            "pointers"
          ],
          "problemStatement": "Given the head of a singly linked list and positions left and right (1-indexed), reverse the nodes from left through right and return the list.",
          "examples": [
            {
              "input": "head = [1,2,3,4,5], left = 2, right = 4",
              "output": "[1,4,3,2,5]"
            }
          ],
          "leetcodeUrl": "https://leetcode.com/problems/reverse-linked-list-ii/",
          "approaches": [
            {
              "name": "Head-insertion within the range",
              "intuition": "A dummy node gives a stable predecessor even when the range begins at the head. Repeatedly move the node after the sublist head to the front of the sublist.",
              "steps": [
                "Advance prev to the node immediately before left.",
                "Keep curr at the first node in the range.",
                "For each remaining position, detach curr->next and insert it immediately after prev.",
                "Return dummy.next."
              ],
              "complexity": {
                "time": "O(N)",
                "space": "O(1)"
              },
              "code": "ListNode* reverseBetween(ListNode* head,int left,int right){ListNode dummy(0);dummy.next=head;ListNode* prev=&dummy;for(int i=1;i<left;i++)prev=prev->next;ListNode* curr=prev->next;for(int i=0;i<right-left;i++){ListNode* move=curr->next;curr->next=move->next;move->next=prev->next;prev->next=move;}return dummy.next;}"
            }
          ],
          "hints": [
            "Use a dummy node to handle left == 1.",
            "Keep the first node of the range as the moving tail.",
            "Each iteration moves its next node to the front of the sublist."
          ],
          "solution": "ListNode* reverseBetween(ListNode* h,int l,int r){ListNode d(0);d.next=h;ListNode*p=&d;for(int i=1;i<l;i++)p=p->next;ListNode*c=p->next;for(int i=0;i<r-l;i++){ListNode*m=c->next;c->next=m->next;m->next=p->next;p->next=m;}return d.next;}",
          "keyTakeaways": [
            "A dummy node simplifies sublist rewiring at the head."
          ]
        }
      ],
    },
    {
      id: 'medium-dll',
      title: 'Medium Problems of DLL',
      topics: [],
    },
    {
      id: 'hard-ll',
      title: 'Hard Problems of LL',
      topics: [
        {
          id: 'll-reverse-k-group',
          slug: 'll-reverse-k-group',
          title: 'Reverse Nodes in K-Group',
          type: 'problem',
          difficulty: 'hard',
          pattern: 'Linked List Manipulation',
          conceptsRequired: ['linked list', 'recursion', 'reversal'],
          leetcodeUrl: 'https://leetcode.com/problems/reverse-nodes-in-k-group/',
          approaches: [
            {
              name: 'Iterative Group Reversal',
              intuition: 'Process the list k nodes at a time. For each group: check if k nodes remain, reverse the group, reconnect to the result chain.',
              steps: ['Use dummy node. For each group: check k nodes exist. Reverse group. Reconnect. Move to next group.'],
              complexity: { time: 'O(N)', space: 'O(1)' },
              code: `ListNode* reverseKGroup(ListNode* head, int k) {
    ListNode dummy(0);
    dummy.next = head;
    ListNode* groupPrev = &dummy;
    while (true) {
        // Check k nodes exist
        ListNode* kth = groupPrev;
        for (int i = 0; i < k; i++) { kth = kth->next; if (!kth) return dummy.next; }
        ListNode* groupNext = kth->next;
        // Reverse group
        ListNode* prev = groupNext, *curr = groupPrev->next;
        while (curr != groupNext) {
            ListNode* next = curr->next;
            curr->next = prev;
            prev = curr;
            curr = next;
        }
        ListNode* tmp = groupPrev->next;
        groupPrev->next = kth;
        groupPrev = tmp;
    }
}`,
            },
          ],
          hints: ['First verify at least k nodes remain before reversing.', 'After reversing a group, the old head becomes the new tail of that group.', 'Track groupPrev to connect consecutive reversed groups.'],
          solution: `ListNode* reverseKGroup(ListNode* h,int k){ListNode d(0);d.next=h;auto gp=&d;while(true){auto kth=gp;for(int i=0;i<k;i++){kth=kth->next;if(!kth)return d.next;}auto gn=kth->next,p=gn,c=gp->next;while(c!=gn){auto n=c->next;c->next=p;p=c;c=n;}auto t=gp->next;gp->next=kth;gp=t;}}`,

          problemStatement: "Reverse nodes in groups of k; leave a final group shorter than k unchanged.",
          examples: [{ input: "head = [1,2,3,4,5], k = 2", output: "[2,1,4,3,5]" }]
        },
        {
          id: 'll-rotate',
          slug: 'll-rotate',
          title: 'Rotate a Linked List',
          type: 'problem',
          difficulty: 'medium',
          pattern: 'Circular List Trick',
          conceptsRequired: ['linked list'],
          leetcodeUrl: 'https://leetcode.com/problems/rotate-list/',
          approaches: [
            {
              name: 'Find Length, Connect Tail to Head, Rebreak',
              intuition: 'Rotating right by k is the same as making the (n-k)th node the new tail and (n-k+1)th node the new head. Connect tail to head, find the new break point.',
              steps: ['Find length n and tail.', 'k = k % n. If k==0: return head.', 'Connect tail->next = head (circular).', 'Find new tail at position n-k. New head = new tail->next. Break.'],
              complexity: { time: 'O(N)', space: 'O(1)' },
              code: `ListNode* rotateRight(ListNode* head, int k) {
    if (!head || !head->next || k == 0) return head;
    int n = 1; ListNode* tail = head;
    while (tail->next) { tail = tail->next; n++; }
    k %= n; if (k == 0) return head;
    tail->next = head;
    int stepsToNewTail = n - k - 1;
    ListNode* newTail = head;
    for (int i = 0; i < stepsToNewTail; i++) newTail = newTail->next;
    ListNode* newHead = newTail->next;
    newTail->next = nullptr;
    return newHead;
}`,
            },
          ],
          hints: ['Reduce k modulo n to handle large k.', 'Make the list circular, then find the new head position.', 'New tail is at index n-k-1 (0-indexed).'],
          solution: `ListNode* rotateRight(ListNode* h,int k){if(!h||!h->next||!k)return h;int n=1;auto t=h;while(t->next){t=t->next;n++;}k%=n;if(!k)return h;t->next=h;auto nt=h;for(int i=0;i<n-k-1;i++)nt=nt->next;auto nh=nt->next;nt->next=nullptr;return nh;}`,

          problemStatement: "Rotate a linked list right by k positions.",
          examples: [{ input: "head = [1,2,3,4,5], k = 2", output: "[4,5,1,2,3]" }]
        },
        {
          id: 'll-clone-random',
          slug: 'll-clone-random',
          title: 'Clone Linked List with Random Pointer',
          type: 'problem',
          difficulty: 'hard',
          pattern: 'Interleaving / Hash Map',
          conceptsRequired: ['linked list', 'hashing', 'pointers'],
          leetcodeUrl: 'https://leetcode.com/problems/copy-list-with-random-pointer/',
          approaches: [
            {
              name: 'Interleave Original and Clone Nodes',
              intuition: 'Insert a clone of each node right after it in the original list. Set random pointers using the interleaved structure. Finally separate the two lists.',
              steps: ['Pass 1: insert clone after each original. Clone[i] = orig[i]->next.', 'Pass 2: clone->random = original->random->next (if random exists).', 'Pass 3: separate the two lists.'],
              complexity: { time: 'O(N)', space: 'O(1) extra' },
              code: `struct Node { int val; Node* next; Node* random; };

Node* copyRandomList(Node* head) {
    if (!head) return nullptr;
    // Insert clones
    Node* curr = head;
    while (curr) {
        Node* clone = new Node{curr->val};
        clone->next = curr->next;
        curr->next = clone;
        curr = clone->next;
    }
    // Set random pointers
    curr = head;
    while (curr) {
        if (curr->random) curr->next->random = curr->random->next;
        curr = curr->next->next;
    }
    // Separate lists
    Node dummy(0); Node* cloneCurr = &dummy;
    curr = head;
    while (curr) {
        cloneCurr->next = curr->next;
        curr->next = curr->next->next;
        cloneCurr = cloneCurr->next;
        curr = curr->next;
    }
    return dummy.next;
}`,
            },
          ],
          hints: ['Interleaving avoids extra hash map space: clone[i] is always original[i]->next.', 'Set random of clone: clone->random = original->random->next.', 'Carefully separate the two interleaved lists in the final pass.'],
          solution: `Node* copyRandomList(Node* h){if(!h)return nullptr;auto c=h;while(c){auto cl=new Node{c->val};cl->next=c->next;c->next=cl;c=cl->next;}c=h;while(c){if(c->random)c->next->random=c->random->next;c=c->next->next;}Node d{0};auto cc=&d;c=h;while(c){cc->next=c->next;c->next=c->next->next;cc=cc->next;c=c->next;}return d.next;}`,

          problemStatement: "Deep-copy a linked list where each node has next and random pointers; random may point anywhere in the list or be null.",
          examples: [{ input: "list = [[7,null],[13,0],[11,4],[10,2],[1,0]]", output: "an independent copy with identical next/random links" }]
        },
        {
          "id": "ll-lru-cache",
          "slug": "ll-lru-cache",
          "title": "LRU Cache",
          "type": "problem",
          "difficulty": "medium",
          "pattern": "Hash Map + Doubly Linked List",
          "conceptsRequired": [
            "hash map",
            "doubly linked list",
            "cache design"
          ],
          "problemStatement": "Design a cache with get and put operations in average O(1). When inserting beyond capacity, evict the least recently used key. A successful get and every put mark the key as most recently used.",
          "examples": [
            {
              "input": "capacity=2; put(1,1), put(2,2), get(1), put(3,3), get(2)",
              "output": "get(1)=1, get(2)=-1",
              "explanation": "Accessing key 1 makes it recent, so inserting key 3 evicts key 2."
            }
          ],
          "leetcodeUrl": "https://leetcode.com/problems/lru-cache/",
          "approaches": [
            {
              "name": "Hash map and recency list",
              "intuition": "The map finds a node in O(1); a doubly linked list moves or removes any node in O(1). Keep most-recent at the front and least-recent at the back.",
              "steps": [
                "Store key→list iterator in an unordered_map.",
                "On get, return -1 if absent; otherwise splice node to the front.",
                "On put, update/move existing keys or insert a new front node.",
                "If over capacity, remove the back node and erase its key."
              ],
              "complexity": {
                "time": "O(1) average per operation",
                "space": "O(capacity)"
              },
              "code": "class LRUCache { int cap; list<pair<int,int>> items; unordered_map<int,list<pair<int,int>>::iterator> pos; public: LRUCache(int capacity):cap(capacity){} int get(int key){auto it=pos.find(key);if(it==pos.end())return -1;items.splice(items.begin(),items,it->second);return it->second->second;} void put(int key,int value){auto it=pos.find(key);if(it!=pos.end()){it->second->second=value;items.splice(items.begin(),items,it->second);return;}items.emplace_front(key,value);pos[key]=items.begin();if((int)items.size()>cap){int old=items.back().first;items.pop_back();pos.erase(old);}} };"
            }
          ],
          "hints": [
            "Use a map for lookup and a DLL for order.",
            "std::list::splice moves a node in constant time.",
            "Evict the back node because it is least recently used."
          ],
          "solution": "class LRUCache { int cap; list<pair<int,int>> items; unordered_map<int,list<pair<int,int>>::iterator> pos; public: LRUCache(int capacity):cap(capacity){} int get(int key){auto it=pos.find(key);if(it==pos.end())return -1;items.splice(items.begin(),items,it->second);return it->second->second;} void put(int key,int value){auto it=pos.find(key);if(it!=pos.end()){it->second->second=value;items.splice(items.begin(),items,it->second);return;}items.emplace_front(key,value);pos[key]=items.begin();if((int)items.size()>cap){int old=items.back().first;items.pop_back();pos.erase(old);}} };",
          "keyTakeaways": [
            "A map plus a doubly linked list supports both O(1) lookup and O(1) recency updates."
          ]
        }
      ],
    },
  ],
};
