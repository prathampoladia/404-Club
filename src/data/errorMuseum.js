export const ERROR_MUSEUM = [
  // C
  {
    id: 'c-sigsegv',
    title: 'Segmentation Fault (SIGSEGV)',
    category: 'C',
    severity: 'CRITICAL',
    plainEnglish:
      'Your program tried to read or write memory it does not own—usually via a NULL pointer, uninitialized pointer, or out-of-bounds array index.',
    brokenCode: `int *ptr = NULL;
*ptr = 42; // Crash: dereferencing NULL`,
    fixedCode: `int value = 42;
int *ptr = &value;
if (ptr != NULL) *ptr = 42;`,
    quickFixTip: 'Always initialize pointers and check `ptr != NULL` and array bounds (`i < n`) before dereferencing.',
    relatedCategory: 'c-rescue',
  },
  {
    id: 'c-implicit-decl',
    title: 'Implicit Declaration / Undeclared Identifier',
    category: 'C',
    severity: 'WARNING',
    plainEnglish:
      'A function or variable is used before the compiler has seen its declaration or `#include` header.',
    brokenCode: `int main(void) {
    printf("Hi\\n"); // Missing #include <stdio.h>
    return 0;
}`,
    fixedCode: `#include <stdio.h>
int main(void) {
    printf("Hi\\n");
    return 0;
}`,
    quickFixTip: 'Include the matching standard header (`<stdio.h>`, `<stdlib.h>`, `<string.h>`) or declare prototypes at the top.',
    relatedCategory: 'c-rescue',
  },
  {
    id: 'c-format-specifier',
    title: 'Format Specifier Mismatch',
    category: 'C',
    severity: 'TRICKY',
    plainEnglish:
      '`printf` or `scanf` was given a format specifier like `%d` for a `double` or `%s` for an `int`, causing garbage output or crashes.',
    brokenCode: `double avg = 92.5;
printf("Avg: %d\\n", avg); // %d expects int`,
    fixedCode: `double avg = 92.5;
printf("Avg: %.2f\\n", avg);`,
    quickFixTip: 'Match `%d` (`int`), `%ld` (`long`), `%f`/`%lf` (`double`), `%c` (`char`), and `%s` (`char*`), and pass `&var` to `scanf`.',
    relatedCategory: 'c-rescue',
  },

  // Java
  {
    id: 'java-npe',
    title: 'NullPointerException',
    category: 'Java',
    severity: 'CRITICAL',
    plainEnglish:
      'You invoked a method or accessed a field on an object reference that is currently `null`.',
    brokenCode: `String role = getRole(); // might return null
if (role.equals("ADMIN")) {
    grantAccess();
}`,
    fixedCode: `String role = getRole();
if ("ADMIN".equals(role)) {
    grantAccess();
}`,
    quickFixTip: 'Put string literals first (`"ADMIN".equals(role)`) or check `obj != null` before calling methods.',
    relatedCategory: 'java-rescue',
  },
  {
    id: 'java-aioobe',
    title: 'ArrayIndexOutOfBoundsException',
    category: 'Java',
    severity: 'CRITICAL',
    plainEnglish:
      'A loop or index accessed position `< 0` or `>= arr.length` (most often `i <= arr.length`).',
    brokenCode: `int[] nums = {10, 20, 30};
for (int i = 0; i <= nums.length; i++) {
    sum += nums[i]; // Crashes at i == 3
}`,
    fixedCode: `int[] nums = {10, 20, 30};
for (int i = 0; i < nums.length; i++) {
    sum += nums[i];
}`,
    quickFixTip: 'Java array indices run from `0` to `arr.length - 1`—always use `<`, never `<=`.',
    relatedCategory: 'java-rescue',
  },
  {
    id: 'java-classcast',
    title: 'ClassCastException',
    category: 'Java',
    severity: 'WARNING',
    plainEnglish:
      'An object was force-cast to an incompatible runtime type without checking `instanceof` first.',
    brokenCode: `Object data = "404";
Integer num = (Integer) data; // Runtime crash`,
    fixedCode: `Object data = "404";
if (data instanceof Integer num) {
    useInt(num);
}`,
    quickFixTip: 'Always guard downcasts with `if (obj instanceof TargetType)` before casting.',
    relatedCategory: 'java-rescue',
  },
  {
    id: 'java-missing-return',
    title: 'Missing Return Statement',
    category: 'Java',
    severity: 'WARNING',
    plainEnglish:
      'A non-`void` method has at least one execution path (like a missing `else`) that finishes without returning a value.',
    brokenCode: `public static int sign(int n) {
    if (n > 0) return 1;
    if (n < 0) return -1;
}`,
    fixedCode: `public static int sign(int n) {
    if (n > 0) return 1;
    if (n < 0) return -1;
    return 0;
}`,
    quickFixTip: 'Ensure every possible branch in a non-`void` method ends with `return` (or throws).',
    relatedCategory: 'java-rescue',
  },

  // DBMS & SQL
  {
    id: 'dbms-syntax-error',
    title: 'Syntax Error near... (ORA-00933 / 1064)',
    category: 'DBMS',
    severity: 'WARNING',
    plainEnglish:
      'SQL clauses are in the wrong order, missing commas/quotes, or using invalid keywords like `==` instead of `=`.',
    brokenCode: `SELECT id, name
FROM users
ORDER BY xp DESC
WHERE active = 1; -- WHERE after ORDER BY`,
    fixedCode: `SELECT id, name
FROM users
WHERE active = 1
ORDER BY xp DESC;`,
    quickFixTip: 'Remember SQL clause order: `SELECT → FROM → JOIN → WHERE → GROUP BY → HAVING → ORDER BY → LIMIT`.',
    relatedCategory: 'dbms-rescue',
  },
  {
    id: 'dbms-groupby-agg',
    title: 'GROUP BY Aggregate Error',
    category: 'DBMS',
    severity: 'TRICKY',
    plainEnglish:
      'A non-aggregated column in `SELECT` was omitted from `GROUP BY`, or an aggregate like `COUNT(*)` was placed in `WHERE` instead of `HAVING`.',
    brokenCode: `SELECT dept, role, COUNT(*)
FROM staff
WHERE COUNT(*) > 3
GROUP BY dept;`,
    fixedCode: `SELECT dept, role, COUNT(*)
FROM staff
GROUP BY dept, role
HAVING COUNT(*) > 3;`,
    quickFixTip: 'Every unaggregated `SELECT` column belongs in `GROUP BY`; filter aggregates with `HAVING`, not `WHERE`.',
    relatedCategory: 'dbms-rescue',
  },
  {
    id: 'dbms-fk-violation',
    title: 'Foreign Key Constraint Violation',
    category: 'DBMS',
    severity: 'CRITICAL',
    plainEnglish:
      'You tried to insert a child row referencing a missing parent ID, or delete a parent row that still has child rows.',
    brokenCode: `-- Fails if child levels still reference c-rescue
DELETE FROM categories WHERE id = 'c-rescue';`,
    fixedCode: `DELETE FROM levels WHERE category_id = 'c-rescue';
DELETE FROM categories WHERE id = 'c-rescue';`,
    quickFixTip: 'Insert parents before children, and delete children before parents (or use `ON DELETE CASCADE`).',
    relatedCategory: 'dbms-rescue',
  },
  {
    id: 'dbms-ambiguous-col',
    title: 'Ambiguous Column Name',
    category: 'DBMS',
    severity: 'WARNING',
    plainEnglish:
      'Two joined tables share the same column name (e.g., `id` or `name`), and the query references it without a table alias.',
    brokenCode: `SELECT id, title, name
FROM levels l
JOIN categories c ON l.category_id = c.id;`,
    fixedCode: `SELECT l.id, l.title, c.name
FROM levels l
JOIN categories c ON l.category_id = c.id;`,
    quickFixTip: 'Always qualify shared columns with table aliases (`l.id`, `c.name`) in `JOIN` queries.',
    relatedCategory: 'dbms-rescue',
  },

  // DSA
  {
    id: 'dsa-stack-overflow',
    title: 'Stack Overflow (Infinite Recursion)',
    category: 'DSA',
    severity: 'CRITICAL',
    plainEnglish:
      'A recursive function has a missing or unreachable base case, or fails to shrink its input toward the base case.',
    brokenCode: `def fib(n):
    if n == 0:
        return 0
    return fib(n - 1) + fib(n - 2) # fib(1) -> fib(-1)`,
    fixedCode: `def fib(n):
    if n <= 1:
        return n
    return fib(n - 1) + fib(n - 2)`,
    quickFixTip: 'Verify every recursive call strictly progresses toward a base case that covers all boundary inputs.',
    relatedCategory: 'dsa-rescue',
  },
  {
    id: 'dsa-off-by-one',
    title: 'Off-by-One Loop Error',
    category: 'DSA',
    severity: 'TRICKY',
    plainEnglish:
      'Binary search or sliding-window bounds use `<` instead of `<=` (or `hi = n - 1` vs `hi = n`), skipping the final element.',
    brokenCode: `while lo < hi: # Skips check when lo == hi
    mid = (lo + hi) // 2
    if arr[mid] == target: return mid`,
    fixedCode: `while lo <= hi:
    mid = lo + (hi - lo) // 2
    if arr[mid] == target: return mid`,
    quickFixTip: 'Dry-run your loop on a 1-element and 2-element array in viva/labs to catch `<` vs `<=` bugs.',
    relatedCategory: 'dsa-rescue',
  },
  {
    id: 'dsa-tle',
    title: 'Time Limit Exceeded (O(n^2) vs O(n log n))',
    category: 'DSA',
    severity: 'WARNING',
    plainEnglish:
      'Nested loops or repeated linear scans run in quadratic time (`O(n^2)`), timing out when `n >= 10^5`.',
    brokenCode: `for i in range(len(nums)):
    for j in range(i + 1, len(nums)):
        if nums[i] + nums[j] == target: return [i, j]`,
    fixedCode: `seen = {}
for i, x in enumerate(nums):
    if target - x in seen: return [seen[target - x], i]
    seen[x] = i`,
    quickFixTip: 'Replace nested search loops with a HashMap (`O(n)`), sorting + two pointers (`O(n log n)`), or prefix sums.',
    relatedCategory: 'dsa-rescue',
  },

  // Scripting
  {
    id: 'script-indent-token',
    title: 'IndentationError / Unexpected Token',
    category: 'Scripting',
    severity: 'WARNING',
    plainEnglish:
      'Mixed tabs and spaces in Python, or missing spaces inside Bash `[ ... ]` brackets / around `=` in assignments.',
    brokenCode: `PORT = 8080 # Bash fails on spaces around =
if [$PORT -eq 8080]; then echo "OK"; fi`,
    fixedCode: `PORT=8080
if [ "$PORT" -eq 8080 ]; then echo "OK"; fi`,
    quickFixTip: 'In Bash: no spaces around `=`, and mandatory spaces inside `[ "$VAR" ... ]`.',
    relatedCategory: 'scripting-rescue',
  },
  {
    id: 'script-undef-var',
    title: 'Undefined Variable / ReferenceError',
    category: 'Scripting',
    severity: 'CRITICAL',
    plainEnglish:
      'A typo in a variable name or reading an unset environment variable silently expands to empty string in Bash or crashes in Python/JS.',
    brokenCode: `#!/usr/bin/env bash
rm -rf "$TARGET_DIR/cache" # Deletes /cache if unset!`,
    fixedCode: `#!/usr/bin/env bash
set -euo pipefail
rm -rf "\${TARGET_DIR:?TARGET_DIR is required}/cache"`,
    quickFixTip: 'Enable `set -euo pipefail` in Bash and use `${VAR:?msg}` so unset variables fail immediately.',
    relatedCategory: 'scripting-rescue',
  },
  {
    id: 'script-perm-denied',
    title: 'Permission Denied (chmod +x)',
    category: 'Scripting',
    severity: 'WARNING',
    plainEnglish:
      'Running `./deploy.sh` fails because the script lacks executable permissions or has a broken `#!` shebang.',
    brokenCode: `#!/bin/bsah
./deploy.sh # -> Permission denied / bad interpreter`,
    fixedCode: `#!/usr/bin/env bash
# Run: chmod +x deploy.sh && ./deploy.sh`,
    quickFixTip: 'Use `#!/usr/bin/env bash` on line 1 and grant execute permission with `chmod +x script.sh`.',
    relatedCategory: 'scripting-rescue',
  },

  // Networks
  {
    id: 'net-conn-refused',
    title: 'Connection Refused / Timeout',
    category: 'Networks',
    severity: 'CRITICAL',
    plainEnglish:
      '`Connection Refused` means no process is listening on that IP/port (e.g. bound to `127.0.0.1`); `Timeout` means a firewall or wrong subnet/gateway is dropping packets.',
    brokenCode: `{
  "webServer": { "bindHost": "127.0.0.1", "port": 8080 },
  "firewall": { "allowInboundPorts": [80] }
}`,
    fixedCode: `{
  "webServer": { "bindHost": "0.0.0.0", "port": 8080 },
  "firewall": { "allowInboundPorts": [80, 8080] }
}`,
    quickFixTip: 'Bind LAN-facing services to `0.0.0.0`, verify the port matches, and check firewall/subnet/gateway rules.',
    relatedCategory: 'networks-rescue',
  },
  {
    id: 'net-404-vs-500',
    title: '404 Not Found vs 500 Internal Server Error',
    category: 'Networks',
    severity: 'WARNING',
    plainEnglish:
      '`404` is a client/routing mismatch (wrong URL path or endpoint); `500` means the route matched but the server crashed while handling it.',
    brokenCode: `{
  "backend": { "healthEndpoint": "/health" },
  "loadBalancer": { "healthCheckPath": "/healthz" }
}`,
    fixedCode: `{
  "backend": { "healthEndpoint": "/health" },
  "loadBalancer": { "healthCheckPath": "/health" }
}`,
    quickFixTip: '`4xx` = client/path/auth issue; `5xx` = server crash or upstream failure (`502` = bad proxy target).',
    relatedCategory: 'networks-rescue',
  },
  {
    id: 'net-cors-blocked',
    title: 'CORS Policy Blocked',
    category: 'Networks',
    severity: 'TRICKY',
    plainEnglish:
      'Browser blocks frontend requests to an API on a different origin because the server did not return `Access-Control-Allow-Origin`.',
    brokenCode: `{
  "frontendOrigin": "http://localhost:5173",
  "apiCors": { "allowOrigin": "http://localhost:3000" }
}`,
    fixedCode: `{
  "frontendOrigin": "http://localhost:5173",
  "apiCors": { "allowOrigin": "http://localhost:5173" }
}`,
    quickFixTip: 'CORS is enforced by the browser—configure the *backend* to allow your frontend’s exact scheme + host + port.',
    relatedCategory: 'networks-rescue',
  },
];
