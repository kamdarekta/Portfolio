---
name: research-synthesizer
description: "Synthesize raw user research — interview transcripts, call notes, survey free-text, support tickets — into themes, supporting evidence, and opportunity statements ready to share with a team. Use whenever the user pastes in interview notes, transcripts, or research data and asks to summarize, synthesize, find patterns or themes, or turn research into insights or product opportunities."
---

# User Research Synthesizer

Turn a pile of raw research notes into a synthesis a team can act on — not just a summary of what was said, but a structured read on what it means.

## Step 1: Read everything before clustering anything

Read through all the raw material first — don't start theme-building on the first note and force everything else to fit. Note who each piece of input came from (a name, a role, "participant 3," whatever identifier is available) so themes can be traced back to sources later.

If the input has no clear source separation (e.g. one long undifferentiated pasted block), do your best to infer natural breaks, and say so rather than presenting inferred structure as if it were given.

## Step 2: Cluster into themes

Group related observations into themes using affinity clustering — put things together because they're about the same underlying issue or need, not because they use similar words. A theme should represent something you'd want to say out loud in a readout, not a keyword bucket.

For each theme:
- Give it a short, specific name (not "Onboarding issues" — more like "New users don't understand what happens after they hit 'submit'")
- Write a 1-2 sentence description of what the theme actually is
- Note how many distinct sources raised it — this matters more than how many times it was mentioned by the same person

Don't force a theme into existence to make the output feel complete. If something was raised by only one person and doesn't cluster with anything else, it's fine to list it under a "Worth watching" section rather than inflating it into a full theme — flagging weak signal honestly is more useful than manufacturing false confidence.

## Step 3: Back every theme with evidence

Pull the 1-3 strongest supporting quotes or observations for each theme, attributed to their source where possible. A theme without evidence is an opinion; a theme with quotes is synthesis. Prefer verbatim quotes over paraphrases when the source material allows it — paraphrasing loses the specificity that makes a theme convincing.

## Step 4: Translate themes into opportunities

For each theme worth acting on, write a "How Might We" opportunity statement — a reframing of the problem as an open question the team can brainstorm against, not a pre-baked solution.

```markdown
**Theme:** New users don't understand what happens after they hit "submit"
**How Might We:** How might we give users confidence that their submission was received and tell them what happens next?
```

Avoid opportunity statements that smuggle in a specific solution ("How might we add a confirmation email" is a feature idea wearing an HMW costume, not an opportunity statement).

## Output format

```markdown
# Research Synthesis: [topic/project name]

## Themes

### 1. [Theme name]
[1-2 sentence description]
**Raised by:** [N sources]
**Evidence:**
- "[quote]" — [source]
- "[quote]" — [source]
**How Might We:** [opportunity statement]

(repeat per theme, ordered by number of sources — strongest signal first)

## Worth watching
- [single-source observations that didn't cluster into a full theme]

## What I noticed but couldn't confirm
- [contradictions between sources, or things the raw material hints at but doesn't fully support — flag these rather than smoothing over them]
```

Keep the synthesis honest about its own confidence — a good synthesis makes it obvious which findings are well-supported and which are early signal, so the team doesn't over-invest in something three people happened to mention.
