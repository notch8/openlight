# Community

This folder is where people using OpenLight compare notes. It holds shared runs: short reports of
what an institution tried, with the prompt, the model, the settings, and what happened.

OpenLight is meant to work with any capable model and any harness that can read its files. The
reports here are the evidence for that, and they are how the project finds out where it falls
short. A report from a setup nobody else has tried is especially welcome, and so is a report of a
run that went badly.

## Read what others have tried

Shared runs are in [shared-runs/](shared-runs/), one Markdown file per run. Newer submissions that
have not been copied into the folder yet are under the
[shared-run label](https://github.com/notch8/openlight/issues?q=label%3Ashared-run) in the issue
tracker.

## Share a run

There are two ways, and both end up in the same place.

1. **Fill in the form.** Open a
   [Share a run](https://github.com/notch8/openlight/issues/new?template=share-a-run.yml) issue.
   It asks for each section in a text box. This is the quickest route and needs only a free
   GitHub account.
2. **Add a file.** Copy [shared-runs/TEMPLATE.md](shared-runs/TEMPLATE.md) to a new file named
   `YYYY-MM-short-description.md`, fill it in, and open a pull request. You can ask your assistant
   to prepare it from your prompt log.

A partial report is fine. Write "not recorded" where you do not have a detail.

## What to leave out

Share how you worked and what happened. Keep your institution's materials at home.

- No digital objects, and no metadata records for material that is restricted, embargoed,
  culturally sensitive, or not yet public.
- No donor information, no staff names without their agreement, and no personal information about
  people who appear in the works.
- No credentials, API keys, or internal file paths. Check your prompts for these before posting.
- You do not have to name your institution or the collection. "A mid-sized university library" and
  "about 200 digitized photographs" are enough for a report to be useful.

Anything committed to this repository is published under its Apache 2.0 license. Post only what
you have the right to share on those terms.

## How this differs from contributing a change

A shared run is a report. It changes nothing in the toolkit and needs no version bump. A change to
a prompt, skill, agent, or schema goes through [CONTRIBUTING.md](../CONTRIBUTING.md), and a shared
run is often the evidence that motivates one.
