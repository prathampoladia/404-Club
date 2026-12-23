export const C_LEVELS = [
  {
    id: 'c-01-sensor-bounds',
    title: 'Sensor Array Overrun',
    categoryId: 'c-rescue',
    difficulty: 'Easy',
    xp: 100,
    language: 'c',
    brief: 'The telemetry loop reads one element past the 5-element sensor array, causing garbage values.',
    starterCode: `#include <stdio.h>
int sum_sensors(const int s[], int n) {
    int total = 0;
    for (int i = 0; i <= n; i++) total += s[i];
    return total;
}`,
    expectedFix: 'Change `i <= n` to `i < n` so the loop stops at index `n - 1`.',
    hint: 'In C, valid indices for an array of size `n` are `0` to `n - 1`.',
    order: 1,
  },
  {
    id: 'c-02-null-terminator',
    title: 'Missing String Terminator',
    categoryId: 'c-rescue',
    difficulty: 'Easy',
    xp: 100,
    language: 'c',
    brief: 'Copying characters into `buf` omits the null terminator, making `printf` print random memory.',
    starterCode: `#include <stdio.h>
void make_tag(char buf[4]) {
    buf[0] = '4'; buf[1] = '0'; buf[2] = '4';
    printf("%s\\n", buf);
}`,
    expectedFix: "Set `buf[3] = '\\0';` before calling `printf`.",
    hint: 'C strings must end with a zero byte (`\\0`).',
    order: 2,
  },
  {
    id: 'c-03-integer-division',
    title: 'Zeroed Percentage',
    categoryId: 'c-rescue',
    difficulty: 'Easy',
    xp: 100,
    language: 'c',
    brief: 'Computing `passed / total * 100.0` always returns `0.0` when `passed < total`.',
    starterCode: `double pass_rate(int passed, int total) {
    return (passed / total) * 100.0;
}`,
    expectedFix: 'Cast `passed` or `total` to `double`, e.g. `((double)passed / total) * 100.0`.',
    hint: 'Dividing two `int` values in C truncates the fractional part before multiplying.',
    order: 3,
  },
  {
    id: 'c-04-assign-in-if',
    title: 'Always-True Auth Check',
    categoryId: 'c-rescue',
    difficulty: 'Easy',
    xp: 100,
    language: 'c',
    brief: 'Every user is granted admin access because `=` was used instead of `==`.',
    starterCode: `int check_admin(int role) {
    if (role = 1) return 1;
    return 0;
}`,
    expectedFix: 'Replace `role = 1` with `role == 1`.',
    hint: 'Single `=` assigns a value; comparison requires `==`.',
    order: 4,
  },
  {
    id: 'c-05-semicolon-for',
    title: 'Empty Loop Body',
    categoryId: 'c-rescue',
    difficulty: 'Easy',
    xp: 100,
    language: 'c',
    brief: 'A stray semicolon after the `for` header causes `count` to increment only once.',
    starterCode: `int count_up(int n) {
    int count = 0;
    for (int i = 0; i < n; i++); {
        count++;
    }
    return count;
}`,
    expectedFix: 'Remove the semicolon immediately after `for (int i = 0; i < n; i++)`.',
    hint: 'Look closely at the end of the `for (...)` line.',
    order: 5,
  },
  {
    id: 'c-06-uninitialized-sum',
    title: 'Garbage Accumulator',
    categoryId: 'c-rescue',
    difficulty: 'Easy',
    xp: 100,
    language: 'c',
    brief: 'The accumulator `sum` is never initialized, producing unpredictable totals.',
    starterCode: `int array_sum(const int a[], int n) {
    int sum;
    for (int i = 0; i < n; i++) sum += a[i];
    return sum;
}`,
    expectedFix: 'Initialize `int sum = 0;`.',
    hint: 'Local variables in C are not automatically zeroed.',
    order: 6,
  },
  {
    id: 'c-07-swap-by-value',
    title: 'Broken Swap Function',
    categoryId: 'c-rescue',
    difficulty: 'Easy',
    xp: 110,
    language: 'c',
    brief: 'Calling `swap(a, b)` leaves the caller variables unchanged.',
    starterCode: `void swap(int x, int y) {
    int tmp = x;
    x = y;
    y = tmp;
}`,
    expectedFix: 'Accept pointers `int *x, int *y` and dereference them (`*x`, `*y`).',
    hint: 'C passes arguments by value; pass addresses to mutate caller variables.',
    order: 7,
  },
  {
    id: 'c-08-scanf-ampersand',
    title: 'Scanf Crash on Input',
    categoryId: 'c-rescue',
    difficulty: 'Easy',
    xp: 100,
    language: 'c',
    brief: '`scanf` crashes with a segfault when reading an integer.',
    starterCode: `#include <stdio.h>
int read_port(void) {
    int port = 0;
    scanf("%d", port);
    return port;
}`,
    expectedFix: 'Pass `&port` to `scanf("%d", &port)`.',
    hint: '`scanf` needs the memory address of the variable.',
    order: 8,
  },
  {
    id: 'c-09-switch-fallthrough',
    title: 'Switch Case Fallthrough',
    categoryId: 'c-rescue',
    difficulty: 'Easy',
    xp: 110,
    language: 'c',
    brief: 'Status code `1` falls through into case `2` and returns the wrong label.',
    starterCode: `const char* status_name(int code) {
    const char *msg = "UNKNOWN";
    switch (code) {
        case 1: msg = "OK";
        case 2: msg = "WARN"; break;
    }
    return msg;
}`,
    expectedFix: 'Add `break;` after `msg = "OK";`.',
    hint: 'C `switch` cases fall through unless terminated.',
    order: 9,
  },
  {
    id: 'c-10-strlen-buffer',
    title: 'Buffer Too Small for Strcpy',
    categoryId: 'c-rescue',
    difficulty: 'Easy',
    xp: 110,
    language: 'c',
    brief: 'Copying `"hello"` (5 chars + null) into `char dst[5]` overflows by 1 byte.',
    starterCode: `#include <string.h>
void copy_greeting(void) {
    char dst[5];
    strcpy(dst, "hello");
}`,
    expectedFix: 'Allocate at least `char dst[6];` (or use `strncpy` with sized buffer) to fit the null terminator.',
    hint: 'A 5-letter string requires 6 bytes in C.',
    order: 10,
  },
  {
    id: 'c-11-char-eof',
    title: 'EOF Truncated to Char',
    categoryId: 'c-rescue',
    difficulty: 'Easy',
    xp: 110,
    language: 'c',
    brief: 'Storing `getchar()` in `char` instead of `int` breaks `EOF` detection on unsigned-char platforms.',
    starterCode: `#include <stdio.h>
int count_chars(void) {
    char c;
    int n = 0;
    while ((c = getchar()) != EOF) n++;
    return n;
}`,
    expectedFix: 'Declare `int c;` instead of `char c;`.',
    hint: '`EOF` is `-1` (an `int`), which does not fit reliably in `char`.',
    order: 11,
  },
  {
    id: 'c-12-sizeof-array-param',
    title: 'Sizeof Pointer Trap',
    categoryId: 'c-rescue',
    difficulty: 'Easy',
    xp: 120,
    language: 'c',
    brief: '`sizeof(arr)` inside a function returns pointer size instead of array byte length.',
    starterCode: `#include <stddef.h>
size_t count_ints(int arr[]) {
    return sizeof(arr) / sizeof(arr[0]);
}`,
    expectedFix: 'Pass the element count `size_t n` as a parameter and return `n` instead of computing `sizeof(arr)`.',
    hint: 'Array parameters decay to pointers in C functions.',
    order: 12,
  },
  {
    id: 'c-13-unsigned-underflow',
    title: 'Infinite Unsigned Countdown',
    categoryId: 'c-rescue',
    difficulty: 'Easy',
    xp: 120,
    language: 'c',
    brief: 'Looping `size_t i = n - 1; i >= 0; i--` never terminates because `size_t` wraps around.',
    starterCode: `#include <stddef.h>
void clear_reverse(int a[], size_t n) {
    for (size_t i = n - 1; i >= 0; i--) {
        a[i] = 0;
    }
}`,
    expectedFix: 'Use a signed index `int i` or loop `for (size_t i = n; i > 0; i--) a[i - 1] = 0;`.',
    hint: 'An unsigned integer is always `>= 0`.',
    order: 13,
  },
  {
    id: 'c-14-strcmp-bool',
    title: 'Inverted Strcmp Check',
    categoryId: 'c-rescue',
    difficulty: 'Easy',
    xp: 100,
    language: 'c',
    brief: '`if (strcmp(a, b))` treats equal strings as false because `strcmp` returns `0` on match.',
    starterCode: `#include <string.h>
int is_root(const char *user) {
    if (strcmp(user, "root")) return 1;
    return 0;
}`,
    expectedFix: 'Check `if (strcmp(user, "root") == 0)`.',
    hint: '`strcmp` returns `0` when two strings are identical.',
    order: 14,
  },
  {
    id: 'c-15-macro-precedence',
    title: 'Macro Precedence Bug',
    categoryId: 'c-rescue',
    difficulty: 'Easy',
    xp: 120,
    language: 'c',
    brief: '`SQUARE(1 + 2)` expands to `1 + 2 * 1 + 2` (5) instead of 9.',
    starterCode: `#define SQUARE(x) x * x
int calc(void) {
    return SQUARE(1 + 2);
}`,
    expectedFix: 'Parenthesize macro parameters and expansion: `#define SQUARE(x) ((x) * (x))`.',
    hint: 'Preprocessor macros perform raw text substitution.',
    order: 15,
  },
  {
    id: 'c-16-div-by-zero',
    title: 'Unchecked Zero Divisor',
    categoryId: 'c-rescue',
    difficulty: 'Easy',
    xp: 100,
    language: 'c',
    brief: 'Calling `safe_avg(sum, 0)` crashes with `SIGFPE` (division by zero).',
    starterCode: `int safe_avg(int sum, int count) {
    return sum / count;
}`,
    expectedFix: 'Guard `if (count == 0) return 0;` before dividing.',
    hint: 'Check `count` before performing `/`.',
    order: 16,
  },
  {
    id: 'c-17-dangling-else',
    title: 'Dangling Else Binding',
    categoryId: 'c-rescue',
    difficulty: 'Easy',
    xp: 110,
    language: 'c',
    brief: 'The `else` binds to the inner `if` instead of the outer `if` due to missing braces.',
    starterCode: `int gate(int a, int b) {
    if (a > 0)
        if (b > 0) return 1;
    else
        return -1;
    return 0;
}`,
    expectedFix: 'Wrap the outer `if (a > 0)` body in `{ ... }` so `else` pairs with `if (a > 0)`.',
    hint: 'In C, `else` always attaches to the nearest unmatched `if`.',
    order: 17,
  },
  {
    id: 'c-18-bitwise-vs-logical',
    title: 'Bitwise AND in Condition',
    categoryId: 'c-rescue',
    difficulty: 'Easy',
    xp: 110,
    language: 'c',
    brief: '`if (a & b)` fails when `a = 1` and `b = 2` because `1 & 2 == 0`.',
    starterCode: `int both_nonzero(int a, int b) {
    if (a & b) return 1;
    return 0;
}`,
    expectedFix: 'Replace bitwise `&` with logical `&&` (`if (a && b)`).',
    hint: 'Use logical AND `&&` for truthiness checks.',
    order: 18,
  },
  {
    id: 'c-19-float-equality',
    title: 'Strict Float Equality',
    categoryId: 'c-rescue',
    difficulty: 'Easy',
    xp: 120,
    language: 'c',
    brief: '`0.1 + 0.2 == 0.3` evaluates to false in IEEE-754 floating point.',
    starterCode: `int approx_third(double x) {
    return x == 0.3;
}`,
    expectedFix: 'Use an epsilon tolerance check such as `fabs(x - 0.3) < 1e-9` (with `<math.h>`).',
    hint: 'Floating-point arithmetic has tiny rounding errors; compare with a tolerance.',
    order: 19,
  },
  {
    id: 'c-20-missing-return',
    title: 'Missing Return Path',
    categoryId: 'c-rescue',
    difficulty: 'Easy',
    xp: 100,
    language: 'c',
    brief: 'When `x <= 0`, `abs_val` falls off the end of a non-void function without returning.',
    starterCode: `int abs_val(int x) {
    if (x < 0) return -x;
    if (x > 0) return x;
}`,
    expectedFix: 'Return `0` (or use `return x < 0 ? -x : x;`) so all paths return a value.',
    hint: 'What happens when `x == 0`?',
    order: 20,
  },
  {
    id: 'c-21-dangling-stack-ptr',
    title: 'Dangling Stack Pointer',
    categoryId: 'c-rescue',
    difficulty: 'Medium',
    xp: 150,
    language: 'c',
    brief: '`make_port` returns the address of a local stack variable that is destroyed on return.',
    starterCode: `int* make_port(void) {
    int port = 8080;
    return &port;
}`,
    expectedFix: 'Return `int` by value (`return 8080;`) or allocate with `malloc(sizeof(int))`.',
    hint: 'Local variables live on the stack and vanish when the function returns.',
    order: 21,
  },
  {
    id: 'c-22-malloc-sizeof-ptr',
    title: 'Wrong Sizeof in Malloc',
    categoryId: 'c-rescue',
    difficulty: 'Medium',
    xp: 150,
    language: 'c',
    brief: '`malloc(n * sizeof(p))` allocates pointer size instead of `struct Node` size.',
    starterCode: `#include <stdlib.h>
struct Node { int val; struct Node *next; double weight; };
struct Node* alloc_nodes(int n) {
    struct Node *p = malloc(n * sizeof(p));
    return p;
}`,
    expectedFix: 'Use `sizeof(*p)` or `sizeof(struct Node)` in `malloc`.',
    hint: '`sizeof(p)` is the size of a pointer (4 or 8 bytes), not the struct.',
    order: 22,
  },
  {
    id: 'c-23-memory-leak-early-return',
    title: 'Leak on Error Path',
    categoryId: 'c-rescue',
    difficulty: 'Medium',
    xp: 150,
    language: 'c',
    brief: 'If `ok == 0`, `process` returns `-1` without freeing `buf`.',
    starterCode: `#include <stdlib.h>
int process(int ok) {
    char *buf = malloc(256);
    if (!buf) return -1;
    if (!ok) return -1;
    free(buf);
    return 0;
}`,
    expectedFix: 'Call `free(buf);` before returning `-1` when `!ok`.',
    hint: 'Every early return after `malloc` must release `buf`.',
    order: 23,
  },
  {
    id: 'c-24-double-free',
    title: 'Double Free Crash',
    categoryId: 'c-rescue',
    difficulty: 'Medium',
    xp: 160,
    language: 'c',
    brief: '`cleanup` frees `ptr` twice, corrupting the heap.',
    starterCode: `#include <stdlib.h>
void cleanup(int *ptr, int flag) {
    if (flag) free(ptr);
    free(ptr);
}`,
    expectedFix: 'Set `ptr = NULL;` after freeing, or remove the duplicate `free(ptr)` call.',
    hint: 'Freeing the same non-null pointer twice is undefined behavior.',
    order: 24,
  },
  {
    id: 'c-25-use-after-free',
    title: 'Use After Free',
    categoryId: 'c-rescue',
    difficulty: 'Medium',
    xp: 160,
    language: 'c',
    brief: '`read_and_free` reads `p[0]` after calling `free(p)`.',
    starterCode: `#include <stdlib.h>
int read_and_free(int *p) {
    free(p);
    return p[0];
}`,
    expectedFix: 'Save `int val = p[0];` before `free(p);` and then `return val;`.',
    hint: 'Read the value before releasing the memory.',
    order: 25,
  },
  {
    id: 'c-26-null-deref-malloc',
    title: 'Unchecked Malloc Null',
    categoryId: 'c-rescue',
    difficulty: 'Medium',
    xp: 150,
    language: 'c',
    brief: 'Writing to `buf[0]` without checking if `malloc` returned `NULL` crashes under OOM.',
    starterCode: `#include <stdlib.h>
char* init_buf(size_t n) {
    char *buf = malloc(n);
    buf[0] = '\\0';
    return buf;
}`,
    expectedFix: 'Check `if (!buf) return NULL;` before writing `buf[0]`.',
    hint: '`malloc` returns `NULL` when allocation fails.',
    order: 26,
  },
  {
    id: 'c-27-realloc-overwrite',
    title: 'Realloc Leak on Failure',
    categoryId: 'c-rescue',
    difficulty: 'Medium',
    xp: 170,
    language: 'c',
    brief: 'Assigning `ptr = realloc(ptr, new_sz)` directly loses the original pointer if `realloc` returns `NULL`.',
    starterCode: `#include <stdlib.h>
int* grow(int *ptr, size_t new_sz) {
    ptr = realloc(ptr, new_sz);
    return ptr;
}`,
    expectedFix: 'Store `realloc` result in a temporary pointer `int *tmp = realloc(ptr, new_sz);`, check `if (!tmp)`, and handle/preserve `ptr`.',
    hint: 'Never overwrite the only pointer to your buffer before checking `realloc` for `NULL`.',
    order: 27,
  },
  {
    id: 'c-28-gets-overflow',
    title: 'Unsafe Input Buffer',
    categoryId: 'c-rescue',
    difficulty: 'Medium',
    xp: 160,
    language: 'c',
    brief: 'Using `gets(name)` allows unbounded stack buffer overflow.',
    starterCode: `#include <stdio.h>
void read_name(void) {
    char name[32];
    gets(name);
    printf("%s\\n", name);
}`,
    expectedFix: 'Replace `gets(name)` with `fgets(name, sizeof(name), stdin)`.',
    hint: 'Use a bounded input function that knows the buffer size.',
    order: 28,
  },
  {
    id: 'c-29-format-string-vuln',
    title: 'Format String Injection',
    categoryId: 'c-rescue',
    difficulty: 'Medium',
    xp: 170,
    language: 'c',
    brief: 'Passing user input directly as the format string to `printf(msg)` exposes stack memory.',
    starterCode: `#include <stdio.h>
void log_msg(const char *msg) {
    printf(msg);
}`,
    expectedFix: 'Use `printf("%s", msg);` instead of `printf(msg);`.',
    hint: 'Never pass an untrusted string as the first argument to `printf`.',
    order: 29,
  },
  {
    id: 'c-30-strcpy-no-nul',
    title: 'Strncpy Missing Nul',
    categoryId: 'c-rescue',
    difficulty: 'Medium',
    xp: 160,
    language: 'c',
    brief: '`strncpy(dst, src, sizeof(dst))` leaves `dst` unterminated when `strlen(src) >= sizeof(dst)`.',
    starterCode: `#include <string.h>
void safe_copy(char dst[8], const char *src) {
    strncpy(dst, src, 8);
}`,
    expectedFix: "Force null termination with `dst[7] = '\\0';` (or copy max `7` chars and terminate).",
    hint: '`strncpy` does not guarantee a trailing `\\0` if `src` fills the buffer.',
    order: 30,
  },
  {
    id: 'c-31-ptr-arith-scaling',
    title: 'Double Pointer Scaling',
    categoryId: 'c-rescue',
    difficulty: 'Medium',
    xp: 160,
    language: 'c',
    brief: 'Adding `i * sizeof(int)` to an `int *` advances by `4 * i` ints instead of `i` ints.',
    starterCode: `int get_elem(const int *base, int i) {
    return *(base + i * sizeof(int));
}`,
    expectedFix: 'Use `*(base + i)` or `base[i]`.',
    hint: 'Pointer arithmetic in C automatically scales by `sizeof(*base)`.',
    order: 31,
  },
  {
    id: 'c-32-const-ptr-cast',
    title: 'Buffer String Literal Mutation',
    categoryId: 'c-rescue',
    difficulty: 'Medium',
    xp: 150,
    language: 'c',
    brief: 'Modifying a string literal via `char *s = "abc"` causes a segfault on read-only memory.',
    starterCode: `void fix_first(void) {
    char *s = "abc";
    s[0] = 'A';
}`,
    expectedFix: 'Declare `char s[] = "abc";` so the string is copied into a mutable stack array.',
    hint: 'String literals live in read-only memory; use an array `char s[]` to mutate.',
    order: 32,
  },
  {
    id: 'c-33-struct-padding-memcmp',
    title: 'Struct Memcmp Padding Bug',
    categoryId: 'c-rescue',
    difficulty: 'Medium',
    xp: 170,
    language: 'c',
    brief: 'Comparing two structs with `memcmp` fails randomly due to uninitialized padding bytes.',
    starterCode: `#include <string.h>
struct Packet { char tag; int id; };
int same_packet(struct Packet a, struct Packet b) {
    return memcmp(&a, &b, sizeof(struct Packet)) == 0;
}`,
    expectedFix: 'Compare fields explicitly: `return a.tag == b.tag && a.id == b.id;`.',
    hint: 'Structs can contain uninitialized padding bytes between fields.',
    order: 33,
  },
  {
    id: 'c-34-signed-shift-ub',
    title: 'Signed Left Shift Overflow',
    categoryId: 'c-rescue',
    difficulty: 'Medium',
    xp: 170,
    language: 'c',
    brief: 'Left-shifting signed `1` by `31` invokes undefined behavior in C.',
    starterCode: `int high_bit(void) {
    return 1 << 31;
}`,
    expectedFix: 'Use unsigned literal `1U << 31` and return `unsigned int` (or `uint32_t`).',
    hint: 'Shift an unsigned constant (`1U`) when setting the sign bit.',
    order: 34,
  },
  {
    id: 'c-35-fclose-leak',
    title: 'Leaked File Descriptor',
    categoryId: 'c-rescue',
    difficulty: 'Medium',
    xp: 150,
    language: 'c',
    brief: '`read_first_byte` opens a file with `fopen` and returns without calling `fclose`.',
    starterCode: `#include <stdio.h>
int read_first_byte(const char *path) {
    FILE *fp = fopen(path, "rb");
    if (!fp) return -1;
    return fgetc(fp);
}`,
    expectedFix: 'Save `int ch = fgetc(fp);`, call `fclose(fp);`, and return `ch`.',
    hint: 'Every `fopen` needs a matching `fclose`.',
    order: 35,
  },
  {
    id: 'c-36-va-end-missing',
    title: 'Variadic Function Missing va_end',
    categoryId: 'c-rescue',
    difficulty: 'Medium',
    xp: 170,
    language: 'c',
    brief: '`sum_var` calls `va_start` without calling `va_end` before returning.',
    starterCode: `#include <stdarg.h>
int sum_var(int n, ...) {
    va_list ap;
    va_start(ap, n);
    int s = 0;
    for (int i = 0; i < n; i++) s += va_arg(ap, int);
    return s;
}`,
    expectedFix: 'Call `va_end(ap);` before `return s;`.',
    hint: 'Every `va_start` must be paired with `va_end`.',
    order: 36,
  },
  {
    id: 'c-37-qsort-comparator',
    title: 'Qsort Subtraction Overflow',
    categoryId: 'c-rescue',
    difficulty: 'Medium',
    xp: 180,
    language: 'c',
    brief: 'Returning `*a - *b` in a `qsort` comparator overflows for extreme `INT_MIN`/`INT_MAX` values.',
    starterCode: `int cmp_ints(const void *pa, const void *pb) {
    int a = *(const int *)pa;
    int b = *(const int *)pb;
    return a - b;
}`,
    expectedFix: 'Use relational comparison: `return (a > b) - (a < b);`.',
    hint: 'Avoid subtracting two arbitrary `int` values to compare them.',
    order: 37,
  },
  {
    id: 'c-38-strcat-self-overlap',
    title: 'Memcpy Overlapping Buffers',
    categoryId: 'c-rescue',
    difficulty: 'Medium',
    xp: 170,
    language: 'c',
    brief: 'Shifting elements right with `memcpy(a + 1, a, ...)` has undefined behavior on overlapping memory.',
    starterCode: `#include <string.h>
void shift_right(int a[], int n) {
    memcpy(a + 1, a, (n - 1) * sizeof(int));
}`,
    expectedFix: 'Replace `memcpy` with `memmove(a + 1, a, (n - 1) * sizeof(int));`.',
    hint: 'Use `memmove` when source and destination memory regions overlap.',
    order: 38,
  },
  {
    id: 'c-39-strtok-literal',
    title: 'Strtok on String Literal',
    categoryId: 'c-rescue',
    difficulty: 'Medium',
    xp: 160,
    language: 'c',
    brief: '`strtok` mutates its input string in place, crashing when passed a string literal.',
    starterCode: `#include <string.h>
char* first_token(void) {
    char *s = "a,b,c";
    return strtok(s, ",");
}`,
    expectedFix: 'Use a mutable array `char s[] = "a,b,c";` (or `strdup`) instead of a string literal pointer.',
    hint: '`strtok` writes `\\0` into the string it tokenizes.',
    order: 39,
  },
  {
    id: 'c-40-macro-double-eval',
    title: 'Macro Side-Effect Bug',
    categoryId: 'c-rescue',
    difficulty: 'Medium',
    xp: 180,
    language: 'c',
    brief: '`MAX(i++, j++)` increments the larger variable twice.',
    starterCode: `#define MAX(a, b) ((a) > (b) ? (a) : (b))
int pick(int i, int j) {
    return MAX(i++, j++);
}`,
    expectedFix: 'Replace the macro with an `inline int max_int(int a, int b) { return a > b ? a : b; }` function.',
    hint: 'Macros evaluate arguments multiple times; functions evaluate arguments once.',
    order: 40,
  },
  {
    id: 'c-41-strict-aliasing',
    title: 'Strict Aliasing Violation',
    categoryId: 'c-rescue',
    difficulty: 'Hard',
    xp: 220,
    language: 'c',
    brief: 'Reinterpreting a `float *` as `uint32_t *` violates C strict aliasing rules under `-O2`.',
    starterCode: `#include <stdint.h>
uint32_t float_bits(float f) {
    return *(uint32_t *)&f;
}`,
    expectedFix: 'Use `memcpy(&bits, &f, sizeof(bits));` into a `uint32_t bits;` variable.',
    hint: '`memcpy` is the standard, aliasing-safe way to type-pun bytes in C.',
    order: 41,
  },
  {
    id: 'c-42-buffer-int-overflow',
    title: 'Integer Overflow in Alloc',
    categoryId: 'c-rescue',
    difficulty: 'Hard',
    xp: 230,
    language: 'c',
    brief: '`count * elem_size` overflows `size_t` before `malloc`, allocating a tiny buffer.',
    starterCode: `#include <stdlib.h>
#include <stdint.h>
void* safe_array(size_t count, size_t elem_size) {
    return malloc(count * elem_size);
}`,
    expectedFix: 'Check `if (elem_size != 0 && count > SIZE_MAX / elem_size) return NULL;` (or use `calloc(count, elem_size)`).',
    hint: 'Validate multiplication before passing the product to `malloc`.',
    order: 42,
  },
  {
    id: 'c-43-double-pointer-free',
    title: 'Caller Pointer Not Nulled',
    categoryId: 'c-rescue',
    difficulty: 'Hard',
    xp: 210,
    language: 'c',
    brief: '`safe_free(void *p)` sets its local copy to `NULL`, leaving the caller with a dangling pointer.',
    starterCode: `#include <stdlib.h>
void safe_free(void *p) {
    free(p);
    p = NULL;
}`,
    expectedFix: 'Take `void **p`, free `*p`, and set `*p = NULL;` (checking `if (p && *p)`).',
    hint: 'To null out the caller’s pointer, pass a pointer-to-pointer.',
    order: 43,
  },
  {
    id: 'c-44-snprintf-truncation',
    title: 'Unchecked Snprintf Return',
    categoryId: 'c-rescue',
    difficulty: 'Hard',
    xp: 220,
    language: 'c',
    brief: 'Using `snprintf` return value directly as bytes written causes out-of-bounds access when truncated.',
    starterCode: `#include <stdio.h>
int append_tag(char *buf, size_t sz, const char *tag) {
    int n = snprintf(buf, sz, "[%s]", tag);
    buf[n] = '\\n';
    return n;
}`,
    expectedFix: 'Check `if (n < 0 || (size_t)n >= sz)` to handle truncation/error instead of indexing `buf[n]`.',
    hint: '`snprintf` returns the number of characters that *would* have been written, not what fit.',
    order: 44,
  },
  {
    id: 'c-45-volatile-signal-flag',
    title: 'Signal Flag Optimized Away',
    categoryId: 'c-rescue',
    difficulty: 'Hard',
    xp: 230,
    language: 'c',
    brief: 'The compiler caches `stop` in a register inside the `while (!stop)` loop so the signal handler never stops it.',
    starterCode: `#include <signal.h>
static int stop = 0;
void on_sig(int s) { (void)s; stop = 1; }
void wait_stop(void) {
    signal(SIGINT, on_sig);
    while (!stop) {}
}`,
    expectedFix: 'Declare `static volatile sig_atomic_t stop = 0;`.',
    hint: 'Signal-modified globals need `volatile sig_atomic_t`.',
    order: 45,
  },
  {
    id: 'c-46-flex-array-sizeof',
    title: 'Flexible Array Member Misalloc',
    categoryId: 'c-rescue',
    difficulty: 'Hard',
    xp: 240,
    language: 'c',
    brief: 'Allocating `sizeof(struct Msg)` omits space for the flexible array `data[]`.',
    starterCode: `#include <stdlib.h>
struct Msg { int len; char data[]; };
struct Msg* make_msg(int len) {
    struct Msg *m = malloc(sizeof(struct Msg));
    if (m) m->len = len;
    return m;
}`,
    expectedFix: 'Allocate `malloc(sizeof(struct Msg) + (size_t)len)` (with `len >= 0` check).',
    hint: 'Flexible array members contribute 0 bytes to `sizeof(struct Msg)`.',
    order: 46,
  },
  {
    id: 'c-47-linked-list-free-order',
    title: 'List Free Reads Freed Node',
    categoryId: 'c-rescue',
    difficulty: 'Hard',
    xp: 210,
    language: 'c',
    brief: 'Advancing `cur = cur->next` after `free(cur)` reads freed memory.',
    starterCode: `#include <stdlib.h>
struct Node { int v; struct Node *next; };
void free_list(struct Node *cur) {
    while (cur) {
        free(cur);
        cur = cur->next;
    }
}`,
    expectedFix: 'Save `struct Node *next = cur->next;` before calling `free(cur);`, then set `cur = next;`.',
    hint: 'Store `cur->next` before freeing `cur`.',
    order: 47,
  },
  {
    id: 'c-48-unaligned-cast',
    title: 'Unaligned Buffer Cast',
    categoryId: 'c-rescue',
    difficulty: 'Hard',
    xp: 240,
    language: 'c',
    brief: 'Casting `const uint8_t *buf + 1` to `const uint32_t *` causes unaligned memory access.',
    starterCode: `#include <stdint.h>
uint32_t read_u32(const uint8_t *buf) {
    return *(const uint32_t *)(buf + 1);
}`,
    expectedFix: 'Use `uint32_t val; memcpy(&val, buf + 1, sizeof(val)); return val;`.',
    hint: '`memcpy` safely reads unaligned bytes without UB.',
    order: 48,
  },
  {
    id: 'c-49-race-nonreentrant-strtok',
    title: 'Thread-Unsafe Strtok',
    categoryId: 'c-rescue',
    difficulty: 'Hard',
    xp: 230,
    language: 'c',
    brief: 'Using `strtok` across concurrent threads corrupts shared static state.',
    starterCode: `#include <string.h>
char* next_tok(char *s, const char *delim) {
    return strtok(s, delim);
}`,
    expectedFix: 'Use `strtok_r(s, delim, &saveptr)` with a caller-supplied `char *saveptr` context.',
    hint: 'Use the reentrant version of `strtok` with an explicit state pointer.',
    order: 49,
  },
  {
    id: 'c-50-off-by-one-ring-wrap',
    title: 'Ring Buffer Wrap Bug',
    categoryId: 'c-rescue',
    difficulty: 'Hard',
    xp: 250,
    language: 'c',
    brief: 'The ring buffer checks `head == cap` after incrementing, skipping wrap-around when `head` exceeds `cap - 1`.',
    starterCode: `int next_idx(int head, int cap) {
    head++;
    if (head > cap) head = 0;
    return head;
}`,
    expectedFix: 'Wrap when `head >= cap` (or use `return (head + 1) % cap;`).',
    hint: 'Valid ring buffer indices are `0` to `cap - 1`.',
    order: 50,
  },
];
