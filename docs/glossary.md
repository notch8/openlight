# Glossary

<!-- {% raw %} -->

Concise definitions of the terms used across this toolkit. Each entry conforms to the canonical
sources: [architecture.md](architecture.md), [the-improvement-loop.md](the-improvement-loop.md), the
[schemas](../schemas/), and the [system prompt](../prompts/system/metadata-generation.v1.md).

### work

One digitized cultural-heritage object (an image, document, audio file, video, or map) that needs
descriptive metadata. The work is the input to the pipeline and the thing one metadata record
describes.

### record

The full descriptive output for one work, produced at stage 4 and carried through the rest of the
pipeline. It holds the descriptive fields, collection context, review flags, provenance, the
disclosure note, and per-field and per-record review state, and it conforms to
[metadata-record.schema.json](../schemas/metadata-record.schema.json).

### field

A named descriptive slot in a record. The eleven canonical fields are `title`, `description`,
`creator`, `date`, `type`, `genre_form`, `subjects`, `depicted_entities`, `spatial`,
`medium_technique`, and `language`. Scalar fields hold one fieldValue; `genre_form`, `subjects`, and
`depicted_entities` hold an array of fieldValue.

### fieldValue

The value-object that fills a field. It carries the `value` (or `null` when unknown), `confidence`,
`basis`, `vocabulary`, `authority_candidate`, `authority_status`, `authority_uri`, `normalized`,
`entity_type`, the `value_id`, and the per-field `review` state.

### value_id

A stable identifier assigned to each fieldValue at generation and held unchanged across re-runs. The
convention is the field name for scalar fields (for example `date`) and the field name plus a stable
suffix for array items (for example `subjects.01`). Review verdicts reference the value_id so a
verdict stays attached to the same value even when an array reorders between rounds.

### application profile

An institution's declaration of what it wants generated and how: target schema, controlled
vocabularies in priority order, house style, required fields, the review threshold, and model
selection per role. It fills the visible `{{...}}` placeholders in the system prompt, lives in the
adjacent workspace, and conforms to
[application-profile.schema.json](../schemas/application-profile.schema.json).

### controlled vocabulary

An authoritative term list that governs a controlled field, for example LCSH and FAST for subjects,
Getty AAT for object type and material, Getty TGN for places, LCNAF and VIAF for named entities,
LCGFT for genre and form, and Homosaurus for LGBTQ+ subjects. The application profile names which
vocabulary applies to which field, and community and local schemes belong here alongside the national
authorities.

### authority resolution

The deterministic stage 5 that confirms controlled values against external sources (id.loc.gov,
Getty, FAST, VIAF, Homosaurus). The LLM proposes a best-candidate label and marks it
`needs_verification`; an authoritative lookup disposes by confirming the match and filling
`authority_uri`; the human confirms the result. This stage runs outside the LLM, which is what keeps
authorities trustworthy. See [authorities.md](authorities.md).

### confidence

A per-value rating on every fieldValue: `high` (directly evident), `medium` (a reasonable inference
that should be checked), or `low` (speculative and must be checked). The generator defaults to `low`
when uncertain, and the `basis` field records why the value earned its confidence.

### confidence-gating

The review technique that triages human effort within a single run by routing attention according to
confidence: high-confidence fields are skimmed and batch-approved while medium, low, and flagged
values receive scrutiny. It makes one review efficient, a separate concern from the improvement loop,
which raises quality across rounds.

### per-record pass rate

The share of records in a sample that need no human modification. This is the gate the toolkit
optimizes against: a record passes only when every required field is accepted with no edit, and a
required array field passes only when every value is accepted and none is missing.

### per-field pass rate

The accept rate for an individual field across a sample. The loop tracks it as the diagnostic that
locates where failures cluster, so refinement can target the prompt for the field that is missing.

### held-out sample

