# Running the improvement loop in Claude Code

This is the operator runbook for the improvement loop. It tells you which skills to invoke,
in what order, where the loop pauses for the human cataloguer, and how rounds proceed until a
held-out sample clears the institution's review threshold. Read
[../docs/the-improvement-loop.md](../docs/the-improvement-loop.md) first for the why; this file
is the how.

The loop runs in the adjacent institution workspace, composing this repo's assets with the local
`application-profile.json`, `context/`, and any local `overrides/` (overrides win). You drive it
from Claude Code by invoking the skills below. The frontier model orchestrates and refines on the
small sample; the cost-effective model does the volume generation; the human cataloguer reviews and
decides. The configuration for a run (models per role, sample sizes, vocabulary priority, paths)
lives in [config.example.yml](config.example.yml); copy it into your workspace and fill it in.

## The seven phases

A round of the loop moves through seven phases. The names are used consistently here, in
[loop.workflow.js](loop.workflow.js), and in [config.example.yml](config.example.yml).

1. **Seed** the run: select a representative sample, reserve a disjoint held-out sample, and draft
   the application profile and initial prompts.
2. **Generate** a first-pass record per work, then run the critic and the deterministic authority
   resolution.
3. **Review-pause**: the cataloguer adjudicates the sample. The loop blocks here.
4. **Measure** the review into per-record and per-field pass rates with clustered failures and a
   calibration check.
5. **Refine** the prompts, skills, and agents, classifying each change as generalized or domain.
6. **Confirm-on-held-out**: run the refined system against the reserved held-out sample and measure.
7. **Scale**: run the refined system on the full dataset and export.

Phases 3 and 6 are human pause points, and the refinement changeset in phase 5 needs human
approval. Those three points are called out below.

## Phase 1: Seed

Goal: a representative sample, a disjoint held-out sample, a first application profile, and initial
prompts.

1. Inventory the collection. Invoke `describe-collection`
   ([../skills/describe-collection/](../skills/describe-collection/)) to list works, capture source
   metadata, and record the collection hierarchy so generation receives parent context as evidence.
2. Build the application profile. Invoke `build-application-profile`
   ([../skills/build-application-profile/](../skills/build-application-profile/)) to produce the
   local `application-profile.json`: target schema, controlled vocabularies in priority order, house
   style, required fields, the review threshold, and the model per role. The profile is the
   institution's canonical declaration; the harness config references those values rather than
   redefining them. Tune house style with `tune-house-style`
   ([../skills/tune-house-style/](../skills/tune-house-style/)) against the institution's exemplar
   records.
3. Select the tuning sample and reserve the held-out sample. Choose a small, representative set for
   tuning (the `sample.size` in the config), then set aside a second, disjoint set of works (the
   `held_out.size`) that you will not tune against. Record both sets in the run manifest
   ([../schemas/run-manifest.schema.json](../schemas/run-manifest.schema.json)); mark the held-out
   run with `dataset.held_out: true` when you reach phase 6. The held-out sample is the honesty
   check for phase 6, so reserve it now and leave it untouched through phases 2 to 5.

Output of this phase: a filled application profile, the initial prompt versions, and two disjoint
sample id lists recorded in the manifest.

## Phase 2: Generate

Goal: a schema-valid first-pass record per work in the tuning sample, with authorities resolved
deterministically before review.

1. Classify and route. Invoke `classify-and-route`
   ([../skills/classify-and-route/](../skills/classify-and-route/)) to detect each work's content
   type and select the schema and prompt set. For audiovisual works, run `preprocess-derivatives`
   ([../skills/preprocess-derivatives/](../skills/preprocess-derivatives/)) first; it transcribes
   audio locally via the `transcribe-video` skill so nothing leaves the machine.
2. Generate the records. The generation stage is the `field-generator` agent driven by the system
   prompt at
   [../prompts/system/metadata-generation.v1.md](../prompts/system/metadata-generation.v1.md). It is
   the cost-effective generation model that produces volume; the frontier model orchestrates the
   run. Each value carries `value_id`, `confidence`, `basis`, an authority candidate where the value
   is controlled, and provenance. Records conform to
   [../schemas/metadata-record.schema.json](../schemas/metadata-record.schema.json).
3. Critique. Run the `metadata-critic` agent to flag internal inconsistencies and the
   `consistency-auditor` agent to check coherence across the collection.
4. Resolve authorities deterministically. Invoke `resolve-authorities`
   ([../skills/resolve-authorities/](../skills/resolve-authorities/)). This stage is deterministic
   lookup against id.loc.gov, Getty, FAST, VIAF, and Homosaurus; it is not an LLM step. The LLM
   proposes a candidate label, the lookup confirms or rejects it and fills `authority_uri` on a
   match, and the human confirms in the next phase.

Sanity-check the first batch by hand before continuing. On a first run, stop after the first 25
records and read them; if the output is visibly off, fix the profile or prompts before generating
the rest of the sample.

Output of this phase: reviewable records for the tuning sample, authorities resolved where a
confident match exists, the rest marked `needs_verification`.

## Phase 3: Review-pause (human)

This is a human pause point. The loop blocks here until the cataloguer finishes.

