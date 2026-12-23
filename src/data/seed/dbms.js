export const DBMS_LEVELS = [
  {
    id: 'dbms-01-null-equals',
    title: 'NULL Comparison Returns Zero Rows',
    categoryId: 'dbms-rescue',
    difficulty: 'Easy',
    xp: 100,
    language: 'sql',
    brief: '`WHERE deleted_at = NULL` returns no rows because `NULL = NULL` is UNKNOWN in SQL.',
    starterCode: `SELECT id, email
FROM users
WHERE deleted_at = NULL;`,
    expectedFix: 'Use `WHERE deleted_at IS NULL;`.',
    hint: 'Test for `NULL` with `IS NULL`, not `= NULL`.',
    order: 1,
  },
  {
    id: 'dbms-02-update-without-where',
    title: 'Unfiltered UPDATE Wipes All Emails',
    categoryId: 'dbms-rescue',
    difficulty: 'Easy',
    xp: 100,
    language: 'sql',
    brief: 'The `UPDATE` statement updates every user instead of only user `id = 42`.',
    starterCode: `UPDATE users
SET role = 'ADMIN';`,
    expectedFix: 'Add `WHERE id = 42;` (or appropriate target filter) to the `UPDATE`.',
    hint: 'Always scope `UPDATE` with a `WHERE` clause.',
    order: 2,
  },
  {
    id: 'dbms-03-where-on-aggregate',
    title: 'Aggregate in WHERE Clause',
    categoryId: 'dbms-rescue',
    difficulty: 'Easy',
    xp: 110,
    language: 'sql',
    brief: 'Using `COUNT(*) > 5` inside `WHERE` fails because aggregates require `HAVING`.',
    starterCode: `SELECT dept_id, COUNT(*) AS emp_count
FROM employees
WHERE COUNT(*) > 5
GROUP BY dept_id;`,
    expectedFix: 'Move `COUNT(*) > 5` into `HAVING COUNT(*) > 5` after `GROUP BY dept_id`.',
    hint: '`WHERE` filters rows before grouping; `HAVING` filters groups after.',
    order: 3,
  },
  {
    id: 'dbms-04-missing-group-by-col',
    title: 'Non-Aggregated Column Missing from GROUP BY',
    categoryId: 'dbms-rescue',
    difficulty: 'Easy',
    xp: 100,
    language: 'sql',
    brief: '`SELECT dept, role, COUNT(*)` fails because `role` is neither aggregated nor in `GROUP BY`.',
    starterCode: `SELECT dept, role, COUNT(*) AS total
FROM staff
GROUP BY dept;`,
    expectedFix: 'Add `role` to `GROUP BY dept, role;`.',
    hint: 'Every non-aggregated `SELECT` column must appear in `GROUP BY`.',
    order: 4,
  },
  {
    id: 'dbms-05-cartesian-join',
    title: 'Accidental Cartesian Cross Join',
    categoryId: 'dbms-rescue',
    difficulty: 'Easy',
    xp: 110,
    language: 'sql',
    brief: 'Joining `orders` and `users` without an `ON` condition multiplies every user by every order.',
    starterCode: `SELECT o.id, u.name
FROM orders o
JOIN users u;`,
    expectedFix: 'Add `ON o.user_id = u.id`.',
    hint: 'Specify the join predicate with `ON`.',
    order: 5,
  },
  {
    id: 'dbms-06-left-join-where-null',
    title: 'LEFT JOIN Turned Into INNER JOIN',
    categoryId: 'dbms-rescue',
    difficulty: 'Easy',
    xp: 120,
    language: 'sql',
    brief: 'Filtering `o.status = \'PAID\'` in `WHERE` discards users with no orders.',
    starterCode: `SELECT u.id, o.id AS order_id
FROM users u
LEFT JOIN orders o ON o.user_id = u.id
WHERE o.status = 'PAID';`,
    expectedFix: 'Move `o.status = \'PAID\'` into the `LEFT JOIN ... ON` clause (`ON o.user_id = u.id AND o.status = \'PAID\'`).',
    hint: 'Conditions on the right table in `WHERE` eliminate `NULL`-padded rows.',
    order: 6,
  },
  {
    id: 'dbms-07-order-by-desc',
    title: 'Leaderboard Sorted Lowest First',
    categoryId: 'dbms-rescue',
    difficulty: 'Easy',
    xp: 100,
    language: 'sql',
    brief: 'High scores appear in ascending order (`0` at the top) instead of highest XP first.',
    starterCode: `SELECT display_name, xp
FROM users
ORDER BY xp ASC
LIMIT 10;`,
    expectedFix: 'Change `ASC` to `DESC` (`ORDER BY xp DESC`).',
    hint: 'Highest-first sorting requires `DESC`.',
    order: 7,
  },
  {
    id: 'dbms-08-distinct-count',
    title: 'COUNT(*) Counts Duplicate Logins',
    categoryId: 'dbms-rescue',
    difficulty: 'Easy',
    xp: 110,
    language: 'sql',
    brief: '`COUNT(user_id)` counts total login events instead of unique users.',
    starterCode: `SELECT COUNT(user_id) AS unique_users
FROM login_events;`,
    expectedFix: 'Use `COUNT(DISTINCT user_id)`.',
    hint: 'Add `DISTINCT` inside `COUNT(...)`.',
    order: 8,
  },
  {
    id: 'dbms-09-like-wildcard-missing',
    title: 'LIKE Pattern Missing Wildcards',
    categoryId: 'dbms-rescue',
    difficulty: 'Easy',
    xp: 100,
    language: 'sql',
    brief: '`LIKE \'@404.club\'` only matches exact strings instead of emails ending in `@404.club`.',
    starterCode: `SELECT id, email
FROM users
WHERE email LIKE '@404.club';`,
    expectedFix: 'Prefix with `%`: `WHERE email LIKE \'%@404.club\';`.',
    hint: '`%` matches zero or more characters in SQL `LIKE`.',
    order: 9,
  },
  {
    id: 'dbms-10-and-or-precedence',
    title: 'AND/OR Operator Precedence Bug',
    categoryId: 'dbms-rescue',
    difficulty: 'Easy',
    xp: 120,
    language: 'sql',
    brief: 'Missing parentheses around `OR` returns all banned admins because `AND` binds tighter than `OR`.',
    starterCode: `SELECT id, email
FROM users
WHERE role = 'ADMIN' OR role = 'MOD' AND banned = FALSE;`,
    expectedFix: 'Parenthesize the `OR`: `WHERE (role = \'ADMIN\' OR role = \'MOD\') AND banned = FALSE;`.',
    hint: '`AND` has higher precedence than `OR` in SQL.',
    order: 10,
  },
  {
    id: 'dbms-11-not-in-null-trap',
    title: 'NOT IN With NULL Returns Empty Set',
    categoryId: 'dbms-rescue',
    difficulty: 'Easy',
    xp: 120,
    language: 'sql',
    brief: '`WHERE id NOT IN (SELECT user_id FROM bans)` returns 0 rows whenever `bans.user_id` contains a `NULL`.',
    starterCode: `SELECT id, name
FROM users
WHERE id NOT IN (SELECT user_id FROM bans);`,
    expectedFix: 'Use `NOT EXISTS (SELECT 1 FROM bans b WHERE b.user_id = users.id)` or filter `WHERE user_id IS NOT NULL` inside the subquery.',
    hint: '`x NOT IN (1, NULL)` evaluates to UNKNOWN for every row.',
    order: 11,
  },
  {
    id: 'dbms-12-insert-column-mismatch',
    title: 'INSERT Column Count Mismatch',
    categoryId: 'dbms-rescue',
    difficulty: 'Easy',
    xp: 100,
    language: 'sql',
    brief: '`INSERT` lists 3 columns but provides only 2 values.',
    starterCode: `INSERT INTO categories (id, name, accent_color)
VALUES ('dsa-rescue', 'DSA');`,
    expectedFix: 'Provide the 3rd value (e.g. `\'#39FF14\'`) in `VALUES`.',
    hint: 'The number of values must match the number of listed columns.',
    order: 12,
  },
  {
    id: 'dbms-13-ambiguous-column-join',
    title: 'Ambiguous Column Reference in Join',
    categoryId: 'dbms-rescue',
    difficulty: 'Easy',
    xp: 100,
    language: 'sql',
    brief: '`SELECT id` fails with `column reference "id" is ambiguous` because both tables have `id`.',
    starterCode: `SELECT id, title, name
FROM levels l
JOIN categories c ON l.category_id = c.id;`,
    expectedFix: 'Qualify `l.id` (or `c.id`) in the `SELECT` list.',
    hint: 'Prefix `id` with the table alias `l.` or `c.`.',
    order: 13,
  },
  {
    id: 'dbms-14-between-dates-boundary',
    title: 'BETWEEN Drops End-of-Day Timestamps',
    categoryId: 'dbms-rescue',
    difficulty: 'Easy',
    xp: 120,
    language: 'sql',
    brief: '`created_at BETWEEN \'2026-01-01\' AND \'2026-01-31\'` misses events on Jan 31 after midnight.',
    starterCode: `SELECT COUNT(*)
FROM events
WHERE created_at BETWEEN '2026-01-01' AND '2026-01-31';`,
    expectedFix: 'Use half-open bounds: `WHERE created_at >= \'2026-01-01\' AND created_at < \'2026-02-01\'`.',
    hint: 'Date literals default to `00:00:00`; use `< next_day`.',
    order: 14,
  },
  {
    id: 'dbms-15-delete-fk-order',
    title: 'Foreign Key Blocks Parent Delete',
    categoryId: 'dbms-rescue',
    difficulty: 'Easy',
    xp: 110,
    language: 'sql',
    brief: 'Deleting a category fails with a foreign key constraint violation because child `levels` still reference it.',
    starterCode: `DELETE FROM categories WHERE id = 'c-rescue';`,
    expectedFix: 'Delete child rows from `levels WHERE category_id = \'c-rescue\';` first (or use `ON DELETE CASCADE` on the FK).',
    hint: 'Remove referencing child rows before deleting the parent.',
    order: 15,
  },
  {
    id: 'dbms-16-union-vs-union-all',
    title: 'UNION Drops Duplicate Valid Counts',
    categoryId: 'dbms-rescue',
    difficulty: 'Easy',
    xp: 110,
    language: 'sql',
    brief: '`UNION` deduplicates identical rows across two regional tables, undercounting totals.',
    starterCode: `SELECT amount FROM orders_east
UNION
SELECT amount FROM orders_west;`,
    expectedFix: 'Use `UNION ALL` to preserve all rows.',
    hint: '`UNION` removes duplicates; `UNION ALL` keeps them.',
    order: 16,
  },
  {
    id: 'dbms-17-primary-key-null',
    title: 'Primary Key Allows No Duplicates or NULL',
    categoryId: 'dbms-rescue',
    difficulty: 'Easy',
    xp: 100,
    language: 'sql',
    brief: 'Table `users` lacks a `PRIMARY KEY` on `id`, allowing duplicate user IDs.',
    starterCode: `CREATE TABLE users (
  id VARCHAR(64),
  email VARCHAR(255)
);`,
    expectedFix: 'Add `PRIMARY KEY` to `id` (and `NOT NULL UNIQUE` on `email`).',
    hint: 'Declare `id VARCHAR(64) PRIMARY KEY`.',
    order: 17,
  },
  {
    id: 'dbms-18-coalesce-null-math',
    title: 'NULL Bonus Wipes Total Pay',
    categoryId: 'dbms-rescue',
    difficulty: 'Easy',
    xp: 110,
    language: 'sql',
    brief: '`salary + bonus` evaluates to `NULL` whenever `bonus` is `NULL`.',
    starterCode: `SELECT id, salary + bonus AS total_pay
FROM staff;`,
    expectedFix: 'Wrap `bonus` in `COALESCE(bonus, 0)`.',
    hint: 'Anything added to `NULL` becomes `NULL`; use `COALESCE`.',
    order: 18,
  },
  {
    id: 'dbms-19-string-single-quotes',
    title: 'Double Quotes Around String Literal',
    categoryId: 'dbms-rescue',
    difficulty: 'Easy',
    xp: 100,
    language: 'sql',
    brief: 'Standard SQL treats `"ADMIN"` as an identifier/column name, failing with `column "ADMIN" does not exist`.',
    starterCode: `SELECT id, email
FROM users
WHERE role = "ADMIN";`,
    expectedFix: 'Use single quotes for string literals: `WHERE role = \'ADMIN\';`.',
    hint: 'In SQL, string literals use single quotes `\'...\'`.',
    order: 19,
  },
  {
    id: 'dbms-20-limit-without-order',
    title: 'Non-Deterministic Top-N Query',
    categoryId: 'dbms-rescue',
    difficulty: 'Easy',
    xp: 110,
    language: 'sql',
    brief: '`SELECT * FROM levels LIMIT 5` returns arbitrary rows because there is no `ORDER BY`.',
    starterCode: `SELECT id, title
FROM levels
LIMIT 5;`,
    expectedFix: 'Add `ORDER BY order_num ASC` (or `id ASC`) before `LIMIT 5;`.',
    hint: 'Always pair `LIMIT` with `ORDER BY` for deterministic results.',
    order: 20,
  },
  {
    id: 'dbms-21-n-plus-one-subquery',
    title: 'Correlated Subquery Performance Trap',
    categoryId: 'dbms-rescue',
    difficulty: 'Medium',
    xp: 160,
    language: 'sql',
    brief: 'Correlated subquery runs once per user row; rewrite using a `LEFT JOIN` + `GROUP BY`.',
    starterCode: `SELECT u.id,
  (SELECT COUNT(*) FROM submissions s WHERE s.user_id = u.id) AS clears
FROM users u;`,
    expectedFix: 'Rewrite with `LEFT JOIN submissions s ON s.user_id = u.id GROUP BY u.id` and `COUNT(s.id)`.',
    hint: 'Join and group once instead of running a subquery per row.',
    order: 21,
  },
  {
    id: 'dbms-22-window-over-missing',
    title: 'Ranking Without Window Function',
    categoryId: 'dbms-rescue',
    difficulty: 'Medium',
    xp: 160,
    language: 'sql',
    brief: '`ROW_NUMBER()` fails because `OVER (ORDER BY xp DESC)` is missing.',
    starterCode: `SELECT id, display_name, ROW_NUMBER() AS rank
FROM users;`,
    expectedFix: 'Add `OVER (ORDER BY xp DESC)` after `ROW_NUMBER()`.',
    hint: 'Window functions require an `OVER (...)` clause.',
    order: 22,
  },
  {
    id: 'dbms-23-where-alias-invalid',
    title: 'Column Alias Used in WHERE',
    categoryId: 'dbms-rescue',
    difficulty: 'Medium',
    xp: 150,
    language: 'sql',
    brief: 'Referencing `SELECT` alias `total_xp` inside `WHERE` fails because `WHERE` runs before `SELECT`.',
    starterCode: `SELECT id, xp + bonus AS total_xp
FROM users
WHERE total_xp >= 500;`,
    expectedFix: 'Repeat the expression `WHERE (xp + bonus) >= 500` or wrap in a CTE/subquery.',
    hint: '`WHERE` is evaluated before `SELECT` aliases exist.',
    order: 23,
  },
  {
    id: 'dbms-24-index-function-on-col',
    title: 'Non-Sargable Function Disables Index',
    categoryId: 'dbms-rescue',
    difficulty: 'Medium',
    xp: 170,
    language: 'sql',
    brief: '`WHERE YEAR(created_at) = 2026` forces a full table scan, bypassing the index on `created_at`.',
    starterCode: `SELECT id, total
FROM orders
WHERE YEAR(created_at) = 2026;`,
    expectedFix: 'Use a sargable range: `WHERE created_at >= \'2026-01-01\' AND created_at < \'2027-01-01\'`.',
    hint: 'Avoid wrapping indexed columns in functions inside `WHERE`.',
    order: 24,
  },
  {
    id: 'dbms-25-transaction-no-rollback',
    title: 'Partial Transfer Without Transaction',
    categoryId: 'dbms-rescue',
    difficulty: 'Medium',
    xp: 170,
    language: 'sql',
    brief: 'Debiting account 1 and crediting account 2 run as separate auto-commit statements; a crash in between loses money.',
    starterCode: `UPDATE accounts SET balance = balance - 100 WHERE id = 1;
UPDATE accounts SET balance = balance + 100 WHERE id = 2;`,
    expectedFix: 'Wrap both `UPDATE`s in `BEGIN; ... COMMIT;` (with `balance >= 100` guard).',
    hint: 'Group atomic balance changes inside `BEGIN` ... `COMMIT`.',
    order: 25,
  },
  {
    id: 'dbms-26-self-join-missing-ne',
    title: 'Self-Join Pairs Row With Itself',
    categoryId: 'dbms-rescue',
    difficulty: 'Medium',
    xp: 150,
    language: 'sql',
    brief: 'Finding teammates in the same department pairs every employee with themselves.',
    starterCode: `SELECT a.name, b.name
FROM employees a
JOIN employees b ON a.dept = b.dept;`,
    expectedFix: 'Add `AND a.id < b.id` (or `a.id <> b.id`).',
    hint: 'Exclude self-matches using `a.id < b.id`.',
    order: 26,
  },
  {
    id: 'dbms-27-1nf-comma-list',
    title: '1NF Violation: Comma-Separated Tags',
    categoryId: 'dbms-rescue',
    difficulty: 'Medium',
    xp: 160,
    language: 'sql',
    brief: 'Storing `"c,java,sql"` in one `skills` column violates First Normal Form and breaks exact joins.',
    starterCode: `CREATE TABLE user_skills (
  user_id INT PRIMARY KEY,
  skills VARCHAR(255)
);`,
    expectedFix: 'Normalize into atomic rows: `CREATE TABLE user_skills (user_id INT, skill VARCHAR(64), PRIMARY KEY (user_id, skill));`.',
    hint: '1NF requires atomic column values—one skill per row.',
    order: 27,
  },
  {
    id: 'dbms-28-2nf-partial-dependency',
    title: '2NF Violation: Partial Key Dependency',
    categoryId: 'dbms-rescue',
    difficulty: 'Medium',
    xp: 180,
    language: 'sql',
    brief: '`course_title` depends only on `course_id`, not the full composite key `(student_id, course_id)`.',
    starterCode: `CREATE TABLE enrollments (
  student_id INT,
  course_id INT,
  course_title VARCHAR(100),
  grade CHAR(2),
  PRIMARY KEY (student_id, course_id)
);`,
    expectedFix: 'Move `course_title` into a separate `courses(course_id PRIMARY KEY, course_title)` table and reference `course_id` via FK.',
    hint: '2NF removes attributes that depend on only part of a composite primary key.',
    order: 28,
  },
  {
    id: 'dbms-29-3nf-transitive-dep',
    title: '3NF Violation: Transitive Dependency',
    categoryId: 'dbms-rescue',
    difficulty: 'Medium',
    xp: 180,
    language: 'sql',
    brief: '`dept_name` depends on `dept_id` rather than `emp_id`, causing update anomalies.',
    starterCode: `CREATE TABLE employees (
  emp_id INT PRIMARY KEY,
  emp_name VARCHAR(100),
  dept_id INT,
  dept_name VARCHAR(100)
);`,
    expectedFix: 'Extract `departments(dept_id PRIMARY KEY, dept_name)` and keep only `dept_id` as a foreign key in `employees`.',
    hint: '3NF eliminates non-key attributes depending on other non-key attributes.',
    order: 29,
  },
  {
    id: 'dbms-30-upsert-duplicate-key',
    title: 'INSERT Fails on Existing User Progress',
    categoryId: 'dbms-rescue',
    difficulty: 'Medium',
    xp: 160,
    language: 'sql',
    brief: 'Re-seeding a level fails with `duplicate key value violates unique constraint` instead of updating.',
    starterCode: `INSERT INTO levels (id, title, xp)
VALUES ('c-01', 'Sensor Array Overrun', 100);`,
    expectedFix: 'Add `ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, xp = EXCLUDED.xp;` (or `ON DUPLICATE KEY UPDATE`).',
    hint: 'Use an upsert (`ON CONFLICT ... DO UPDATE`) so re-runs are idempotent.',
    order: 30,
  },
  {
    id: 'dbms-31-having-vs-where-perf',
    title: 'Non-Grouped Filter Placed in HAVING',
    categoryId: 'dbms-rescue',
    difficulty: 'Medium',
    xp: 150,
    language: 'sql',
    brief: 'Filtering `status = \'ACTIVE\'` in `HAVING` fails or groups inactive rows unnecessarily.',
    starterCode: `SELECT dept_id, COUNT(*)
FROM users
GROUP BY dept_id
HAVING status = 'ACTIVE';`,
    expectedFix: 'Move `WHERE status = \'ACTIVE\'` before `GROUP BY dept_id`.',
    hint: 'Filter individual rows with `WHERE` before `GROUP BY`.',
    order: 31,
  },
  {
    id: 'dbms-32-count-null-column',
    title: 'COUNT(col) Ignores NULLs',
    categoryId: 'dbms-rescue',
    difficulty: 'Medium',
    xp: 150,
    language: 'sql',
    brief: '`COUNT(phone)` undercounts total users because some users have `phone IS NULL`.',
    starterCode: `SELECT COUNT(phone) AS total_users
FROM users;`,
    expectedFix: 'Use `COUNT(*)` instead of `COUNT(phone)`.',
    hint: '`COUNT(*)` counts all rows; `COUNT(col)` skips `NULL` values.',
    order: 32,
  },
  {
    id: 'dbms-33-like-sql-injection',
    title: 'String Concatenation SQL Injection',
    categoryId: 'dbms-rescue',
    difficulty: 'Medium',
    xp: 180,
    language: 'sql',
    brief: 'Interpolating user input directly into SQL allows `\' OR 1=1 --` injection.',
    starterCode: `-- Vulnerable dynamic query pattern:
SELECT * FROM users WHERE email = '' + userInput + '';`,
    expectedFix: 'Use a parameterized prepared statement (`WHERE email = $1` or `WHERE email = ?`).',
    hint: 'Replace string concatenation with bound query parameters.',
    order: 33,
  },
  {
    id: 'dbms-34-check-constraint-neg',
    title: 'Missing CHECK Constraint Allows Negative XP',
    categoryId: 'dbms-rescue',
    difficulty: 'Medium',
    xp: 150,
    language: 'sql',
    brief: 'Buggy writes can store negative `xp` values because the table has no constraint.',
    starterCode: `CREATE TABLE players (
  id VARCHAR(64) PRIMARY KEY,
  xp INT NOT NULL DEFAULT 0
);`,
    expectedFix: 'Add `CHECK (xp >= 0)` on `xp`.',
    hint: 'Enforce non-negative values with a `CHECK` constraint.',
    order: 34,
  },
  {
    id: 'dbms-35-composite-index-order',
    title: 'Composite Index Column Order Wrong',
    categoryId: 'dbms-rescue',
    difficulty: 'Medium',
    xp: 170,
    language: 'sql',
    brief: 'Queries filter by `user_id` alone, but the index is `(created_at, user_id)`, making it unusable for `user_id` lookups.',
    starterCode: `CREATE INDEX idx_subs ON submissions (created_at, user_id);
-- Frequent query: SELECT * FROM submissions WHERE user_id = $1 ORDER BY created_at DESC;`,
    expectedFix: 'Reverse the index columns to `(user_id, created_at)`.',
    hint: 'Place the equality filter column (`user_id`) first in the composite index.',
    order: 35,
  },
  {
    id: 'dbms-36-delete-subquery-mysql',
    title: 'Limit Without Offset Pagination Drift',
    categoryId: 'dbms-rescue',
    difficulty: 'Medium',
    xp: 160,
    language: 'sql',
    brief: 'Page 2 repeats rows from Page 1 because `ORDER BY` sorts on non-unique `xp` without a tie-breaker.',
    starterCode: `SELECT id, display_name, xp
FROM users
ORDER BY xp DESC
LIMIT 10 OFFSET 10;`,
    expectedFix: 'Add a unique tie-breaker to `ORDER BY`: `ORDER BY xp DESC, id ASC`.',
    hint: 'Pagination requires a deterministic, unique `ORDER BY`.',
    order: 36,
  },
  {
    id: 'dbms-37-avg-ignores-zero-users',
    title: 'AVG(col) Excludes Users Without Submissions',
    categoryId: 'dbms-rescue',
    difficulty: 'Medium',
    xp: 160,
    language: 'sql',
    brief: '`AVG(score)` skips `NULL` scores from `LEFT JOIN`, inflating the class average.',
    starterCode: `SELECT AVG(s.score) AS class_avg
FROM students st
LEFT JOIN submissions s ON s.student_id = st.id;`,
    expectedFix: 'Use `AVG(COALESCE(s.score, 0))`.',
    hint: 'Convert `NULL` scores to `0` before averaging.',
    order: 37,
  },
  {
    id: 'dbms-38-case-else-null',
    title: 'CASE Expression Without ELSE Returns NULL',
    categoryId: 'dbms-rescue',
    difficulty: 'Medium',
    xp: 150,
    language: 'sql',
    brief: 'Unmatched tiers return `NULL` instead of `\'ROOKIE\'`.',
    starterCode: `SELECT id,
  CASE
    WHEN xp >= 500 THEN 'VETERAN'
    WHEN xp >= 200 THEN 'OPERATIVE'
  END AS rank_tier
FROM users;`,
    expectedFix: 'Add `ELSE \'ROOKIE\'` before `END`.',
    hint: 'Provide an `ELSE` branch in `CASE`.',
    order: 38,
  },
  {
    id: 'dbms-39-distinct-on-order',
    title: 'Second Highest XP Ties Broken Wrong',
    categoryId: 'dbms-rescue',
    difficulty: 'Medium',
    xp: 170,
    language: 'sql',
    brief: 'Query returns the top XP again when two players tie for 1st place.',
    starterCode: `SELECT xp
FROM users
ORDER BY xp DESC
LIMIT 1 OFFSET 1;`,
    expectedFix: 'Use `SELECT DISTINCT xp FROM users ORDER BY xp DESC LIMIT 1 OFFSET 1;` (or `DENSE_RANK()`).',
    hint: 'Deduplicate `xp` values before taking `OFFSET 1`.',
    order: 39,
  },
  {
    id: 'dbms-40-cascade-missing-on-update',
    title: 'Orphaned Sessions Without FK',
    categoryId: 'dbms-rescue',
    difficulty: 'Medium',
    xp: 160,
    language: 'sql',
    brief: '`sessions.user_id` has no `FOREIGN KEY`, allowing sessions for non-existent users.',
    starterCode: `CREATE TABLE sessions (
  id VARCHAR(64) PRIMARY KEY,
  user_id VARCHAR(64) NOT NULL
);`,
    expectedFix: 'Add `FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE`.',
    hint: 'Enforce referential integrity with `REFERENCES users(id)`.',
    order: 40,
  },
  {
    id: 'dbms-41-lost-update-isolation',
    title: 'Lost Update Race in Balance Read-Modify-Write',
    categoryId: 'dbms-rescue',
    difficulty: 'Hard',
    xp: 230,
    language: 'sql',
    brief: 'Concurrent transactions read `xp = 100` and both write `100 + 50 = 150`, losing one increment.',
    starterCode: `BEGIN;
SELECT xp FROM users WHERE id = 'u1';
-- App computes new_xp = old_xp + 50
UPDATE users SET xp = 150 WHERE id = 'u1';
COMMIT;`,
    expectedFix: 'Use atomic `UPDATE users SET xp = xp + 50 WHERE id = \'u1\';` or lock with `SELECT xp ... FOR UPDATE`.',
    hint: 'Perform relative updates atomically or acquire a row lock (`FOR UPDATE`).',
    order: 41,
  },
  {
    id: 'dbms-42-deadlock-lock-order-sql',
    title: 'Transaction Deadlock From Lock Order',
    categoryId: 'dbms-rescue',
    difficulty: 'Hard',
    xp: 240,
    language: 'sql',
    brief: 'Tx1 updates row `1` then `2`, while Tx2 updates row `2` then `1`, causing deadlocks.',
    starterCode: `-- Tx1:
BEGIN; UPDATE accounts SET balance = balance - 10 WHERE id = 1; UPDATE accounts SET balance = balance + 10 WHERE id = 2; COMMIT;
-- Tx2:
BEGIN; UPDATE accounts SET balance = balance - 10 WHERE id = 2; UPDATE accounts SET balance = balance + 10 WHERE id = 1; COMMIT;`,
    expectedFix: 'Lock/update accounts in consistent ascending `id` order (`id = 1` before `id = 2`) in both transactions.',
    hint: 'Consistent row lock ordering prevents transaction deadlocks.',
    order: 42,
  },
  {
    id: 'dbms-43-phantom-read-isolation',
    title: 'Phantom Read Breaks Unique Seat Check',
    categoryId: 'dbms-rescue',
    difficulty: 'Hard',
    xp: 240,
    language: 'sql',
    brief: 'Under `READ COMMITTED`, two concurrent transactions both see 0 bookings and insert duplicate seat `A1`.',
    starterCode: `SET TRANSACTION ISOLATION LEVEL READ COMMITTED;
BEGIN;
SELECT COUNT(*) FROM bookings WHERE seat = 'A1';
INSERT INTO bookings (seat, user_id) VALUES ('A1', 'u1');
COMMIT;`,
    expectedFix: 'Add a `UNIQUE (seat)` constraint (and/or use `SERIALIZABLE` isolation) so concurrent inserts cannot duplicate `A1`.',
    hint: 'Use a `UNIQUE` constraint (or `SERIALIZABLE`) to prevent phantom/duplicate inserts.',
    order: 43,
  },
  {
    id: 'dbms-44-recursive-cte-infinite',
    title: 'Recursive CTE Infinite Cycle',
    categoryId: 'dbms-rescue',
    difficulty: 'Hard',
    xp: 240,
    language: 'sql',
    brief: 'Recursive org-chart CTE loops forever if a manager cycle exists because there is no depth or cycle guard.',
    starterCode: `WITH RECURSIVE org AS (
  SELECT id, manager_id FROM staff WHERE id = 1
  UNION ALL
  SELECT s.id, s.manager_id FROM staff s JOIN org o ON s.manager_id = o.id
)
SELECT * FROM org;`,
    expectedFix: 'Add a `depth` counter (`WHERE o.depth < 20`) or `CYCLE id` / path array guard `NOT (s.id = ANY(o.path))`.',
    hint: 'Guard recursive CTEs with a visited path or max depth.',
    order: 44,
  },
  {
    id: 'dbms-45-window-frame-running-total',
    title: 'Running Total Sums Tied Dates Together',
    categoryId: 'dbms-rescue',
    difficulty: 'Hard',
    xp: 230,
    language: 'sql',
    brief: 'Default `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` lumps tied `created_at` rows together.',
    starterCode: `SELECT id, created_at,
  SUM(xp) OVER (ORDER BY created_at) AS running_xp
FROM submissions;`,
    expectedFix: 'Use `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` (and add `id` to `ORDER BY created_at, id`).',
    hint: 'Specify `ROWS` instead of the default `RANGE` frame.',
    order: 45,
  },
  {
    id: 'dbms-46-jsonb-index-wrong-type',
    title: 'B-Tree Index Fails on JSONB Containment',
    categoryId: 'dbms-rescue',
    difficulty: 'Hard',
    xp: 220,
    language: 'sql',
    brief: 'A standard B-tree index does not accelerate `@>` containment queries on a `JSONB` column.',
    starterCode: `CREATE INDEX idx_meta ON users (metadata);
-- Query: SELECT * FROM users WHERE metadata @> '{"role":"mentor"}';`,
    expectedFix: 'Create a GIN index: `CREATE INDEX idx_meta ON users USING GIN (metadata);`.',
    hint: 'JSONB `@>` containment queries require a `GIN` index.',
    order: 46,
  },
  {
    id: 'dbms-47-partial-unique-soft-delete',
    title: 'Unique Email Blocks Re-Registration After Soft Delete',
    categoryId: 'dbms-rescue',
    difficulty: 'Hard',
    xp: 240,
    language: 'sql',
    brief: 'Global `UNIQUE(email)` prevents a soft-deleted user (`deleted_at IS NOT NULL`) from signing up again.',
    starterCode: `CREATE UNIQUE INDEX uniq_user_email ON users (email);`,
    expectedFix: 'Use a partial unique index: `CREATE UNIQUE INDEX uniq_user_email ON users (email) WHERE deleted_at IS NULL;`.',
    hint: 'Scope the unique index with `WHERE deleted_at IS NULL`.',
    order: 47,
  },
  {
    id: 'dbms-48-lateral-limit-per-group',
    title: 'LIMIT 1 in Join Returns Only 1 Global Row',
    categoryId: 'dbms-rescue',
    difficulty: 'Hard',
    xp: 230,
    language: 'sql',
    brief: 'Query tries to get the latest submission per user, but `LIMIT 1` at the end returns only 1 row total.',
    starterCode: `SELECT u.id, s.created_at
FROM users u
JOIN submissions s ON s.user_id = u.id
ORDER BY s.created_at DESC
LIMIT 1;`,
    expectedFix: 'Use `ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY created_at DESC) = 1` or `CROSS JOIN LATERAL (... LIMIT 1)`.',
    hint: 'Use a partitioned window function or `LATERAL` subquery for top-1 per group.',
    order: 48,
  },
  {
    id: 'dbms-49-mvcc-count-full-scan',
    title: 'SELECT FOR UPDATE Without SKIP LOCKED Contends',
    categoryId: 'dbms-rescue',
    difficulty: 'Hard',
    xp: 240,
    language: 'sql',
    brief: 'Multiple job workers lock the same pending row, blocking each other instead of picking independent jobs.',
    starterCode: `SELECT id FROM jobs
WHERE status = 'PENDING'
ORDER BY created_at
LIMIT 1
FOR UPDATE;`,
    expectedFix: 'Add `SKIP LOCKED` (`FOR UPDATE SKIP LOCKED`) so workers skip already-locked jobs.',
    hint: 'Use `FOR UPDATE SKIP LOCKED` for concurrent job queues.',
    order: 49,
  },
  {
    id: 'dbms-50-bcnf-overlapping-keys',
    title: 'BCNF Violation: Determinant Not a Superkey',
    categoryId: 'dbms-rescue',
    difficulty: 'Hard',
    xp: 250,
    language: 'sql',
    brief: 'In `(student, subject, teacher)`, each `teacher` teaches only one `subject` (`teacher -> subject`), violating BCNF.',
    starterCode: `CREATE TABLE assignments (
  student VARCHAR(64),
  subject VARCHAR(64),
  teacher VARCHAR(64),
  PRIMARY KEY (student, subject)
);`,
    expectedFix: 'Decompose into `teachers(teacher PRIMARY KEY, subject)` and `student_teachers(student, teacher, PRIMARY KEY (student, teacher))`.',
    hint: 'In BCNF, every determinant (`teacher`) must be a superkey.',
    order: 50,
  },
];
