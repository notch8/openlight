# Worked example: Met Open Access

This example walks the whole improvement loop on ten public-domain objects from The Metropolitan
Museum of Art Open Access collection. It reuses the live benchmark the Automated Metadata Service
initiative already ran, so the numbers are real rather than illustrative. The metadata is CC0 and the
images are public domain; the objects were downloaded with the initiative's `fetch_items.py` against
the Met Collection API (no key required). Source data and the human catalog records live in the
initiative's `03-benchmark/` folder.

## Why the Met

Every Met object carries a professionally created human catalog record (title, maker, date, medium,
classification, culture, geography, curator tags), which gives an authoritative ground truth to score
the AI first pass against. The ten objects span drawings, a monotype, textiles, ceramics, sculpture,
bronzes, furniture, and a broadside, because a credible pipeline has to handle more than one
description problem.

## The loop on this sample

1. **Seed.** Ten cross-domain objects are selected. The orchestrator drafts the application profile
   ([application-profile.json](application-profile.json)): Dublin Core plus VRA Core, the standard
   vocabularies, and required fields of title, description, and type with a 0.90 per-record threshold.
2. **Generate.** Each image is described with the generation prompt
   ([../../prompts/system/metadata-generation.v1.md](../../prompts/system/metadata-generation.v1.md)),
   image-only, before the human record is read. Every value carries confidence, basis, authority
   candidates, and provenance. A worked record is in
   [runs/run-001/record-359362.json](runs/run-001/record-359362.json), the Degas-signed landscape.
3. **Review.** A cataloguer marks each value accepted, edited, or rejected, keyed by `value_id`, in
   [runs/run-001/review-feedback.json](runs/run-001/review-feedback.json).
4. **Measure.** `compute-pass-rate` produces
   [runs/run-001/pass-rate-report.md](runs/run-001/pass-rate-report.md): the per-record gate, the
   per-field rates, and the calibration check. The headline finding is that the first pass is strong
   on the required core and on signature-based attribution, makes zero fabricated attributions, and
   concentrates its misses in the date and place fields it had marked low or medium confidence.
5. **Refine.** Because the misses cluster in dates, the next round sharpens the date prompt and
   re-measures. The change to date estimation is a generalized improvement and would be contributed
   upstream; a Met-specific labeling convention would stay in a local override.
6. **Confirm.** The refined system runs against a fresh held-out sample to confirm the gain holds
   before any large run.
7. **Scale.** Once a held-out sample clears the threshold, the full collection runs with the
   cost-effective model under sampled review.

## What this example demonstrates

* The first pass is a genuine time-saver on the blank-slate problem, strong enough on the required
  core that a cataloguer adjudicates the flagged minority rather than re-originating descriptions.
* Confidence is calibrated, which is what lets the per-record gate and confidence-gated review work.
* The record carries full provenance and a disclosure note, so it is auditable and standards-compliant
  on AI disclosure from the first record.
* The honest cases (a high-confidence call the human would revise, the undated objects) are shown
  rather than hidden, because that is what a metadata librarian needs to trust the system.

To reproduce the source data, run `03-benchmark/fetch_items.py` from the initiative folder.
