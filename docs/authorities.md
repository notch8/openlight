# Authority resolution

Stage 5 of the pipeline. It takes the controlled-vocabulary candidates the LLM proposed in stage 4
and resolves them against real authority files, filling a URI where the match is exact, surfacing
choices where the match is close, and flagging for manual entry where there is none. It is
deterministic: ordinary lookups against published authorities, with no language model in the loop.
This is the stage that turns a proposed label into a confirmed heading, and the separation it
enforces is the central trust mechanism of the whole design.

Run it with the [`resolve-authorities`](../skills/resolve-authorities/SKILL.md) skill. The record it
reads and writes is [../schemas/metadata-record.schema.json](../schemas/metadata-record.schema.json).

## Where it sits

Stage 5 runs after generation (stage 4) and before human review (stage 6). See the stage table in
[architecture.md](architecture.md). In the improvement loop it runs every round, between generation
and review (loop step 2 in [the-improvement-loop.md](the-improvement-loop.md)), so the cataloguer
reviews records whose authority work has already been done deterministically rather than adjudicating
raw model strings.

The LLM never reaches this stage. Stage 4 produces, for each controlled value, a best-candidate label
in `authority_candidate` and an `authority_status` of `needs_verification` (or `n/a` for fields that
are not controlled). Hard rule 3 forbids the model from inventing URIs. Stage 5 is where those
`needs_verification` candidates are confirmed or rejected against the authority itself.

## Why the separation is the trust mechanism

A language model is probabilistic. It is good at proposing the right label from the visible evidence,
and the benchmark showed that it does this well and reports its confidence honestly. It is not a
reliable source of identifiers, because a fluent model can emit a well-formed URI that points at the
wrong record or at nothing. An authority heading has to be exact to be useful: the value of a
controlled vocabulary is that the same concept resolves to the same identifier everywhere, and that
guarantee breaks the moment an identifier is guessed.

So the pipeline puts the part of the work that must be exact outside the part of the system that is
probabilistic. The model proposes a candidate. A deterministic lookup against the authority file
disposes of it: confirmed, close, or absent. The human confirms at review. Moving identifier
assignment out of the model is what lets the output stand as a catalog record rather than a plausible
description, because every confirmed heading is a real match against a published authority that anyone
can re-run and check.

This is the single most important design decision for trust. Hallucination, the objection that comes
up first with AI metadata, is answered here structurally: the model is structurally unable to assert
an authority URI, because that assertion is made by a different stage that only echoes what the
authority file returns.

## The authority sources

Stage 5 routes each candidate to the right authority by its `vocabulary` and, for depicted entities,
its `entity_type`. The sources, and what each resolves, are grounded in
../../Marketing_Branding/Automated Metadata Service/01-research/metadata-standards-reference.md (in the initiative):

| Source | Endpoint root | Resolves |
|---|---|---|
| Library of Congress (id.loc.gov) | `https://id.loc.gov/` | LCSH (topical subjects), LCNAF (names of persons, organizations, places), LCGFT (genre/form) |
| Getty Vocabularies | `https://www.getty.edu/research/tools/vocabularies/` | AAT (object types, materials, techniques, styles), TGN (geographic names), ULAN (artist and maker names) |
| FAST (OCLC) | OCLC FAST service | Faceted subjects derived from LCSH; tractable for proposal-and-confirmation because the facets are pre-coordinated |
| VIAF | `https://viaf.org/` | Aggregated international name authority; useful as a cross-reference and a fallback for names not yet in LCNAF |
| Wikidata | `https://www.wikidata.org/` | Entity reconciliation and cross-walks; a linked-data hub when an entity is not in the library or Getty files |
| Homosaurus | `https://homosaurus.org/` | LGBTQ+ subjects; interoperable with LCSH and LCNAF, and important for reparative description |

Routing follows the vocabulary the generation stage recorded on the value. A `subjects` value marked
`LCSH` goes to id.loc.gov and, where the institution's profile prioritizes it, to FAST; a
`medium_technique` value marked `AAT` goes to Getty; a `spatial` value marked `TGN` goes to Getty; a
`creator` or named `depicted_entities` value goes to LCNAF, with VIAF and Wikidata as cross-references.
The priority order is the institution's, set in its application profile
([application-profiles.md](application-profiles.md)) and read by this stage at run time.

The exact query path, parameters, and response shape for each service are an implementation detail of
the `resolve-authorities` skill and are deliberately not fixed in this document. The id.loc.gov label
suggestion service, the FAST lookup interface, the Getty SPARQL endpoint and query form, VIAF's
autosuggest, and Wikidata's reconciliation interface each have their own contract. [verify] the
current request path and parameters for each service against its published documentation before
relying on them; do not reconstruct an endpoint from memory.

## The three dispositions

For each `needs_verification` candidate, the lookup returns one of three outcomes, and each maps to a
precise transition on the value's [`fieldValue`](../schemas/metadata-record.schema.json):

| Disposition | What the lookup found | Stage action | `authority_uri` | `authority_status` |
|---|---|---|---|---|
| Exact match | One authorized term matches the candidate | Fill the matched term's URI | set | `verified` |
| Near match | One or more close terms, none an exact match | Surface the candidates to the cataloguer for selection | stays `null` | stays `needs_verification` |
| No match | Nothing in the authority file matches | Flag for manual entry | stays `null` | stays `needs_verification` |

