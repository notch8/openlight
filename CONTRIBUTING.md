# Contributing

This repository is an open commons for AI-assisted descriptive metadata generation. It improves when
institutions that have run the loop on real collections send back the parts of their tuning that help
everyone. Contributing is voluntary. It makes the commons better, and it never creates a dependency:
an institution owns its tuned instance whether or not it ever opens a pull request. See
[GOVERNANCE.md](GOVERNANCE.md) for the maintainer model and the release process.

## Ways to contribute

You do not need to write code or open a pull request to contribute. All of these help:

- **Share a run.** Post the prompt, model, settings, and results from a run so other institutions
  can compare. See [community/](community/README.md). Reports from models and harnesses the project
  has not been tested with are especially useful.
- **Improve the documentation.** Correct a step in the
  [onboarding lesson](docs/getting-started.md), add a screenshot, or add a practice to
  [docs/best-practices.md](docs/best-practices.md).
- **Propose a change to the toolkit.** A prompt, skill, agent, schema, or vocabulary change follows
  the process below.

Contributions keep the shared toolkit neutral about models and harnesses. Name a product only as
an example or as the setup you tested, and make sure the step you describe can be carried out from
the written instructions alone. See [GOVERNANCE.md](GOVERNANCE.md).

## The one gate: the generalizable-versus-domain test

Every pull request answers one question before anything else:

> Would an institution describing entirely different works benefit from this change, without it
> imposing your collection's assumptions?

If yes, the change is generalizable and belongs upstream in this repo. If no, it encodes your
collection's scope, house style, local vocabulary, or donor context, and it stays in the adjacent
workspace's `overrides/`, where it is yours to keep and tune. This is the same router the improvement
loop's refinement step applies (see [docs/the-improvement-loop.md](docs/the-improvement-loop.md)); a
contribution is the upstream half of that decision, made deliberately rather than by accident.

State which side of the test your change is on in the PR description, and why. A maintainer's first
job on review is to check that judgment.

### What belongs upstream

A change is generalizable when it would help a museum, a university special collections library, and a
consortium describing unrelated materials, equally and without forcing any one collection's
vocabulary or framing on the others. Examples:

- A clearer date-normalization instruction (for example, EDTF handling for circa dates).
- Better handling of OCR noise in the pre-processing or generation prompts.
- A sharper distinction between what a work is and what it depicts (hard rule 4).
- A new modality prompt (for example, sharper genre and form handling for maps) that any institution
  with that modality would use.
- A bug fix in a skill, agent, or schema.
- A correction to a national authority endpoint or crosswalk in `vocab/`.

### What stays in `overrides/`

A change is domain-specific when it carries one institution's context. It stays in your adjacent
workspace. Examples:

- A rule that "board means surfboard," or any collection-specific disambiguation.
- A donor's naming convention or a local accession-numbering scheme.
- A local subject scheme or a controlled list that only your collection uses.
- House-style wording tuned to your cataloguers' practice (this lives in your `application-profile.json`
  `description_style` and your `context/`, not in the shared prompt).

### Mixed changes are split

Most useful contributions are mixed: a generalizable mechanism wrapped around a local binding. Split
them. Extract the mechanism, contribute it upstream in a form that takes the local part as
configuration, and keep the binding in your `overrides/` or your `application-profile.json`. A worked
case: you found that the generator confused depicted places with the place of creation. The fix that
teaches the prompt to separate `spatial` from a depicted-place subject is generalizable and goes
upstream. The list of place names specific to your collection stays local.

## What every contribution must carry

### Version stamps on prompts, skills, and agents

The toolkit's auditability rests on version stamps: every record's `provenance.prompt_version` names
the exact prompt that produced it, in the form `id@semver` (for example
`system/metadata-generation@1.0.0`). A contribution that changes a prompt, skill, or agent without
bumping its version breaks that chain. So:

- **Prompts** carry a `version:` line in their YAML front-matter following semantic versioning, and the
  major version is also encoded in the filename (`metadata-generation.v1.md`). Patch and minor changes
  bump the front-matter `version` and add a changelog entry in the same file. A change that breaks
  [schemas/metadata-record.schema.json](schemas/metadata-record.schema.json) compatibility or existing
  application profiles is a major version and a new `.vN` file. See [GOVERNANCE.md](GOVERNANCE.md) for
  the full semver mapping.
- **Skills and agents** carry a `version:` line in their front-matter, alongside `name` and
  `description`, following the same semver rules and referenced in the same `id@semver` form (for
  example `describe-collection@1.0.0`, as the run manifest and provenance already record).
- Any prompt or skill change includes a changelog entry stating what changed and why.

### Provenance on examples

A contributed example (anything under `examples/`) is held to the same standard the toolkit holds its
own output to. It must:

