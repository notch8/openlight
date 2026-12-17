# Architecture

<!-- {% raw %} -->

The design of OpenLight. It reconciles the open, contributable toolkit with the
client-owned pipeline specified in Notch8's Automated Metadata Service initiative, and it is the
implementation that initiative named as its next build.

## Where this sits

The Automated Metadata Service initiative established the offering: a co-developed, standards-aligned,
client-owned AI metadata pipeline that an institution owns outright and can inspect end to end. It specified a seven-stage architecture, a benchmark-tested system
prompt, and a live proof on ten Met Open Access objects, and it named the next move as standing up
the actual repository. This is that repository. It does not reinvent those assets; it packages them
as a runnable, contributable toolkit and adds the improvement loop, the contribution model, and the
adjacent-workspace structure.

## The problem

Digitized works arrive with little or no descriptive metadata, and they cannot be discovered until
they are described. Description is skilled work, and most institutions hold more digitized material
than their cataloguers have hours for. An LLM can draft it, but library and archival
metadata carries a trust and auditability bar a raw model dump does not clear, and a generic prompt
rarely fits a given collection's profile, vocabulary, and house style. Many institutions also enforce
a hard quality gate: below a needs-no-modification threshold (roughly 90% at some institutions), policy
triggers full human review and the AI saves nothing. The toolkit drafts the metadata, keeps a
cataloguer in control, carries provenance throughout, and uses a measured loop to clear that gate.

## Principles

1. **Shared toolkit and institution-local material are physically separate.** Generalizable assets
   live in this repo; works, profile, context, overrides, and review feedback live in an adjacent
   workspace that is never committed here.
2. **The LLM is one stage, not the system.** Seven readable stages, each inspectable and modifiable,
   with deterministic authority resolution kept out of the LLM. This is what makes output auditable.
3. **Provenance is first-class.** Every value records what produced it and the evidence for it; every
   record carries a PCC-MARC-588-style disclosure note. See
   [provenance-and-disclosure.md](provenance-and-disclosure.md).
4. **Pass rate is the currency.** The institution's per-record threshold is the gate; the loop exists
   to clear it on a sample so the large run earns sampled review. See
   [the-improvement-loop.md](the-improvement-loop.md).
5. **A frontier model orchestrates; cost-effective models do the volume.** Expensive capability is
   confined to the small sample. Model is a parameter, including a local model for sensitive
   collections. See [models-and-cost.md](models-and-cost.md).
6. **Generalizable versus domain-specific is a managed decision.** It routes improvements between the
   shared commons and the institution's owned instance, and is the discipline that lets the toolkit
   improve from many pilots without absorbing any one collection's assumptions.
7. **Humans own the record.** The toolkit drafts and measures; nothing ships without clearing the
   institution's review.

## Two-part structure

### Part A, the shared repository (this repo, Notch8-stewarded, Apache 2.0)

```
openlight/
├── README.md  CLAUDE.md  CONTRIBUTING.md  GOVERNANCE.md  LICENSE
├── docs/        architecture, the loop, provenance, collection-context, responsible-description,
│                application-profiles, authorities, models-and-cost, adjacent-workspace, glossary
├── schemas/     metadata-record, application-profile, review-feedback, run-manifest
├── prompts/     system/ (the benchmark-tested generation prompt), fields/, modalities/
├── skills/      describe-collection, preprocess-derivatives, classify-and-route,
│                resolve-authorities, review-triage, compute-pass-rate, refine-prompts,
│                build-application-profile, export-for-repository, tune-house-style
├── agents/      orchestrator, field-generator, metadata-critic, consistency-auditor, review-synthesizer
├── harness/     run-loop.md, loop.workflow.js, config.example.yml
├── config/      institution.example.yaml (the {{...}} placeholders, filled and visible)
├── vocab/       authority sources, crosswalks, rights statements
└── examples/    met-open-access/ (the worked example, reusing the public-domain benchmark)
```

### Part B, the adjacent institution workspace (never committed here)

```
<parent>/
├── openlight/        # the cloned shared repo
└── <institution>-metadata/    # the adjacent workspace
    ├── CLAUDE.md  application-profile.json
    ├── works/  context/  overrides/  runs/  output/
```

