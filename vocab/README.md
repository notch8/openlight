# vocab

Reference data the pipeline consults: the authority sources the deterministic stage resolves against
and their linked-data endpoints, crosswalk tables between the record's fields and the descriptive
schemas the toolkit exports to, and the standard rights vocabularies an institution applies to its
records.

This is a pointer and reference directory. The design of authority resolution, the disposition logic,
and the argument for keeping identifier assignment out of the model live in
[../docs/authorities.md](../docs/authorities.md); this file does not re-argue them. The operator
procedure is the [`resolve-authorities`](../skills/resolve-authorities/SKILL.md) skill. The record and
per-value `fieldValue` shape these tables map to is
[../schemas/metadata-record.schema.json](../schemas/metadata-record.schema.json).

Specifics here are grounded in the initiative's
metadata-standards-reference.md (in the initiative).
Anything an operator should confirm against a service's own published documentation before relying on
it is marked `[verify]`. Do not reconstruct an endpoint, an element name, or a rights URI from memory;
verify it.

## What an institution owns here

The authority set, the crosswalk a given export uses, and the rights vocabulary are configuration. An
institution's choices live in its application profile in the adjacent workspace
([../schemas/application-profile.schema.json](../schemas/application-profile.schema.json)), where
`controlled_vocabularies` lists the vocabularies in priority order with their endpoints. The tables
here are the shared starting point. Adding a resolvable source or an export crosswalk that any
institution could use is a generalizable contribution; prioritizing a source or pinning a rights
default for one collection is local and stays in the institution's profile and `overrides/`. The test
is the one in [../docs/the-improvement-loop.md](../docs/the-improvement-loop.md).

## Authority sources and endpoints

The deterministic stage routes each `needs_verification` candidate to a source by its `vocabulary`,
and for `depicted_entities` also by `entity_type`. The sources and what each resolves are from
metadata-standards-reference.md (in the initiative);
see [../docs/authorities.md](../docs/authorities.md) for the routing rationale.

| Source | What it resolves | Endpoint root |
|---|---|---|
| Library of Congress (id.loc.gov) | LCSH (topical subjects), LCNAF (persons, organizations, places, titles), LCGFT (genre/form); also LCC, MARC media/content/carrier codes, PREMIS vocabularies | `https://id.loc.gov/` |
| Getty Vocabularies | AAT (object types, materials, techniques, styles; multilingual), TGN (geographic names), ULAN (artist and maker names) | `https://www.getty.edu/research/tools/vocabularies/` |
| FAST (OCLC) | Faceted subjects derived from LCSH, pre-coordinated into facets; tractable for proposal-and-confirmation | `https://www.oclc.org/research/areas/data-science/fast.html` |
| VIAF | Aggregated international name authority; a cross-reference and a fallback for names not yet in LCNAF | `https://viaf.org/` `[verify]` (grounded in authorities.md, not in the standards-reference endpoints table) |
| Wikidata | Entity reconciliation and cross-walks; a linked-data hub when an entity is not in the library or Getty files | `https://www.wikidata.org/` |
| Homosaurus | LGBTQ+ subjects; interoperable with LCSH and LCNAF, important for reparative description | `https://homosaurus.org/` |
| GeoNames | Geographic authority | `https://www.geonames.org/` `[verify]` (named in the standards-reference prose, not in its endpoints table) |

The query path, parameters, and response shape for each service are an implementation detail of the
`resolve-authorities` skill and are deliberately not fixed here, because each service (the id.loc.gov
label-suggestion service, the FAST lookup, the Getty SPARQL endpoint, VIAF autosuggest, the Homosaurus
and Wikidata linked-data interfaces, the GeoNames API) has its own contract. `[verify]` the current
request path and parameters against each service's published documentation before relying on it.

### Vocabulary-to-field defaults

The system prompt's default routing, which an institution's profile overrides per collection:

| Field | Default vocabulary |
|---|---|
| `subjects` | LCSH and FAST |
| `genre_form` | LCGFT, or AAT |
| `medium_technique` | Getty AAT |
| `spatial` | Getty TGN |
| `creator` and named `depicted_entities` | LCNAF, with VIAF and Wikidata as cross-references |
| `depicted_entities` (objects, materials) | Getty AAT; places via TGN |

## Crosswalks