Only an exact match against the authority file earns `verified` and a filled `authority_uri`; this is
exactly what the schema means by "filled by the deterministic authority-resolution stage on a
confirmed match." A near match and a no match both leave the value at `needs_verification` for a human
to settle, and both go into the review queue rather than out to export.

What counts as an exact match against a near match is a scoring decision (normalized exact-string
match, versus a fuzzy or ranked match above a threshold). The conservative default is to treat only an
unambiguous authoritative match as exact and to send everything else to the cataloguer. [verify] the
specific match-scoring rule and any similarity threshold in the `resolve-authorities` skill, and tune
it per institution; surfacing a near match for human selection is always safe, whereas a wrong
auto-fill is the failure this stage exists to prevent.

### Near matches stay in the record as a single candidate

A `fieldValue` carries one `authority_candidate`, so the record does not hold a structured list of
alternative terms. When the lookup returns several plausible terms, the value stays at
`needs_verification` with its proposed candidate, and the alternatives are surfaced to the cataloguer
in the review interface and noted in `review_flags` for that record. The human picks the right term at
stage 6; the record reflects that choice once it is made. Resolution does not invent a multi-candidate
field on the value.

## Determinism, and the two confirmations

This stage is deterministic in the strict sense: the same candidate against the same authority file at
the same time returns the same disposition. That is what makes it auditable and reproducible, and it is
why the disposition belongs outside the model.

There are two distinct confirmations, and they are easy to conflate. The stage sets `verified` when an
authority lookup returns an unambiguous exact match; this is the machine disposing of the candidate
against the authority file. The cataloguer's acceptance at stage 6 is a separate act: the human
confirming the value, including its now-filled URI, as fit for the record. A value can be `verified` by
stage 5 and still be edited or rejected by the cataloguer at stage 6, and the per-record gate in
[the-improvement-loop.md](the-improvement-loop.md) counts only the human verdict. The deterministic
match is the lookup's disposition; final authority over the record stays with the cataloguer.

## The operator's view

The cataloguer runs this stage as its own step, separate from generation, which is the pattern in
sample user prompt #4
(../../Marketing_Branding/Automated Metadata Service/02-pilot-program/sample-user-prompts.md (in the initiative)):

> For every subject and depicted_entity marked needs_verification, query id.loc.gov and FAST for the
> authorized term and URI. Where you find an exact match, fill it in. Where the match is close but not
> exact, list the candidates and let me choose. Where there's no match, flag it for manual entry. Do
> not guess URIs.

That prompt is the stage in one operator instruction: it filters to `needs_verification` values, runs
the deterministic lookups, applies the three dispositions, and refuses to invent identifiers. The
output goes into confidence-gated review, where exact matches are skimmed and the near and no matches
get the cataloguer's attention.

## Extending the authority set

The authority set is configuration that an institution extends itself. Sample
user prompt #5 is the worked case: a library beginning to describe LGBTQ+ materials wires Homosaurus
into the resolution stage, adds it to the vocabulary priority list in its profile for the relevant
collections, and documents the wiring for the next person. Homosaurus publishes a linked-data API, so
it resolves the same way the other sources do.

Adding a source is a generalizable change by the test in
[the-improvement-loop.md](the-improvement-loop.md): another institution describing entirely different
works benefits from a new authority being resolvable, so the resolution mechanism for a new source
contributes upstream. The institution's choice to prioritize that source for a given collection is
local and stays in its profile and `overrides/`.

## A worked illustration

The benchmark's Degas monotype is the exact-match case in miniature. The generation stage read the
"Degas" signature, proposed `Edgar Degas` as the creator at high confidence, and marked it
`needs_verification` with vocabulary `LCNAF`. Stage 5 looks that candidate up against LCNAF, finds the
authorized heading, and fills the matched record's `authority_uri` while setting `authority_status` to
`verified`. The cataloguer confirms it at review. (The benchmark measured candidate and confidence
quality; the resolution stage was outside its scope. This example illustrates the disposition rather
than measuring it.)

The same benchmark's McLaughlin vase is the contrasting case the stage never sees: the model found no
visible maker's mark, so it left `creator` null with a `basis` explaining why, rather than proposing a
candidate. There is nothing for stage 5 to resolve, and the null goes to the cataloguer as an honest
gap.

## Cross-references

* [architecture.md](architecture.md) for the seven stages and where resolution sits among them.
* [the-improvement-loop.md](the-improvement-loop.md) for how resolution runs each round and how the
  per-record gate counts the human verdict.
* [../schemas/metadata-record.schema.json](../schemas/metadata-record.schema.json) for the
  `fieldValue` contract this stage transitions.
* [provenance-and-disclosure.md](provenance-and-disclosure.md) for how confirmed authorities and the
  disclosure note travel with the record.
* [responsible-description.md](responsible-description.md) for sensitive and reparative cases, which
  route to a human rather than to automated resolution.
* [../skills/resolve-authorities/SKILL.md](../skills/resolve-authorities/SKILL.md) for the operator
  procedure and the per-service query details.
