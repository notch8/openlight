# Ten public-domain museum objects, described from the image alone

This is the toolkit's own worked example, written up in the shared-run format so the folder has a
first entry to follow. The full materials are in
[examples/met-open-access/](../../examples/met-open-access/).

- **Date of run:** June 21, 2026 (reviewed June 23, 2026)
- **Shared by:** Notch8, as project steward
- **Contact:** open an issue in this repository

## Material

Ten objects from The Metropolitan Museum of Art's Open Access collection: drawings, a monotype,
textiles, ceramics, sculpture, bronzes, furniture, and a broadside. The images are public domain
and the Met's catalog data is CC0. Each object has a professional catalog record, which was used
as the reference to score the drafts against and was not shown to the model.

## Setup

| | |
|---|---|
| Model and version | `claude-opus-4-8` for generation, as recorded in the worked record's provenance |
| Effort or reasoning setting | Not recorded |
| Harness and version | Not recorded |
| OpenLight version or commit | `system/metadata-generation@1.0.0` |
| Ran locally only (nothing sent to a hosted service)? | No |

## Profile

Dublin Core with VRA Core. Required fields: title, description, type. LCSH and FAST for subjects,
Getty AAT and LCGFT for genre and form, Getty AAT for medium and type, Getty TGN for places, LCNAF
and VIAF for names. Threshold: 0.90 of records needing no edit to a required field. The profile is
in [application-profile.json](../../examples/met-open-access/application-profile.json).

## Prompts

The generation prompt is
[prompts/system/metadata-generation.v1.md](../../prompts/system/metadata-generation.v1.md), run on
each image before the human record was read. The session prompts around it were not recorded.

## Results

- Object type was correct on all ten.
- Medium was a strong match on nine of ten.
- Attributions were made only where a signature or imprint was visible. None was invented.
- The errors were concentrated in dates on undated objects and in one place estimate. The model
  had marked all of them low or medium confidence.

One record is published in full with its review:
[record-359362.json](../../examples/met-open-access/runs/run-001/record-359362.json) and
[review-feedback.json](../../examples/met-open-access/runs/run-001/review-feedback.json). Its
required fields were accepted without edit, and the cataloguer edited two optional fields (date
and medium). The sample-level figures are in the
[pass-rate report](../../examples/met-open-access/runs/run-001/pass-rate-report.md).

## Review effort

Not recorded.

## What worked, what did not

Confidence was well calibrated on this sample: the values that needed correcting were the ones
marked uncertain. Stylistic date estimates on undated objects were the weak point.

## What you would tell the next person

Record the harness, the effort setting, the session prompts, and the review time as you go. This
entry is missing all four, and they are the details another institution needs in order to repeat
the run or compare against it.