- Use openly licensed or public-domain works only. This is what keeps the repository redistributable
  under Apache 2.0 and is the pattern the [examples/met-open-access/](examples/met-open-access/) worked
  example follows on Met Open Access objects. Do not contribute an example built on copyrighted or
  sensitive works; those stay in your adjacent workspace.
- Carry a full `provenance` block (`generated_by`, `prompt_version`, `generated_date`, `human_reviewed`)
  and a `disclosure_note`, conforming to [schemas/metadata-record.schema.json](schemas/metadata-record.schema.json).
  An example without provenance is not auditable and will not be merged.
- Reference every value by its stable `value_id` (the field name for scalars, the field name plus a
  stable suffix such as `subjects.01` for array items). Review verdicts and any field-level reference
  use the `value_id`, never an array position such as `subjects[0]`. This invariant holds everywhere in
  the repository, including illustrative snippets in documentation.
- Cite the source dataset and its license in the example's README or front-matter, so a reviewer can
  confirm redistribution rights.

## How to propose each kind of change

### A new skill

A skill is one inspectable, runnable stage or loop step. Before proposing one, confirm it is
generalizable by the test above, and that it maps to a place in the architecture (one of the seven
pipeline stages or a loop step; see [docs/architecture.md](docs/architecture.md)).

1. Open an issue describing the gap the skill fills and where it sits in the pipeline. This lets a
   maintainer confirm the skill is generalizable and not better expressed as configuration on an
   existing skill before you build it.
2. Add `skills/<name>/SKILL.md` with YAML front-matter carrying `name` (kebab-case, matching the
   directory), a one-line `description`, and a `version` starting at `0.1.0` for a new, not-yet-adopted
   skill or `1.0.0` once it is proven.
3. Reference schemas and other repo files by relative path from the skill file.
4. If the skill produces or consumes a record, conform to
   [schemas/metadata-record.schema.json](schemas/metadata-record.schema.json); if it produces review or
   run artifacts, conform to the relevant schema in [schemas/](schemas/).

### A prompt improvement

Prompt improvements are the most common contribution because the loop generates them. The refinement
changeset that [skills/refine-prompts](skills/refine-prompts/SKILL.md) produces already contains what a
reviewer needs: the change, its rationale, and its expected pass-rate effect.

1. Open a PR against the prompt file (for example
   [prompts/system/metadata-generation.v1.md](prompts/system/metadata-generation.v1.md)).
2. Bump the `version` per the semver rules above and add a changelog entry.
3. Include the evidence: the failure cluster the change addresses and the measured or expected effect
   on per-field and per-record pass rate. Evidence from a held-out sample (one the prompt was not tuned
   against) carries the most weight, because it shows the gain is real rather than overfit to one
   review. A prompt change without pass-rate evidence is a hypothesis, and the PR should say so.
4. Confirm the change does not weaken any of the eight hard rules. A prompt edit that makes the model
   more willing to guess, invent a URI, name an unidentified person, or skip the disclosure note will
   be rejected regardless of its pass-rate effect.

### A vocabulary

Vocabularies split cleanly along the test. A national or community authority that any institution
could use is generalizable; a scheme only your collection uses is domain-specific.

1. A generalizable authority source or crosswalk goes in `vocab/`, expressed in the
   `controlled_vocabularies` shape from
   [schemas/application-profile.schema.json](schemas/application-profile.schema.json): `name`,
   `applies_to`, `endpoint`, and a `scope_note` saying when to prefer it. This is how community
   vocabularies such as Homosaurus sit alongside the national authorities (id.loc.gov, Getty, FAST,
   VIAF) the deterministic resolution stage already uses.
2. Do not invent authority endpoints or URIs. If you are adding a source whose endpoint you have not
   confirmed, write the general shape and mark the endpoint `[verify]` for a maintainer to confirm
   rather than guessing one.
3. A local scheme (a donor's naming convention, a collection-specific subject list) is domain-specific
   and stays in your `overrides/` and `application-profile.json`. Do not contribute it upstream.

## Licensing of contributions

Contributions are licensed under the Apache License, Version 2.0, the same license as the repository
([LICENSE](LICENSE)). Under Section 5 of that license, any contribution you intentionally submit for
inclusion is automatically under those terms, with no separate or additional agreement required. You
keep your copyright; you grant the project the same Apache 2.0 rights you received.

We do not ask contributors to sign a rights-assigning contributor license agreement, and we do not take
ownership of your contribution. A CLA that assigned rights to Notch8 would cut against the repository's
purpose, which is a commons no one is dependent on. Inbound terms equal outbound terms.

We ask, but do not require, that you sign off your commits under the Developer Certificate of Origin
(`git commit -s`), which is a lightweight attestation that you have the right to submit the work under
Apache 2.0. It assigns nothing.
