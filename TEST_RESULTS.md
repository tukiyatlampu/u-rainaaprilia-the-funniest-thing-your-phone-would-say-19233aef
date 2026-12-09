# Test results

Gate (from the competition kit RULES.txt): `/output/entry.txt` must be UTF-8
text of 1 to 200 characters, not only white space; the brief asks for one line
in the phone's own voice. Entrypoint `main.ts` at the repo root, Node 22+,
no dependencies. LICENSE is MIT (OSI-approved).

## Local run

Command:

```sh
MAKEFUN_OUTPUT_DIR=<temp dir> node main.ts
```

Result (run locally, Node v24.22.1, exit code 0, zero errors):

```text
At the birth, Dan swore his son would come first. I held 8,000 dog photos and one of the baby. Then I ran out of storage. He deleted the baby.
wrote /tmp/phone-out/entry.txt (142 characters, mode 0644, read-back verified)
```

Checks after the run:

- `cmp` of the written `entry.txt` against the committed `entry.txt`: identical.
- Character count: 142 (gate allows 1–200), 142 bytes, exactly 1 line,
  not only white space.
- Output file mode: 644 (world-readable for the grader).
- `main.ts` validates the gate before writing and verifies the file by
  reading it back; a violation or mismatch exits non-zero.
