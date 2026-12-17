# Responsible and reparative description

<!-- {% raw %} -->

A documented concern about AI in cataloging is that a general-purpose model amplifies cultural bias.
The model lacks the collection-specific cultural knowledge a description requires, reflects the
biases of its training data, and tends to misread community-specific terminology or to impose
dominant, present-day frameworks on marginalized historical voices. This is a real risk, and it is
the one most likely to do quiet, lasting harm: a fabricated date gets corrected, but a description
that flattens a community's own terms into a generic frame can pass review unnoticed and propagate.

This document explains how the toolkit answers that concern. The short version of the stance: the
toolkit does not ask the general model to supply cultural judgment it does not have. It asks the
model to defer. Where a value is sensitive, restricted, or calls for reparative description, the
model flags it and leaves resolution to the cataloguer. Where a value is controlled, the model
proposes a candidate against the institution's own vocabularies and a deterministic stage resolves
it. The cultural judgment stays with the people and the institution that hold it. That deferral,
made structural in the hard rules and the application profile, is the answer.

It rests on four mechanisms, each tied to a specific part of the concern.

## 1. Route sensitive and reparative cases to a human (hard rule 6)

> Flag anything sensitive (potentially harmful, culturally restricted, or requiring reparative
> description) in `review_flags` rather than resolving it yourself.

The model's detection of sensitivity is imperfect, and the design assumes so. That is exactly why the
rule routes rather than resolves. When the model has any signal that a work is potentially harmful,
culturally restricted (for example material a community holds protocols around), or carries
description that needs reparative attention (outdated or pejorative legacy terminology, a colonial or
otherwise skewed frame in the source metadata, a named subject who may not have consented to that
naming), it does not attempt the cultural call. It records the concern in `review_flags`, a
record-level array of prioritized free-text notes, and the cataloguer decides.

This keeps reparative description a human task throughout. The toolkit surfaces the work for it; the
cataloguer performs it. The model can notice that a source description uses a term a community has moved away
from, or that a folder title encodes a dated framing, and it can say so in a flag. It does not rewrite
the description into "corrected" language on its own authority, because deciding what reparative
language is correct for a given community and collection is precisely the judgment a general model
lacks. The flag puts that decision in front of the person equipped to make it. The review stage reads
these flags first: in confidence-gated triage, flagged items are escalated rather than batch-approved
(see [the-improvement-loop.md](the-improvement-loop.md)).

When a flagged item is reviewed and resolved, the correction the cataloguer makes is captured in the
field's `review.original` and `review.final` (see
[../schemas/metadata-record.schema.json](../schemas/metadata-record.schema.json)). Over a collection,
those captured decisions become house practice the application profile and the prompt can encode, so
the same reparative call does not have to be made record by record from scratch.

## 2. Community and local vocabularies alongside national authorities

> Misinterpreting community-specific terminology is a core form of the bias concern.

A general model defaults to the terms that dominate its training data, which for descriptive metadata
means the large national authorities. Those authorities are necessary, and they are not sufficient. A
community's own terms for itself, its practices, and its materials are often carried in vocabularies
built for that purpose, and the toolkit treats those as first-class.

The application profile's `controlled_vocabularies` is an ordered list, and community and local
vocabularies belong in it as first-class entries beside the national authorities (see
[../schemas/application-profile.schema.json](../schemas/application-profile.schema.json)). Each entry
carries the field names it governs, a linked-data or API endpoint for the deterministic resolution
stage, and a `scope_note` for community-specific guidance on when to prefer it. Priority order is
meaningful: an institution can direct the model to prefer a community vocabulary for the fields where
it is the better fit, with a national authority as the fallback.

The default profile ships with **Homosaurus**, an LGBTQ+ linked-data vocabulary that interoperates
with LCSH and LCNAF and is widely used in reparative description, available for the subject fields
where it is relevant. The deterministic authority-resolution stage already lists Homosaurus among its
sources (see [authorities.md](authorities.md)), so a candidate the model proposes against it is
resolved to a real URI the same way an LCSH or AAT candidate is. The mechanism generalizes: an
institution adds its own community vocabulary, or a local subject scheme, by declaring it in the
profile with an endpoint (or marking it for local resolution), and the rest of the pipeline carries
it without modification.

