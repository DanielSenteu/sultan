---
name: diagnosing-bugs
description: Systematic diagnosis loop for hard bugs and regressions. Use when something is broken, throwing, failing, or slow.
---

# Diagnosing Bugs

A discipline for hard bugs. Skip phases only when explicitly justified.

Read `CONTEXT.md` (if it exists) to get a clear mental model of the relevant modules, and check ADRs in the area you're touching.

## Phase 1 — Build a feedback loop

**This is the skill.** Everything else is mechanical. If you have a tight pass/fail signal for the bug you will find the cause. If you don't, no amount of staring at code will save you.

Spend disproportionate effort here. Be aggressive. Be creative. Refuse to give up.

### Ways to construct one — try in roughly this order

1. Failing test at whatever seam reaches the bug — unit, integration, e2e.
2. Curl / HTTP script against a running dev server.
3. CLI invocation with a fixture input, diffing stdout against a known-good snapshot.
4. Headless browser script (Playwright / Puppeteer) — drives the UI, asserts on DOM/console/network.
5. Replay a captured trace.
6. Throwaway harness — minimal subset of the system that exercises the bug code path.
7. Property / fuzz loop — if "sometimes wrong output", run 1000 random inputs.
8. Bisection harness — if bug appeared between two known states, automate "boot at state X, check, repeat".
9. Differential loop — run same input through old vs new version and diff outputs.

Build the right feedback loop, and the bug is 90% fixed.

### Completion criterion — a tight loop that goes red

Phase 1 is done when:
- [ ] **Red-capable** — it drives the actual bug code path and asserts the user's exact symptom
- [ ] **Deterministic** — same verdict every run
- [ ] **Fast** — seconds, not minutes
- [ ] **Agent-runnable** — you can run it unattended

If you catch yourself reading code to build a theory before this command exists — stop. No red-capable command, no Phase 2.

## Phase 2 — Reproduce + minimise

Run the loop. Confirm the failure mode matches what the user described. Shrink the repro to the smallest scenario that still goes red. Every remaining element must be load-bearing.

## Phase 3 — Hypothesise

Generate 3–5 ranked hypotheses before testing any. Each must be falsifiable:
> "If X is the cause, then changing Y will make the bug disappear."

Show the ranked list before testing — the user may have domain knowledge that re-ranks instantly.

## Phase 4 — Instrument

Each probe must map to a specific prediction from Phase 3. Change one variable at a time.

Tool preference:
1. Debugger / REPL inspection
2. Targeted logs at boundaries that distinguish hypotheses
3. Never "log everything and grep"

Tag every debug log with a unique prefix e.g. `[DEBUG-a4f2]`. Cleanup at the end becomes a single grep.

## Phase 5 — Fix + regression test

Write the regression test **before** the fix — but only if there is a correct seam for it. If no correct seam exists, note it and flag for architecture review.

1. Turn the minimised repro into a failing test
2. Watch it fail
3. Apply the fix
4. Watch it pass
5. Re-run the Phase 1 loop against the original scenario

## Phase 6 — Cleanup + post-mortem

- [ ] Original repro no longer reproduces
- [ ] Regression test passes (or absence of seam is documented)
- [ ] All `[DEBUG-...]` instrumentation removed
- [ ] Throwaway prototypes deleted
- [ ] The correct hypothesis is stated in the commit message

Then ask: what would have prevented this bug? If the answer involves architectural change, hand off to `/improve-codebase-architecture` with specifics.
