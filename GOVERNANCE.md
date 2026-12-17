# Governance

How this repository is maintained, how changes are reviewed and released, and how prompts, skills, and
agents are versioned. The shorter statement of intent: Notch8 stewards an open commons, and the commons
creates no dependency on Notch8.

## What the project is for

OpenLight exists to help librarians and archivists make more of their collections discoverable, and
to help them understand and direct the AI tools involved. Four commitments follow from that, and
maintainers hold contributions to them:

- **The cataloguer decides.** The toolkit drafts and a person reviews. No change may weaken the
  review step or the disclosure that AI assisted.
- **The project builds AI literacy.** Instructions stay readable, in plain language, in files a
  practitioner can open and change.
- **The toolkit is neutral about models and harnesses.** See the next section.
- **Sharing is encouraged.** Prompts, model choices, settings, and results are meant to be
  compared, and the [community/](community/) folder exists for that.

## Model and harness neutrality

The shared toolkit must not depend on one vendor's model or on one harness. In practice:

- Model identifiers in documentation and examples are examples. An institution can fill any role
  with a different hosted model or a local open-weight model.
- The operating instructions are plain Markdown that any harness able to read a folder can follow.
  [AGENTS.md](AGENTS.md) and [CLAUDE.md](CLAUDE.md) both lead to them.
- A harness-specific convenience, such as the workflow script in [harness/](harness/), is
  acceptable when the same step can be carried out from the written instructions alone.
- Documentation says plainly which setups have been tested. At the time of writing that is Claude
  Code with Claude models. Reports from other models and harnesses are solicited through
  [community/](community/), and gaps they reveal are treated as defects.

Neutrality is kept by the people who use the toolkit. Librarians, archivists, and other
practitioners working across different institutions and tools are best placed to notice when the
project drifts toward one vendor, which is one reason maintainership is open to them.

## Maintainer and steward

Notch8 (Redstone Software, Inc.) maintains this repository. Notch8 built the Automated Metadata Service
initiative this toolkit implements, runs the engagements that exercise it, and carries the Hyku and
Samvera depth that keeps the export stage honest, so Notch8 is the natural steward of the shared
commons. Stewardship here means reviewing contributions, cutting releases, keeping the schemas and the
hard rules coherent, and guarding the generalizable-versus-domain line so the toolkit improves from
many pilots without absorbing any one collection's assumptions.

Stewardship runs the commons and keeps it coherent; it leaves every institution independent. The
structural reasons an institution depends on no one to keep operating its instance:

- The repository is Apache 2.0 ([LICENSE](LICENSE)). That grant is irrevocable. Nothing Notch8 does
  later can withdraw the rights an institution already holds.
- An institution runs its tuned instance on its own infrastructure, in its own adjacent workspace, with
  its own model keys (including a local model for sensitive collections). Operating the pipeline
  requires nothing from Notch8.
- The repository is forkable. If Notch8 ever stopped maintaining it, any institution or group could
  fork the commons and carry it forward under the same license, losing nothing.
- The capability transfers. The engagement teaches the institution to operate and extend the pipeline,
  so the knowledge to run and improve it does not stay with the vendor.

Owning the tuned instance is the unchanged promise from the pilot. The commons is a resource an
institution draws on by choice, and contributing back is voluntary.

### Becoming a maintainer

Maintainership is open to people outside Notch8, and the intent is for librarians, archivists, and
other users of the toolkit to hold maintainer seats alongside Notch8. A path to community
maintainership is what makes "open commons" more than a label. Contributions that count toward it
include shared runs, documentation, and review of other people's contributions, as well as changes
to prompts and skills. The path is the ordinary open-source one: sustained, high-quality
contributions; sound judgment on the generalizable-versus-domain test demonstrated across several
reviews; and familiarity with the schemas and the eight hard rules. An existing maintainer nominates a
candidate, and current maintainers confirm. A `MAINTAINERS` file lists the current set. Notch8 commits
to growing this set rather than holding sole control, because a single-maintainer commons is a
dependency in waiting.

## Review and release process

### Review

1. Substantive changes start as an issue, so a maintainer can confirm the change is generalizable
   before effort goes into it. Small fixes can go straight to a pull request.
