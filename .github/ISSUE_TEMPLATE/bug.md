---
name: Bug report
about: Report incorrect behavior in a pipeline stage, schema, or generated output
title: "[bug] "
labels: ["bug"]
assignees: []
---

<!--
  Report a defect in a pipeline stage, a schema, a skill, an agent, or generated output. Provenance
  is how a bug attributes to the prompt that caused it, so the model id and prompt version below are
  essential. If the bug is that the model produced a poor value rather than that the software failed,
  consider the prompt-improvement template instead.
-->

## Which stage

Where does the bug occur? Select the closest, or note that it is cross-cutting:

- [ ] 1 Intake and inventory
- [ ] 2 Pre-processing (OCR, AV transcription)
- [ ] 3 Classification and routing
- [ ] 4 Generation (LLM)
- [ ] 5 Authority resolution (deterministic)
- [ ] 6 Human review (confidence-gated)
- [ ] 7 Export and ingest
- [ ] Schema, harness, or tooling

## What happened

<!-- Observed behavior. What was wrong with the output, the run, or the validation? -->

## What you expected

<!-- Expected behavior, with reference to the rule, schema field, or doc that defines it. -->

## Provenance (required for generation and output bugs)

These come straight off the affected record's `provenance` block and are how the bug attributes
to a specific prompt:

- **`generated_by` (model id):**
- **`prompt_version`:**
- **`skill` / `agent`, if recorded:**
- **`run_id`, if recorded:**
- **`local_only`:** yes / no

## Reproduction

- [ ] The bug reproduces with the same model id and prompt version (deterministic reproduction is
      the expectation: same input plus same versions yields the same output).
- [ ] The bug reproduces with a different model or a newer prompt version (note which).

Steps:

<!-- The skill or command run, the application-profile settings that matter, and the input. -->

## Schema validation output (if applicable)

<!-- If the record fails schema validation, paste the validator output. If a verdict references an
     array position rather than a value_id, call that out: verdicts must key on value_id. -->

```
paste validator output here
```

## Sample record or input (sanitized)

<!-- A minimal JSON sample that triggers the bug. Remove copyrighted or sensitive content and any
     real personal names; the no-naming-of-unidentified-people rule applies to bug reports too.
     Use placeholder values where the actual content is restricted. -->

```json
{ }
```

## Environment

<!-- Validator and version (for example check-jsonschema, ajv), runtime, OS. Note that all schemas
     declare JSON Schema draft 2020-12, so a validator must support it. -->
