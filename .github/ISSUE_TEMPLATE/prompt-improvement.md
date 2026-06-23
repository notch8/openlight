---
name: Prompt improvement
about: Propose a change to a prompt, skill, or agent that moves the pass rate, backed by review evidence
title: "[prompt] "
labels: ["enhancement", "prompt"]
assignees: []
---

<!--
  Use this for a change to a versioned prompt, skill, or agent that you expect to move the pass
  rate: a clearer instruction, better OCR-noise handling, a sharper subject-versus-genre
  distinction, improved date normalization. Mirror the refinement-changeset artifact the loop
  produces (see docs/the-improvement-loop.md): the field affected, the evidence, the proposed
  change, the expected effect, and the generalizable-versus-domain classification.
-->

## Field or behavior affected

<!-- Which descriptive field or pipeline behavior does this target? Use canonical field names:
     title, description, creator, date, type, genre_form, subjects, depicted_entities, spatial,
     medium_technique, language. Name the prompt, skill, or agent and its current version, e.g.
     prompts/system/metadata-generation @ 1.0.0. -->

## Evidence (required)

A prompt change without measurement is a guess. Provide the data that motivates it:

- **Per-field pass rate** for the affected field, before the change:
- **Failure cluster:** where the edits concentrated (field, prompt, agent, modality, or
  confidence band), from the pass-rate report:
- **Calibration signal, if relevant:** are high-confidence values for this field still getting
  edited? Miscalibration is itself a fixable defect, so note it if you saw it.
- **Sample of failing records:** value_ids and the original-versus-final corrections (sanitized;
  no copyrighted or sensitive content). Reference each value by its value_id, not by array position.

## Proposed change

<!-- The concrete edit to the prompt, skill, or agent. Quote the current text and the proposed
     text where you can, so reviewers can see the diff. -->

## Expected effect

<!-- What you expect to happen to the per-field and per-record pass rate, and on what sample.
     Confirming on a held-out sample (not tuned against) is what keeps the gain real at scale.
     State whether you confirmed on held-out data. -->

## Generalizable-versus-domain classification (required)

> Would an institution describing entirely different works benefit from this change, without it
> imposing your collection's assumptions?

- [ ] **Generalizable.** Contributes upstream (a PR against this repo).
- [ ] **Domain-specific.** Stays in my adjacent `overrides/`; this issue is for discussion only.
- [ ] **Mixed.** Generalizable mechanism extracted and contributed; local binding stays in my
      `overrides/`. Describe the split.

Classification rationale:

<!-- A clearer date-normalization rule is generalizable. A rule that a local term maps to a
     specific subject heading is domain-specific. A mixed change splits the two. -->

## Trust-contract check

<!-- Confirm the change does not weaken the hard rules: it does not encourage a guess in place of
     null, does not let the model emit authority URIs, does not collapse depicts-versus-is, and does
     not bypass routing of sensitive material to review_flags. -->