2. Every pull request states which side of the generalizable-versus-domain test it is on and why (see
   [CONTRIBUTING.md](CONTRIBUTING.md)). A maintainer's first review step is to check that judgment; a
   domain-specific change is redirected to the contributor's `overrides/`, not merged.
3. A maintainer reviews for: conformance to the schemas in [schemas/](schemas/); the eight hard rules
   held intact (no change weakens no-fabrication, the confidence requirement, the propose-not-invent
   authority rule, the depicts-versus-is distinction, the unidentified-people rule, sensitive-material
   routing, collection-context handling, or provenance and disclosure); version stamps and changelog
   entries present; and, for prompt changes, the pass-rate evidence described in
   [CONTRIBUTING.md](CONTRIBUTING.md).
4. Changes to a schema, to one of the hard rules, or to the default system prompt
   ([prompts/system/metadata-generation.v1.md](prompts/system/metadata-generation.v1.md)) need two
   maintainer approvals, because they ripple across every institution's instance. Other changes need
   one.
5. A maintainer checks model and harness neutrality as described above. A change that ties the
   shared toolkit to one vendor's model or one harness is revised or kept local.
6. The `value_id` invariant is non-negotiable in review: no contribution may key a review verdict or a
   field reference to an array position. Verdicts reference `value_id` (see
   [docs/the-improvement-loop.md](docs/the-improvement-loop.md)).

### Release

Releases are tagged with a repository-level semantic version. A release groups the prompt, skill, and
agent versions current at the tag, and the release notes summarize what changed and flag anything that
affects existing application profiles or requires a re-run to benefit from. Because every record's
provenance names the exact prompt version that produced it, an institution can read its own records
against a release and decide, on its own schedule, whether to adopt a newer prompt and re-run. No
release is pushed onto a running instance; an institution pulls when it chooses.

## Semantic versioning of prompts, skills, and agents

Prompts, skills, and agents each carry an independent semantic version, referenced everywhere in the
`id@semver` form the schemas already record (for example `system/metadata-generation@1.0.0`,
`describe-collection@1.0.0`). The toolkit's auditability depends on this: a record's
`provenance.prompt_version` is meaningless if the named version is not stable.

The mapping, grounded in what is on disk:

- **Patch** (`1.0.0` to `1.0.1`): a wording clarification or fix that does not change the output shape
  or the meaning of any field. Bump the front-matter `version` and add a changelog entry in the same
  file.
- **Minor** (`1.0.0` to `1.1.0`): a backward-compatible capability addition, for example a sharper
  instruction for an existing field or a new optional behavior, that does not break existing
  application profiles or the record schema. Bump the front-matter `version`, add a changelog entry,
  same file.
- **Major** (`1.x.x` to `2.0.0`): a change that breaks compatibility with
  [schemas/metadata-record.schema.json](schemas/metadata-record.schema.json) or with existing
  application profiles, for example a renamed or restructured field or a changed output contract. For
  prompts, the major version is also the filename (`metadata-generation.v1.md` to
  `metadata-generation.v2.md`), so both versions can coexist while institutions migrate. Skills and
  agents carry the major in the `version` front-matter line.

Skills and agents use the same three rules and the same `id@semver` reference form, so a run manifest
and a record's provenance pin the exact prompt, skill, and agent that produced any value. A new,
not-yet-proven asset starts at `0.x.y`; an asset proven on a real sample moves to `1.0.0`.

Every version change carries a changelog entry in the asset itself, stating what changed and why, as
[prompts/system/metadata-generation.v1.md](prompts/system/metadata-generation.v1.md) does. The
changelog is part of the audit trail; a reviewer reads it to trace a value back to the change that
produced it.

## Decisions and disagreement

Most decisions are made in pull request and issue review by consensus among maintainers. Where
maintainers disagree on a substantive question, in particular whether a change is generalizable or
domain-specific, the conservative reading wins by default: the change stays out of the shared commons
and in `overrides/` until a clear generalizable form is found. Keeping a borderline local change out of
the commons costs one institution a manual override; letting one in imposes that institution's
assumptions on everyone, which is the failure the test exists to prevent.
