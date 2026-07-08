---
name: prd-writer
description: "Draft a structured, stakeholder-ready product requirements document (PRD) from a feature idea, problem statement, or rough notes. Use whenever the user wants to write, draft, or outline a PRD, product spec, or feature requirements doc — even if they just describe an idea and ask you to 'write this up,' 'turn this into a doc,' or 'spec this out' for engineering, design, or stakeholders."
---

# PRD Writer

Turn a rough product idea into a complete, well-organized PRD a team can actually work from — not a generic template filled with filler text.

## Before you write anything

A PRD is only as good as the thinking behind it. If the user's input is missing something a PRD genuinely needs — who the user is, what problem they have, what success looks like — ask about it rather than inventing plausible-sounding answers. One or two targeted clarifying questions up front save a rewrite later. Don't interrogate over every field, though: if the user clearly wants a fast first draft to react to, make reasonable assumptions and flag them (see "Flagging assumptions" below) instead of blocking on every gap.

Useful things to have before drafting, roughly in priority order:
1. The problem and who has it
2. Why now (what prompted this)
3. Any hard constraints (deadline, platform, dependencies)
4. What success looks like, even roughly

## Structure

Use the section structure in `assets/prd-template.md` as the default skeleton. Not every PRD needs every section — drop what's irrelevant rather than padding it out — but don't silently reorder or rename the core sections, since readers expect PRDs to have a predictable shape.

Write in plain, direct language. A PRD is a working document, not a pitch — avoid marketing language ("revolutionary," "seamless," "game-changing") and avoid hedging language that says nothing ("may potentially help improve"). State what you know, state what you don't, and keep sentences short enough to skim.

## Flagging assumptions

Whenever you fill a gap with an assumption instead of confirmed information, mark it inline so the reader can spot it in one pass:

```markdown
> **Assumption:** [what you assumed and why] — confirm before this ships.
```

Don't bury assumptions in prose where they'll get missed. A reader should be able to scan the doc and find every assumption without reading every word.

## User stories

Write user stories in the form "As a [specific user type], I want to [action], so that [outcome]." Avoid generic placeholders like "As a user" — use the actual user segments from the context given (e.g., "As a returning customer with an expired card," not "As a user"). If the segments aren't clear from context, ask rather than guess — vague user stories are one of the most common reasons PRDs fail to guide real engineering decisions.

## Requirements

Split functional requirements (what the system does) from non-functional requirements (performance, security, accessibility, scale) — they get missed when mixed together. Number requirements so they're easy to reference in later discussion (`FR-1`, `FR-2`, `NFR-1`...).

## Success metrics

Every PRD needs at least one measurable success metric, even a rough one. If the user hasn't given you one, propose a reasonable candidate based on the problem statement and flag it as a proposal, not a decision — e.g. "> **Proposed metric:** reduction in support tickets tagged 'billing confusion' — confirm the right metric with data/analytics before finalizing."

## Open questions and out of scope

Always include both sections, even if short. "Out of scope" prevents scope creep before it starts; "open questions" gives reviewers something concrete to weigh in on instead of vague unease. A PRD with an empty open-questions section usually means the questions weren't surfaced, not that there weren't any — look back through your draft for anything you weren't fully sure about and list it here.

## Output

Produce the full PRD as a single markdown document following `assets/prd-template.md`. After the draft, add a short "What I'd want you to double-check" note (2-4 bullets) calling out the parts most likely to need the user's real judgment — this is more useful than a wall of assumptions and lets them focus their review.
