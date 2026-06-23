---
id: modalities/image
version: 1.0.0
status: proven on the Met benchmark
applies_to: still images
---

# Modality note: still images

For still images (photographs, drawings, prints, paintings, slides, digitized artifacts shot as a
single view), the generator works from the visual content plus any source metadata. This note adjusts
the system prompt for that case; the descriptive logic and the hard rules are unchanged.

## What the modality changes

- `type` is `still image` (DCMI Type) unless the profile says otherwise.
- Describe what is visibly present. Keep `description` to what can be seen, in the register the house
  style sets, without interpreting mood, intent, or meaning.
- Apply the form-versus-content split tightly here, because images are where it slips most. The image
  is a `genre_form` (photograph, drawing, print); what it shows goes in `depicted_entities`; what it
  is about goes in `subjects`. See [../fields/subject-vs-genre.md](../fields/subject-vs-genre.md).

## Evidence and confidence

Visual evidence supports `high` confidence only for what is plainly shown. An inference from style,
period, or technique is `medium` and should be checked; a broad guess is `low`. Physical details a
flat image cannot secure (exact dimensions, material beneath a surface, a date the image cannot fix)
stay `null` or `low` with the reason in `basis`. Do not read dimensions or materials off an image as
if measured.

## Unidentified people and sensitive content

Hard rule 5: describe an unidentified depicted person by role, dress, and setting, give
`entity_type: person`, and route the identification to `review_flags`. Hard rule 6: route culturally
restricted, potentially harmful, or reparative-description cases to `review_flags` rather than
resolving them. See [../../docs/responsible-description.md](../../docs/responsible-description.md).

## Authority

Controlled values (genre, object type, depicted objects and places, named creators) carry an
`authority_candidate` with `authority_status: needs_verification`; the deterministic
authority-resolution stage (stage 5) fills `authority_uri`. The image modality proposes candidates and
never invents URIs.

## Changelog

- **1.0.0**: Initial note. The image case is the system prompt's default; this records the
  modality-specific cautions surfaced by the Met benchmark.
