---
id: fields/subject-vs-genre
version: 1.0.0
status: proven on the Met benchmark
applies_to: [genre_form, subjects, depicted_entities, type]
---

# Field fragment: subject versus genre (what a work is, versus what it is about)

This fragment sharpens hard rule 4. Three different record fields answer three different questions
about a work, and the common failure is to collapse them:

- `genre_form` records the **form the work takes**: its category as an object or document
  (a photograph, a drawing, a broadside, a monotype, a finding aid).
- `subjects` record what the work **is about**: its topical aboutness, the themes a researcher would
  search for.
- `depicted_entities` record what the work **shows**: the specific people, places, objects, and
  events visible in or named by it.
- `type` records the broad DCMI Type of resource (still image, text, sound, moving image).

A photograph of a church is `genre_form: photograph`, `type: still image`; the church is a
`depicted_entity` and `subjects` carry its topical aboutness. The format and the content are recorded
separately, each in its own field.

## Field-to-vocabulary mapping

Take vocabularies from the application profile; the system-prompt defaults:

| Field | Question | Vocabularies (priority order) |
|---|---|---|
| `genre_form` | what form is it | LCGFT first; Getty AAT for object-type granularity |
| `subjects` | what is it about | LCSH first; FAST where faceted access is wanted |
| `depicted_entities` | what does it show | AAT (objects), TGN (places), LCNAF (named persons and organizations) |
| `type` | broad resource class | DCMI Type Vocabulary |

`genre_form`, `subjects`, and `depicted_entities` are arrays. Each value carries its own
`value_id` with a stable suffix: `subjects.01`, `subjects.02`, `genre_form.01`, and so on. A review
verdict attaches to the `value_id`, never to the array position.

## LCGFT versus AAT, and FAST versus LCSH

- **LCGFT versus AAT for `genre_form`.** LCGFT is the genre/form authority and is the first choice for
  the work's form as a genre. AAT carries finer object-type and material granularity and is the
  better fit when the form is an object category that LCGFT does not reach (for example `monotypes`,
  `sgabelli (hall chairs)`). Many works carry both, an LCGFT genre term and an AAT object term; record
  each as its own array value with its `vocabulary` set accordingly.
- **FAST versus LCSH for `subjects`.** Both express topical aboutness. LCSH is the full pre-coordinated
  authority. FAST decomposes LCSH into facets and is more tractable for AI suggestion with human
  confirmation, so prefer FAST where the profile wants faceted subject access and LCSH where the
  institution catalogs in full LCSH strings. Set `vocabulary` to the one you used.

AAT is an object-type and material thesaurus; FAST is a faceted subject vocabulary. When a term
describes the work's form, it belongs in `genre_form`; when it describes what the work is about, it
belongs in `subjects`. The decision is which question the term answers, not which authority happens to
list it.

## Depicted entities, and the unidentified-person rule

`depicted_entities` is where hard rule 5 binds. Record what is visibly shown, but do not assign a
personal name to an unidentified person. Describe the role, dress, and setting, and route the
identification to a human. The benchmark's `youth in Eastern (Phrygian) dress` and
`a bearded philosopher (type)` are the correct shape: a described, unnamed depicted person with
`entity_type: person`. When a depicted person is securely identified from inscription or reliable
source metadata, propose the `LCNAF` candidate; otherwise leave `value` as the description and flag
for identification in `review_flags`.

## Confidence discipline

- `high`: the form or the depicted entity is directly evident (a drawing is plainly a drawing; a named
  inscription is legible).
- `medium`: a reasonable inference a cataloguer should check (a subject heading inferred from visual
  content; an object type narrowed by style).
- `low`: speculative, must be checked. Default here when uncertain.

For arrays, prefer fewer well-supported values over many speculative ones; the per-record gate fails
the whole array if the cataloguer has to add a missing value or strike a wrong one.

## Authority

For every controlled value here, propose the best-candidate authorized label in `authority_candidate`
and set `authority_status` to `needs_verification`. Leave `authority_uri` null; the deterministic
authority-resolution stage (stage 5) fills it on a confirmed match. Do not invent a URI.

## Changelog

- **1.0.0**: Initial fragment. Field-to-vocabulary mapping and the depicted-person shape drawn from
  the Met benchmark and the system-prompt defaults.
