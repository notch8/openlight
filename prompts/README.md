# Prompts

The prompt assets the generation stage (stage 4) composes. Each asset is a plain, readable,
version-controlled text file. Nothing here is hidden, and the institution owns and tunes all of it.

There are three kinds of prompt asset and they layer:

- **A system prompt** (`system/`) is a complete generation instruction. It is the spine of a run.
  Exactly one system prompt is in force for a given generation call.
- **Field fragments** (`fields/`) are short, reusable instruction blocks for one field or one hard
  distinction (date normalization, the subject-versus-genre boundary, creator attribution). They
  sharpen a single part of the record without restating the whole system prompt.
- **Modality notes** (`modalities/`) are short blocks that adjust generation for one content type
  (image, OCR'd document, audiovisual). The classification stage selects which one applies.

A composed generation call is the system prompt plus the field fragments and the one modality note
that the classification stage routed to, plus the institution's `application-profile.json`, local
`context/`, and any local `overrides/`, with overrides winning. The composition is assembled by the
`field-generator` agent; this directory holds the reusable pieces.

## Layout

```
prompts/
├── README.md                       # this file
├── system/
│   └── metadata-generation.v1.md   # the benchmark-tested generation prompt; the spine of a run
├── fields/                         # short reusable blocks for one field or one hard distinction
│   ├── date.md                     # date estimation and EDTF normalization
│   ├── subject-vs-genre.md         # what a work is about and shows, versus what form it takes
│   └── creator.md                  # attribution on visible evidence only; never name the unidentified
└── modalities/                     # content-type adjustments selected by classification (stage 3)
    ├── image.md                    # still images: visual evidence, depiction versus format
    ├── document-ocr.md             # scanned text: generate from transcribed text, handle OCR noise
    └── audiovisual.md              # audio and video: prepend local transcription, add PBCore fields
```

## Versioning

Every prompt asset carries a semantic version so each record is reproducible and every change is
auditable. The version is the audit anchor for the whole toolkit: a cluster of edited fields in the
improvement loop points back to the exact prompt version that produced them.

**Semantic versioning, per asset.** Each file declares `version: MAJOR.MINOR.PATCH` in front-matter.

- **MAJOR** changes the output contract or removes guidance other assets relied on.
- **MINOR** adds or strengthens guidance in a backward-compatible way (a new vocabulary, a sharper
  rule).
- **PATCH** is editorial: wording, examples, typo fixes, no behavioral change.

A change that alters generated output is at least a MINOR bump. Record the reason in the asset's
changelog at the foot of the file.

**What is stamped into provenance.** The record schema carries a single `provenance.prompt_version`
string in the form `id@version`, for example `system/metadata-generation@1.0.0` (see
[../schemas/metadata-record.schema.json](../schemas/metadata-record.schema.json)). That string is the
composing **system prompt's** `id` and `version`. Field fragments and modality notes do not each get
their own provenance field; they are constituents of the composed call. Their effect reaches
provenance through the system prompt: when a fragment or modality note changes in a way that alters
output, bump the composing system prompt at least a MINOR step and re-stamp `prompt_version`. Each
asset still carries its own semver in front-matter for its changelog and for diffing, so the audit
trail records both the spine version that shipped and the constituent versions that composed it.

The version a run actually used is also written to the run manifest
([../schemas/run-manifest.schema.json](../schemas/run-manifest.schema.json)), so a run is
reconstructable from its manifest alone.

## Front-matter convention

Every prompt asset opens with a YAML front-matter block. The keys, modeled on the system prompt in
[system/metadata-generation.v1.md](system/metadata-generation.v1.md):

| Key | Required on | Meaning |
|---|---|---|
| `id` | all | Stable id, the path under `prompts/` without extension, e.g. `fields/date` or `system/metadata-generation`. |
| `version` | all | Semantic version, `MAJOR.MINOR.PATCH`. |
| `status` | all | One line: maturity and provenance (e.g. `proven on the Met benchmark`, `draft`). |
| `applies_to` | fragments and modality notes | Which field(s) or content type(s) the block sharpens. |
| `inputs` | system prompts only | The `{{...}}` placeholders the prompt expects from the application profile. |
| `output` | system prompts only | The contract the prompt produces, by reference to a schema. |

Fragments and modality notes carry `id`, `version`, `status`, and `applies_to`. They do not carry
`inputs` or `output`: they are constituents of a system prompt's call and do not define their own
output contract.

## How fragments and modality notes are written

Keep each one short and reusable. A fragment is an instruction block, not a second system prompt. The
intended shape:

- State the rule for the field or content type in a few sentences.
- Name the controlled vocabulary and where the value belongs in the record (which field, which
  `fieldValue` keys).
- Give the confidence discipline for it, in the same `high` / `medium` / `low` terms as the schema and
  the system prompt.
- Show one or two short examples.
- Say how authority handling works: propose an `authority_candidate`, set `authority_status` to
  `needs_verification`, and leave `authority_uri` for the deterministic authority-resolution stage
  (stage 5). The fragment never invents a URI.

Fragments restate nothing the system prompt already covers; they only sharpen. The hard rules in
[../CLAUDE.md](../CLAUDE.md) and [system/metadata-generation.v1.md](system/metadata-generation.v1.md)
govern every asset here and are not repeated in each fragment.

## Contributing changes

A sharper general instruction (clearer date normalization, better OCR-noise handling, a crisper
subject-versus-genre boundary) is generalizable and contributes upstream. A rule that encodes one
collection's scope, house style, or local vocabulary stays in the institution's `overrides/`. The
test and the process are in [../CONTRIBUTING.md](../CONTRIBUTING.md); the loop that classifies each
change is in [../docs/the-improvement-loop.md](../docs/the-improvement-loop.md).
