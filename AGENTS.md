# AGENTS.md: OpenLight

This is the harness-neutral entry point for an AI assistant working with OpenLight.

The operating instructions are in [CLAUDE.md](CLAUDE.md) in this folder. Read that file in full
before running any stage, and follow it. It applies to every model and every harness, whatever its
filename suggests: it sets out the two-folder layout, the eight hard rules, the seven pipeline
stages, and the improvement loop.

Two files exist because harnesses differ in which instruction file they load on their own. Some
load `CLAUDE.md` and some load `AGENTS.md`. Both lead to the same instructions, and neither should
restate or override the hard rules.

If you are a person reading this: nothing here needs to be run. See
[docs/getting-started.md](docs/getting-started.md) for the onboarding lesson.