A second, disjoint sample set aside at the start of a loop and never tuned against. The refined
system is run against it in step 6 to confirm the gain holds on data the prompts have not seen, which
guards against overfitting to one review.

### the threshold

The single number an institution sets for the per-record pass rate that triggers its review policy
(roughly 90% at some institutions). Below it, policy is full-dataset human review; at or above it,
sampled review becomes permissible. It is the institution's review-policy gate and the loop's
optimization target; Notch8 commits to the method and the transparency rather than to a numeric
accuracy guarantee.

### run manifest

The reproducibility record for one generation run: the dataset, the models used per role, the prompt
and skill versions, and the outcome (pass rates, threshold cleared or otherwise, failure clusters).
It is the unit the loop iterates over and conforms to
[run-manifest.schema.json](../schemas/run-manifest.schema.json).

### review feedback

A cataloguer's per-field verdicts for one reviewed sample, each verdict marking a value accepted,
edited, or rejected and capturing the correction and the stated confidence. It is the input to the
pass-rate computation and the calibration check, and it conforms to
[review-feedback.schema.json](../schemas/review-feedback.schema.json).

### refinement changeset

The frontier model's proposed set of changes for one loop round: edits to prompts, skills, and
agents, each with a rationale, an expected pass-rate effect, and a classification as generalizable or
domain-specific. It is produced by `skills/refine-prompts` and described in
[the-improvement-loop.md](the-improvement-loop.md).

### generalizable vs domain-specific

The routing test that classifies each refinement as a contribution upstream or a local customization.
The test asks: would an institution describing entirely different works benefit from this change,
without it imposing your collection's assumptions? Yes routes the change to the shared repo; no keeps
it in the adjacent `overrides/`. Mixed changes are split, with the generalizable mechanism extracted
and contributed and the local binding kept local.

### disclosure note

A PCC-MARC-588-style note on every record that records the model, prompt version, generation date,
and reviewer, completed on human approval. It makes the AI assistance transparent in the published
record. See [provenance-and-disclosure.md](provenance-and-disclosure.md).

### adjacent workspace

The institution-local directory that sits beside this shared repo and is never committed here. It
holds the works, the application profile, local context, local overrides, runs, and output. A job
composes the shared assets with this local material, and local overrides take precedence. See
[adjacent-workspace.md](adjacent-workspace.md).

### override

A domain-specific customization of a prompt, skill, or agent that lives in the adjacent workspace's
`overrides/` directory. When an asset exists in both `overrides/` and the shared repo, the local one
wins, which lets an institution tailor behavior while still tracking the shared toolkit. Overrides
encode one collection's scope, house style, or local vocabulary and stay local.

## Working with an AI assistant

These terms come up in the [onboarding lesson](getting-started.md) and in
[best practices](best-practices.md).

### model

The AI system that reads a work and writes a draft. Models are made by different companies, and
some are open-weight and can run on an institution's own hardware. In OpenLight the model is a
setting, recorded in each record's provenance.

### harness

The program a person types to. It reads the folders on the computer, follows OpenLight's written
instructions, sends work to a model, and shows the results. A harness is separate from the model
it uses. Claude Code is one example.

### session

One conversation with a harness. A session remembers what was said within it and nothing from
other sessions, which is why lasting decisions are written to files in the workspace.

### context window

The amount of conversation and file content a model can hold in view at once. When a session
outgrows it, the harness summarizes the earlier conversation and some detail is lost.

### effort setting

A control offered by many models for how much reasoning to apply before answering. Higher settings
take longer and use more of a plan's allowance.

### plan mode

A harness mode in which the assistant can read and ask questions and proposes what it will do,
and changes no files until the person agrees.

### prompt log

A dated file in the institution's workspace that records the prompts used in a session, with the
model, effort setting, and harness version. It makes a run repeatable and shareable.

### shared run

A short public report of what an institution tried: the material, prompt, model, settings, and
results. Shared runs are kept in the repository's [community folder](../community/).

<!-- {% endraw %} -->