These map the record's fields to the descriptive schemas the pipeline exports to: Dublin Core, MODS,
VRA Core, and PBCore. They exist so the export stage
([`export-for-repository`](../skills/export-for-repository/SKILL.md)) can serialize a finalized record
into a target schema, and so an operator can see what a given field becomes in each. The standards and
their best-fit content types are in
metadata-standards-reference.md (in the initiative):
Dublin Core is the general-purpose baseline; MODS suits hierarchical bibliographic and archival
description; VRA Core suits works of visual culture with its Work / Image / Collection split; PBCore
suits audiovisual materials and applies on the AV path.

The rows are anchored on the eleven record fields
([../schemas/metadata-record.schema.json](../schemas/metadata-record.schema.json)), which are the
spine the toolkit controls. The Dublin Core column is itself a mapping: several record fields
(`depicted_entities`, `genre_form`, `medium_technique`, `spatial`) are not verbatim DC elements but
resolve to one. Element names below that an operator has not yet confirmed against the target
profile are marked `[verify]`; a clean-looking but subtly wrong cell is worse than a flagged one.
Where a schema has no clean equivalent for a field, the cell is `N/A` rather than a forced mapping.
This is especially true for PBCore, which models audiovisual description: several descriptive fields
have no PBCore counterpart and are marked accordingly.

### Record field to Dublin Core, MODS, VRA Core, PBCore

| Record field | Dublin Core (DCMI Terms) | MODS | VRA Core | PBCore |
|---|---|---|---|---|
| `title` | `dc:title` / `dcterms:title` | `<titleInfo><title>` | `work > title` | `pbcoreTitle` `[verify]` |
| `description` | `dc:description` / `dcterms:description` | `<abstract>` or `<note>` `[verify]` | `work > description` | `pbcoreDescription` `[verify]` |
| `creator` | `dc:creator` / `dcterms:creator` | `<name>` with `<role>` creator `[verify]` | `work > agent` (role: creator) `[verify]` | `pbcoreCreator` `[verify]` |
| `date` | `dc:date` / `dcterms:created` `[verify]` | `<originInfo><dateCreated>` `[verify]` | `work > date` (type: creation) `[verify]` | `pbcoreAssetDate` `[verify]` |
| `type` | `dc:type` / `dcterms:type` | `<typeOfResource>` | `work > worktype` `[verify]` | `pbcoreAssetType` `[verify]` |
| `genre_form` | `dc:type` (refined via the genre/form vocabulary) | `<genre>` | `work > worktype` or `work > stylePeriod` `[verify]` | `pbcoreGenre` `[verify]` |
| `subjects` | `dc:subject` / `dcterms:subject` | `<subject><topic>` | `work > subject` | `pbcoreSubject` `[verify]` |
| `depicted_entities` | `dc:subject` (a depicted person, place, object, or event is a subject) | `<subject>` with `<name>`, `<geographic>`, or `<topic>` by entity type `[verify]` | `work > subject` (with the entity type) `[verify]` | `pbcoreSubject` `[verify]` |
| `spatial` | `dcterms:spatial` | `<subject><geographic>` or `<originInfo><place>` `[verify]` | `work > location` `[verify]` | `pbcoreCoverage` (type: spatial) `[verify]` |
| `medium_technique` | `dcterms:medium` | `<physicalDescription><form>` or `<note>` `[verify]` | `work > material` and `work > technique` `[verify]` | N/A `[verify]` |
| `language` | `dc:language` / `dcterms:language` | `<language><languageTerm>` | `work > language` `[verify]` | `pbcoreLanguage` `[verify]` (often on an instantiation) |

Notes on the columns:

- **Dublin Core** is the safe baseline and the default `target_schema`. The qualified DCMI Terms form
  (`dcterms:`) carries the finer distinctions (`dcterms:spatial`, `dcterms:medium`, `dcterms:created`);
  the unqualified `dc:` form is the lowest common denominator. An institution choosing one form over
  the other declares it in its profile.
- **MODS** distinguishes what a work depicts from how it is described through its `<subject>`
  substructure, which is why `depicted_entities` maps by `entity_type` to `<name>`, `<geographic>`, or
  `<topic>`. `[verify]` the exact MODS element and attribute names against the target MODS profile.
