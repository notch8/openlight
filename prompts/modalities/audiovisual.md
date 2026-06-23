---
id: modalities/audiovisual
version: 1.0.0
status: draft
applies_to: audio and video
---

# Modality note: audiovisual

For audio and video (oral histories, recorded interviews, digitized film and tape), generation works
from a transcript, not from raw vision or audio. The first step is local transcription, prepended to
the generation input; metadata is then generated from the transcript plus the technical and format
metadata. This note adjusts the system prompt for that case; the descriptive logic and the hard rules
are unchanged.

## Prepend local transcription

Run the transcription stage locally before generation. The pre-processing stage uses the
`transcribe-video` skill (local Whisper), so the audio and video stay on the institution's machine and
nothing is sent to an external API. This matters most for rights-sensitive and donor-restricted AV,
where it pairs with a local generation model and a `local_only` run. The transcript is the primary
descriptive evidence; the generator reads it, not the media file.

## What the modality changes

- `target_schema` includes **PBCore** elements alongside the descriptive schema, for the technical
  and format metadata audiovisual items carry (instantiation, format, duration, carrier).
- `type` is `sound` for audio or `moving image` for video (DCMI Type) unless the profile says
  otherwise.
- `language` is in play: identify the spoken language(s) from the transcript and note multilingual
  content in `basis`.
- Draw `description` and `subjects` from the transcript. People and places named in speech go in
  `depicted_entities` with the right vocabulary. See
  [../fields/subject-vs-genre.md](../fields/subject-vs-genre.md).

PBCore is a description and access standard for audiovisual materials; it is not an OAIS preservation
system, and this note does not claim preservation of the media.

## Transcript-quality discipline

The transcript bounds what can be claimed, the same caution as OCR:

- A speaker's self-identification in the transcript can support a named person; an unclear or
  uncertain mention is `low` or `medium`, with the reason in `basis`.
- Do not assign a personal name to an unidentified speaker. Describe the role and route the
  identification to `review_flags` (hard rule 5).
- Where the transcript is too noisy to support a field, output `null` and say so. A guess from a
  garbled passage is a fabrication under hard rule 1.
- Route sensitive spoken content (potentially harmful, culturally restricted, or requiring reparative
  description) to `review_flags`, not resolved by the model (hard rule 6).

## Authority and dates

Named persons, organizations, places, and subjects from the transcript carry an `authority_candidate`
with `authority_status: needs_verification` (LCNAF and VIAF for names); the deterministic
authority-resolution stage (stage 5) fills `authority_uri`. Dates stated in speech or in the format
metadata follow [../fields/date.md](../fields/date.md). The modality proposes candidates and never
invents URIs.

## Changelog

- **1.0.0**: Initial note. Local-transcription-first flow and PBCore framing drawn from the
  initiative's AV note; marked draft pending confirmation on an AV collection.
