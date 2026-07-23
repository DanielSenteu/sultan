---
name: to-spec
description: Synthesize the current conversation into a formal spec and save it to .scratch/. No interview — just synthesis of what's already been discussed.
---

# To Spec

Turn the current conversation into a spec. Do NOT interview the user — just synthesize what you already know.

## Process

### 1. Explore the codebase

Understand the current state using domain vocabulary from `CONTEXT.md` and any ADRs. Know what exists before specifying what to build.

### 2. Identify testing seams

Where will this feature be validated? Prefer existing integration points. Minimise new seams across the codebase.

### 3. Compose and publish the spec

Write the spec to `.scratch/<feature-slug>/SPEC.md` using this template:

```markdown
# Spec: <Feature Name>

## Problem Statement
The user-facing problem this solves.

## Solution
How it solves it, from the user's perspective.

## User Stories
- As a [actor], I want [feature], so that [benefit].
(list all relevant stories)

## Implementation Decisions
- Which modules change and how
- Interface changes
- Schema updates
- API contracts
(no file paths — they go stale)

## Testing Decisions
- What external behaviour to validate
- Which modules need coverage

## Out of Scope
What this spec explicitly does NOT include.

## Further Notes
Any supplementary observations.
```

After writing, tell the user where the spec was saved and suggest running `/to-tickets` to break it into implementable work.