`overrides/` wins over the shared repo. A job composes shared assets + local profile + local context
+ local overrides, with overrides winning. See [adjacent-workspace.md](adjacent-workspace.md).

## The seven-stage pipeline

Each stage maps to a skill so it is runnable and inspectable.

| Stage | Does | Skill |
|---|---|---|
| 1 Intake & inventory | List works; capture source metadata and collection hierarchy | `describe-collection` |
| 2 Pre-processing | Derivatives, OCR, AV transcription (local Whisper via `transcribe-video`) | `preprocess-derivatives` |
| 3 Classification & routing | Detect content type; select schema and prompt set | `classify-and-route` |
| 4 Generation (LLM) | First-pass record with confidence, basis, authority candidates, provenance | prompt `system/metadata-generation`; agent `field-generator` |
| 5 Authority resolution | Deterministic lookups (id.loc.gov, Getty, FAST, VIAF, Homosaurus); not the LLM | `resolve-authorities` |
| 6 Human review | Confidence-gated; cataloguer adjudicates and records verdicts | `review-triage` |
| 7 Export & ingest | Write standards-conformant records in the repository's native format | `export-for-repository` |

Stage 5 is the central trust mechanism: the LLM proposes controlled values, an authoritative lookup
disposes, the human confirms. See [authorities.md](authorities.md). The improvement loop wraps stages
2 through 6 on a sample (generate, review, measure, refine) and adds `compute-pass-rate` and
`refine-prompts`.

## The metadata record

The record is the output of stage 4, formalized in
[../schemas/metadata-record.schema.json](../schemas/metadata-record.schema.json). It carries the
descriptive fields (each a value plus confidence, basis, vocabulary, authority candidate and status),
`collection_context`, `review_flags`, `provenance`, the `disclosure_note`, and per-field and
per-record review state. The schema is the canonical form of the benchmark-tested system prompt's
output, extended with the review state the loop needs and the collection context the hierarchy
concern needs.

## Shared commons and owned instance

This reconciles the initiative's client-owned positioning with a Notch8-maintained contributable repo,
through the model Notch8 already runs with Hyku. This repository is an open commons Notch8 stewards.
An institution clones it into its own adjacent workspace, tunes and owns its instance, and runs it on
its own infrastructure with no Notch8 dependency. Generalizable improvements flow back as voluntary
contributions. Owning the tuned instance is unchanged from the pilot's promise; the commons is not a
dependency. The improvement loop's classification step is the router between contribute-upstream and
stays-local. See [../CONTRIBUTING.md](../CONTRIBUTING.md).

## Answering the known risks

The serious objections to AI metadata each map to a design feature. Hallucination is answered by the
no-fabrication rule plus the deterministic authority stage. Re-checking overhead is answered by
confidence-gated review and the calibration the loop tracks. Black-box opacity is answered by readable
stages, version-stamped prompts, and the disclosure note. Two risks get dedicated treatment:

* **Flattening archival hierarchy.** Models tend to process items as atomized data points, stripping
  collection and provenance context. Intake captures the hierarchy, generation receives it as
  evidence, the record preserves it, and the `consistency-auditor` checks coherence across the
  collection. See [collection-context.md](collection-context.md).
* **Amplifying cultural bias.** General models lack collection-specific cultural knowledge. The system
  prompt routes sensitive and reparative-description cases to a human, supports community and local
  vocabularies (for example Homosaurus), and tunes to the institution's house style rather than a
  vendor voice. See [responsible-description.md](responsible-description.md).

Deskilling and erosion of institutional support are answered structurally: the cataloguer is the
non-optional decision-maker, and the engagement transfers the capability to operate and extend the
pipeline rather than handing over a black box.

## Repository-agnostic export

The pipeline produces standards-conformant metadata (Dublin Core, MODS, VRA Core, PBCore) and adapts
the final write to the institution's platform: Bulkrax CSV or API for Hyku and Samvera, Simple Archive
Format or CSV for DSpace, MODS or RDF for Islandora and Fedora, EAD or API for ArchivesSpace, and
Dublin Core XML, MODS, or IIIF for the general case. Notch8's Hyku and Samvera depth is an advantage
at the export stage, not a requirement.

<!-- {% endraw %} -->
