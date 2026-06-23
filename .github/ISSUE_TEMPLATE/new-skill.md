---
name: New skill or agent proposal
about: Propose a new pipeline skill or agent for the shared commons
title: "[skill] "
labels: ["enhancement", "skill"]
assignees: []
---

<!--
  Use this to propose a new skill (skills/<name>/SKILL.md) or agent (agents/<name>.md) for the
  shared repo. A skill is a small, readable, version-controlled unit that runs one part of the
  pipeline; an agent is a role the loop dispatches. Both must be generalizable. A customization
  that encodes one collection's assumptions belongs in your adjacent overrides/, not here.
-->

## What the skill or agent does

<!-- One paragraph. What does it do, and why is the existing set insufficient? -->

## Which stage it serves

Map the proposal to the pipeline so its place is unambiguous. Select the stage it runs in, or
explain if it spans stages or is a loop role rather than a pipeline stage:

- [ ] 1 Intake and inventory
- [ ] 2 Pre-processing (OCR, AV transcription)
- [ ] 3 Classification and routing
- [ ] 4 Generation (LLM)
- [ ] 5 Authority resolution (deterministic)
- [ ] 6 Human review (confidence-gated)
- [ ] 7 Export and ingest
- [ ] Loop role (orchestration, refinement, measurement) rather than a single stage

## Inputs and outputs

<!-- Name the artifacts it reads and writes, and the schema each conforms to where applicable
     (metadata-record, application-profile, review-feedback, run-manifest). A skill that produces
     or consumes records must keep them schema-valid. If it touches per-value review verdicts, those
     reference value_id, never an array position. -->

- Reads:
- Writes:
- Schemas involved:

## Overlap with existing skills and agents

<!-- Existing skills: describe-collection, preprocess-derivatives, classify-and-route,
     resolve-authorities, review-triage, compute-pass-rate, refine-prompts,
     build-application-profile, export-for-repository, tune-house-style.
     Existing agents: orchestrator, field-generator, metadata-critic, consistency-auditor,
     review-synthesizer.
     Does the proposal duplicate or extend one of these? If it extends, would an edit to the
     existing asset be cleaner than a new one? -->

## Generalizable-versus-domain justification (required)

> Would an institution describing entirely different works benefit from this skill, without it
> imposing your collection's assumptions?

<!-- State why it passes. If the answer is no, the capability is a domain customization and belongs
     in your overrides/, not in the shared repo. -->

## Trust-contract impact

<!-- Does the proposal touch any of the hard rules: no fabrication, confidence on every field,
     authorities proposed but never invented, depicts-versus-is, no naming of unidentified people,
     sensitive cases to review_flags, collection context preserved, provenance and disclosure on
     every record? If a deterministic step (such as authority resolution) is involved, confirm no
     language model enters that step. -->

## Sketch (optional)

<!-- A rough SKILL.md front-matter and outline, or an agent role description, helps reviewers. -->
