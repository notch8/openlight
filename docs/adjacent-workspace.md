# The adjacent institution workspace

<!-- {% raw %} -->

The toolkit runs against two cooperating directories: this shared repository, and an adjacent
workspace that holds one institution's works, profile, context, overrides, runs, and output. This is
the same layering Hyku uses with a local Knapsack over a shared core, and it is how an institution
tunes and owns its instance without forking the commons. See [../CLAUDE.md](../CLAUDE.md) for the
operating spine and [architecture.md](architecture.md) Part B for the design.

This document covers setup: where the workspace sits, the directory layout, the local-over-shared
precedence, what is institution-private and stays out of the shared repo, and a starter local
`CLAUDE.md`.

## Where it sits

The adjacent workspace is a sibling of the cloned repo under a common parent. Name it for the
institution, with a `-metadata` suffix.

```
<parent>/
├── openlight/        # this shared repo: generalizable prompts, skills, agents, schemas, docs
└── <institution>-metadata/    # the adjacent workspace, a sibling of the repo
```

Because the workspace is a sibling of the repo rather than a directory inside it, it lives outside
the repo's git tree. From the workspace, the toolkit is reachable at `../openlight/`.

## Directory layout

Inside `<institution>-metadata/`:

```
<institution>-metadata/
├── CLAUDE.md                 # local: points at the toolkit, loads the local profile, context, and overrides
├── application-profile.json  # what to generate and how (target schema, vocabularies, house style, model, threshold)
├── works/                    # the actual digital objects (often copyrighted or sensitive)
├── context/                  # collection scope, house style, exemplar good records, donor/provenance notes
├── overrides/                # domain-specific prompt/skill/agent customizations (not contributed upstream)
├── runs/                     # generation runs, review feedback, pass-rate history
└── output/                   # export-ready records + provenance sidecars
```

- **`application-profile.json`** declares what the institution wants generated and how. It fills the
  visible `{{...}}` placeholders in the system prompt and names the required fields the per-record
  gate checks. Build it with the `build-application-profile` skill; the field-level detail and
  worked examples live in [application-profiles.md](application-profiles.md). Its shape is fixed by
  [../schemas/application-profile.schema.json](../schemas/application-profile.schema.json). This setup
  doc treats it as a pointer; do not re-spec the schema here.
- **`works/`** holds the digital objects being described. These are the institution's own materials
  and frequently carry copyright or sensitivity constraints.
- **`context/`** carries the local evidence the generation stage and the loop draw on: collection
  scope, house style, exemplar finished records for few-shot calibration, and donor or provenance
  notes. The profile's `description_style.examples_path` points in here.
- **`overrides/`** holds the institution's local customizations to prompts, skills, and agents. It is
  the home for changes that encode this collection's assumptions and so stay local rather than
  contributing upstream (see precedence below and the generalizable-versus-domain test in
  [../CONTRIBUTING.md](../CONTRIBUTING.md)).
- **`runs/`** accumulates the loop's artifacts: run manifests, the cataloguer's review feedback per
  sample (governed by [../schemas/review-feedback.schema.json](../schemas/review-feedback.schema.json)),
  and pass-rate history across rounds.
- **`output/`** holds the export-ready records and their provenance sidecars, written by the
  `export-for-repository` skill in the institution's repository format.

## Precedence: local over shared

`overrides/` mirrors the repo's `prompts/`, `skills/`, and `agents/` tree. When a file exists at the
same relative path in both the adjacent `overrides/` and this repo, the local file shadows the shared
one. An institution tailors behavior by adding shadowing files under `overrides/`, leaving the rest of
the toolkit untouched and forkless. This is the Knapsack-over-core layering both canonical docs name.

A job composes, in this order, with later layers winning:

1. this repo's shared assets (prompts, skills, agents, schemas);
2. the local `application-profile.json`;
3. the local `context/`;
4. the local `overrides/`.

