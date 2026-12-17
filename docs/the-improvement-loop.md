# The improvement loop

The loop is the engine of the toolkit. It takes a small sample of works and a first prompt, and
through measured rounds of generation, human review, and refinement, raises the metadata quality
until it clears the institution's review threshold. Only then does the large run happen. This is
what turns an impressive demo into a system an institution can trust at scale.

## The threshold, and why it is a per-record gate

An institution sets one number: the share of generated records that need no human modification.
Some institutions, for example, use roughly 90%. Below the line, the institution's own policy is to
review the entire dataset by hand, and the AI has saved nothing. Above it, the institution can move
to sampled review, and the saving is real.

The toolkit gates on the **per-record** rate, because "needs no human modification" is a property of
the whole record. It also tracks the **per-field** rate, because that is where failures are diagnosed
and fixed.

The per-record bar is strict on purpose, and the math is worth stating plainly. If a record has ten
required fields and each is independently correct 95% of the time, the record needs no edit only
about 60% of the time (0.95^10). To clear 90% per-record across ten fields, each field has to be
right about 99% of the time. This is exactly why a generic prompt does not clear the bar and why
disciplined, measured refinement is the work. It is also why the loop reports both rates: the
per-record number is the gate, and the per-field clustering is how you move it.

Two definitions make the gate unambiguous. A required scalar field passes when its value is accepted
with no edit. A required array field (subjects, genre_form, depicted_entities) passes only when every
generated value in it is accepted and the cataloguer added no missing value; one edited, rejected, or
missing value fails the field, and a failed required field fails the record. And every value carries a
stable `value_id` assigned at generation, so a review verdict attaches to the same value across
re-runs rather than to an array position that can reorder between rounds. Keying verdicts to position
instead would silently corrupt per-field attribution as soon as a prompt change reordered an array,
which is the one thing the loop most needs to get right.

The threshold is the institution's own review-policy gate and the loop's optimization target. It is
not a contractual accuracy guarantee from Notch8. The pilot promises the method and the transparency,
not a number.

## Roles

* **Frontier model (Opus or Fable): orchestrator and refiner.** Plans the run, dispatches the
  generators, reads the clustered failures, and authors prompt, skill, and agent changes. Capability
  pays off here, so this is where the expensive model is spent, and only on the small sample.
* **Cost-effective model (Sonnet, smaller where a field is simple): generator.** Does the
  per-work generation, the high-volume step.
* **Human cataloguer: reviewer and decision-maker.** Adjudicates the sample, marking each field
  accepted, edited, or rejected, and correcting where needed. This is the only step that requires
  people, and it is non-optional.

## The seven steps

1. **Seed.** Select a small, representative sample of works. The orchestrator drafts the application
   profile and the initial prompts from the works plus the institution's context. Set aside a second,
   disjoint **held-out sample** now; it is used in step 6 and never tuned against.
2. **Generate.** Generator agents produce a metadata record per work against the profile, every value
   carrying confidence, basis, authority candidates, and provenance. The critic and the deterministic
   authority-resolution stage run before review.
3. **Review.** The cataloguer reviews the sample. Confidence-gates the effort: high-confidence fields
   are skimmed and batch-approved, medium and low fields get attention, sensitive items are escalated.
   Each field is marked accepted, edited, or rejected, with the correction captured.
4. **Measure.** The review is synthesized into the per-record pass rate (the gate) and per-field pass
   rates (the diagnosis), with failures clustered by field, prompt, agent, modality, and confidence
   band. Confidence calibration is checked the same way the benchmark checks it: are the misses
   concentrated in the fields the model marked low or medium? Miscalibration is itself a fixable
   defect, not just noise in the triage.
5. **Refine and classify.** The frontier model reads the clustered failures and proposes changes to
   prompts, skills, and agents, each with a rationale and an expected pass-rate effect. Each change is
   classified as a **generalized improvement** (returns to the shared repo as a contribution) or a
   **domain customization** (stays in the institution's `overrides/`). See "Generalizable versus
   domain-specific" below.
6. **Confirm on held-out, or repeat.** Run the refined system against the held-out sample from step 1
   and measure. Confirming on data the prompts were not tuned against is what keeps the gain real at
   scale rather than overfit to one review. If the held-out per-record rate clears the threshold with
   margin, go to step 7. Otherwise refresh the sample and repeat steps 2 through 5.
7. **Scale.** Run the refined system on the large dataset with the cost-effective model. Because the
   held-out sample cleared the threshold, the institution's policy now permits sampled review of the
   large run instead of full review. The saving lands here.

## Why this is economical

Frontier-model orchestration and several review rounds are expensive per work, so they run only on
the small sample. The large run uses the cost-effective model and, having cleared the threshold,
earns sampled rather than full review. Provenance is what lets the loop spend its effort precisely:
because every value records the prompt, skill, agent, and model that produced it, a cluster of edited
fields points straight at the prompt to fix.

## Confidence-gating and the loop are different tools

Confidence-gating triages human effort **within** a single run: the cataloguer batch-approves
high-confidence fields and spends attention on the flagged minority. The loop improves the prompts
**across** rounds so the rate clears the threshold. The first makes a given review efficient; the
second makes the system good enough to scale. The toolkit uses both.

## Calibration is tracked, not trusted

Self-reported confidence can be poorly calibrated, so the loop does not take the model's `0.x` at face
value for triage. Across rounds, `compute-pass-rate` tracks the correlation between stated confidence
and accept rate per field. Where a field's high-confidence values are still getting edited, the
prompt for that field is the problem, and the refinement step targets it. Good calibration is a
deliverable of the loop, because it is what makes confidence-gated review safe.

## Generalizable versus domain-specific

This classification is the bridge between the shared commons and the institution's owned instance,
and it is the discipline that lets the toolkit improve from many pilots without absorbing any one
collection's assumptions. The test:

> Would an institution describing entirely different works benefit from this change, without it
> imposing your collection's assumptions?

A clearer date-normalization instruction, better handling of OCR noise, or a sharper
subject-versus-genre distinction is generalizable and contributes upstream. A rule that "board means
surfboard," a donor's naming convention, or a collection's local subject scheme encodes one
institution's context and stays in `overrides/`. Mixed changes are split: the generalizable mechanism
is extracted and contributed, and the local binding stays local. See [../CONTRIBUTING.md](../CONTRIBUTING.md).

## Artifacts (all schema-validated)

* **run manifest** (`schemas/run-manifest.schema.json`): one per run, recording the dataset, the
  models per role, the prompt versions, and the outcome.
* **review feedback** (`schemas/review-feedback.schema.json`): the cataloguer's per-field verdicts for
  a sample, the input to the pass-rate computation.
* **pass-rate report**: per-record rate against threshold, per-field rates, failure clusters, and the
  calibration check, produced by `skills/compute-pass-rate`.
* **refinement changeset**: the frontier model's proposed changes for a round, each tagged
  generalizable or domain with a rationale and expected effect, produced by `skills/refine-prompts`.
