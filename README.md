# OpenLight

**An open toolkit that helps librarians and archivists draft, review, and own AI-assisted
descriptive metadata.**

Institutions hold large collections of digitized works (images, documents, audio, video, maps) that
the public cannot find until they are described. Description is skilled professional work, and
most institutions have more digitized material than staff hours. OpenLight has an AI model prepare
a first draft of each record, keeps a cataloguer in control of every value, carries full
provenance, and measures itself against the institution's own quality bar. The institution clones
it, tunes it, owns it, and runs it on its own infrastructure.

The purpose is access and stewardship. OpenLight supports the people who describe collections and
is built around their judgment.

| | |
|---|---|
| **New here?** | [OpenLight, in pictures](https://notch8.github.io/openlight/) is a twelve-minute visual overview. |
| **Ready to try it?** | [Get started](docs/getting-started.md) is a step-by-step lesson that assumes no programming. |
| **Already using it?** | [Best practices](docs/best-practices.md) collects what early testers have learned. |
| **Have results?** | [Share what you learn](docs/sharing.md): prompts, models, settings, and outcomes. |
| **Want a hand?** | [Get help](docs/get-help.md) from the community, or ask Notch8 about onboarding and training. |

## What the project stands for

- Librarians are in charge. The model drafts, and a person accepts, edits, or rejects every
  value. Nothing is exported until a cataloguer signs off, and every record discloses that AI
  assisted.
- It builds AI literacy. Every instruction the model follows is a plain-text file you can read
  and change. Using OpenLight teaches how prompts, models, and settings shape results, and that
  knowledge stays with your team.
- It is neutral about models and harnesses. The model is a setting, including open-weight models
  on your own hardware. The harness (the program you talk to) is separate from the model and can be
  exchanged. Claude Code is the harness tested so far; [AGENTS.md](AGENTS.md) is the entry point for
  others, and reports from other setups are wanted.
- It is maintained with the people who use it. Notch8 stewards the project, and
  maintainership is open to librarians and other practitioners. Their involvement is what keeps the
  toolkit neutral and useful. See [GOVERNANCE.md](GOVERNANCE.md).
- Sharing is encouraged. Prompts, model choices, settings, and results are meant to be compared
  across institutions. The [community/](community/) folder and the
  [Share a run](https://github.com/notch8/openlight/issues/new?template=share-a-run.yml) form are
  where that happens.

## How it is shaped

A first-pass record is produced by a readable seven-stage pipeline in which the LLM is one stage, not
the whole system, which is what makes the output auditable:

```
[1] Intake & inventory   [2] Pre-processing   [3] Classification & routing
[4] Generation (LLM)     [5] Authority resolution (deterministic)
[6] Human review (confidence-gated)            [7] Export to the repository
```

Every value carries confidence, the basis for it, and an authority candidate where it is controlled.
The LLM proposes controlled values; a separate deterministic stage confirms them against id.loc.gov,
Getty, FAST, and VIAF; the cataloguer makes the final call. Every record carries provenance and a
PCC-MARC-588-style AI-disclosure note.

## Two parts

* **This repository** is the shared, contributable commons: generalizable prompts, skills, agents,
  schemas, and docs, stewarded by Notch8 and maintained with the community that uses them.
* **An adjacent workspace** (never committed here) holds one institution's works, application profile,
  local context, local overrides, runs, and output. Local overrides take precedence over the shared
  assets, the same layering Hyku uses with the Knapsack. See
  [docs/adjacent-workspace.md](docs/adjacent-workspace.md).

## The improvement loop

On a small sample, raise the per-record pass rate above the institution's review-policy threshold
(for example, some institutions work to a roughly 90% needs-no-modification bar) before scaling. A frontier model
orchestrates and refines prompts, cost-effective models do the volume, humans review, and each
refinement is classified as a generalized improvement to contribute upstream or a domain
customization that stays local. Refine on one sample, confirm on a fresh held-out sample, then scale.
See [docs/the-improvement-loop.md](docs/the-improvement-loop.md).

## Quickstart

1. Clone this repo and create an adjacent workspace from the template
   ([docs/adjacent-workspace.md](docs/adjacent-workspace.md)).
2. Build your application profile (`skills/build-application-profile`): target schema, controlled
   vocabularies, house style, model choice.
3. Run a first-pass batch on a bounded sample (`skills/describe-collection`); stop and sanity-check
   the first 25 records.
4. Triage by confidence (`skills/review-triage`), resolve authorities (`skills/resolve-authorities`),
   and review.
5. Compute the pass rate (`skills/compute-pass-rate`) and refine (`skills/refine-prompts`); repeat
   until the held-out sample clears your threshold.
6. Export to your repository (`skills/export-for-repository`).

The worked example in [examples/met-open-access/](examples/met-open-access/) walks the whole loop on
ten public-domain Met Open Access objects.

## Documentation

Start here:

* [docs/getting-started.md](docs/getting-started.md): the onboarding lesson.
* [docs/best-practices.md](docs/best-practices.md): working habits from early use.
* [docs/sharing.md](docs/sharing.md): how to share a run, and what to leave out.
* [docs/get-help.md](docs/get-help.md): where to ask questions, and optional onboarding and training from Notch8.

Design and reference:

* [docs/architecture.md](docs/architecture.md): the full design.
* [docs/the-improvement-loop.md](docs/the-improvement-loop.md): the loop and the threshold.
* [docs/provenance-and-disclosure.md](docs/provenance-and-disclosure.md): the record envelope and the disclosure note.
* [docs/collection-context.md](docs/collection-context.md): describing works in their hierarchy, not as atomized items.
* [docs/responsible-description.md](docs/responsible-description.md): reparative description, community vocabularies, sensitive content.
* [docs/authorities.md](docs/authorities.md): the deterministic authority-resolution stage.
* [docs/application-profiles.md](docs/application-profiles.md) · [docs/models-and-cost.md](docs/models-and-cost.md) · [docs/glossary.md](docs/glossary.md)

## License and contributing

Apache 2.0, to match the Samvera ecosystem this toolkit feeds. Contributions are welcome and
voluntary; see [CONTRIBUTING.md](CONTRIBUTING.md) for the generalizable-versus-domain test and the PR
process, and [GOVERNANCE.md](GOVERNANCE.md) for the maintainer model. Contributing improves the
commons and never creates a dependency: an institution owns its tuned instance regardless.
