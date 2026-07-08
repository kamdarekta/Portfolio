# RICE and ICE scoring reference

## RICE

`Score = (Reach × Impact × Confidence) / Effort`

- **Reach** — number of people/customers affected in a given time period (e.g. "per quarter"). A real number, not a 1-10 scale — e.g. `1200` (customers/quarter). Always state the time period used so scores stay comparable across items.
- **Impact** — how much this moves the needle for each person reached, on a fixed scale:
  - `3` = massive impact
  - `2` = high impact
  - `1` = medium impact
  - `0.5` = low impact
  - `0.25` = minimal impact
- **Confidence** — how sure you are about the reach/impact estimates, as a percentage:
  - `100%` = high confidence (backed by solid data)
  - `80%` = medium confidence (some data, some assumption)
  - `50%` = low confidence (mostly assumption/gut feel)
  - Use the decimal (1.0 / 0.8 / 0.5) in the formula.
- **Effort** — estimated person-months to build and ship. A real number, e.g. `1.5`. Never let this be `0` — if effort is genuinely near-zero, use a small fractional value (e.g. `0.25`) rather than making the score undefined.

**Example:** Reach = 1200/quarter, Impact = 2, Confidence = 0.8, Effort = 1.5
`Score = (1200 × 2 × 0.8) / 1.5 = 1280`

RICE scores aren't naturally bounded — comparing them only makes sense within the same batch of items scored with the same reach time-period and effort units. Don't compare a RICE score from one prioritization session to one from a different session months ago without re-checking the units still match.

## ICE

`Score = (Impact + Confidence + Ease) / 3` (simple average) — the more common convention, used unless the user specifies the multiplicative variant.

All three factors scored 1-10:

- **Impact** — how much this moves the target metric if it works. `10` = transformative, `1` = negligible.
- **Confidence** — how sure you are this will actually have that impact. `10` = strong evidence, `1` = pure guess.
- **Ease** — how easy this is to build/ship, inverse of effort. `10` = trivial, `1` = extremely hard.

**Example:** Impact = 8, Confidence = 6, Ease = 7 → `Score = (8+6+7)/3 = 7.0`

ICE is intentionally looser than RICE — it trades precision for speed, which is the right tradeoff for early-stage triage but not for a decision the team needs to defend later with data.
