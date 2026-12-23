export const SCRIPTING_LEVELS = [
  {
    id: 'script-01-case-log-filter',
    title: 'Silent Log Alert Filter',
    categoryId: 'scripting-rescue',
    difficulty: 'Easy',
    xp: 100,
    language: 'python',
    brief: 'The log watcher checks `"error" in line` case-sensitively, missing `[ERROR]` and `ERROR:` entries.',
    starterCode: `def extract_errors(lines):
    return [line for line in lines if "error" in line]`,
    expectedFix: 'Normalize case: `if "error" in line.lower()`.',
    hint: 'Python string membership (`in`) is case-sensitive.',
    order: 1,
  },
  {
    id: 'script-02-bash-var-spaces',
    title: 'Bash Variable Space Syntax',
    categoryId: 'scripting-rescue',
    difficulty: 'Easy',
    xp: 100,
    language: 'bash',
    brief: 'Assigning `PORT = 8080` in Bash fails with `PORT: command not found`.',
    starterCode: `#!/usr/bin/env bash
PORT = 8080
echo "Listening on $PORT"`,
    expectedFix: 'Remove spaces around `=`: `PORT=8080`.',
    hint: 'Bash variable assignments cannot have spaces around `=`.',
    order: 2,
  },
  {
    id: 'script-03-bash-unquoted-var',
    title: 'Word Splitting on Spaces',
    categoryId: 'scripting-rescue',
    difficulty: 'Easy',
    xp: 100,
    language: 'bash',
    brief: '`rm $FILE` fails when `FILE` contains spaces like `"my log.txt"`.',
    starterCode: `#!/usr/bin/env bash
FILE="my log.txt"
cat $FILE`,
    expectedFix: 'Quote the variable expansion: `cat "$FILE"`.',
    hint: 'Always wrap Bash variable expansions in double quotes.',
    order: 3,
  },
  {
    id: 'script-04-py-mutable-default',
    title: 'Mutable Default List Bug',
    categoryId: 'scripting-rescue',
    difficulty: 'Easy',
    xp: 110,
    language: 'python',
    brief: 'Calling `add_tag("a")` and `add_tag("b")` shares the same default list across calls.',
    starterCode: `def add_tag(tag, tags=[]):
    tags.append(tag)
    return tags`,
    expectedFix: 'Use `tags=None` and initialize `if tags is None: tags = []`.',
    hint: 'Default mutable arguments in Python are evaluated once at function definition.',
    order: 4,
  },
  {
    id: 'script-05-py-dict-keyerror',
    title: 'Missing Dict Key Crash',
    categoryId: 'scripting-rescue',
    difficulty: 'Easy',
    xp: 100,
    language: 'python',
    brief: '`env["PORT"]` raises `KeyError` when `PORT` is not set.',
    starterCode: `def get_port(env):
    return int(env["PORT"])`,
    expectedFix: 'Use `env.get("PORT", 8080)`.',
    hint: 'Use `.get(key, default)` to avoid `KeyError`.',
    order: 5,
  },
  {
    id: 'script-06-bash-single-quote-var',
    title: 'Single Quotes Block Expansion',
    categoryId: 'scripting-rescue',
    difficulty: 'Easy',
    xp: 100,
    language: 'bash',
    brief: "Single quotes print literal `$USER` instead of the username.",
    starterCode: `#!/usr/bin/env bash
USER_NAME="alice"
echo 'Hello $USER_NAME'`,
    expectedFix: 'Use double quotes: `echo "Hello $USER_NAME"`.',
    hint: 'Single quotes in Bash disable variable interpolation.',
    order: 6,
  },
  {
    id: 'script-07-py-is-vs-eq',
    title: 'Python `is` Instead of `==`',
    categoryId: 'scripting-rescue',
    difficulty: 'Easy',
    xp: 110,
    language: 'python',
    brief: 'Comparing dynamically constructed strings with `is` fails.',
    starterCode: `def is_prod(env_name):
    return env_name is "production"`,
    expectedFix: 'Replace `is` with `==` (`return env_name == "production"`).',
    hint: '`is` checks object identity; `==` checks value equality.',
    order: 7,
  },
  {
    id: 'script-08-bash-if-brackets',
    title: 'Missing Spaces Inside `[ ... ]`',
    categoryId: 'scripting-rescue',
    difficulty: 'Easy',
    xp: 100,
    language: 'bash',
    brief: '`if [$COUNT -gt 5]` fails with syntax error.',
    starterCode: `#!/usr/bin/env bash
COUNT=10
if [$COUNT -gt 5]; then
  echo "High"
fi`,
    expectedFix: 'Add spaces inside brackets: `if [ "$COUNT" -gt 5 ]; then`.',
    hint: '`[` is a command in Bash and requires spaces around its arguments.',
    order: 8,
  },
  {
    id: 'script-09-py-file-not-closed',
    title: 'Unclosed File Handle',
    categoryId: 'scripting-rescue',
    difficulty: 'Easy',
    xp: 100,
    language: 'python',
    brief: '`read_cfg` opens a file without closing it on exceptions.',
    starterCode: `def read_cfg(path):
    f = open(path, "r")
    return f.read()`,
    expectedFix: 'Use `with open(path, "r") as f: return f.read()`.',
    hint: 'Use a `with` context manager for file I/O.',
    order: 9,
  },
  {
    id: 'script-10-bash-exit-code',
    title: 'Script Continues After Failure',
    categoryId: 'scripting-rescue',
    difficulty: 'Easy',
    xp: 110,
    language: 'bash',
    brief: 'Deploy script keeps running even when `build_app` fails.',
    starterCode: `#!/usr/bin/env bash
build_app
upload_artifact`,
    expectedFix: 'Add `set -e` (or `set -euo pipefail`) at the top, or chain with `&&`.',
    hint: 'Bash does not exit on command failure unless `set -e` or `&&` is used.',
    order: 10,
  },
  {
    id: 'script-11-py-strip-newline',
    title: 'Trailing Newline Breaks Match',
    categoryId: 'scripting-rescue',
    difficulty: 'Easy',
    xp: 100,
    language: 'python',
    brief: 'Lines read from file still end with `\\n`, so `line == "OK"` is always false.',
    starterCode: `def count_ok(lines):
    return sum(1 for line in lines if line == "OK")`,
    expectedFix: 'Strip whitespace: `if line.strip() == "OK"`.',
    hint: 'Remove trailing `\\n` with `.strip()`.',
    order: 11,
  },
  {
    id: 'script-12-bash-string-vs-int',
    title: 'Lexicographical `>` in `[ ]`',
    categoryId: 'scripting-rescue',
    difficulty: 'Easy',
    xp: 110,
    language: 'bash',
    brief: '`[ 10 > 2 ]` redirects output to a file named `2` instead of comparing numbers.',
    starterCode: `#!/usr/bin/env bash
A=10
B=2
if [ $A > $B ]; then
  echo "A is larger"
fi`,
    expectedFix: 'Use `-gt` inside `[ "$A" -gt "$B" ]` (or `(( A > B ))`).',
    hint: 'Inside `[ ... ]`, `>` is shell redirection, not numeric comparison.',
    order: 12,
  },
  {
    id: 'script-13-py-join-ints',
    title: 'TypeError in String Join',
    categoryId: 'scripting-rescue',
    difficulty: 'Easy',
    xp: 100,
    language: 'python',
    brief: '`",".join([1, 2, 3])` raises `TypeError: expected str instance, int found`.',
    starterCode: `def format_ids(ids):
    return ",".join(ids)`,
    expectedFix: 'Convert elements to strings: `",".join(str(x) for x in ids)`.',
    hint: '`str.join` only accepts an iterable of strings.',
    order: 13,
  },
  {
    id: 'script-14-bash-cd-check',
    title: 'Dangerous `cd` Without Guard',
    categoryId: 'scripting-rescue',
    difficulty: 'Easy',
    xp: 120,
    language: 'bash',
    brief: 'If `cd /tmp/build` fails, `rm -rf *` deletes the current directory.',
    starterCode: `#!/usr/bin/env bash
cd /tmp/build
rm -rf *`,
    expectedFix: 'Guard `cd /tmp/build || exit 1` (or `set -e`).',
    hint: 'Never run destructive commands after `cd` without checking it succeeded.',
    order: 14,
  },
  {
    id: 'script-15-py-zero-div',
    title: 'ZeroDivisionError on Empty List',
    categoryId: 'scripting-rescue',
    difficulty: 'Easy',
    xp: 100,
    language: 'python',
    brief: '`avg([])` crashes with `ZeroDivisionError`.',
    starterCode: `def avg(nums):
    return sum(nums) / len(nums)`,
    expectedFix: 'Check `if not nums: return 0` before dividing.',
    hint: 'Handle the empty list case first.',
    order: 15,
  },
  {
    id: 'script-16-py-sort-none',
    title: 'List.sort() Returns None',
    categoryId: 'scripting-rescue',
    difficulty: 'Easy',
    xp: 110,
    language: 'python',
    brief: '`return items.sort()` returns `None` instead of the sorted list.',
    starterCode: `def sort_names(items):
    return items.sort()`,
    expectedFix: 'Use `return sorted(items)` (or sort in place and then `return items`).',
    hint: '`.sort()` mutates in place and returns `None`.',
    order: 16,
  },
  {
    id: 'script-17-bash-grep-regex-dot',
    title: 'Unescaped Dot in Grep',
    categoryId: 'scripting-rescue',
    difficulty: 'Easy',
    xp: 110,
    language: 'bash',
    brief: '`grep "10.0.0.1"` also matches `10X0Y0Z1` because `.` is a regex wildcard.',
    starterCode: `#!/usr/bin/env bash
grep "10.0.0.1" access.log`,
    expectedFix: 'Use fixed-string flag `grep -F "10.0.0.1"` or escape dots `10\\.0\\.0\\.1`.',
    hint: '`grep -F` treats the pattern as a literal string.',
    order: 17,
  },
  {
    id: 'script-18-py-json-loads-vs-load',
    title: 'json.load vs json.loads',
    categoryId: 'scripting-rescue',
    difficulty: 'Easy',
    xp: 110,
    language: 'python',
    brief: 'Calling `json.load(raw_str)` fails because `load` expects a file object, not a string.',
    starterCode: `import json
def parse_cfg(raw_str):
    return json.load(raw_str)`,
    expectedFix: 'Use `json.loads(raw_str)`.',
    hint: '`loads` = load string; `load` = load file.',
    order: 18,
  },
  {
    id: 'script-19-bash-shebang-space',
    title: 'Broken Shebang Path',
    categoryId: 'scripting-rescue',
    difficulty: 'Easy',
    xp: 100,
    language: 'bash',
    brief: 'The script fails to execute directly because of an invalid shebang.',
    starterCode: `#!/bin/bsah
echo "Running backup"`,
    expectedFix: 'Fix the typo to `#!/usr/bin/env bash` or `#!/bin/bash`.',
    hint: 'Check the spelling of `bash` on line 1.',
    order: 19,
  },
  {
    id: 'script-20-py-bool-env-parse',
    title: 'String "false" Is Truthy',
    categoryId: 'scripting-rescue',
    difficulty: 'Easy',
    xp: 120,
    language: 'python',
    brief: '`bool("false")` evaluates to `True` in Python, enabling debug mode in production.',
    starterCode: `def is_debug(env_val):
    return bool(env_val)`,
    expectedFix: 'Compare string explicitly: `str(env_val).strip().lower() in ("true", "1", "yes")`.',
    hint: 'Any non-empty string in Python is truthy.',
    order: 20,
  },
  {
    id: 'script-21-py-mutate-during-iter',
    title: 'Mutating List During Iteration',
    categoryId: 'scripting-rescue',
    difficulty: 'Medium',
    xp: 150,
    language: 'python',
    brief: 'Removing items from `items` while iterating over `items` skips elements.',
    starterCode: `def drop_negatives(items):
    for x in items:
        if x < 0:
            items.remove(x)
    return items`,
    expectedFix: 'Return a list comprehension `[x for x in items if x >= 0]` or iterate over `items[:]`.',
    hint: 'Never mutate a list while looping over it directly.',
    order: 21,
  },
  {
    id: 'script-22-bash-subshell-var',
    title: 'Pipe Subshell Loses Variable',
    categoryId: 'scripting-rescue',
    difficulty: 'Medium',
    xp: 160,
    language: 'bash',
    brief: '`COUNT` stays `0` after the `while read` loop because the pipe runs it in a subshell.',
    starterCode: `#!/usr/bin/env bash
COUNT=0
cat servers.txt | while read -r line; do
  COUNT=$((COUNT + 1))
done
echo "$COUNT"`,
    expectedFix: 'Use process/input redirection `while read -r line; do ... done < servers.txt`.',
    hint: 'Commands on the right side of `|` execute in a subshell.',
    order: 22,
  },
  {
    id: 'script-23-py-late-binding-lambda',
    title: 'Closure Late Binding Bug',
    categoryId: 'scripting-rescue',
    difficulty: 'Medium',
    xp: 170,
    language: 'python',
    brief: 'All lambdas in `handlers` print `4` instead of `0, 1, 2, 3, 4`.',
    starterCode: `def make_handlers():
    return [lambda: i for i in range(5)]`,
    expectedFix: 'Bind `i` as a default argument: `[lambda i=i: i for i in range(5)]`.',
    hint: 'Python closures look up loop variables when called, not when created.',
    order: 23,
  },
  {
    id: 'script-24-bash-pipefail',
    title: 'Masked Pipe Failure',
    categoryId: 'scripting-rescue',
    difficulty: 'Medium',
    xp: 150,
    language: 'bash',
    brief: '`dump_db | gzip > out.gz` exits `0` even when `dump_db` crashes.',
    starterCode: `#!/usr/bin/env bash
set -e
dump_db | gzip > out.gz`,
    expectedFix: 'Add `set -o pipefail` (e.g., `set -euo pipefail`).',
    hint: 'By default, a pipeline’s exit status is only its last command.',
    order: 24,
  },
  {
    id: 'script-25-py-shallow-copy-matrix',
    title: 'Shared Row References in Grid',
    categoryId: 'scripting-rescue',
    difficulty: 'Medium',
    xp: 160,
    language: 'python',
    brief: '`[[0] * 3] * 3` shares the same inner list across all 3 rows.',
    starterCode: `def make_grid():
    grid = [[0] * 3] * 3
    grid[0][0] = 1
    return grid`,
    expectedFix: 'Use a list comprehension: `[[0] * 3 for _ in range(3)]`.',
    hint: 'Multiplying a list of lists duplicates references, not independent rows.',
    order: 25,
  },
  {
    id: 'script-26-bash-find-spaces-xargs',
    title: 'Find + Xargs Fails on Spaces',
    categoryId: 'scripting-rescue',
    difficulty: 'Medium',
    xp: 160,
    language: 'bash',
    brief: '`find . -name "*.log" | xargs rm` breaks on filenames containing spaces.',
    starterCode: `#!/usr/bin/env bash
find /var/logs -name "*.log" | xargs rm -f`,
    expectedFix: 'Use null-delimited streams `find /var/logs -name "*.log" -print0 | xargs -0 rm -f` (or `-delete`).',
    hint: 'Separate filenames with null bytes (`-print0` / `-0`).',
    order: 26,
  },
  {
    id: 'script-27-py-regex-greedy',
    title: 'Greedy Regex Overmatch',
    categoryId: 'scripting-rescue',
    difficulty: 'Medium',
    xp: 160,
    language: 'python',
    brief: '`re.findall(r"\\[.*\\]", s)` matches from the first `[` to the last `]` as one giant match.',
    starterCode: `import re
def extract_tags(s):
    return re.findall(r"\\[.*\\]", s)`,
    expectedFix: 'Make the quantifier non-greedy: `r"\\[.*?\\]"` (or `r"\\[[^\\]]*\\]"`).',
    hint: '`.*` is greedy by default; add `?` or negate `]`.',
    order: 27,
  },
  {
    id: 'script-28-bash-unset-var-rm',
    title: 'Unset Variable Deletes Root',
    categoryId: 'scripting-rescue',
    difficulty: 'Medium',
    xp: 170,
    language: 'bash',
    brief: 'If `TARGET_DIR` is unset, `rm -rf "$TARGET_DIR/"` resolves to `rm -rf /`.',
    starterCode: `#!/usr/bin/env bash
rm -rf "$TARGET_DIR/cache"`,
    expectedFix: 'Enable `set -u` and/or parameter expansion `${TARGET_DIR:?TARGET_DIR is required}`.',
    hint: 'Fail fast when required environment variables are unset.',
    order: 28,
  },
  {
    id: 'script-29-py-subprocess-shell-inj',
    title: 'Subprocess Shell Injection',
    categoryId: 'scripting-rescue',
    difficulty: 'Medium',
    xp: 170,
    language: 'python',
    brief: 'Passing `shell=True` with an f-string lets filenames execute arbitrary shell commands.',
    starterCode: `import subprocess
def list_dir(path):
    return subprocess.check_output(f"ls -la {path}", shell=True)`,
    expectedFix: 'Pass an argument list with `shell=False`: `subprocess.check_output(["ls", "-la", path])`.',
    hint: 'Avoid `shell=True` and pass args as a list.',
    order: 29,
  },
  {
    id: 'script-30-bash-json-jq-raw',
    title: 'Quoted JSON String From jq',
    categoryId: 'scripting-rescue',
    difficulty: 'Medium',
    xp: 150,
    language: 'bash',
    brief: '`jq .host` outputs `"localhost"` with literal quotes, breaking `curl`.',
    starterCode: `#!/usr/bin/env bash
HOST=$(jq '.host' config.json)
curl "http://$HOST:8080/health"`,
    expectedFix: 'Pass `-r` (raw output) to `jq`: `jq -r \'.host\' config.json`.',
    hint: 'Use `jq -r` to strip JSON string quotes.',
    order: 30,
  },
  {
    id: 'script-31-py-csv-newline',
    title: 'Blank Rows in Python CSV Writer',
    categoryId: 'scripting-rescue',
    difficulty: 'Medium',
    xp: 150,
    language: 'python',
    brief: 'Writing CSV on Windows without `newline=""` inserts extra blank lines between rows.',
    starterCode: `import csv
def write_rows(path, rows):
    with open(path, "w") as f:
        csv.writer(f).writerows(rows)`,
    expectedFix: 'Pass `newline=""` to `open(path, "w", newline="")`.',
    hint: 'Python’s `csv` module expects `newline=""` on the file handle.',
    order: 31,
  },
  {
    id: 'script-32-bash-awk-field-sep',
    title: 'Awk Missing CSV Delimiter',
    categoryId: 'scripting-rescue',
    difficulty: 'Medium',
    xp: 150,
    language: 'bash',
    brief: '`awk \'{print $2}\' data.csv` prints nothing because `awk` splits on whitespace, not commas.',
    starterCode: `#!/usr/bin/env bash
awk '{print $2}' users.csv`,
    expectedFix: 'Specify `-F,` (`awk -F, \'{print $2}\' users.csv`).',
    hint: 'Tell `awk` the field separator with `-F`.',
    order: 32,
  },
  {
    id: 'script-33-py-datetime-naive',
    title: 'Naive vs Aware Datetime Crash',
    categoryId: 'scripting-rescue',
    difficulty: 'Medium',
    xp: 170,
    language: 'python',
    brief: 'Subtracting a naive `datetime.now()` from a UTC-aware datetime raises `TypeError`.',
    starterCode: `from datetime import datetime, timezone
def age_seconds(created_utc):
    return (datetime.now() - created_utc).total_seconds()`,
    expectedFix: 'Use timezone-aware `datetime.now(timezone.utc)`.',
    hint: 'Both datetimes must be timezone-aware (or both naive).',
    order: 33,
  },
  {
    id: 'script-34-bash-cron-path',
    title: 'Cron Job Missing PATH',
    categoryId: 'scripting-rescue',
    difficulty: 'Medium',
    xp: 160,
    language: 'bash',
    brief: 'Script works in interactive shell but fails in `cron` with `python3: command not found` or relative paths.',
    starterCode: `#!/usr/bin/env bash
python3 cleanup.py`,
    expectedFix: 'Set an explicit `PATH` or use absolute paths for both `python3` and the script (e.g., `/usr/bin/python3 /opt/scripts/cleanup.py`).',
    hint: '`cron` runs with a minimal `PATH` and `$HOME` working directory.',
    order: 34,
  },
  {
    id: 'script-35-py-except-order',
    title: 'Unreachable Specific Except Block',
    categoryId: 'scripting-rescue',
    difficulty: 'Medium',
    xp: 160,
    language: 'python',
    brief: '`except Exception:` catches everything before `except ValueError:` is ever reached.',
    starterCode: `def parse_int(s):
    try:
        return int(s)
    except Exception:
        return -1
    except ValueError:
        return 0`,
    expectedFix: 'Place `except ValueError:` before `except Exception:`.',
    hint: 'Order `except` clauses from most specific to most general.',
    order: 35,
  },
  {
    id: 'script-36-bash-read-backslash',
    title: 'Bash Read Strips Backslashes',
    categoryId: 'scripting-rescue',
    difficulty: 'Medium',
    xp: 160,
    language: 'bash',
    brief: '`read line` strips backslashes and trims leading/trailing spaces.',
    starterCode: `#!/usr/bin/env bash
while read line; do
  echo "$line"
done < paths.txt`,
    expectedFix: 'Use `while IFS= read -r line; do`.',
    hint: 'Use `IFS=` and `-r` with `read` to preserve raw lines.',
    order: 36,
  },
  {
    id: 'script-37-py-path-concat',
    title: 'Hardcoded Slash Breaks Windows Paths',
    categoryId: 'scripting-rescue',
    difficulty: 'Medium',
    xp: 150,
    language: 'python',
    brief: 'Concatenating `folder + "/" + name` breaks on cross-platform paths or double slashes.',
    starterCode: `def cfg_path(base, name):
    return base + "/" + name`,
    expectedFix: 'Use `pathlib.Path(base) / name` or `os.path.join(base, name)`.',
    hint: 'Use `pathlib.Path` or `os.path.join` to join paths cleanly.',
    order: 37,
  },
  {
    id: 'script-38-bash-glob-no-match',
    title: 'Unmatched Glob Passes Literal Star',
    categoryId: 'scripting-rescue',
    difficulty: 'Medium',
    xp: 170,
    language: 'bash',
    brief: 'When no `.tmp` files exist, `for f in *.tmp` runs once with `f="*.tmp"`.',
    starterCode: `#!/usr/bin/env bash
for f in *.tmp; do
  echo "Cleaning $f"
done`,
    expectedFix: 'Enable `shopt -s nullglob` or check `[ -e "$f" ] || continue`.',
    hint: 'Check if the file exists or enable `nullglob` in Bash.',
    order: 38,
  },
  {
    id: 'script-39-py-yaml-unsafe-load',
    title: 'Unsafe YAML Deserialization',
    categoryId: 'scripting-rescue',
    difficulty: 'Medium',
    xp: 180,
    language: 'python',
    brief: '`yaml.load(text, Loader=yaml.Loader)` allows arbitrary Python code execution.',
    starterCode: `import yaml
def load_cfg(text):
    return yaml.load(text, Loader=yaml.Loader)`,
    expectedFix: 'Use `yaml.safe_load(text)` (or `Loader=yaml.SafeLoader`).',
    hint: 'Always use `safe_load` for untrusted YAML.',
    order: 39,
  },
  {
    id: 'script-40-bash-curl-silent-fail',
    title: 'Curl 404 Exits Zero',
    categoryId: 'scripting-rescue',
    difficulty: 'Medium',
    xp: 160,
    language: 'bash',
    brief: '`curl` exits `0` even on HTTP 404/500 responses, saving error HTML as a binary.',
    starterCode: `#!/usr/bin/env bash
curl -o app.tar.gz "https://example.com/app.tar.gz"`,
    expectedFix: 'Add `-f` / `--fail` (e.g., `curl -fsSL -o app.tar.gz ...`) so HTTP errors fail non-zero.',
    hint: 'Use `curl -f` (`--fail`) to treat HTTP 4xx/5xx as errors.',
    order: 40,
  },
  {
    id: 'script-41-py-thread-race-counter',
    title: 'Unsynchronized Thread Counter',
    categoryId: 'scripting-rescue',
    difficulty: 'Hard',
    xp: 220,
    language: 'python',
    brief: 'Multiple threads incrementing global `count += 1` lose updates.',
    starterCode: `import threading
count = 0
def worker():
    global count
    for _ in range(10000):
        count += 1`,
    expectedFix: 'Protect `count += 1` with a `threading.Lock()` (`with lock: count += 1`).',
    hint: '`count += 1` is not atomic across threads; use `threading.Lock`.',
    order: 41,
  },
  {
    id: 'script-42-bash-trap-cleanup',
    title: 'Temp File Leaked on Ctrl+C',
    categoryId: 'scripting-rescue',
    difficulty: 'Hard',
    xp: 210,
    language: 'bash',
    brief: 'If the script exits early or receives `SIGINT`, the temp directory is never removed.',
    starterCode: `#!/usr/bin/env bash
TMP_DIR=$(mktemp -d)
process_data "$TMP_DIR"
rm -rf "$TMP_DIR"`,
    expectedFix: 'Register `trap \'rm -rf "$TMP_DIR"\' EXIT` right after `mktemp -d`.',
    hint: 'Use `trap ... EXIT` for guaranteed cleanup.',
    order: 42,
  },
  {
    id: 'script-43-py-asyncio-blocking-sleep',
    title: 'time.sleep Blocks Asyncio Event Loop',
    categoryId: 'scripting-rescue',
    difficulty: 'Hard',
    xp: 230,
    language: 'python',
    brief: 'Calling `time.sleep(2)` inside an `async def` freezes all concurrent coroutines.',
    starterCode: `import asyncio, time
async def poll():
    time.sleep(2)
    return "OK"`,
    expectedFix: 'Replace `time.sleep(2)` with `await asyncio.sleep(2)`.',
    hint: 'Use non-blocking `await asyncio.sleep(...)` inside `async` functions.',
    order: 43,
  },
  {
    id: 'script-44-bash-array-wordsplit',
    title: 'Array Expansion Flattens Elements',
    categoryId: 'scripting-rescue',
    difficulty: 'Hard',
    xp: 220,
    language: 'bash',
    brief: '`${FILES[*]}` merges elements into one string or splits on spaces instead of preserving each item.',
    starterCode: `#!/usr/bin/env bash
FILES=("a 1.txt" "b 2.txt")
for f in \${FILES[*]}; do
  echo "$f"
done`,
    expectedFix: 'Use quoted `"${FILES[@]}"` to preserve each array element intact.',
    hint: 'Always iterate Bash arrays with `"${ARRAY[@]}"`.',
    order: 44,
  },
  {
    id: 'script-45-py-generator-exhausted',
    title: 'Exhausted Generator Second Pass',
    categoryId: 'scripting-rescue',
    difficulty: 'Hard',
    xp: 220,
    language: 'python',
    brief: 'Computing `max(nums)` after `sum(nums)` on a generator raises `ValueError: max() arg is an empty sequence`.',
    starterCode: `def stats(seq):
    nums = (int(x) for x in seq)
    return sum(nums), max(nums)`,
    expectedFix: 'Materialize `nums = [int(x) for x in seq]` as a list (or compute in one pass).',
    hint: 'Generators can only be iterated once.',
    order: 45,
  },
  {
    id: 'script-46-bash-sed-delimiter-slash',
    title: 'Sed Fails on URL Slashes',
    categoryId: 'scripting-rescue',
    difficulty: 'Hard',
    xp: 210,
    language: 'bash',
    brief: '`sed "s/$OLD/$NEW/"` fails when `$OLD` or `$NEW` is a URL containing `/`.',
    starterCode: `#!/usr/bin/env bash
OLD="http://old.local"
NEW="https://new.local"
sed "s/$OLD/$NEW/g" env.txt`,
    expectedFix: 'Use an alternate delimiter like `|` (`sed "s|$OLD|$NEW|g"`) or escape slashes.',
    hint: '`sed` supports any delimiter character after `s`.',
    order: 46,
  },
  {
    id: 'script-47-py-recursion-limit',
    title: 'Deep Recursion Stack Overflow',
    categoryId: 'scripting-rescue',
    difficulty: 'Hard',
    xp: 240,
    language: 'python',
    brief: 'Recursive `sum_to(5000)` exceeds Python’s recursion limit.',
    starterCode: `def sum_to(n):
    if n <= 0:
        return 0
    return n + sum_to(n - 1)`,
    expectedFix: 'Convert to an iterative loop or closed-form `n * (n + 1) // 2` (with `n <= 0` guard).',
    hint: 'Replace deep recursion with iteration or arithmetic.',
    order: 47,
  },
  {
    id: 'script-48-bash-flock-race',
    title: 'Cron Overlap Race Condition',
    categoryId: 'scripting-rescue',
    difficulty: 'Hard',
    xp: 240,
    language: 'bash',
    brief: 'Two overlapping cron runs write to `state.db` simultaneously, corrupting it.',
    starterCode: `#!/usr/bin/env bash
sync_state >> /var/log/sync.log`,
    expectedFix: 'Wrap execution with `flock -n /tmp/sync.lock` so overlapping runs exit cleanly.',
    hint: 'Use `flock` to enforce single-instance execution.',
    order: 48,
  },
  {
    id: 'script-49-py-dict-mutate-iter',
    title: 'RuntimeError Mutating Dict Keys',
    categoryId: 'scripting-rescue',
    difficulty: 'Hard',
    xp: 220,
    language: 'python',
    brief: 'Deleting keys from `cache` while iterating `for k in cache:` raises `RuntimeError: dictionary changed size`.',
    starterCode: `def purge_expired(cache):
    for k in cache:
        if cache[k] <= 0:
            del cache[k]`,
    expectedFix: 'Iterate over `list(cache.keys())` or rebuild `{k: v for k, v in cache.items() if v > 0}`.',
    hint: 'Snapshot the keys with `list(cache)` before deleting.',
    order: 49,
  },
  {
    id: 'script-50-bash-eval-injection',
    title: 'Unsafe Eval Command Injection',
    categoryId: 'scripting-rescue',
    difficulty: 'Hard',
    xp: 250,
    language: 'bash',
    brief: 'Using `eval "ping -c 1 $HOST"` lets an attacker inject `; rm -rf /`.',
    starterCode: `#!/usr/bin/env bash
HOST="$1"
eval "ping -c 1 $HOST"`,
    expectedFix: 'Remove `eval`, validate `$HOST`, and invoke `ping -c 1 -- "$HOST"` directly.',
    hint: 'Avoid `eval` on untrusted input; pass quoted arguments directly.',
    order: 50,
  },
];
