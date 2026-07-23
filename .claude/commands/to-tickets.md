---
name: to-tickets
description: Break a plan, spec, or conversation into tracer-bullet vertical slice tickets with dependency ordering. Use when planning a new feature or body of work.
---

# To Tickets

Break the plan, spec, or conversation into a set of tickets — tracer-bullet vertical slices, each declaring what blocks it.

## Process

### 1. Gather context

Work from whatever is already in the conversation. If the user passes a reference (spec path, issue number), fetch and read it fully.

### 2. Explore the codebase

Understand the current state. Ticket titles and descriptions must use the project's domain vocabulary from `CONTEXT.md`. Respect any ADRs in the area being touched.

Look for prefactoring opportunities. "Make the change easy, then make the easy change."

### 3. Draft vertical slices

Each ticket must be a **tracer bullet**:
- Cuts a narrow but COMPLETE path through every layer (schema, API, UI, tests)
- Vertical, NOT a horizontal slice of one layer
- A completed slice is demoable or verifiable on its own
- Sized to fit in a single fresh context window
- Prefactoring tickets go first

Give each ticket its **blocking edges** — tickets that must complete before it can start. A ticket with no blockers can start immediately.

**Wide refactors** (rename a column, retype a shared symbol) are the exception. Sequence as expand–contract: add new form → migrate in batches → delete old form. Each batch is its own ticket.

### 4. Quiz the user

Present the proposed breakdown as a numbered list. For each ticket show:
- **Title**: short descriptive name
- **Blocked by**: which tickets must complete first
- **What it delivers**: the end-to-end behaviour this ticket makes work

Ask:
- Does the granularity feel right?
- Are the blocking edges correct?
- Should any tickets be merged or split?

Iterate until approved.

### 5. Publish as local files

Write one file per ticket under `.scratch/<feature-slug>/issues/<NN>-<slug>.md`, numbered in dependency order (blockers first).

```markdown
# <NN> — <Ticket title>

**What to build:** the end-to-end behaviour this ticket makes work, from the user's perspective.

**Blocked by:** the numbers/titles of tickets that gate this one, or "None — can start immediately".

**Status:** ready-for-agent

- [ ] Acceptance criterion 1
- [ ] Acceptance criterion 2
```

Avoid specific file paths or code snippets in tickets — they go stale. Exception: if a prototype produced a snippet that encodes a decision more precisely than prose (state machine, schema, type shape), inline it and note it came from a prototype.
