---
id: modalities/document-ocr
version: 1.0.0
status: draft
applies_to: scanned text documents (OCR)
---

# Modality note: scanned documents (OCR)

For scanned text documents (letters, telegrams, broadsides, typescripts, printed ephemera, manuscript
pages), the pre-processing stage produces an OCR transcription that is prepended to the generation
input. The generator works from the transcribed text plus the page image and any source metadata. This
note adjusts the system prompt for that case; the descriptive logic and the hard rules are unchanged.

## What the modality changes

- `type` is `text` (DCMI Type) unless the profile says otherwise.
- `language` is in play here. Identify the language of the text from the transcription; where the
  document is multilingual, record the languages present and note it in `basis`.
- Draw `description`, `subjects`, and any named entities from the transcribed text as primary
  evidence, and use the page image to confirm layout, form, and physical features the text does not
  carry.

## OCR noise discipline

OCR output contains errors, and the transcription's quality bounds what can be claimed:

- Treat the transcription as evidence, not as a clean source. Where a word is garbled, do not
  silently correct it into a confident claim. Lower the confidence and note the uncertainty in
  `basis`.
- Do not transcribe a name or date out of OCR noise into a `high`-confidence value. A name read from
  damaged or low-quality OCR is `low` or `medium` at best, with the reason recorded.
- Where OCR quality is poor enough that a field cannot be supported, output `null` and say so in
  `basis`. A garbled guess is a fabrication under hard rule 1.
- Flag passages the transcription could not resolve in `review_flags` so a human can check the page
  against the text.

## Form versus content

A telegram is a `genre_form` (telegram, correspondence); its subject matter goes in `subjects`; people
and places named in the text go in `depicted_entities` with the right vocabulary. See
[../fields/subject-vs-genre.md](../fields/subject-vs-genre.md). Dates stated in the text follow the
date fragment, [../fields/date.md](../fields/date.md); a dateline is stronger evidence than a
stylistic estimate, so it can support higher confidence when the OCR is clean.

## Authority

Named persons, organizations, places, and subjects carry an `authority_candidate` with
`authority_status: needs_verification`; the deterministic authority-resolution stage (stage 5) fills
`authority_uri`. Names read from OCR are especially worth routing to verification rather than
asserting. The modality proposes candidates and never invents URIs.

## Changelog

- **1.0.0**: Initial note. OCR-noise discipline generalizes the recurring scanned-text failure mode;
  marked draft pending confirmation on a text-heavy collection.