Invoke `review-triage` ([../skills/review-triage/](../skills/review-triage/)) to present the sample
confidence-gated: high-confidence fields are skimmed and batch-approved, medium and low fields get
attention, and anything in `review_flags` (sensitive, culturally restricted, or reparative cases) is
escalated. The cataloguer marks each field accepted, edited, or rejected, captures the correction,
and adds any value the generator missed.

Each verdict references the field's `value_id`, never an array position. A required array field
(subjects, genre_form, depicted_entities) passes only when every generated value in it is accepted
and the cataloguer added no missing value. A record passes only when every required field is
accepted with no edit. The cataloguer's verdicts are written as a review-feedback document
conforming to [../schemas/review-feedback.schema.json](../schemas/review-feedback.schema.json).

Output of this phase: a completed review-feedback document for the tuning sample.

## Phase 4: Measure

Goal: turn the review into the numbers that gate scaling and the clusters that drive refinement.

Invoke `compute-pass-rate` ([../skills/compute-pass-rate/](../skills/compute-pass-rate/)) against the
review feedback. It reports:

- the per-record pass rate, which is the gate;
- the per-field pass rates, which are the diagnosis;
- failure clusters by field, prompt, agent, modality, and confidence band;
- the calibration check: whether the misses concentrate in the fields the model marked low or
  medium. Miscalibration is itself a fixable defect that the refinement step targets.

Write these into the run manifest's `outcome` block. Compare the per-record rate against the
threshold from the application profile. If it clears on the tuning sample, you still confirm on the
held-out sample in phase 6 before scaling; a tuning-sample pass is necessary, not sufficient.

Output of this phase: a pass-rate report and an updated manifest `outcome`.

## Phase 5: Refine (changeset needs human approval)

Goal: targeted changes to prompts, skills, and agents, each routed to the shared commons or the
local instance.

Invoke `refine-prompts` ([../skills/refine-prompts/](../skills/refine-prompts/)). The frontier model
reads the clustered failures and proposes a changeset: each change carries a rationale, an expected
pass-rate effect, and a classification.

- A **generalized improvement** (clearer date normalization, better OCR-noise handling, a sharper
  subject-versus-genre distinction) helps an institution describing entirely different works without
  imposing this collection's assumptions. It returns to this shared repo as a contribution.
- A **domain customization** (a local rule, a donor naming convention, a collection's local subject
  scheme) encodes one institution's context and stays in the adjacent `overrides/`.
- A **mixed change** is split: the generalizable mechanism is extracted and contributed, and the
  local binding stays local.

The human approves the changeset before it is applied. This is the routing decision that keeps the
commons useful across many pilots, so it gets a human read rather than an automatic merge. Apply the
approved changes (bumping prompt and skill versions so the manifest stays reproducible), then move to
confirmation.

Output of this phase: an applied, version-stamped changeset and a record of what was routed upstream
versus kept in `overrides/`.

## Phase 6: Confirm-on-held-out (human)

This is the second human pause point. Confirming on data the prompts were not tuned against is what
keeps the gain real at scale.

1. Generate against the held-out sample reserved in phase 1, using the refined system. Run phase 2's
   steps on the held-out works.
2. Review the held-out sample (`review-triage`) and measure it (`compute-pass-rate`), exactly as in
   phases 3 and 4. Mark the manifest run `dataset.held_out: true` and the feedback `held_out: true`.
3. Decide:
   - If the held-out per-record rate clears the threshold with margin, proceed to phase 7.
   - Otherwise, refresh the tuning sample and repeat phases 2 through 5, then confirm again. Never
     tune against the held-out sample; if a confirmation fails, the next round still tunes on the
     tuning sample only. If repeated rounds stall well below the threshold, that is a signal to
     revisit the profile, the required-field list, or the collection's fit, rather than to keep
     iterating prompts.

Output of this phase: a held-out pass-rate report and a go or no-go decision for scaling.

## Phase 7: Scale

Goal: run the full dataset and export.

1. Run the refined system on the full collection with the cost-effective generation model, repeating
   phase 2's generation and deterministic authority resolution at volume. Because the held-out sample
   cleared the threshold, the institution's policy now permits sampled review of the large run rather
   than full review; review a sample with `review-triage` and confirm the rate holds.
2. Export. Invoke `export-for-repository`
   ([../skills/export-for-repository/](../skills/export-for-repository/)) to write standards-conformant
   records in the repository's native format (for example Bulkrax CSV or API for Hyku and Samvera,
   Simple Archive Format or CSV for DSpace, MODS or RDF for Islandora and Fedora, EAD or API for
   ArchivesSpace), carrying the collection context and the disclosure note through to output.

Output of this phase: export-ready records with provenance sidecars in the workspace `output/`.

## How rounds proceed

- Reserve the held-out sample at seed and never tune against it.
- Refine on the tuning sample (phases 2 through 5), confirm on the held-out sample (phase 6).
- Scale (phase 7) only when the held-out per-record rate clears the threshold with margin. Otherwise
  refresh the tuning sample and run another round, confirming again on the untouched held-out sample.
- Every round writes a run manifest. The manifest plus the version-stamped prompts make each round
  reproducible, which is what lets a cluster of edited fields point straight at the prompt to fix.

The threshold (for example Oregon State's roughly 90 percent) is the institution's own review-policy
gate and the loop's optimization target. It is not a Notch8 contractual guarantee; the method and the
transparency are what the toolkit promises.
