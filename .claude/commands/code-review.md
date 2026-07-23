---
name: code-review
description: Two-axis review of code changes — Standards (conventions + smells) and Spec (did we build the right thing). Run after any non-trivial change.
---

# Code Review

Perform a two-axis review of the code changes the user specifies. The two axes must never contaminate each other — run them as parallel sub-agents.

Read `CONTEXT.md` if it exists to understand the domain. Check `CLAUDE.md` / `AGENTS.md` for repo conventions.

## Step 1 — Pin the fixed point

The user will name a commit hash, branch name, or tag. Resolve it and confirm the diff is non-empty. If the diff is empty, stop and say so.

If no fixed point is given, default to `HEAD~1..HEAD` (the last commit).

## Step 2 — Identify the spec source

Search (in order):
1. Commit messages in the diff for issue/PR/ticket references
2. `.scratch/` or `docs/` for a spec file matching the feature
3. The current conversation for a stated requirement

If none found, note "no spec found — Spec axis will review for obvious regressions only."

## Step 3 — Identify standards sources

Gather any of: `CODING_STANDARDS.md`, `CONTRIBUTING.md`, `CLAUDE.md`, `AGENTS.md`, inline comments describing conventions.

Always apply the immutable smell baseline regardless of repo standards:
- Mysterious Name
- Duplicated Code
- Feature Envy
- Data Clumps
- Primitive Obsession
- Repeated Switches
- Shotgun Surgery
- Divergent Change
- Speculative Generality
- Message Chains
- Middle Man
- Refused Bequest

## Step 4 — Spawn parallel sub-agents

Launch two independent `general-purpose` sub-agents simultaneously:

**Standards agent prompt:** "Review the following diff against these standards: [standards]. Also check for these code smells: [smell list]. Report every finding with file path, line number, smell/standard violated, and a one-line fix suggestion. Diff: [diff]"

**Spec agent prompt:** "Review the following diff against this spec/requirement: [spec]. Report: (a) requirements implemented correctly, (b) requirements missing or incorrectly implemented, (c) scope creep — changes not in spec. Diff: [diff]"

## Step 5 — Aggregate and present

Present results under two separate headings. Do not merge findings between axes.

```
## Standards Review
[findings or "No issues found"]

## Spec Review
[findings or "No spec — reviewed for regressions only"]

## Summary
[One line per axis: pass / warnings / failures]
```
