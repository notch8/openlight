<!--
  OpenLight pull request.
  This template enforces the three checks every change to the shared commons must pass:
  the generalizable-versus-domain justification, the provenance and no-fabrication review,
  and schema conformance. Fill every section. Delete a section only if it genuinely does
  not apply, and say why.
-->

## What this changes

<!-- One or two sentences. What does this PR do, and which part of the repo does it touch
     (prompts/, skills/, agents/, schemas/, docs/, harness/, vocab/)? -->

## Why

<!-- The problem this solves. For a prompt or agent change, link the evidence: the per-field
     pass-rate movement, the failure cluster, or the review feedback that motivated it. -->

## Generalizable-versus-domain justification (required)

Every contribution to this repo must clear the contribution test. Apply it explicitly:

> Would an institution describing entirely different works benefit from this change, without
> it imposing your collection's assumptions?

Select one:

- [ ] **Generalizable.** The change helps institutions describing unrelated works and carries
      none of my collection's scope, house style, local vocabulary, or donor context. It belongs
      in the shared commons (this PR).
- [ ] **Domain-specific.** The change encodes my collection's assumptions. It does not belong
      here; it stays in my adjacent `overrides/`. (If you selected this, this PR should not exist.
      Close it and keep the change local.)
- [ ] **Mixed.** The change has a generalizable mechanism and a local binding. I have split them:
      the generalizable mechanism is in this PR, and the local binding stays in my `overrides/`.
      Describe the split below.

Justification:

<!-- State why the change passes the test. For a mixed change, name the generalizable mechanism
     this PR contributes and the local binding you kept out of it. See CONTRIBUTING.md for the
     full test and worked examples once that document lands. -->

## Provenance and no-fabrication review (required)

Confirm the change keeps the trust contract intact. The hard rules are enumerated in
[CLAUDE.md](../CLAUDE.md) and [prompts/system/metadata-generation.v1.md](../prompts/system/metadata-generation.v1.md);
check each item that applies to what you changed:

- [ ] **Null over a guess.** Where a value cannot be determined from the work or its source
      metadata, the system still outputs `null` with a reason in `basis`. This change does not
      introduce a plausible guess in place of an honest unknown.
- [ ] **Confidence on every field.** Every generated value still carries `high`, `medium`, or
      `low` confidence, defaulting to `low` when uncertain.
- [ ] **Authorities proposed, never invented.** The change does not let the language model emit
      an `authority_uri`. Controlled values are proposed as candidate labels with
      `authority_status: needs_verification` and resolved by the deterministic stage 5.
- [ ] **Depicts versus is.** The change preserves the distinction between what a work depicts
      (subjects, depicted entities) and what it is (type, genre_form).
- [ ] **No naming of unidentified people.** The change does not cause the model to assign personal
      names to unidentified individuals; such cases route to `review_flags` for human identification.
- [ ] **Sensitive and reparative cases route to review.** Anything potentially harmful, culturally
      restricted, or requiring reparative description still lands in `review_flags`, not resolved
      by the model.
- [ ] **Collection context preserved.** The change keeps `collection_context` as evidence into
      generation and on the record at export; it does not atomize the item.
- [ ] **Provenance and disclosure intact.** Every record still records its provenance (model,
      prompt version, date, review status) and emits a PCC-MARC-588-style `disclosure_note`.

If this PR is documentation only and touches none of the above, say so:

<!-- e.g. "Docs-only; no generation behavior changes." -->

## Model and harness neutrality

- [ ] This change does not make the shared toolkit depend on one vendor's model or one harness.
      Where I named a product, it is labelled as an example or as the setup that was tested, and
      the same step can be carried out from the written instructions alone.

## Schema conformance (required)

- [ ] Any JSON I added or changed validates against the matching schema in
      [schemas/](../schemas/) (`metadata-record`, `application-profile`, `review-feedback`,
      `run-manifest`). I ran the validation locally or it passes in CI.
- [ ] If I changed a schema itself, existing example and fixture JSON still validates against it,
      and I noted any breaking change below.
- [ ] **`value_id` contract held.** Review verdicts reference a value's stable `value_id`, never an
      array position. I introduced no positional keys anywhere (for example `subjects[0]`). Array
      item ids follow the field-name-plus-stable-suffix convention (for example `subjects.01`).
- [ ] Field names match the canonical record exactly: `title`, `description`, `creator`, `date`,
      `type`, `genre_form`, `subjects`, `depicted_entities`, `spatial`, `medium_technique`,
      `language`.

Breaking changes, if any:

<!-- Describe migration impact for institutions running against the current schema. -->

## Versioning

<!-- If you changed a versioned prompt, skill, or agent, did you bump its version and add a
     changelog entry? Provenance stamps the version into every record, so an unversioned change
     breaks reproducibility. -->

- [ ] I bumped the version and updated the changelog for any versioned asset I changed, or this
      change does not touch a versioned asset.

## Checks run

<!-- What you ran locally: schema validation, front-matter lint, a sample generation against the
     met-open-access example. CI runs the same validation; see .github/workflows/validate.yml. -->
