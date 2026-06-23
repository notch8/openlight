# Models and cost

Model is a configurable parameter of the pipeline. The pipeline runs the same seven stages whether
generation goes to a frontier API or to a local open-weight model on the institution's own hardware.
This is architecture principle 5 in [architecture.md](architecture.md): a frontier model orchestrates,
cost-effective models do the volume, and the institution chooses what fills each role. This document
explains the roles, how the application profile and run manifest set and record them, and the cost
discipline that keeps the expensive work confined to a small sample.

The toolkit is model-agnostic. The IDs below are examples drawn from one provider's lineup; an
institution can run a different frontier model, a different volume model, or a local model in any role.
What the toolkit cares about is the role each model plays and the provenance that records which model
produced each value.

## The three roles

### Frontier: orchestration and refinement

The frontier model is the most capable one available, and it does the work that capability pays off on:
planning a run, dispatching the generators, reading the clustered failures from review, and authoring
the prompt, skill, and agent changes that move the pass rate. Orchestration and refinement are the same
job at different points in the loop, and the same frontier model does both. See the roles section of
[the-improvement-loop.md](the-improvement-loop.md).

This is where the expensive model is spent, and it is spent only on the small sample. The frontier model
never touches the large run. Examples of a frontier choice are a top-tier orchestration model such as
`claude-opus-4-8`, or a most-capable model such as `claude-fable-5` for the hardest refinement reasoning.

### Cost-effective: volume generation

The volume model generates one metadata record per work in stage 4. This is the high-count step, run
once across the small sample during the loop and then across the entire dataset at scale, so its
per-work cost is what determines the economics of the large run. A strong mid-tier model such as
`claude-sonnet-4-6` is a typical generation choice. Where a field is simple enough that a smaller model
handles it reliably, a smaller model such as `claude-haiku-4-5` lowers the per-work cost further. The
loop's per-field pass rates tell you which fields tolerate the smaller model and which need the larger
one.

### Local open-weight: sensitive collections

Some collections cannot go to a commercial API: culturally restricted material, embargoed records,
rights-restricted works, or anything the institution's policy keeps in-house. For these, generation runs
against a local open-weight model on the institution's own infrastructure, and nothing leaves the
building. The audiovisual transcription in stage 2 already runs locally through the `transcribe-video`
skill for the same reason, so a local-model collection keeps the whole pipeline inside the institution's
environment end to end.

A local model can fill the generation role, and a capable enough local model can fill the orchestration
and refinement roles too, which lets an institution run the entire loop in-house when policy requires it.

## How config sets the model

Two artifacts carry the model choice, and they have different jobs. The application profile declares
what the institution wants; the run manifest records what actually ran.

### The application profile declares the choice

The `model` block in the institution's `application-profile.json` sets model selection per role. Its
shape is defined in [../schemas/application-profile.schema.json](../schemas/application-profile.schema.json):

- `generation` (required): the default generation model id, for example `claude-sonnet-4-6` or a local
  endpoint id.
- `orchestration` (optional): the frontier model the loop uses to orchestrate and refine, for example
  `claude-opus-4-8`. One model fills both the orchestration and refinement roles, so the profile sets it
  once here.
- `local_only_collections` (optional): the collections that must use a local model with nothing sent to
  an external API.

The profile has no separate refinement field, because refinement is part of the frontier model's job and
the loop assigns it the model named in `orchestration`.

### The run manifest records what ran

Every run writes a manifest whose `models` block records the models that actually ran, for provenance.
Its shape is defined in [../schemas/run-manifest.schema.json](../schemas/run-manifest.schema.json):

- `generation`, `orchestration`, and `refinement`: the model id used in each role on that run. The
  manifest separates orchestration from refinement so the record is exact even when the same frontier
  model filled both.
- `local_only` (boolean): true when nothing was sent to an external API. This is the field that proves a
  sensitive collection stayed in-house. It is the run-level counterpart to the profile's
  `local_only_collections`, and it is the evidence the disclosure note and an auditor rely on.

Every value the pipeline produces also carries its own provenance, recording the model that generated it,
so a cluster of edited fields traces back to the exact model and prompt that produced them. That is what
lets the loop spend its refinement effort precisely.

## Cost discipline

The discipline is to confine expensive effort to a small sample, then let a cleared threshold earn a
cheaper large run. The reasoning is in the economics section of
[the-improvement-loop.md](the-improvement-loop.md); the model roles are how it is enforced.

Frontier orchestration and several rounds of human review are expensive per work, so they run only on the
seed and held-out samples. The institution iterates there until the held-out per-record pass rate clears
its review-policy threshold (for example Oregon State's roughly 90% needs-no-modification bar). Once it
clears, the large run uses the cost-effective generation model and, because the threshold held on data the
prompts were not tuned against, the institution's policy permits sampled review of that run rather than
full review.

The token saving from the cheaper generation model is real, and the larger saving is the human time:
sampled review of a large dataset instead of cataloguers re-checking every record. That human-time
reduction is where the economics land.

The threshold is the institution's own review-policy gate and the loop's optimization target. It is not a
Notch8 cost guarantee or an accuracy guarantee. The toolkit makes the spend legible and confines it to the
sample; the institution owns the threshold and the policy that gates on it.