When two assets collide, the local one wins. Keep `overrides/` minimal and honest: a customization
belongs there only when it encodes this collection's scope, vocabulary, donor context, or house
style. A change that would help an institution describing entirely different works is generalizable
and contributes upstream instead. The improvement loop's classification step is the router between
the two; see [the-improvement-loop.md](the-improvement-loop.md) and [../CONTRIBUTING.md](../CONTRIBUTING.md).

## What stays out of the shared repo

The adjacent workspace is institution-private by construction: it is a sibling of the repo, outside
the repo's git tree, so nothing in it is ever committed to the shared commons. The structure is the
mechanism; the categories below are why the separation matters.

- **`works/`**: the institution's digital objects, often copyrighted or culturally sensitive. They
  belong to the institution and stay on its infrastructure.
- **`application-profile.json`**: encodes the institution's target schema, local vocabularies, house
  style, model choice, and review threshold. It is local configuration, not a shared asset.
- **`context/`**: collection scope, donor and provenance notes, and exemplar records. This is the
  institution's local knowledge.
- **`runs/` review feedback**: the cataloguer's per-field verdicts and the pass-rate history are
  records of the institution's own collection and review judgments. They feed the loop locally and
  are not shared.
- **`overrides/`** and **`output/`**: local customizations and exported records are institution-
  specific by definition.

Keeping the workspace out of the shared repo is not a rule against version control. The institution
owns its workspace and may keep it in its own private repository; the constraint is only that it
never flows into the public, Notch8-stewarded commons. The single thing that does flow upstream is a
generalizable improvement, contributed deliberately as a pull request to this repo under the test in
[../CONTRIBUTING.md](../CONTRIBUTING.md), never the works, profile, context, or feedback themselves.

## Setting it up

1. Clone this repo into a parent directory.
2. Create the sibling `<institution>-metadata/` workspace with the layout above (the empty
   directories plus a local `CLAUDE.md` and `application-profile.json`).
3. Stage the works under `works/` and the local evidence under `context/`.
4. Build `application-profile.json` with the `build-application-profile` skill; see
   [application-profiles.md](application-profiles.md).
5. Run a first-pass batch on a bounded sample and follow the loop from there, per
   [../CLAUDE.md](../CLAUDE.md) and [the-improvement-loop.md](the-improvement-loop.md).

## Starter local `CLAUDE.md`

Place this at `<institution>-metadata/CLAUDE.md` and fill the bracketed values. Its paths are relative
to the workspace, so the toolkit is at `../openlight/`. Keep it thin: it points at the shared
operating spine rather than restating the hard rules, which live in the toolkit and must not be
forked into local copies that drift.

```markdown
# CLAUDE.md: [Institution] metadata workspace

This is the institution-private workspace for the OpenLight toolkit, which is checked out as
a sibling at `../openlight/`. Nothing in this workspace is committed to the shared toolkit
repo.

## Operating spine

The toolkit's `../openlight/CLAUDE.md` is the operating spine: the seven pipeline stages, the
eight hard rules, and the improvement loop. Read it before running any stage and conform to it. Do not
restate or override the hard rules here.

## What to load on startup

When working in this workspace, compose the run from the shared toolkit plus this workspace's local
material, with local material winning:

- `./application-profile.json`: what to generate and how. It fills the system prompt's `{{...}}`
  placeholders and names the required fields the per-record gate checks. Shape:
  `../openlight/schemas/application-profile.schema.json`.
- `./context/`: collection scope, house style, exemplar finished records, donor and provenance notes.
- `./overrides/`: local prompt, skill, and agent customizations. A file here at the same relative
  path as one in `../openlight/` shadows the shared one.

Composition order, later layers winning: shared toolkit assets, then `application-profile.json`, then
`context/`, then `overrides/`.

## Where things go

- `./works/`: the digital objects to describe.
- `./runs/`: run manifests, review feedback, pass-rate history (the loop's artifacts).
- `./output/`: export-ready records and provenance sidecars.

## Local notes

[Institution-specific operating notes: collection quirks, named local vocabularies, review staffing,
sensitive-collection handling. Generalizable improvements do not belong here; they are contributed
upstream per ../openlight/CONTRIBUTING.md.]
```

<!-- {% endraw %} -->
