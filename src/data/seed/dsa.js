export const DSA_LEVELS = [
  {
    id: 'dsa-01-binary-search-bounds',
    title: 'Binary Search Misses Last Element',
    categoryId: 'dsa-rescue',
    difficulty: 'Easy',
    xp: 100,
    language: 'python',
    brief: '`while lo < hi:` exits early when `lo == hi`, missing the target at the final element.',
    starterCode: `def binary_search(arr, target):
    lo, hi = 0, len(arr) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`,
    expectedFix: 'Change `while lo < hi:` to `while lo <= hi:`.',
    hint: 'Inclusive binary search must check when `lo == hi`.',
    order: 1,
  },
  {
    id: 'dsa-02-two-sum-same-index',
    title: 'Two Sum Reuses Same Index',
    categoryId: 'dsa-rescue',
    difficulty: 'Easy',
    xp: 100,
    language: 'python',
    brief: '`two_sum([3, 2, 4], 6)` returns `[0, 0]` because it inserts before checking or doesn’t skip `i == j`.',
    starterCode: `def two_sum(nums, target):
    seen = {x: i for i, x in enumerate(nums)}
    for i, x in enumerate(nums):
        comp = target - x
        if comp in seen:
            return [i, seen[comp]]`,
    expectedFix: 'Check `seen[comp] != i` (or build `seen` incrementally as you iterate).',
    hint: 'Ensure you do not pair an element with itself.',
    order: 2,
  },
  {
    id: 'dsa-03-stack-empty-pop',
    title: 'Stack Underflow on Empty Pop',
    categoryId: 'dsa-rescue',
    difficulty: 'Easy',
    xp: 100,
    language: 'python',
    brief: '`is_valid(")")` crashes with `IndexError` when popping from an empty stack.',
    starterCode: `def is_valid_parens(s):
    st = []
    for ch in s:
        if ch == "(":
            st.append(ch)
        elif ch == ")":
            st.pop()
    return len(st) == 0`,
    expectedFix: 'Check `if not st: return False` before `st.pop()`.',
    hint: 'Guard against popping when the stack is empty.',
    order: 3,
  },
  {
    id: 'dsa-04-linear-search-max-init',
    title: 'Max Element Fails on Negatives',
    categoryId: 'dsa-rescue',
    difficulty: 'Easy',
    xp: 100,
    language: 'c',
    brief: '`max_elem` initializes `best = 0`, returning `0` instead of `-3` for `{-10, -3, -7}`.',
    starterCode: `int max_elem(const int a[], int n) {
    int best = 0;
    for (int i = 0; i < n; i++) {
        if (a[i] > best) best = a[i];
    }
    return best;
}`,
    expectedFix: 'Initialize `int best = a[0];` (after checking `n > 0`).',
    hint: 'Start `best` at the first array element instead of `0`.',
    order: 4,
  },
  {
    id: 'dsa-05-reverse-array-full-loop',
    title: 'Double-Swap Reverses Back to Original',
    categoryId: 'dsa-rescue',
    difficulty: 'Easy',
    xp: 100,
    language: 'c',
    brief: 'Looping `i = 0` to `n - 1` swaps every pair twice, leaving the array unchanged.',
    starterCode: `void reverse(int a[], int n) {
    for (int i = 0; i < n; i++) {
        int tmp = a[i];
        a[i] = a[n - 1 - i];
        a[n - 1 - i] = tmp;
    }
}`,
    expectedFix: 'Loop only up to `i < n / 2`.',
    hint: 'Stop at the midpoint of the array.',
    order: 5,
  },
  {
    id: 'dsa-06-palindrome-case-ptr',
    title: 'Two-Pointer Palindrome Skips Update',
    categoryId: 'dsa-rescue',
    difficulty: 'Easy',
    xp: 100,
    language: 'python',
    brief: 'The two-pointer loop increments `l` and decrements `r` in the wrong direction, causing an infinite loop.',
    starterCode: `def is_palindrome(s):
    l, r = 0, len(s) - 1
    while l < r:
        if s[l] != s[r]:
            return False
        l += 1
        r += 1
    return True`,
    expectedFix: 'Decrement `r` (`r -= 1`) instead of `r += 1`.',
    hint: 'The right pointer should move inward.',
    order: 6,
  },
  {
    id: 'dsa-07-queue-fifo-vs-lifo',
    title: 'Queue Pops From Wrong End',
    categoryId: 'dsa-rescue',
    difficulty: 'Easy',
    xp: 100,
    language: 'python',
    brief: '`dequeue` calls `q.pop()` (LIFO) instead of removing from the front (FIFO).',
    starterCode: `from collections import deque
def process_fifo(items):
    q = deque(items)
    out = []
    while q:
        out.append(q.pop())
    return out`,
    expectedFix: 'Use `q.popleft()` instead of `q.pop()`.',
    hint: 'A queue is First-In, First-Out.',
    order: 7,
  },
  {
    id: 'dsa-08-factorial-base-case',
    title: 'Factorial Zero Base Case',
    categoryId: 'dsa-rescue',
    difficulty: 'Easy',
    xp: 100,
    language: 'java',
    brief: '`fact(5)` returns `0` because the base case `n == 0` returns `0` instead of `1`.',
    starterCode: `public class Fact {
    public static long fact(int n) {
        if (n <= 0) return 0;
        return n * fact(n - 1);
    }
}`,
    expectedFix: 'Return `1` when `n <= 1`.',
    hint: '`0!` is `1`, not `0`.',
    order: 8,
  },
  {
    id: 'dsa-09-fib-base-case',
    title: 'Fibonacci Infinite Recursion',
    categoryId: 'dsa-rescue',
    difficulty: 'Easy',
    xp: 100,
    language: 'python',
    brief: '`fib(n)` only checks `n == 0`, so `fib(1)` calls `fib(0) + fib(-1)` forever.',
    starterCode: `def fib(n):
    if n == 0:
        return 0
    return fib(n - 1) + fib(n - 2)`,
    expectedFix: 'Handle `if n <= 1: return n`.',
    hint: 'Fibonacci needs base cases for both `0` and `1`.',
    order: 9,
  },
  {
    id: 'dsa-10-bubble-sort-bounds',
    title: 'Bubble Sort Out of Bounds',
    categoryId: 'dsa-rescue',
    difficulty: 'Easy',
    xp: 110,
    language: 'c',
    brief: 'Inner loop accesses `a[j + 1]` when `j == n - 1`.',
    starterCode: `void bubble_sort(int a[], int n) {
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            if (a[j] > a[j + 1]) {
                int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;
            }
        }
    }
}`,
    expectedFix: 'Bound the inner loop to `j < n - 1 - i` (or `j < n - 1`).',
    hint: 'When comparing `a[j]` and `a[j + 1]`, `j` must stay below `n - 1`.',
    order: 10,
  },
  {
    id: 'dsa-11-linked-list-tail-null',
    title: 'Linked List Traversal Misses Tail',
    categoryId: 'dsa-rescue',
    difficulty: 'Easy',
    xp: 110,
    language: 'c',
    brief: '`while (cur->next != NULL)` stops before counting the last node.',
    starterCode: `struct Node { int val; struct Node *next; };
int count_nodes(struct Node *head) {
    int c = 0;
    struct Node *cur = head;
    while (cur != 0 && cur->next != 0) {
        c++;
        cur = cur->next;
    }
    return c;
}`,
    expectedFix: 'Loop `while (cur != 0)` instead of `cur->next != 0`.',
    hint: 'Check `cur != NULL` so the tail node is also visited.',
    order: 11,
  },
  {
    id: 'dsa-12-prefix-sum-off-by-one',
    title: 'Prefix Sum Range Off-by-One',
    categoryId: 'dsa-rescue',
    difficulty: 'Easy',
    xp: 110,
    language: 'python',
    brief: '`range_sum(pref, l, r)` returns `pref[r] - pref[l]`, dropping `arr[l]`.',
    starterCode: `def build_prefix(arr):
    p = [0]
    for x in arr: p.append(p[-1] + x)
    return p

def range_sum(p, l, r):
    return p[r + 1] - p[l + 1]`,
    expectedFix: 'Return `p[r + 1] - p[l]`.',
    hint: 'With a 1-indexed prefix array `p`, sum of `[l..r]` is `p[r + 1] - p[l]`.',
    order: 12,
  },
  {
    id: 'dsa-13-sliding-window-drop',
    title: 'Sliding Window Never Subtracts Left',
    categoryId: 'dsa-rescue',
    difficulty: 'Easy',
    xp: 110,
    language: 'python',
    brief: '`max_k_sum` keeps adding `arr[i]` without subtracting the element leaving the window.',
    starterCode: `def max_k_sum(arr, k):
    cur = sum(arr[:k])
    best = cur
    for i in range(k, len(arr)):
        cur += arr[i]
        best = max(best, cur)
    return best`,
    expectedFix: 'Subtract `arr[i - k]`: `cur += arr[i] - arr[i - k]`.',
    hint: 'Remove the element exiting the left side of the window.',
    order: 13,
  },
  {
    id: 'dsa-14-anagram-sort-case',
    title: 'Anagram Counter Skips Decrement',
    categoryId: 'dsa-rescue',
    difficulty: 'Easy',
    xp: 110,
    language: 'python',
    brief: '`is_anagram` increments counts for both strings instead of decrementing for the second.',
    starterCode: `def is_anagram(a, b):
    if len(a) != len(b): return False
    cnt = {}
    for ch in a: cnt[ch] = cnt.get(ch, 0) + 1
    for ch in b: cnt[ch] = cnt.get(ch, 0) + 1
    return all(v == 0 for v in cnt.values())`,
    expectedFix: 'Decrement for `b`: `cnt[ch] = cnt.get(ch, 0) - 1`.',
    hint: 'Subtract 1 for each character in `b`.',
    order: 14,
  },
  {
    id: 'dsa-15-min-stack-peek-empty',
    title: 'Selection Sort Swaps Wrong Index',
    categoryId: 'dsa-rescue',
    difficulty: 'Easy',
    xp: 110,
    language: 'python',
    brief: 'Selection sort finds the minimum value `min_idx`, then swaps `a[i]` with `a[i]` instead of `a[min_idx]`.',
    starterCode: `def selection_sort(a):
    for i in range(len(a)):
        min_idx = i
        for j in range(i + 1, len(a)):
            if a[j] < a[min_idx]:
                min_idx = j
        a[i], a[i] = a[i], a[i]
    return a`,
    expectedFix: 'Swap `a[i], a[min_idx] = a[min_idx], a[i]`.',
    hint: 'Swap position `i` with `min_idx`.',
    order: 15,
  },
  {
    id: 'dsa-16-insertion-sort-shift',
    title: 'Insertion Sort Overwrites Key',
    categoryId: 'dsa-rescue',
    difficulty: 'Easy',
    xp: 120,
    language: 'c',
    brief: 'Insertion sort shifts elements right without saving `a[i]` first, duplicating values.',
    starterCode: `void insertion_sort(int a[], int n) {
    for (int i = 1; i < n; i++) {
        int j = i - 1;
        while (j >= 0 && a[j] > a[i]) {
            a[j + 1] = a[j];
            j--;
        }
        a[j + 1] = a[i];
    }
}`,
    expectedFix: 'Save `int key = a[i];` before the `while` loop, compare `a[j] > key`, and assign `a[j + 1] = key;`.',
    hint: '`a[i]` gets overwritten on the first shift when `j == i - 1`.',
    order: 16,
  },
  {
    id: 'dsa-17-bst-search-dir',
    title: 'BST Search Goes Wrong Direction',
    categoryId: 'dsa-rescue',
    difficulty: 'Easy',
    xp: 110,
    language: 'python',
    brief: 'BST search recurses right when `target < root.val`, missing all smaller keys.',
    starterCode: `def bst_has(root, target):
    if not root: return False
    if root.val == target: return True
    if target < root.val:
        return bst_has(root.right, target)
    return bst_has(root.left, target)`,
    expectedFix: 'Recurse `root.left` when `target < root.val` and `root.right` otherwise.',
    hint: 'In a BST, smaller keys live in the left subtree.',
    order: 17,
  },
  {
    id: 'dsa-18-tree-height-base',
    title: 'Binary Tree Height Off-by-One',
    categoryId: 'dsa-rescue',
    difficulty: 'Easy',
    xp: 110,
    language: 'python',
    brief: 'Counting node depth forgets `+ 1` for the current node, always returning `0`.',
    starterCode: `def max_depth(root):
    if not root: return 0
    return max(max_depth(root.left), max_depth(root.right))`,
    expectedFix: 'Return `1 + max(max_depth(root.left), max_depth(root.right))`.',
    hint: 'Include the current node (`1 + ...`) in the height.',
    order: 18,
  },
  {
    id: 'dsa-19-bfs-missing-visited',
    title: 'BFS Infinite Loop on Graph Cycle',
    categoryId: 'dsa-rescue',
    difficulty: 'Easy',
    xp: 120,
    language: 'python',
    brief: 'Graph BFS never tracks `visited` nodes, looping forever on cyclic graphs.',
    starterCode: `from collections import deque
def bfs(adj, start):
    q = deque([start])
    order = []
    while q:
        u = q.popleft()
        order.append(u)
        for v in adj[u]:
            q.append(v)
    return order`,
    expectedFix: 'Maintain a `visited = {start}` set and only enqueue neighbors `if v not in visited:` (adding `v` to `visited`).',
    hint: 'Track visited vertices so cycles are not revisited.',
    order: 19,
  },
  {
    id: 'dsa-20-missing-number-xor',
    title: 'Missing Number Loop Skips N',
    categoryId: 'dsa-rescue',
    difficulty: 'Easy',
    xp: 120,
    language: 'python',
    brief: '`missing_num([0, 1])` should return `2`, but `range(len(nums))` stops at `1`.',
    starterCode: `def missing_num(nums):
    expected = sum(range(len(nums)))
    return expected - sum(nums)`,
    expectedFix: 'Use `range(len(nums) + 1)` (or `n * (n + 1) // 2`).',
    hint: 'For `n` numbers in `0..n`, include `n` in the expected sum.',
    order: 20,
  },
  {
    id: 'dsa-21-binary-search-overflow',
    title: 'Midpoint Integer Overflow',
    categoryId: 'dsa-rescue',
    difficulty: 'Medium',
    xp: 150,
    language: 'java',
    brief: '`(lo + hi) / 2` overflows signed 32-bit `int` when `lo + hi > Integer.MAX_VALUE`.',
    starterCode: `public class BinSearch {
    public static int mid(int lo, int hi) {
        return (lo + hi) / 2;
    }
}`,
    expectedFix: 'Compute `lo + (hi - lo) / 2` (or `(lo + hi) >>> 1`).',
    hint: 'Avoid adding `lo + hi` directly.',
    order: 21,
  },
  {
    id: 'dsa-22-reverse-linked-list',
    title: 'Linked List Reversal Loses Rest',
    categoryId: 'dsa-rescue',
    difficulty: 'Medium',
    xp: 160,
    language: 'python',
    brief: 'Setting `cur.next = prev` before saving `cur.next` drops the remainder of the list.',
    starterCode: `def reverse_list(head):
    prev, cur = None, head
    while cur:
        cur.next = prev
        prev = cur
        cur = cur.next
    return prev`,
    expectedFix: 'Save `nxt = cur.next` before `cur.next = prev`, then advance `cur = nxt`.',
    hint: 'Keep a reference to `cur.next` before reversing the link.',
    order: 22,
  },
  {
    id: 'dsa-23-cycle-detect-fast-ptr',
    title: 'Floyd Cycle Detection Null Crash',
    categoryId: 'dsa-rescue',
    difficulty: 'Medium',
    xp: 160,
    language: 'java',
    brief: '`fast.next.next` throws `NullPointerException` when `fast.next` is `null` on even-length lists.',
    starterCode: `class ListNode { int val; ListNode next; }
public class Cycle {
    public static boolean hasCycle(ListNode head) {
        ListNode slow = head, fast = head;
        while (fast != null) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast) return true;
        }
        return false;
    }
}`,
    expectedFix: 'Check `while (fast != null && fast.next != null)`.',
    hint: 'Ensure `fast.next` is non-null before reading `fast.next.next`.',
    order: 23,
  },
  {
    id: 'dsa-24-merge-sort-merge-tail',
    title: 'Merge Step Drops Remaining Elements',
    categoryId: 'dsa-rescue',
    difficulty: 'Medium',
    xp: 160,
    language: 'python',
    brief: '`merge(a, b)` stops when the shorter list finishes, dropping trailing elements of the longer list.',
    starterCode: `def merge(a, b):
    res = []
    i = j = 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            res.append(a[i]); i += 1
        else:
            res.append(b[j]); j += 1
    return res`,
    expectedFix: 'Append remaining elements: `res.extend(a[i:]); res.extend(b[j:])`.',
    hint: 'One of `a` or `b` still has unmerged items when the `while` ends.',
    order: 24,
  },
  {
    id: 'dsa-25-quicksort-partition-pivot',
    title: 'QuickSort Infinite Recursion on Duplicates',
    categoryId: 'dsa-rescue',
    difficulty: 'Medium',
    xp: 170,
    language: 'python',
    brief: 'Filtering `<= pivot` into `left` includes the pivot itself, causing infinite recursion.',
    starterCode: `def qsort(arr):
    if len(arr) <= 1: return arr
    pivot = arr[0]
    left = [x for x in arr if x <= pivot]
    right = [x for x in arr if x > pivot]
    return qsort(left) + qsort(right)`,
    expectedFix: 'Partition `arr[1:]` (or separate `mid = [x for x in arr if x == pivot]`) so the pivot is excluded from recursive calls.',
    hint: 'Separate elements equal to `pivot` so the subproblems strictly shrink.',
    order: 25,
  },
  {
    id: 'dsa-26-heap-min-vs-max',
    title: 'Python Heapq Returns Min Instead of Max',
    categoryId: 'dsa-rescue',
    difficulty: 'Medium',
    xp: 150,
    language: 'python',
    brief: '`heapq.heappop(h)` returns the smallest item instead of the largest priority.',
    starterCode: `import heapq
def top_k_max(nums, k):
    h = list(nums)
    heapq.heapify(h)
    return [heapq.heappop(h) for _ in range(k)]`,
    expectedFix: 'Negate values (`[-x for x in nums]`) and negate back on pop (or use `heapq.nlargest(k, nums)`).',
    hint: 'Python’s `heapq` is a min-heap by default.',
    order: 26,
  },
  {
    id: 'dsa-27-validate-bst-local-only',
    title: 'BST Validation Only Checks Immediate Children',
    categoryId: 'dsa-rescue',
    difficulty: 'Medium',
    xp: 180,
    language: 'python',
    brief: 'Checking only `left.val < root.val < right.val` misses deep subtree violations.',
    starterCode: `def is_valid_bst(root):
    if not root: return True
    if root.left and root.left.val >= root.val: return False
    if root.right and root.right.val <= root.val: return False
    return is_valid_bst(root.left) and is_valid_bst(root.right)`,
    expectedFix: 'Pass `(low, high)` bounds down: `low < root.val < high`, updating `high=root.val` left and `low=root.val` right.',
    hint: 'Every node must satisfy ancestor min/max bounds, not just its parent.',
    order: 27,
  },
  {
    id: 'dsa-28-dfs-visited-order',
    title: 'DFS Marks Visited Too Late',
    categoryId: 'dsa-rescue',
    difficulty: 'Medium',
    xp: 160,
    language: 'python',
    brief: 'BFS adds neighbors to `visited` only after popping, enqueuing duplicates exponentially.',
    starterCode: `from collections import deque
def bfs(adj, start):
    q = deque([start])
    visited = set()
    while q:
        u = q.popleft()
        visited.add(u)
        for v in adj[u]:
            if v not in visited:
                q.append(v)
    return visited`,
    expectedFix: 'Mark `visited.add(v)` immediately when enqueuing `v` (and initialize `visited = {start}`).',
    hint: 'Mark nodes visited when pushed to the queue, not when popped.',
    order: 28,
  },
  {
    id: 'dsa-29-dp-coin-change-init',
    title: 'Coin Change Unreachable Init Bug',
    categoryId: 'dsa-rescue',
    difficulty: 'Medium',
    xp: 170,
    language: 'python',
    brief: '`dp` is initialized to `0`, so `min(dp[a], dp[a - c] + 1)` always picks `0`.',
    starterCode: `def coin_change(coins, amount):
    dp = [0] * (amount + 1)
    for a in range(1, amount + 1):
        for c in coins:
            if a >= c:
                dp[a] = min(dp[a], dp[a - c] + 1)
    return dp[amount]`,
    expectedFix: 'Initialize `dp = [amount + 1] * (amount + 1)` with `dp[0] = 0`, and return `-1` if `dp[amount] > amount`.',
    hint: 'Initialize DP states for minimization to infinity (`amount + 1`), keeping `dp[0] = 0`.',
    order: 29,
  },
  {
    id: 'dsa-30-kadane-all-negative',
    title: 'Kadane Fails on All-Negative Array',
    categoryId: 'dsa-rescue',
    difficulty: 'Medium',
    xp: 160,
    language: 'python',
    brief: '`kadane([-5, -2, -8])` returns `0` instead of `-2` because `best` resets to `0`.',
    starterCode: `def max_subarray(nums):
    cur = best = 0
    for x in nums:
        cur = max(0, cur + x)
        best = max(best, cur)
    return best`,
    expectedFix: 'Initialize `cur = best = nums[0]` and iterate `nums[1:]` with `cur = max(x, cur + x)`.',
    hint: 'A non-empty subarray can have a negative maximum sum.',
    order: 30,
  },
  {
    id: 'dsa-31-lca-bst-split',
    title: 'Lowest Common Ancestor Wrong Branch',
    categoryId: 'dsa-rescue',
    difficulty: 'Medium',
    xp: 160,
    language: 'python',
    brief: 'BST LCA returns `None` when `p` and `q` are on opposite sides of `root`.',
    starterCode: `def lca_bst(root, p, q):
    while root:
        if p < root.val and q < root.val:
            root = root.left
        elif p > root.val and q > root.val:
            root = root.right
        else:
            return None`,
    expectedFix: 'Return `root` in the `else:` branch.',
    hint: 'When `p` and `q` split (or one equals `root`), `root` IS the LCA.',
    order: 31,
  },
  {
    id: 'dsa-32-trie-prefix-vs-word',
    title: 'Trie Search Matches Prefix as Full Word',
    categoryId: 'dsa-rescue',
    difficulty: 'Medium',
    xp: 170,
    language: 'python',
    brief: 'After inserting `"apple"`, `search("app")` returns `True` because `is_end` is not checked.',
    starterCode: `def search(root, word):
    cur = root
    for ch in word:
        if ch not in cur.children:
            return False
        cur = cur.children[ch]
    return True`,
    expectedFix: 'Return `cur.is_end` instead of `True`.',
    hint: 'Distinguish a prefix path from a complete inserted word.',
    order: 32,
  },
  {
    id: 'dsa-33-toposort-zero-indegree',
    title: 'Kahn Topo Sort Never Decrements Indegree',
    categoryId: 'dsa-rescue',
    difficulty: 'Medium',
    xp: 180,
    language: 'python',
    brief: 'Neighbors are never added to the queue because `indegree[v]` is never decremented.',
    starterCode: `from collections import deque
def topo_sort(n, adj, indeg):
    q = deque([i for i in range(n) if indeg[i] == 0])
    order = []
    while q:
        u = q.popleft()
        order.append(u)
        for v in adj[u]:
            if indeg[v] == 0:
                q.append(v)
    return order`,
    expectedFix: 'Decrement `indeg[v] -= 1` before checking `if indeg[v] == 0:`.',
    hint: 'Reduce each neighbor’s indegree when its prerequisite `u` finishes.',
    order: 33,
  },
  {
    id: 'dsa-34-dsu-missing-path-compress',
    title: 'Union-Find Merges Value Instead of Root',
    categoryId: 'dsa-rescue',
    difficulty: 'Medium',
    xp: 170,
    language: 'python',
    brief: '`union(a, b)` sets `parent[a] = b` directly instead of linking their roots, breaking trees.',
    starterCode: `def find(parent, x):
    while parent[x] != x:
        x = parent[x]
    return x

def union(parent, a, b):
    parent[a] = b`,
    expectedFix: 'Find roots `ra, rb = find(parent, a), find(parent, b)` and if `ra != rb: parent[ra] = rb`.',
    hint: 'Always connect the roots `find(a)` and `find(b)`.',
    order: 34,
  },
  {
    id: 'dsa-35-monotonic-stack-dir',
    title: 'Next Greater Element Pops Wrong Inequality',
    categoryId: 'dsa-rescue',
    difficulty: 'Medium',
    xp: 170,
    language: 'python',
    brief: 'Monotonic stack pops when `nums[st[-1]] > nums[i]`, computing Next Smaller instead of Next Greater.',
    starterCode: `def next_greater(nums):
    res = [-1] * len(nums)
    st = []
    for i, x in enumerate(nums):
        while st and nums[st[-1]] > x:
            res[st.pop()] = x
        st.append(i)
    return res`,
    expectedFix: 'Change `nums[st[-1]] > x` to `nums[st[-1]] < x`.',
    hint: 'Pop smaller elements when a larger element `x` arrives.',
    order: 35,
  },
  {
    id: 'dsa-36-lru-cache-get-no-move',
    title: 'LRU Cache Get Doesn’t Refresh Recency',
    categoryId: 'dsa-rescue',
    difficulty: 'Medium',
    xp: 180,
    language: 'python',
    brief: '`get(k)` returns the value without moving `k` to the most-recently-used end, evicting hot keys.',
    starterCode: `from collections import OrderedDict
class LRU:
    def __init__(self, cap):
        self.cap = cap
        self.d = OrderedDict()
    def get(self, k):
        return self.d.get(k, -1)`,
    expectedFix: 'If `k in self.d`, call `self.d.move_to_end(k)` before returning `self.d[k]`.',
    hint: 'Reading a key in an LRU cache must mark it as recently used.',
    order: 36,
  },
  {
    id: 'dsa-37-lower-bound-hi-init',
    title: 'Lower Bound Misses Insertion at End',
    categoryId: 'dsa-rescue',
    difficulty: 'Medium',
    xp: 160,
    language: 'python',
    brief: '`lower_bound([1, 3, 5], 10)` returns `2` instead of `3` because `hi` starts at `len(arr) - 1`.',
    starterCode: `def lower_bound(arr, target):
    lo, hi = 0, len(arr) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if arr[mid] < target:
            lo = mid + 1
        else:
            hi = mid
    return lo`,
    expectedFix: 'Initialize `hi = len(arr)` so insertion at the end (`len(arr)`) is possible.',
    hint: 'The insertion index can be `len(arr)` when `target` is larger than all elements.',
    order: 37,
  },
  {
    id: 'dsa-38-rotated-array-search',
    title: 'Rotated Binary Search Half Check',
    categoryId: 'dsa-rescue',
    difficulty: 'Medium',
    xp: 180,
    language: 'python',
    brief: 'Using `<` instead of `<=` on `arr[lo] <= arr[mid]` fails when `lo == mid` (2-element subarray).',
    starterCode: `def search_rot(arr, target):
    lo, hi = 0, len(arr) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if arr[mid] == target: return mid
        if arr[lo] < arr[mid]:
            if arr[lo] <= target < arr[mid]: hi = mid - 1
            else: lo = mid + 1
        else:
            if arr[mid] < target <= arr[hi]: lo = mid + 1
            else: hi = mid - 1
    return -1`,
    expectedFix: 'Change `arr[lo] < arr[mid]` to `arr[lo] <= arr[mid]`.',
    hint: 'When `lo == mid`, the left half `[lo..mid]` is trivially sorted.',
    order: 38,
  },
  {
    id: 'dsa-39-dp-knapsack-forward-loop',
    title: '0/1 Knapsack Reuses Same Item',
    categoryId: 'dsa-rescue',
    difficulty: 'Medium',
    xp: 180,
    language: 'python',
    brief: 'Iterating capacity `c` forward from `w` to `cap` turns 0/1 Knapsack into Unbounded Knapsack.',
    starterCode: `def knapsack_01(weights, values, cap):
    dp = [0] * (cap + 1)
    for w, v in zip(weights, values):
        for c in range(w, cap + 1):
            dp[c] = max(dp[c], dp[c - w] + v)
    return dp[cap]`,
    expectedFix: 'Iterate capacity backward: `for c in range(cap, w - 1, -1):`.',
    hint: 'In 1D 0/1 Knapsack, iterate capacity in reverse so each item is used at most once.',
    order: 39,
  },
  {
    id: 'dsa-40-backtrack-missing-pop',
    title: 'Backtracking Never Pops Choice',
    categoryId: 'dsa-rescue',
    difficulty: 'Medium',
    xp: 170,
    language: 'python',
    brief: 'Subset generator appends `nums[i]` to `path` and never pops it, corrupting subsequent branches.',
    starterCode: `def subsets(nums):
    res, path = [], []
    def dfs(i):
        if i == len(nums):
            res.append(list(path)); return
        dfs(i + 1)
        path.append(nums[i])
        dfs(i + 1)
    dfs(0)
    return res`,
    expectedFix: 'Call `path.pop()` after the second `dfs(i + 1)` call.',
    hint: 'Undo the state change (`path.pop()`) when backtracking.',
    order: 40,
  },
  {
    id: 'dsa-41-dijkstra-stale-dist',
    title: 'Dijkstra Processes Stale Heap Entries',
    categoryId: 'dsa-rescue',
    difficulty: 'Hard',
    xp: 220,
    language: 'python',
    brief: 'Dijkstra fails to skip outdated `(d, u)` entries where `d > dist[u]`, wasting time or miscomputing.',
    starterCode: `import heapq
def dijkstra(n, adj, src):
    dist = [10**9] * n
    dist[src] = 0
    pq = [(0, src)]
    while pq:
        d, u = heapq.heappop(pq)
        for v, w in adj[u]:
            if d + w < dist[v]:
                dist[v] = d + w
                heapq.heappush(pq, (dist[v], v))
    return dist`,
    expectedFix: 'Add `if d > dist[u]: continue` right after `heapq.heappop(pq)`.',
    hint: 'Skip stale priority queue entries that are worse than `dist[u]`.',
    order: 41,
  },
  {
    id: 'dsa-42-bellman-ford-neg-cycle',
    title: 'Bellman-Ford Misses Negative Cycle Check',
    categoryId: 'dsa-rescue',
    difficulty: 'Hard',
    xp: 230,
    language: 'python',
    brief: 'Runs `V - 1` relaxations without checking for a `V`-th relaxation to detect negative cycles.',
    starterCode: `def has_neg_cycle(n, edges, src):
    dist = [10**9] * n
    dist[src] = 0
    for _ in range(n - 1):
        for u, v, w in edges:
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
    return False`,
    expectedFix: 'Run one more pass over `edges`: if any `dist[u] < 10**9 and dist[u] + w < dist[v]`, return `True`.',
    hint: 'If any edge can still be relaxed on iteration `n`, a negative cycle exists.',
    order: 42,
  },
  {
    id: 'dsa-43-segment-tree-mid-range',
    title: 'Segment Tree Query Partial Overlap',
    categoryId: 'dsa-rescue',
    difficulty: 'Hard',
    xp: 240,
    language: 'python',
    brief: 'Segment tree `query` sums both halves without checking disjoint ranges (`qr < l or r < ql`), causing `IndexError`.',
    starterCode: `def query(tree, node, l, r, ql, qr):
    if ql <= l and r <= qr:
        return tree[node]
    mid = (l + r) // 2
    return query(tree, 2*node, l, mid, ql, qr) + query(tree, 2*node+1, mid+1, r, ql, qr)`,
    expectedFix: 'Add base case `if qr < l or r < ql: return 0` at the top of `query`.',
    hint: 'Return the identity element (`0`) when `[l, r]` does not overlap `[ql, qr]`.',
    order: 43,
  },
  {
    id: 'dsa-44-fenwick-lsb-step',
    title: 'Fenwick Tree Zero Index Infinite Loop',
    categoryId: 'dsa-rescue',
    difficulty: 'Hard',
    xp: 230,
    language: 'c',
    brief: '`prefix(bit, i)` loops `while (i >= 0)` on 1-based Fenwick tree, hanging forever at `i = 0`.',
    starterCode: `int prefix(const int bit[], int i) {
    int s = 0;
    while (i >= 0) {
        s += bit[i];
        i -= i & (-i);
    }
    return s;
}`,
    expectedFix: 'Change `while (i >= 0)` to `while (i > 0)`.',
    hint: '`0 & -0 == 0`, so `i = 0` never decreases.',
    order: 44,
  },
  {
    id: 'dsa-45-kmp-lps-fallback',
    title: 'KMP LPS Resets to Zero Instead of Fallback',
    categoryId: 'dsa-rescue',
    difficulty: 'Hard',
    xp: 240,
    language: 'python',
    brief: 'On mismatch, `build_lps` sets `length = 0` instead of `length = lps[length - 1]`.',
    starterCode: `def build_lps(pat):
    lps = [0] * len(pat)
    length, i = 0, 1
    while i < len(pat):
        if pat[i] == pat[length]:
            length += 1; lps[i] = length; i += 1
        elif length != 0:
            length = 0
        else:
            lps[i] = 0; i += 1
    return lps`,
    expectedFix: 'Set `length = lps[length - 1]` in the `elif length != 0:` branch.',
    hint: 'Fall back to the previous longest prefix-suffix `lps[length - 1]`.',
    order: 45,
  },
  {
    id: 'dsa-46-tarjan-lowlink-onstack',
    title: 'Tarjan SCC Updates Lowlink on Non-Stack Node',
    categoryId: 'dsa-rescue',
    difficulty: 'Hard',
    xp: 250,
    language: 'python',
    brief: 'Tarjan’s SCC updates `low[u] = min(low[u], disc[v])` even when `v` is in another already-popped SCC.',
    starterCode: `def dfs(u, adj, disc, low, on_stack, st, timer):
    disc[u] = low[u] = timer[0]; timer[0] += 1
    st.append(u); on_stack.add(u)
    for v in adj[u]:
        if disc[v] == -1:
            dfs(v, adj, disc, low, on_stack, st, timer)
            low[u] = min(low[u], low[v])
        else:
            low[u] = min(low[u], disc[v])`,
    expectedFix: 'Change `else:` to `elif v in on_stack:`.',
    hint: 'Only back-edges to vertices currently on the Tarjan stack update `low[u]`.',
    order: 46,
  },
  {
    id: 'dsa-47-nqueens-diag-collision',
    title: 'N-Queens Missing Anti-Diagonal Check',
    categoryId: 'dsa-rescue',
    difficulty: 'Hard',
    xp: 220,
    language: 'python',
    brief: 'N-Queens tracks `cols` and `r - c` diagonals, but forgets `r + c` anti-diagonals.',
    starterCode: `def can_place(r, c, cols, diag1):
    return c not in cols and (r - c) not in diag1`,
    expectedFix: 'Also track `diag2` (`r + c`) and check `(r + c) not in diag2`.',
    hint: 'Queens attack along both `r - c` and `r + c` diagonals.',
    order: 47,
  },
  {
    id: 'dsa-48-edit-distance-replace-cost',
    title: 'Edit Distance Adds Cost When Chars Match',
    categoryId: 'dsa-rescue',
    difficulty: 'Hard',
    xp: 230,
    language: 'python',
    brief: '`edit_dist("abc", "abc")` returns `3` because it always takes `1 + min(...)` even when `a[i-1] == b[j-1]`.',
    starterCode: `def edit_dist(a, b):
    m, n = len(a), len(b)
    dp = [[0]*(n+1) for _ in range(m+1)]
    for i in range(m+1): dp[i][0] = i
    for j in range(n+1): dp[0][j] = j
    for i in range(1, m+1):
        for j in range(1, n+1):
            dp[i][j] = 1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])
    return dp[m][n]`,
    expectedFix: 'When `a[i - 1] == b[j - 1]`, set `dp[i][j] = dp[i - 1][j - 1]`.',
    hint: 'Matching characters require 0 extra edits.',
    order: 48,
  },
  {
    id: 'dsa-49-serialize-tree-null-marker',
    title: 'Tree Deserializer Skips Null Markers',
    categoryId: 'dsa-rescue',
    difficulty: 'Hard',
    xp: 230,
    language: 'python',
    brief: 'Preorder tree serialization omits `"#"` for `None` children, making tree structure ambiguous.',
    starterCode: `def serialize(root):
    out = []
    def dfs(node):
        if not node: return
        out.append(str(node.val))
        dfs(node.left)
        dfs(node.right)
    dfs(root)
    return ",".join(out)`,
    expectedFix: 'Append `"#"` (or `"null"`) when `not node` before returning.',
    hint: 'Include a sentinel token for `None` children.',
    order: 49,
  },
  {
    id: 'dsa-50-median-two-heaps-rebalance',
    title: 'Two-Heap Median Unbalanced Sizes',
    categoryId: 'dsa-rescue',
    difficulty: 'Hard',
    xp: 250,
    language: 'python',
    brief: 'Adding numbers to `lo` (max-heap) without rebalancing lets `len(lo)` exceed `len(hi) + 1`.',
    starterCode: `import heapq
class MedianFinder:
    def __init__(self):
        self.lo, self.hi = [], []
    def add(self, num):
        heapq.heappush(self.lo, -num)
        heapq.heappush(self.hi, -heapq.heappop(self.lo))`,
    expectedFix: 'After pushing to `hi`, rebalance if `len(self.hi) > len(self.lo)`: `heapq.heappush(self.lo, -heapq.heappop(self.hi))`.',
    hint: 'Keep `len(lo) >= len(hi)` and `len(lo) - len(hi) <= 1`.',
    order: 50,
  },
];
