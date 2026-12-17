# Share what you learn

OpenLight improves when the people using it compare notes. A prompt that worked on photographs at
one library saves another library a week. A model that struggled with handwritten ledgers is worth
knowing about before you try it on yours. This page explains what to share, where it goes, and
what to leave out.

Sharing is voluntary, and nothing leaves your workspace unless you post it.

## Why sharing matters here

OpenLight aims to work with any capable model and any harness that can read its files. That claim
is only as good as the evidence behind it, and the evidence is reports from people running
different setups on different material. A shared run from a model or harness nobody else has
tried is one of the most valuable things you can contribute.

Shared runs also build common knowledge about these tools among librarians: which settings matter,
which kinds of material are hard, and what review of the output really takes.

## What a shared run contains

A useful report answers the questions a colleague at another institution would ask.

| Section | What to include |
|---|---|
| Material | The kind of works (photographs, letters, lectures on video), roughly how many, and what description they started with. No need to name the collection. |
| Prompt | The opening prompt and any follow-up prompts that changed the results, copied from your prompt log. |
| Model | The model name and version, and the effort or reasoning setting. |
| Harness | The program and version you ran it in. |
| Profile | Your target schema and the vocabularies assigned to each field, or a link to your public application profile. |
| Results | Sample size, how many records needed no edit, which fields were edited most, and anything that surprised you. |
| Review effort | About how long review took, and how many rounds of refinement you ran. |
| What you would change | What you would tell the next person to do differently. |

Runs that went poorly are as welcome as runs that went well. "Not recorded" is an acceptable
answer in any section, and a partial report is better than none.

## Where to post it

### The quick way: fill in a form

Open a [Share a run](https://github.com/notch8/openlight/issues/new?template=share-a-run.yml) form
on GitHub. It asks for each section above in a text box. You need a free GitHub account and
nothing else. Every submitted form is public and can be browsed and searched under the
[shared-run label](https://github.com/notch8/openlight/issues?q=label%3Ashared-run).

### The lasting way: add a file to the community folder

The repository has a [`community/shared-runs/`](../community/shared-runs/) folder where runs are
kept as Markdown files that travel with the toolkit. Copy
[the template](../community/shared-runs/TEMPLATE.md), fill it in, and open a pull request, or ask
your assistant to do so. The form has a box to tick if you are happy for a maintainer to copy your
report into this folder.

### Improvements to the toolkit itself

A change to a prompt, a skill, or a schema that would help any institution goes through the
[contribution process](../CONTRIBUTING.md). A shared run is often where such a change starts: the
run shows the pattern, and the pull request fixes it.

## What to leave out

Share how you worked and what happened. Keep your institution's materials at home.

- Do not post digital objects, or metadata records for material that is restricted, embargoed,
  culturally sensitive, or not yet public.
- Do not post donor information, staff names without their agreement, or personal information
  about people who appear in the works.
- Remove credentials, API keys, and internal file paths from prompts before posting them.
- Examples in the repository itself must use public-domain or openly licensed works, so that
  the toolkit stays redistributable.

If you are unsure whether something can be shared, describe it in general terms and leave the
specifics out.

## Who looks after this

OpenLight is stewarded by Notch8 and is meant to be maintained with the librarians, archivists,
and other practitioners who use it. Practitioner maintainers are how the project stays neutral
across models and harnesses and stays pointed at the needs of the people doing the work. If you
have shared runs, reviewed contributions, or improved these pages and would like a larger role,
[Governance](../GOVERNANCE.md) describes how maintainers are added.