- **VRA Core** splits a Work record from the Image (the surrogate) and the Collection, per
  metadata-standards-reference.md (in the initiative).
  The mappings above target the Work record. Surrogate-level fields (image format, capture) belong on
  the Image record and are out of scope for the descriptive crosswalk. `[verify]` VRA Core element
  names and the Work / Image assignment against the VRA Core 4 schema.
- **PBCore** applies on the audiovisual path, where stage 2 transcription precedes generation. Several
  descriptive fields map to a `pbcore*` element; `medium_technique` has no clean PBCore descriptive
  equivalent (PBCore models format and instantiation separately) and is marked N/A. `[verify]` every
  PBCore element name against the PBCore schema, and note that some values live on a `pbcoreInstantiation`
  rather than the asset.

Collection context (`collection_context.is_part_of`, `collection`, `series`) is not a descriptive
field and crosswalks separately: it maps to `dcterms:isPartOf` and the related relation/collection
elements in Dublin Core, to the relation structures MODS and EAD model for archival and hierarchical
cases, and rides the finding-aid hierarchy in EAD targets. The export stage handles this; see
[../docs/collection-context.md](../docs/collection-context.md) and the
[`export-for-repository`](../skills/export-for-repository/SKILL.md) skill.

## Rights statements

Rights are a controlled vocabulary an institution applies to its records, not a value the pipeline
generates. The eleven record fields do not include a rights field, and for good reason: a model cannot
determine the legal status of a work by looking at it, and hard rule 1 forbids guessing it
([../CLAUDE.md](../CLAUDE.md)). Rights determination is institutional and legal work that happens
out-of-band; the toolkit's role is to carry the institution's chosen rights value through to export, not
to infer one. Where a rights statement is attached and where it lands in a target platform are an
export-stage concern; `[verify]` the destination field per platform against the
[`export-for-repository`](../skills/export-for-repository/SKILL.md) skill and the platform's profile.

Two standard vocabularies cover the cases cultural-heritage institutions need. Name the category and
point to the canonical source for the exact, versioned URIs rather than pinning them here, because the
URIs carry version suffixes that change and are not in the grounding sources; `[verify]` each against
its issuing body before use.

### rightsstatements.org

Standardized statements for works whose rights are reserved, undetermined, or carry a use restriction,
for cases where a Creative Commons license does not apply (for example, an institution holds no rights
to grant, or the status is unknown). The vocabulary publishes stable, versioned URIs in three groups:

- **In Copyright** statements (the work is under copyright; reuse depends on the rights holder).
- **No Copyright** statements (the work is not under copyright, for example a public-domain or
  contractual-no-known-copyright case).
- **Other** statements (copyright status is undetermined, or use is permitted/restricted on other
  grounds).

`[verify]` the current statement list and each statement's versioned URI at `https://rightsstatements.org/`.

### Creative Commons

License and dedication tools for works whose rights holder chooses to grant reuse. These apply when the
institution or a depositor holds the rights and elects to license them: the CC license family
(attribution and its combinations with share-alike, non-commercial, and no-derivatives terms), the CC0
public-domain dedication, and the Public Domain Mark for works already free of known copyright.
`[verify]` the license identifiers, version numbers, and canonical URIs at `https://creativecommons.org/`.

### Choosing between them

The two are complementary. Creative Commons expresses a grant the rights holder makes; rightsstatements.org
expresses a status, including the common case where the institution cannot make a grant because it does
not hold the rights or the status is unknown. An institution sets its defaults and the decision rule for
its collections in its application profile and `overrides/`, the same way it sets its controlled
vocabularies. The pipeline applies the chosen value and carries it to export; it does not decide it.

## Cross-references

- [../docs/authorities.md](../docs/authorities.md): the authority-resolution stage design and the determinism argument.
- [../skills/resolve-authorities/SKILL.md](../skills/resolve-authorities/SKILL.md): the operator procedure and per-service query details.
- [../skills/export-for-repository/SKILL.md](../skills/export-for-repository/SKILL.md): how a finalized record is serialized into each target schema and platform.
- [../schemas/metadata-record.schema.json](../schemas/metadata-record.schema.json): the record and `fieldValue` shape these tables map.
- [../schemas/application-profile.schema.json](../schemas/application-profile.schema.json): where an institution declares its vocabularies, endpoints, and target schema.
- metadata-standards-reference.md (in the initiative): the standards, authorities, and endpoints these tables are grounded in.
