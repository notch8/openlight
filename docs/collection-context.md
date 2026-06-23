# Collection context

A digitized work is part of a collection, and its meaning depends on that membership. A glass-plate
negative in a survey series, a letter in a correspondence file, a photograph in a donor's accession:
each inherits scope, provenance, and arrangement from the whole it belongs to. Describing it as a
free-standing item discards the very context that makes it intelligible to a researcher.

This is the second of the serious objections a senior archivist raises about AI in cataloging,
articulated in the initiative's research as:

> Flattening Archival Hierarchy: AI models often process digitized items as atomized data points
> rather than parts of a cohesive, inherited collection. This risks stripping materials of their
> essential provenance and hierarchical context, making them legible to machines but unintelligible
> to researchers.

The toolkit answers this concern as a property of the pipeline rather than an instruction the model
is trusted to remember. Hard rule 7 in [../CLAUDE.md](../CLAUDE.md) requires that every work be
described in its collection context, and four mechanisms carry that rule end to end: intake captures
the hierarchy, generation receives it as evidence, the record retains it through export, and the
`consistency-auditor` agent checks coherence across the collection. This document expands the
one-line summary in the "Answering the known risks" section of
[architecture.md](architecture.md).

## 1. Intake captures the collection tree

Stage 1 of the pipeline (the `describe-collection` skill) does more than list works. It records where
each work sits in its collection and what already describes it, and it writes that into the
`collection_context` object defined in
[../schemas/metadata-record.schema.json](../schemas/metadata-record.schema.json).

Two kinds of context are captured. The first is the position in the hierarchy: `repository`,
`collection` (the collection or fonds), `series`, `subseries`, `is_part_of` (the identifier or title
of the immediate parent, such as a compound object, folder, or series), and `accession`. The second
is `source_metadata`: whatever pre-existing description travels with the work, captured by key as
free-form evidence. A filename, a folder path, a donor's note, a partial legacy record: these are
often the strongest signal available about a work whose own surface gives little away, and they are
the context an atomizing process would throw out at the door.

Capturing this at intake, before generation, is deliberate. The hierarchy is established by the
institution's arrangement and the cataloguer's knowledge, so it enters the record as fact rather than
as something the model is asked to infer.

## 2. Generation receives collection_context as evidence

Stage 4 (the `system/metadata-generation` prompt and the `field-generator` agent) is given the
`collection_context` as part of its input, alongside the work itself and any source metadata. Hard
rule 7 directs the generator to use the supplied collection, series, parent, and source metadata as
evidence, and to keep that context in its output.

In practice this means the collection grounds the description. A work in a named survey collection is
described against the scope of that survey; a series title constrains plausible dates and subjects; a
donor's accession note can supply or corroborate a creator the image alone would leave unknown. The
generator treats this context the same way it treats the rest of its evidence, under the other hard
rules: it uses source metadata as a candidate value, verifies it against the work, and records
conflicts in `basis` rather than silently adopting or discarding it. Where the collection context
supports a value, the `basis` says so, which is what lets a reviewer trace a generated value back to
the part of the hierarchy that justified it.

Giving the model the hierarchy as input is what keeps it from manufacturing one. A generator that
knows a photograph belongs to a documented railroad-survey series has no reason to invent a different
provenance, and rule 1 (never fabricate) still governs: where the supplied context does not settle a
field, the answer is `null` with the reason recorded, never a guessed connection. That pairing,
real context in and no fabrication out, is the direct answer to the hallucinated-provenance worry
that sits next to this one in the same list of concerns. Cultural-knowledge and reparative-description concerns are
handled separately; see [responsible-description.md](responsible-description.md).

## 3. The record retains the context through export

The `collection_context` is part of the metadata record, so it travels with the work through
authority resolution, human review, and export. It is not a transient input the pipeline consumes and
drops. On review, the cataloguer sees the same hierarchy the generator saw. The members of
`collection_context` are captured facts rather than scored descriptive values, so they carry no
confidence or per-field review state of their own; a reviewer who spots a mistaken `is_part_of` or
`series` can correct it directly during review.

At export (stage 7, the `export-for-repository` skill), the context is written into the target
schema's relation structure so the receiving repository understands the work as a member of its
collection. In Dublin Core targets the immediate parent in `is_part_of` is expressed as
`dcterms:isPartOf`, and `collection` and `series` map to the corresponding relation and collection
elements. For archival targets the arrangement is expressed through the finding-aid hierarchy that
EAD already models, and for the hierarchical bibliographic case through MODS relation structures.
The general principle holds across platforms: the membership that intake captured is carried into the
exported record rather than collapsed out of it. Exact element mappings per target schema are
specified by the export skill. [verify: confirm the MODS and EAD relation element names against the
chosen target profiles before relying on them in an export.]

## 4. The consistency-auditor checks cross-record and hierarchy coherence

The first three mechanisms keep each record faithful to its own context. They do not, on their own,
guarantee that records describing siblings in the same collection agree with each other. A
collection's coherence is a property of the set, and a per-record process cannot see it. That is the
job of the `consistency-auditor` agent.

The `consistency-auditor` operates across a batch rather than on a single record, which is what
distinguishes it from the per-record `metadata-critic`. It is an agent that supports the pipeline; the
seven stages stand, and the auditor is not one of them. It reads the `collection_context` and fields
of the records in a run and reports
incoherence for a human to adjudicate. Representative checks, all grounded in the schema's
`collection_context` fields:

- Records that share a `collection`, `series`, or `subseries` carry consistent collection-level
  values (the same collection title, spelled and authorized the same way, rather than several
  variants of one collection).
- Each `is_part_of` resolves to a parent the run actually knows about, so a work is not assigned to a
  series or compound object that does not exist in the captured tree.
- A work's generated description and subjects sit within the established scope of its collection,
  and a description that contradicts that scope is surfaced for review rather than passed through.
- Controlled values applied collection-wide (a recurring creator, place, or genre) are reconciled to
  the same authority candidate across the set, which sets up the deterministic authority-resolution
  stage to resolve them consistently.

The `consistency-auditor` reports; it does not overwrite. Its findings go to the human reviewer the
same way confidence flags and review flags do, consistent with the principle that humans own the
record. Anything beyond the checks above is a candidate for the agent's own evolution through the
improvement loop, and a refinement to its checks is classified as generalizable or domain-specific by
the same test every other change is. [verify: the `consistency-auditor` agent specification under
`agents/` is the authority for its exact checks once written; keep this section aligned to it.]

## How this maps to the eight hard rules and the loop

Collection context is hard rule 7, and it reinforces the others. It feeds rule 1 by giving the
generator real provenance to describe instead of a gap to fill. It feeds rule 3 by letting the
collection's recurring entities resolve to consistent authority candidates. The improvement loop in
[the-improvement-loop.md](the-improvement-loop.md) then carries the benefit through: when a generated
description or subject keeps drifting from a collection's established scope, that shows up as a
clustered per-field failure on the scored descriptive fields and becomes a prompt to fix, and a
sharper instruction for using collection context as evidence is a generalizable improvement that
contributes upstream. Describing works in their collection hierarchy is measured and improved the
same way every other quality property of the output is.
