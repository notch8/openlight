---
id: fields/date
version: 1.0.0
status: proven on the Met benchmark
applies_to: date
---

# Field fragment: date

For the `date` field, capture both the human-readable date as you would express it and a normalized
machine form. The human form goes in `value`; the normalized form goes in `normalized` as EDTF
(Extended Date/Time Format). The cataloguer reads `value`; downstream systems sort and facet on
`normalized`.

## What to put where

- `value`: the date as a cataloguer would write it, including the hedge when the date is estimated,
  for example `ca. 1890-1895`, `late 19th century`, `18th-19th century`.
- `normalized`: the EDTF form of that same span. Use an interval `YYYY/YYYY` for a range,
  a single year `YYYY` when a year is securely known, and EDTF's uncertain or approximate qualifiers
  where they apply. For a decade or century, give the interval it covers (a date written `1890s`
  normalizes to the interval `1890/1899`).
- `basis`: the evidence for the date. Where the date is inferred from style, technique, costume, or
  collection context rather than stated, say so in `basis` so the confidence is auditable.

`date` is a scalar field, so its `value_id` is `date`.

## Confidence discipline

Date is one of the fields where models most readily overstate certainty, so hold the discipline
tightly:

- `high`: the date is directly evident, for example printed, inscribed, or stated in reliable source
  metadata.
- `medium`: a reasonable inference from style, technique, or series context that a cataloguer should
  check, for example a Degas monotype dated from the known span of his monotype series.
- `low`: a broad stylistic estimate spanning a century or more, or any date the work itself cannot
  secure. Default here when uncertain. A wide EDTF interval at `low` confidence is the honest output;
  a narrow guess at `high` confidence is not.

When the work gives no usable basis for a date, output `null` for `value`, leave `normalized` null,
and say why in `basis`. Unknown is correct and preferred over a fabricated year.

## EDTF normalization

Common forms, all valid EDTF intervals or qualified dates:

- `ca. 1890-1895` → `normalized: "1890/1895"`
- `late 16th-17th century` → `normalized: "1575/1650"`
- `1920s` → `normalized: "1920/1929"`
- `probably 1887` → `normalized: "1887?"` (EDTF uncertainty qualifier)
- a single securely known year, `1904` → `normalized: "1904"`

For BCE dates and for mixed BCE/CE spans, give the general interval and flag it: EDTF supports
negative years and qualified forms, but the exact encoding for a given span (and for era-spanning
ranges) is easy to get subtly wrong. Write the readable span in `value`, give your best interval in
`normalized`, and add a `[verify]` note in `basis` so the cataloguer confirms the EDTF syntax. Do not
assert a precise BCE encoding you are not sure of.

## Authority

The `date` field has no controlled vocabulary: `vocabulary` is null and `authority_status` is `n/a`.
EDTF is a normalization syntax, not an authority file, so there is nothing for the deterministic
authority-resolution stage to look up. `authority_candidate` and `authority_uri` stay null.

## Changelog

- **1.0.0**: Initial fragment. EDTF interval forms and confidence bands drawn from the Met
  benchmark; BCE encoding left to `[verify]` rather than pinned.
