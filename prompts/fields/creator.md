---
id: fields/creator
version: 1.0.0
status: proven on the Met benchmark
applies_to: creator
---

# Field fragment: creator

For the `creator` field, attribute only on visible or documented evidence. A creator may be named when
a signature, inscription, maker's mark, or reliable source metadata supports it. Where the work
carries no such evidence, output `null` and explain the absence in `basis`. An unattributed work with
`creator: null` is a correct record; a plausible-sounding attribution with no basis is a fabrication.

`creator` is a scalar field, so its `value_id` is `creator`.

## Attribution on evidence

- A signed or inscribed work, or one with a documented maker, supports a named creator. Put the
  attribution as you would express it in `value` (including a hedge such as `attributed to ...` or
  `workshop of ...` when that is the honest reading), and state the evidence in `basis`.
- A stylistic resemblance is not an attribution. If the work merely looks like an artist's manner,
  that belongs in `basis` and in `subjects` or `depicted_entities` context, while `creator` stays
  null until evidence supports a name.
- This field never names an unidentified maker. Hard rule 5 covers depicted people; the same
  discipline holds for makers. Where a maker is implied but unidentified, describe the role or
  workshop generically and leave the personal name to human identification.

## Confidence discipline

- `high`: the creator is directly evident, for example a clear signature or a stated attribution in
  reliable source metadata.
- `medium`: a documented but checkable attribution, for example `attributed to` or `workshop of`
  language that a cataloguer should confirm.
- `low`: a tentative reading of an unclear mark. Default here when uncertain, and consider whether
  `null` is the more honest output.

## Authority

The creator is a controlled name value. Propose the best-candidate authorized form in
`authority_candidate` against `LCNAF` first and `VIAF` as the aggregated cross-reference, and set
`authority_status` to `needs_verification`. Set `vocabulary` to the authority you proposed against.
Leave `authority_uri` null: the deterministic authority-resolution stage (stage 5) confirms the name
against the authority and fills the URI on a match. Do not invent a name authority URI. Where the
match is close but not exact, leave the candidate and let the resolution stage and the cataloguer
adjudicate.

## Example

A drawing with a legible signature:

- `value`: `Maria Sibylla Merian`
- `confidence`: `high`
- `basis`: signed lower right; matches documented hand
- `vocabulary`: `LCNAF`
- `authority_candidate`: `Merian, Maria Sibylla, 1647-1717`
- `authority_status`: `needs_verification`
- `authority_uri`: null

An unsigned work in a recognizable manner:

- `value`: null
- `confidence`: `low`
- `basis`: style resembles the Vanegas Arroyo workshop, but the sheet carries no signature or
  documented attribution; left unattributed pending review

## Changelog

- **1.0.0**: Initial fragment. Evidence-only attribution and the LCNAF/VIAF candidate flow drawn from
  the hard rules and the system-prompt defaults.
