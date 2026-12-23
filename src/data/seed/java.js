export const JAVA_LEVELS = [
  {
    id: 'java-01-string-equals',
    title: 'Admin Gatekeeper Failure',
    categoryId: 'java-rescue',
    difficulty: 'Easy',
    xp: 100,
    language: 'java',
    brief: '`isAdminRole(new String("ADMIN"))` returns `false` because `==` compares references.',
    starterCode: `public class AuthGate {
    public static boolean isAdminRole(String role) {
        return role == "ADMIN";
    }
}`,
    expectedFix: 'Use `"ADMIN".equals(role)` instead of `role == "ADMIN"`.',
    hint: 'In Java, compare `String` values with `.equals()`, not `==`.',
    order: 1,
  },
  {
    id: 'java-02-null-deref',
    title: 'Null Username Crash',
    categoryId: 'java-rescue',
    difficulty: 'Easy',
    xp: 100,
    language: 'java',
    brief: '`normalize(null)` throws `NullPointerException` when calling `.trim()`.',
    starterCode: `public class UserUtil {
    public static String normalize(String name) {
        return name.trim().toLowerCase();
    }
}`,
    expectedFix: 'Check `if (name == null) return "";` before calling `.trim()`.',
    hint: 'Guard against `null` before invoking methods on `name`.',
    order: 2,
  },
  {
    id: 'java-03-int-division',
    title: 'Zeroed Quiz Score',
    categoryId: 'java-rescue',
    difficulty: 'Easy',
    xp: 100,
    language: 'java',
    brief: '`scorePercent(3, 5)` returns `0.0` due to integer division.',
    starterCode: `public class Grader {
    public static double scorePercent(int correct, int total) {
        return (correct / total) * 100.0;
    }
}`,
    expectedFix: 'Cast to `double`: `return ((double) correct / total) * 100.0;`.',
    hint: 'Integer division happens before `* 100.0`.',
    order: 3,
  },
  {
    id: 'java-04-array-length-off-by-one',
    title: 'ArrayIndexOutOfBounds',
    categoryId: 'java-rescue',
    difficulty: 'Easy',
    xp: 100,
    language: 'java',
    brief: 'Summing `nums` crashes on `i <= nums.length`.',
    starterCode: `public class Stats {
    public static int sum(int[] nums) {
        int s = 0;
        for (int i = 0; i <= nums.length; i++) s += nums[i];
        return s;
    }
}`,
    expectedFix: 'Change `i <= nums.length` to `i < nums.length`.',
    hint: 'Valid array indices stop at `nums.length - 1`.',
    order: 4,
  },
  {
    id: 'java-05-integer-cache-eq',
    title: 'Boxed Integer == 200',
    categoryId: 'java-rescue',
    difficulty: 'Easy',
    xp: 110,
    language: 'java',
    brief: '`sameId(200, 200)` returns `false` because `Integer` caching only covers `-128..127`.',
    starterCode: `public class IdCheck {
    public static boolean sameId(Integer a, Integer b) {
        return a == b;
    }
}`,
    expectedFix: 'Use `Objects.equals(a, b)` (or `a != null && a.equals(b)`).',
    hint: '`==` on `Integer` objects compares references outside `-128..127`.',
    order: 5,
  },
  {
    id: 'java-06-switch-break',
    title: 'Missing Switch Break',
    categoryId: 'java-rescue',
    difficulty: 'Easy',
    xp: 100,
    language: 'java',
    brief: 'Tier `1` falls through to tier `2` and returns `"PRO"`.',
    starterCode: `public class Tier {
    public static String label(int t) {
        String out = "FREE";
        switch (t) {
            case 1: out = "BASIC";
            case 2: out = "PRO"; break;
        }
        return out;
    }
}`,
    expectedFix: 'Add `break;` at the end of `case 1:`.',
    hint: 'Classic `switch` statements fall through without `break;`.',
    order: 6,
  },
  {
    id: 'java-07-constructor-shadow',
    title: 'Shadowed Constructor Field',
    categoryId: 'java-rescue',
    difficulty: 'Easy',
    xp: 110,
    language: 'java',
    brief: '`new Student("Aarav").name` stays `null` because the parameter shadows the field.',
    starterCode: `public class Student {
    public String name;
    public Student(String name) {
        name = name;
    }
}`,
    expectedFix: 'Use `this.name = name;`.',
    hint: 'Prefix the instance field with `this.`.',
    order: 7,
  },
  {
    id: 'java-08-list-size-vs-length',
    title: 'Empty List Index Crash',
    categoryId: 'java-rescue',
    difficulty: 'Easy',
    xp: 100,
    language: 'java',
    brief: '`lastItem` throws `IndexOutOfBoundsException` when `items` is empty.',
    starterCode: `import java.util.List;
public class QueueUtil {
    public static String lastItem(List<String> items) {
        return items.get(items.size() - 1);
    }
}`,
    expectedFix: 'Check `if (items == null || items.isEmpty()) return null;` before `items.get(...)`.',
    hint: 'Guard against an empty list before indexing `size() - 1`.',
    order: 8,
  },
  {
    id: 'java-09-string-immutable',
    title: 'Ignored String Replace',
    categoryId: 'java-rescue',
    difficulty: 'Easy',
    xp: 100,
    language: 'java',
    brief: '`clean` returns the original string unchanged because `String.replace` result is discarded.',
    starterCode: `public class Sanitizer {
    public static String clean(String s) {
        s.replace(" ", "_");
        return s;
    }
}`,
    expectedFix: 'Assign or return the result: `return s.replace(" ", "_");`.',
    hint: '`String` is immutable in Java; `.replace()` returns a new string.',
    order: 9,
  },
  {
    id: 'java-10-boolean-assign',
    title: 'Boolean Assignment in If',
    categoryId: 'java-rescue',
    difficulty: 'Easy',
    xp: 100,
    language: 'java',
    brief: '`if (active = true)` always executes the branch.',
    starterCode: `public class FeatureFlag {
    public static String state(boolean active) {
        if (active = true) return "ON";
        return "OFF";
    }
}`,
    expectedFix: 'Use `if (active)` or `if (active == true)`.',
    hint: '`=` assigns `true` instead of testing `active`.',
    order: 10,
  },
  {
    id: 'java-11-char-concat',
    title: 'Char Addition Instead of String',
    categoryId: 'java-rescue',
    difficulty: 'Easy',
    xp: 110,
    language: 'java',
    brief: '`tag()` returns `"130"` (ASCII sum) instead of `"AB"`.',
    starterCode: `public class Tag {
    public static String tag() {
        return "" + ('A' + 'B');
    }
}`,
    expectedFix: 'Remove the inner parentheses (`"" + \'A\' + \'B\'`) or use `String.valueOf(new char[]{\'A\', \'B\'})`.',
    hint: 'Adding two `char`s produces an `int` before string concatenation.',
    order: 11,
  },
  {
    id: 'java-12-override-typo',
    title: 'Broken toString Override',
    categoryId: 'java-rescue',
    difficulty: 'Easy',
    xp: 110,
    language: 'java',
    brief: '`tostring()` has wrong casing and never overrides `Object.toString()`.',
    starterCode: `public class Ticket {
    private String id = "INC-1";
    public String tostring() {
        return id;
    }
}`,
    expectedFix: 'Rename to `@Override public String toString()`.',
    hint: 'Java method names are case-sensitive (`toString`).',
    order: 12,
  },
  {
    id: 'java-13-map-null-unbox',
    title: 'Map Get Null Unboxing',
    categoryId: 'java-rescue',
    difficulty: 'Easy',
    xp: 120,
    language: 'java',
    brief: 'Unboxing `map.get(key)` to `int` throws `NullPointerException` when key is missing.',
    starterCode: `import java.util.Map;
public class ScoreMap {
    public static int getScore(Map<String, Integer> m, String k) {
        return m.get(k);
    }
}`,
    expectedFix: 'Use `return m.getOrDefault(k, 0);`.',
    hint: 'Provide a default value when a key may not exist in the map.',
    order: 13,
  },
  {
    id: 'java-14-static-vs-instance',
    title: 'Shared Static Counter',
    categoryId: 'java-rescue',
    difficulty: 'Easy',
    xp: 110,
    language: 'java',
    brief: 'All `Player` instances share one `hp` because `hp` was declared `static`.',
    starterCode: `public class Player {
    public static int hp = 100;
    public void hit(int dmg) { hp -= dmg; }
}`,
    expectedFix: 'Remove `static` from `hp` so each `Player` has its own `hp`.',
    hint: '`static` fields belong to the class, not individual objects.',
    order: 14,
  },
  {
    id: 'java-15-scanner-newline',
    title: 'Scanner Skips Line After Int',
    categoryId: 'java-rescue',
    difficulty: 'Easy',
    xp: 120,
    language: 'java',
    brief: '`nextLine()` reads an empty string right after `nextInt()` because the newline remains in the buffer.',
    starterCode: `import java.util.Scanner;
public class Input {
    public static String read(Scanner sc) {
        int id = sc.nextInt();
        return sc.nextLine();
    }
}`,
    expectedFix: 'Consume the leftover newline with an extra `sc.nextLine();` before reading the line (or use `Integer.parseInt(sc.nextLine())`).',
    hint: '`nextInt()` does not consume the trailing newline character.',
    order: 15,
  },
  {
    id: 'java-16-div-zero-guard',
    title: 'Unchecked Average Divisor',
    categoryId: 'java-rescue',
    difficulty: 'Easy',
    xp: 100,
    language: 'java',
    brief: '`avg(10, 0)` throws `ArithmeticException: / by zero`.',
    starterCode: `public class MathHelper {
    public static int avg(int total, int count) {
        return total / count;
    }
}`,
    expectedFix: 'Return `0` (or throw `IllegalArgumentException`) if `count == 0`.',
    hint: 'Check `count == 0` before dividing.',
    order: 16,
  },
  {
    id: 'java-17-substring-bounds',
    title: 'Substring Out of Bounds',
    categoryId: 'java-rescue',
    difficulty: 'Easy',
    xp: 110,
    language: 'java',
    brief: '`preview("hi")` crashes when slicing the first 5 characters of a short string.',
    starterCode: `public class Preview {
    public static String firstFive(String s) {
        return s.substring(0, 5);
    }
}`,
    expectedFix: 'Clamp end index: `s.substring(0, Math.min(5, s.length()))` (and check `s == null`).',
    hint: 'Ensure the end index does not exceed `s.length()`.',
    order: 17,
  },
  {
    id: 'java-18-split-regex-dot',
    title: 'Regex Dot Split Bug',
    categoryId: 'java-rescue',
    difficulty: 'Easy',
    xp: 120,
    language: 'java',
    brief: '`ip.split(".")` returns an empty array because `.` is a regex wildcard.',
    starterCode: `public class IpParser {
    public static String[] octets(String ip) {
        return ip.split(".");
    }
}`,
    expectedFix: 'Escape the dot in regex: `ip.split("\\\\.")`.',
    hint: '`String.split` takes a regular expression, where `.` matches any character.',
    order: 18,
  },
  {
    id: 'java-19-float-precision-money',
    title: 'Double Precision Drift',
    categoryId: 'java-rescue',
    difficulty: 'Easy',
    xp: 120,
    language: 'java',
    brief: 'Using `double` for currency produces `0.30000000000000004`.',
    starterCode: `public class Billing {
    public static boolean exactThirtyCents() {
        return (0.1 + 0.2) == 0.3;
    }
}`,
    expectedFix: 'Use `BigDecimal` (`new BigDecimal("0.1").add(new BigDecimal("0.2")).compareTo(new BigDecimal("0.3")) == 0`) or integer cents.',
    hint: 'Binary floating-point cannot represent `0.1` or `0.2` exactly.',
    order: 19,
  },
  {
    id: 'java-20-infinite-while',
    title: 'Missing Loop Increment',
    categoryId: 'java-rescue',
    difficulty: 'Easy',
    xp: 100,
    language: 'java',
    brief: 'The `while` loop never increments `i`, hanging the worker thread.',
    starterCode: `public class Counter {
    public static int sumTo(int n) {
        int i = 1, sum = 0;
        while (i <= n) {
            sum += i;
        }
        return sum;
    }
}`,
    expectedFix: 'Add `i++;` inside the `while` loop.',
    hint: '`i` never changes inside the loop body.',
    order: 20,
  },
  {
    id: 'java-21-concurrent-mod',
    title: 'ConcurrentModificationException',
    categoryId: 'java-rescue',
    difficulty: 'Medium',
    xp: 150,
    language: 'java',
    brief: 'Removing items from an `ArrayList` inside a `for-each` loop throws `ConcurrentModificationException`.',
    starterCode: `import java.util.List;
public class Pruner {
    public static void removeEmpty(List<String> list) {
        for (String s : list) {
            if (s.isEmpty()) list.remove(s);
        }
    }
}`,
    expectedFix: 'Use `list.removeIf(String::isEmpty);` or an explicit `Iterator<String>` with `it.remove()`.',
    hint: 'Do not mutate a `List` directly while iterating with `for-each`.',
    order: 21,
  },
  {
    id: 'java-22-hashcode-without-equals',
    title: 'Broken HashMap Key',
    categoryId: 'java-rescue',
    difficulty: 'Medium',
    xp: 160,
    language: 'java',
    brief: '`equals` is overridden on `Key`, but `hashCode` is not, so `HashMap` lookups fail.',
    starterCode: `public class Key {
    public final String id;
    public Key(String id) { this.id = id; }
    @Override
    public boolean equals(Object o) {
        return (o instanceof Key k) && id.equals(k.id);
    }
}`,
    expectedFix: 'Override `hashCode()` using `Objects.hash(id)`.',
    hint: 'Equal objects in Java must return identical `hashCode()` values.',
    order: 22,
  },
  {
    id: 'java-23-try-with-resources',
    title: 'Unclosed BufferedReader',
    categoryId: 'java-rescue',
    difficulty: 'Medium',
    xp: 150,
    language: 'java',
    brief: '`readFirst` leaks the file handle if `readLine()` throws an `IOException`.',
    starterCode: `import java.io.*;
public class FileUtil {
    public static String readFirst(String path) throws IOException {
        BufferedReader br = new BufferedReader(new FileReader(path));
        String line = br.readLine();
        br.close();
        return line;
    }
}`,
    expectedFix: 'Use `try (BufferedReader br = new BufferedReader(new FileReader(path))) { return br.readLine(); }`.',
    hint: 'Use try-with-resources so `br` closes automatically even on exceptions.',
    order: 23,
  },
  {
    id: 'java-24-mutable-date-leak',
    title: 'Leaked Mutable List Reference',
    categoryId: 'java-rescue',
    difficulty: 'Medium',
    xp: 160,
    language: 'java',
    brief: '`getRoles()` returns the internal mutable list directly, allowing callers to tamper with roles.',
    starterCode: `import java.util.*;
public class Session {
    private final List<String> roles = new ArrayList<>(List.of("USER"));
    public List<String> getRoles() { return roles; }
}`,
    expectedFix: 'Return `Collections.unmodifiableList(roles)` or `List.copyOf(roles)`.',
    hint: 'Expose a defensive copy or unmodifiable view.',
    order: 24,
  },
  {
    id: 'java-25-stringbuilder-loop',
    title: 'O(N^2) String Concatenation',
    categoryId: 'java-rescue',
    difficulty: 'Medium',
    xp: 150,
    language: 'java',
    brief: 'Building a huge CSV line with `+=` inside a loop allocates `O(N^2)` string objects.',
    starterCode: `public class Csv {
    public static String join(String[] cols) {
        String out = "";
        for (String c : cols) out += c + ",";
        return out;
    }
}`,
    expectedFix: 'Use `StringBuilder` (or `String.join(",", cols)`).',
    hint: '`StringBuilder` avoids creating a new `String` on every iteration.',
    order: 25,
  },
  {
    id: 'java-26-optional-get',
    title: 'Unsafe Optional.get()',
    categoryId: 'java-rescue',
    difficulty: 'Medium',
    xp: 150,
    language: 'java',
    brief: 'Calling `.get()` on an empty `Optional` throws `NoSuchElementException`.',
    starterCode: `import java.util.Optional;
public class Config {
    public static String host(Optional<String> opt) {
        return opt.get();
    }
}`,
    expectedFix: 'Use `return opt.orElse("localhost");` (or `orElseThrow` with clear handling).',
    hint: 'Use `orElse(...)` instead of raw `.get()`.',
    order: 26,
  },
  {
    id: 'java-27-arrays-aslist-add',
    title: 'UnsupportedOperationException on List',
    categoryId: 'java-rescue',
    difficulty: 'Medium',
    xp: 160,
    language: 'java',
    brief: '`Arrays.asList(...)` returns a fixed-size list; calling `.add()` throws `UnsupportedOperationException`.',
    starterCode: `import java.util.*;
public class Tags {
    public static List<String> withAdmin() {
        List<String> list = Arrays.asList("USER");
        list.add("ADMIN");
        return list;
    }
}`,
    expectedFix: 'Wrap in `new ArrayList<>(Arrays.asList("USER"))`.',
    hint: '`Arrays.asList` cannot grow or shrink.',
    order: 27,
  },
  {
    id: 'java-28-swallowed-exception',
    title: 'Silent Swallowed Exception',
    categoryId: 'java-rescue',
    difficulty: 'Medium',
    xp: 150,
    language: 'java',
    brief: '`parsePort` catches `NumberFormatException` and returns `0` silently or hides invalid input.',
    starterCode: `public class PortParser {
    public static int parse(String s) {
        try {
            return Integer.parseInt(s);
        } catch (Exception e) {
            return -1;
        }
    }
}`,
    expectedFix: 'Catch `NumberFormatException` specifically and validate range `1..65535` (or log/rethrow meaningful error).',
    hint: 'Avoid catching broad `Exception` without validating or logging.',
    order: 28,
  },
  {
    id: 'java-29-stream-reuse',
    title: 'Reused Closed Stream',
    categoryId: 'java-rescue',
    difficulty: 'Medium',
    xp: 160,
    language: 'java',
    brief: 'Calling `count()` and `findFirst()` on the same `Stream` throws `IllegalStateException`.',
    starterCode: `import java.util.List;
import java.util.stream.Stream;
public class StreamBug {
    public static long check(List<String> list) {
        Stream<String> st = list.stream().filter(s -> !s.isEmpty());
        st.findFirst();
        return st.count();
    }
}`,
    expectedFix: 'Create a fresh stream or store the filtered `List` first before counting/finding.',
    hint: 'A Java `Stream` can only be consumed once.',
    order: 29,
  },
  {
    id: 'java-30-date-simpledateformat',
    title: 'Non-Thread-Safe SimpleDateFormat',
    categoryId: 'java-rescue',
    difficulty: 'Medium',
    xp: 170,
    language: 'java',
    brief: 'Sharing a `static SimpleDateFormat` across threads causes corrupted dates.',
    starterCode: `import java.text.SimpleDateFormat;
import java.util.Date;
public class DateFmt {
    private static final SimpleDateFormat FMT = new SimpleDateFormat("yyyy-MM-dd");
    public static String fmt(Date d) { return FMT.format(d); }
}`,
    expectedFix: 'Use `java.time.format.DateTimeFormatter` (immutable & thread-safe) or a `ThreadLocal<SimpleDateFormat>`.',
    hint: '`SimpleDateFormat` is not thread-safe; `DateTimeFormatter` is.',
    order: 30,
  },
  {
    id: 'java-31-overloaded-remove',
    title: 'List.remove(int) vs remove(Integer)',
    categoryId: 'java-rescue',
    difficulty: 'Medium',
    xp: 160,
    language: 'java',
    brief: '`list.remove(2)` removes index `2` instead of the value `Integer.valueOf(2)`.',
    starterCode: `import java.util.*;
public class NumList {
    public static void deleteTwo(List<Integer> list) {
        list.remove(2);
    }
}`,
    expectedFix: 'Call `list.remove(Integer.valueOf(2));`.',
    hint: '`remove(int)` removes by index; `remove(Object)` removes by value.',
    order: 31,
  },
  {
    id: 'java-32-comparable-overflow',
    title: 'Comparator Subtraction Overflow',
    categoryId: 'java-rescue',
    difficulty: 'Medium',
    xp: 170,
    language: 'java',
    brief: 'Returning `a - b` in `compare` overflows when comparing `Integer.MIN_VALUE` and `1`.',
    starterCode: `import java.util.Comparator;
public class SafeCmp implements Comparator<Integer> {
    public int compare(Integer a, Integer b) {
        return a - b;
    }
}`,
    expectedFix: 'Use `return Integer.compare(a, b);`.',
    hint: '`Integer.compare` handles full 32-bit range without overflow.',
    order: 32,
  },
  {
    id: 'java-33-volatile-counter',
    title: 'Non-Atomic Volatile Increment',
    categoryId: 'java-rescue',
    difficulty: 'Medium',
    xp: 180,
    language: 'java',
    brief: '`volatile int hits` still loses updates under concurrent `hits++` calls.',
    starterCode: `public class Metrics {
    private volatile int hits = 0;
    public void record() { hits++; }
    public int getHits() { return hits; }
}`,
    expectedFix: 'Use `AtomicInteger` (`hits.incrementAndGet()`) or `synchronized`.',
    hint: '`volatile` guarantees visibility, not atomicity of `++`.',
    order: 33,
  },
  {
    id: 'java-34-equals-null-check',
    title: 'Equals Crashes on Null/Wrong Type',
    categoryId: 'java-rescue',
    difficulty: 'Medium',
    xp: 160,
    language: 'java',
    brief: 'Casting `o` to `Node` without `instanceof` throws `ClassCastException` or `NullPointerException`.',
    starterCode: `public class Node {
    int val;
    @Override
    public boolean equals(Object o) {
        Node other = (Node) o;
        return this.val == other.val;
    }
}`,
    expectedFix: 'Check `if (this == o) return true; if (!(o instanceof Node other)) return false; return val == other.val;`.',
    hint: 'Always check `instanceof` (which also handles `null`) before casting.',
    order: 34,
  },
  {
    id: 'java-35-bigdecimal-double-ctor',
    title: 'BigDecimal(double) Precision Trap',
    categoryId: 'java-rescue',
    difficulty: 'Medium',
    xp: 170,
    language: 'java',
    brief: '`new BigDecimal(0.1)` captures the imprecise binary double `0.10000000000000000555...`.',
    starterCode: `import java.math.BigDecimal;
public class Price {
    public static BigDecimal tenCents() {
        return new BigDecimal(0.1);
    }
}`,
    expectedFix: 'Use `new BigDecimal("0.1")` or `BigDecimal.valueOf(0.1)`.',
    hint: 'Pass a `String` or use `BigDecimal.valueOf(...)`.',
    order: 35,
  },
  {
    id: 'java-36-executor-shutdown',
    title: 'JVM Hangs After Executor Task',
    categoryId: 'java-rescue',
    difficulty: 'Medium',
    xp: 160,
    language: 'java',
    brief: '`ExecutorService` keeps non-daemon worker threads alive because `shutdown()` is never called.',
    starterCode: `import java.util.concurrent.*;
public class Runner {
    public static void runOnce(Runnable task) {
        ExecutorService pool = Executors.newSingleThreadExecutor();
        pool.submit(task);
    }
}`,
    expectedFix: 'Call `pool.shutdown();` (or wrap in `try-with-resources` in Java 19+) in a `finally` block.',
    hint: 'Always shut down an `ExecutorService` when finished.',
    order: 36,
  },
  {
    id: 'java-37-treeset-comparator',
    title: 'TreeSet Drops Distinct Items',
    categoryId: 'java-rescue',
    difficulty: 'Medium',
    xp: 180,
    language: 'java',
    brief: 'A `TreeSet` comparing strings by length drops `"cat"` after `"dog"` is inserted.',
    starterCode: `import java.util.*;
public class Words {
    public static Set<String> build() {
        Set<String> set = new TreeSet<>(Comparator.comparingInt(String::length));
        set.add("dog");
        set.add("cat");
        return set;
    }
}`,
    expectedFix: 'Chain `.thenComparing(Comparator.naturalOrder())` so equal-length strings are not treated as duplicates.',
    hint: '`TreeSet` uses `compareTo == 0` to decide equality.',
    order: 37,
  },
  {
    id: 'java-38-thread-run-vs-start',
    title: 'Thread.run() Runs Synchronously',
    categoryId: 'java-rescue',
    difficulty: 'Medium',
    xp: 150,
    language: 'java',
    brief: 'Calling `t.run()` executes on the current thread instead of spawning a new thread.',
    starterCode: `public class Spawner {
    public static void launch(Runnable r) {
        Thread t = new Thread(r);
        t.run();
    }
}`,
    expectedFix: 'Call `t.start();` instead of `t.run();`.',
    hint: '`.start()` creates a new OS thread; `.run()` is just a normal method call.',
    order: 38,
  },
  {
    id: 'java-39-mutable-key-hashmap',
    title: 'Mutated HashMap Key Lost',
    categoryId: 'java-rescue',
    difficulty: 'Medium',
    xp: 180,
    language: 'java',
    brief: 'Mutating `box.id` after inserting `box` into a `HashMap` makes `map.get(box)` return `null`.',
    starterCode: `import java.util.*;
public class CacheBug {
    static class Box {
        String id;
        Box(String id) { this.id = id; }
        public int hashCode() { return id.hashCode(); }
        public boolean equals(Object o) { return o instanceof Box b && id.equals(b.id); }
    }
    public static String test() {
        Map<Box, String> m = new HashMap<>();
        Box b = new Box("A");
        m.put(b, "OK");
        b.id = "B";
        return m.get(b);
    }
}`,
    expectedFix: 'Make `Box.id` `final` (immutable) and do not mutate a key after inserting it into a `HashMap`.',
    hint: 'HashMap keys must be immutable so their `hashCode` never changes.',
    order: 39,
  },
  {
    id: 'java-40-autobox-null-ternary',
    title: 'Ternary NullPointerException',
    categoryId: 'java-rescue',
    difficulty: 'Medium',
    xp: 180,
    language: 'java',
    brief: '`flag ? x : 0` unboxes `x` when `x` is a `null Integer`, throwing NPE.',
    starterCode: `public class TernaryTrap {
    public static Integer pick(boolean flag, Integer x) {
        return flag ? x : 0;
    }
}`,
    expectedFix: 'Use `Integer.valueOf(0)` in the else branch (`flag ? x : Integer.valueOf(0)`) or handle `x == null`.',
    hint: 'Mixing `Integer` and primitive `int` in a ternary forces unboxing.',
    order: 40,
  },
  {
    id: 'java-41-deadlock-lock-order',
    title: 'Inconsistent Lock Ordering Deadlock',
    categoryId: 'java-rescue',
    difficulty: 'Hard',
    xp: 220,
    language: 'java',
    brief: 'Thread 1 locks `A -> B` while Thread 2 locks `B -> A`, causing a deadlock.',
    starterCode: `public class Transfer {
    private final Object lockA = new Object();
    private final Object lockB = new Object();
    public void ab() { synchronized (lockA) { synchronized (lockB) {} } }
    public void ba() { synchronized (lockB) { synchronized (lockA) {} } }
}`,
    expectedFix: 'Acquire `lockA` before `lockB` in both `ab()` and `ba()`.',
    hint: 'Consistent global lock ordering prevents circular wait.',
    order: 41,
  },
  {
    id: 'java-42-double-checked-volatile',
    title: 'Broken Double-Checked Locking',
    categoryId: 'java-rescue',
    difficulty: 'Hard',
    xp: 230,
    language: 'java',
    brief: 'Singleton `instance` lacks `volatile`, allowing another thread to observe a partially constructed object.',
    starterCode: `public class Registry {
    private static Registry instance;
    public static Registry get() {
        if (instance == null) {
            synchronized (Registry.class) {
                if (instance == null) instance = new Registry();
            }
        }
        return instance;
    }
}`,
    expectedFix: 'Declare `private static volatile Registry instance;` (or use an initialization-on-demand holder).',
    hint: 'Double-checked locking requires `volatile` to prevent instruction reordering.',
    order: 42,
  },
  {
    id: 'java-43-completablefuture-swallow',
    title: 'Silent CompletableFuture Failure',
    categoryId: 'java-rescue',
    difficulty: 'Hard',
    xp: 220,
    language: 'java',
    brief: 'Exceptions inside `CompletableFuture.runAsync` are silently lost unless handled.',
    starterCode: `import java.util.concurrent.CompletableFuture;
public class AsyncJob {
    public static void fire() {
        CompletableFuture.runAsync(() -> {
            throw new RuntimeException("boom");
        });
    }
}`,
    expectedFix: 'Attach `.exceptionally(ex -> { ... return null; })` or return/join the `CompletableFuture` so errors are observed.',
    hint: 'Chain `.exceptionally(...)` or `.handle(...)` onto the future.',
    order: 43,
  },
  {
    id: 'java-44-threadlocal-leak',
    title: 'ThreadLocal Pool Leak',
    categoryId: 'java-rescue',
    difficulty: 'Hard',
    xp: 230,
    language: 'java',
    brief: '`ThreadLocal` is set before running work on a pooled thread and never removed, leaking user context.',
    starterCode: `public class RequestCtx {
    private static final ThreadLocal<String> USER = new ThreadLocal<>();
    public static void handle(String u, Runnable work) {
        USER.set(u);
        work.run();
    }
}`,
    expectedFix: 'Wrap `work.run()` in `try { work.run(); } finally { USER.remove(); }`.',
    hint: 'Always call `.remove()` in a `finally` block on pooled threads.',
    order: 44,
  },
  {
    id: 'java-45-synchronized-local-lock',
    title: 'Synchronized on New Object',
    categoryId: 'java-rescue',
    difficulty: 'Hard',
    xp: 220,
    language: 'java',
    brief: 'Synchronizing on `new Object()` inside the method provides zero mutual exclusion.',
    starterCode: `public class CounterSync {
    private int count = 0;
    public void inc() {
        synchronized (new Object()) {
            count++;
        }
    }
}`,
    expectedFix: 'Synchronize on a shared `private final Object lock = new Object();` field (or make `inc()` `synchronized`).',
    hint: 'Every thread creates its own `new Object()` lock.',
    order: 45,
  },
  {
    id: 'java-46-hashmap-concurrent-put',
    title: 'Non-Thread-Safe HashMap',
    categoryId: 'java-rescue',
    difficulty: 'Hard',
    xp: 220,
    language: 'java',
    brief: 'Concurrent `put` operations on a plain `HashMap` corrupt buckets.',
    starterCode: `import java.util.*;
public class SessionStore {
    private final Map<String, String> sessions = new HashMap<>();
    public void put(String k, String v) { sessions.put(k, v); }
}`,
    expectedFix: 'Use `new ConcurrentHashMap<>()` instead of `new HashMap<>()`.',
    hint: '`HashMap` is not thread-safe for concurrent writes.',
    order: 46,
  },
  {
    id: 'java-47-wait-if-instead-while',
    title: 'Spurious Wakeup in wait()',
    categoryId: 'java-rescue',
    difficulty: 'Hard',
    xp: 240,
    language: 'java',
    brief: 'Using `if (queue.isEmpty()) wait();` fails on spurious wakeups or competing consumers.',
    starterCode: `import java.util.*;
public class BlockingBox {
    private final Queue<String> q = new LinkedList<>();
    public synchronized String take() throws InterruptedException {
        if (q.isEmpty()) wait();
        return q.remove();
    }
}`,
    expectedFix: 'Replace `if (q.isEmpty())` with `while (q.isEmpty())`.',
    hint: 'Always guard `wait()` with a `while` loop, never an `if`.',
    order: 47,
  },
  {
    id: 'java-48-clone-shallow-array',
    title: 'Shallow Clone Shares Array',
    categoryId: 'java-rescue',
    difficulty: 'Hard',
    xp: 230,
    language: 'java',
    brief: 'Default `super.clone()` shares the `scores` array between original and cloned objects.',
    starterCode: `public class Scorecard implements Cloneable {
    public int[] scores = {10, 20};
    @Override
    public Scorecard clone() throws CloneNotSupportedException {
        return (Scorecard) super.clone();
    }
}`,
    expectedFix: 'Deep copy the array inside `clone()`: `Scorecard copy = (Scorecard) super.clone(); copy.scores = scores.clone(); return copy;`.',
    hint: '`Object.clone()` performs a shallow copy of array fields.',
    order: 48,
  },
  {
    id: 'java-49-stream-parallel-list',
    title: 'Parallel Stream Mutates ArrayList',
    categoryId: 'java-rescue',
    difficulty: 'Hard',
    xp: 240,
    language: 'java',
    brief: 'Calling `out.add(x)` inside `parallelStream().forEach(...)` causes race conditions on `ArrayList`.',
    starterCode: `import java.util.*;
public class CollectBug {
    public static List<Integer> evens(List<Integer> nums) {
        List<Integer> out = new ArrayList<>();
        nums.parallelStream().filter(n -> n % 2 == 0).forEach(out::add);
        return out;
    }
}`,
    expectedFix: 'Use `.toList()` or `.collect(Collectors.toList())` instead of `forEach(out::add)`.',
    hint: 'Use a thread-safe collector instead of mutating a shared `ArrayList`.',
    order: 49,
  },
  {
    id: 'java-50-reentrant-unlock-finally',
    title: 'ReentrantLock Never Unlocked on Throw',
    categoryId: 'java-rescue',
    difficulty: 'Hard',
    xp: 250,
    language: 'java',
    brief: 'If `work.run()` throws an exception, `lock.unlock()` is skipped, permanently deadlocking the service.',
    starterCode: `import java.util.concurrent.locks.ReentrantLock;
public class SafeRunner {
    private final ReentrantLock lock = new ReentrantLock();
    public void exec(Runnable work) {
        lock.lock();
        work.run();
        lock.unlock();
    }
}`,
    expectedFix: 'Wrap `work.run()` in `try { work.run(); } finally { lock.unlock(); }`.',
    hint: 'Always release a `ReentrantLock` inside a `finally` block.',
    order: 50,
  },
];