The division of labor holds here as everywhere. The model proposes a best-candidate term and marks it
`needs_verification`; it does not invent the URI (hard rule 3). The deterministic stage resolves the
candidate against the declared vocabulary. The cataloguer confirms. A community vocabulary entering
the pipeline does not relax that discipline; it widens the set of authorities the same discipline runs
against.

## 3. Do not name unidentified people (hard rule 5)

> Do not assign personal names to unidentified people. Describe roles, clothing, setting instead, and
> flag for human identification.

Assigning a name to an unidentified person in a photograph is a specific, high-harm form of fabricated
provenance, and it falls hardest on the people least able to contest it. The rule forbids it
outright. The model describes what is visibly present (the role a figure appears to occupy, dress,
setting) and records the gap in `review_flags` for human identification. An identification, when it is
made, is made by a person with the contextual and community knowledge to make it, or it is left open.
A `creator` or a depicted-person value that cannot be determined is `null` with the reason in `basis`,
which under hard rule 1 is the correct output rather than a plausible-sounding guess.

This is also where the depicted-versus-format distinction (hard rule 4) does reparative work: a figure
in an image is treated as a depicted entity to be described with care, well short of a data point to
be resolved to the nearest matching name in an authority file.

## 4. Tune to house style rather than a dominant default

> Imposing dominant, present-day frameworks on marginalized voices is the second core form of the
> concern.

Left to its defaults, a general model describes in a generic register that reflects its training
distribution. The toolkit makes the descriptive voice a tuned parameter so a community archive
describes in its own terms and at its own register rather than inheriting the model's default frame.

`description_style` in the application profile fills the `{{DESCRIPTION_STYLE}}` placeholder in the
generation prompt (see [../prompts/system/metadata-generation.v1.md](../prompts/system/metadata-generation.v1.md)),
and it carries explicit guidance (for example, factual, present tense, describe what is visibly
present, no interpretation of intent) plus an `examples_path` to exemplar finished records the
institution has approved. Those exemplars calibrate the model to the institution's actual voice by
example, which is the most direct way to move it off a generic default and onto local practice. The
generation prompt instructs the model to match the length and register of those examples. Combined
with `controlled_vocabularies` in priority order from mechanism 2, an institution shapes both the
words used for controlled values and the register of the free-text description.

The default prompt is also deliberately restrained: it describes what is visibly present and is
instructed against interpreting intent or speculating about meaning. Restraint is a bias control. A
model that does not editorialize about a work it cannot fully read is less likely to project a present-day
frame onto a historical voice, and what it does assert carries a confidence and a basis a cataloguer
can check.

## Why this is structural, and what is shared versus local

These four mechanisms are not a content filter bolted onto the output. They are in the hard rules the
generation stage always runs under, in the application-profile shape every institution fills, and in
the deterministic and human stages downstream. The architecture itself holds the model to deferring on
cultural judgment, so the safeguard survives a model swap or a prompt edit.

The split between the shared commons and the owned instance follows the toolkit's generalizable-versus-domain
test (see [the-improvement-loop.md](the-improvement-loop.md) and [../CONTRIBUTING.md](../CONTRIBUTING.md)):

- **Shared, contributed upstream:** hard rules 5 and 6, the `review_flags` routing, the mechanism that
  carries community and local vocabularies alongside national authorities, and the house-style tuning
  hooks. Any institution describing entirely different works benefits from these, and they impose no
  one collection's assumptions.
- **Local, stays in `overrides/`:** a specific community vocabulary, a local subject scheme, a
  particular institution's house style and exemplar records, and the reparative decisions that
  accumulate for a given collection. These encode one institution's context and live in the adjacent
  workspace, where that institution owns them.

That is the honest shape of the answer to the bias concern. The toolkit cannot give a general model
the cultural knowledge it lacks. It can structure the work so the model defers that knowledge to the
institution's vocabularies and the cataloguer's judgment, and so the system improves as those
decisions accumulate where they belong.

<!-- {% endraw %} -->
