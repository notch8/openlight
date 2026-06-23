# Pass-rate report, run-001 (Met Open Access sample)

This report is produced by `skills/compute-pass-rate` from the run's review feedback. It shows the
per-record gate, the per-field rates, and the confidence-calibration check for the sample. One record
(item 359362, the Degas-signed landscape) is documented here in full; the sample-level figures cite
the original ten-object benchmark in `03-benchmark/benchmark-results.md` (in the initiative), which this example
reuses rather than regenerating.

## The gate

* **Threshold:** 0.90 per-record (from the application profile). Below it, policy is full-dataset
  human review; at or above it, sampled review is permitted.
* **Required fields:** title, description, type. A record passes when none of its required fields was
  edited or rejected, regardless of optional-field edits.

## Worked record: item 359362

| Field | Required | Stated confidence | Verdict |
|---|---|---|---|
| title | yes | medium | accepted |
| description | yes | high | accepted |
| type | yes | high | accepted |
| creator | no | high | accepted |
| date | no | medium | edited (narrowed 1890-1895 to 1890-1893) |
| medium_technique | no | medium | edited (word order corrected) |
| subjects (2) | no | high, medium | accepted |
| genre_form (2) | no | medium, high | accepted |

**Record verdict: passed.** Every required field was accepted with no edit. The cataloguer refined
two optional fields (date and medium), so the record's overall status is `edited`, but the gate is on
required fields, so the record counts as passing. This is the common shape: a strong first pass whose
required core needs no rework, with optional refinement on the honestly low-and-medium-confidence
fields.

## Sample-level result (ten objects, from the benchmark)

Across the ten cross-domain objects the original benchmark scored field by field against the Met's
human records:

* object type or format correct on all ten;
* medium a strong match on nine of ten;
* creator handled correctly every time, with attributions made only where a signature or imprint was
  visible and zero fabricated attributions across the set;
* the errors concentrated in dates on undated objects and in one place estimate, all of which the
  model had marked low or medium confidence.

## Calibration check

The misses landed where the model said to look. Date and place estimates on undated or
context-poor objects were marked low or medium confidence, and that is where the edits clustered. The
high-confidence fields (object type, signature-based attribution, text-based facts) held up. Good
calibration is what makes confidence-gated review safe: the cataloguer can batch-approve the
high-confidence fields and spend attention on the flagged minority.

## What the loop does next

The required-field core is strong, so the gap to a high per-record rate is driven by the optional
date and place fields rather than by the required fields. The next round targets the date prompt
(`prompts/fields/date.md`), tightening the estimation and EDTF discipline, then re-measures on a fresh
held-out sample before any large run. Because date is optional in this profile, its edits do not fail
the gate; an institution that makes date required would see those edits pull the per-record rate down,
which is the multiplicative effect the loop is built to manage.
