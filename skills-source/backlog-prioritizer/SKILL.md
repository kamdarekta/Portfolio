---
name: backlog-prioritizer
description: "Score and rank a product backlog, roadmap, or list of feature ideas using the RICE (Reach, Impact, Confidence, Effort) or ICE (Impact, Confidence, Ease) framework, showing the reasoning behind every score. Use whenever the user wants to prioritize a backlog, decide what to build next, or asks for a RICE score, ICE score, or help ranking competing feature ideas."
---

# RICE/ICE Backlog Prioritizer

Score a list of backlog items consistently and show the reasoning, so the output can anchor a real prioritization conversation instead of just producing a number nobody trusts.

## Step 1: Pick the framework

- **RICE** when reach can be estimated with some real basis (user counts, traffic, usage data) — it's more rigorous but needs more input.
- **ICE** when reach data isn't available or the items are too early-stage/exploratory for a reach estimate — faster, looser, good for early triage.

If the user names a framework, use it. If not, default to ICE when reach data isn't in the input, RICE when it is. Say which one you picked and why in one line before the table.

See `references/rice-ice-formulas.md` for the full scoring scales — read it before scoring if you haven't already, since guessing at the scale values produces inconsistent scores across items.

## Step 2: Gather inputs per item

For each backlog item, you need inputs for every factor in the chosen framework. When the user's input already contains enough to estimate a factor, use it. When it doesn't:

- Reason from the best available proxy (e.g. "similar past features have reached ~15% of MAU in the first month" instead of refusing to estimate)
- State the assumption inline next to the score, not buried in a footnote
- Never silently default a missing factor to a fixed number — an unstated 1.0 confidence score looks identical to a confirmed one, and that's how prioritization tables quietly become untrustworthy

If an item is missing so much information that any estimate would be a guess dressed up as data, say so explicitly in the output rather than scoring it anyway.

## Step 3: Score and rank

Compute the score per the formulas in `references/rice-ice-formulas.md`. Rank items highest score first. Ties or near-ties (within ~10% of each other) should be called out as ties, not artificially separated — the framework's precision doesn't support pretending 84 beats 82 in a meaningful way.

## Output format

```markdown
**Framework used:** RICE (reach data available from [source])

| Rank | Item | Reach | Impact | Confidence | Effort | Score | Notes |
|------|------|-------|--------|-----------|--------|-------|-------|
| 1 | [item] | 5,000/mo | 2 (high) | 80% | 2 person-months | 32.0 | Assumption: reach based on similar Q2 feature |
| 2 | [item] | ... | ... | ... | ... | ... | ... |

## Close calls
- [item A] and [item B] are within 10% of each other — treat as a tie, not a ranking, and use judgment/strategic fit to break it.

## Lowest confidence in this ranking
- [item]: [why the inputs were weakest here — flag it as the one most worth a gut-check before committing to the order]
```

## After the table

Add one short paragraph reminding the reader this ranking is an input to a planning conversation, not a final decision — frameworks like RICE and ICE are deliberately blunt instruments that trade nuance for consistency, and real prioritization still needs strategic judgment, team capacity, and dependencies factored in on top of the score.
