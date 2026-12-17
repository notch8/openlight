# Get started with OpenLight

This lesson takes you from nothing installed to a first reviewed sample of draft records. It is
written for librarians, archivists, and cataloguers. It assumes you know your collection and your
metadata standards, and it assumes no programming and no command line.

Each part opens with the questions it answers and closes with the points to keep, in the manner of
a [Library Carpentry](https://librarycarpentry.org/) lesson. Work through the parts in order the
first time. Plan on an afternoon, most of which is your review of the sample.

If you would like to see the whole idea before installing anything, read
[OpenLight, in pictures](index.html) first.

> **A note on names.** This lesson walks through one setup that has been tested end to end:
> the VS Code editor with the Claude Code extension. OpenLight itself is a folder of plain-text
> instructions and is not tied to that setup. Where a step is specific to those two programs, the
> lesson says so, and [Part 2](#part-2-install-an-editor-and-a-harness) explains what to look for
> if your institution uses something else.

## Part 1. What you are setting up

**Questions**

- What is OpenLight, physically?
- What is the difference between a model and a harness?
- Which parts can I change?

OpenLight is a folder of files. Most of them are Markdown, which is plain text with a few symbols
for headings and lists, and you can open any of them and read it. Together the files tell an AI
assistant how to draft description the way a cataloguer would: which fields to fill, which
vocabularies to use, what to do when it is unsure, and how to hand its work to you for review.
Nothing in the folder is a program you have to run yourself.

Three other pieces sit around that folder, and it helps to keep them apart from the start.

| Piece | What it does | Examples | Can you swap it? |
|---|---|---|---|
| The model | Reads an image, document, or transcript and writes a draft. It is the part people usually mean by "the AI." | Hosted models from several companies, and open-weight models that run on your own hardware | Yes. The model is a setting, recorded on every record it drafts. |
| The harness | The program you type to. It reads your folders, follows OpenLight's instructions, sends work to the model, and shows you tables and files. | Claude Code is the one this lesson uses. Other coding assistants work the same general way. | Yes, with testing. See Part 2. |
| The editor | The window that shows your files on one side and the harness on the other. | VS Code | Yes. Some harnesses run in other editors or in a terminal. |

People often use one brand name for all three. Keeping them separate matters when you write up
what you did, because "we used AI" tells a colleague very little, and "this model, at this
setting, in this harness, with this prompt" tells them how to repeat it.

**Key points**

- OpenLight is readable instructions in a folder. You can open, question, and change every one.
- The model drafts. The harness is the program around the model. They are different things.
- You, the cataloguer, review every value. No record is final until a person signs off.

## Part 2. Install an editor and a harness

**Questions**

- What do I need to install?
- What does it cost, and what should I check with my institution first?

### Before you install: two things to check

First, check your institution's policy on sending collection material to a hosted AI service.
Public-domain and already-published material is usually the easiest place to start. For
collections that are restricted, embargoed, or culturally sensitive, OpenLight supports models
that run entirely on your own machines; see [Models and cost](models-and-cost.md).

Second, find out what your institution already licenses. Using a harness needs either a paid plan
with the company that makes it or access through your institution's cloud account. Your IT group
may already have an arrangement.

### The setup this lesson follows

1. **Install VS Code.** It is a free editor from Microsoft, available at
   [code.visualstudio.com](https://code.visualstudio.com/). The Claude Code extension needs
   version 1.94 or later.
2. **Install the Claude Code extension.** In VS Code, open the Extensions view from the left-hand
   bar, search for "Claude Code," and choose Install. The official instructions are at
   [code.claude.com/docs/en/vs-code](https://code.claude.com/docs/en/vs-code).
3. **Open the panel and sign in.** Click the Claude icon at the top right of an open file, or open
   the Command Palette from the View menu and run "Claude Code: Open in New Tab." The panel offers
   a sign-in with a Claude subscription or with an Anthropic Console account. You finish the
   sign-in in your browser.
4. **See which models your plan includes.** Click the model name at the bottom of the prompt box.
   Plans differ in which models they offer, and some models draw on separate usage credits. If a
   model you read about is not in your list, choose the most capable one that is. Typing `/usage`
   in the prompt box shows how much of your plan you have used.

These steps were checked against the Claude Code documentation in December 2026. Menus move
between versions. If a control is not where this lesson says, the
[official guide](https://code.claude.com/docs/en/vs-code-guide) is the authority, and a correction
to this page is a welcome contribution.

### If you use a different harness

Any harness that can do three things can be pointed at OpenLight: read the files in a folder on
your computer, follow written instructions it finds there, and write files back for you to review.
Ask it to read `AGENTS.md` in the `openlight` folder first; that file is the harness-neutral
entry point and leads to the same instructions.

Claude Code is the only harness the project has been tested with so far, and Claude Code itself
runs only Claude models. So the project's independence from any one vendor rests on people trying
the same files elsewhere and reporting back. If you run OpenLight in another harness or with
another model, please [share what happened](sharing.md), including what did not work. Those
reports are among the most useful contributions the project can receive.

**Key points**

- Check policy and licensing before you install anything.
- The lesson uses VS Code and Claude Code because that combination has been tested. The files work
  the same way wherever they are read.
- Write down the model and harness versions you end up with. You will want them later.

## Part 3. Get OpenLight and make your workspace

**Questions**

- How do I get the files?
- Where do my institution's materials go?

OpenLight uses two folders that sit side by side. One is the shared toolkit, the same for
everyone. The other is yours alone and holds your works, your notes, your review history, and your
finished records. They never mix, and when the two disagree, yours wins.

```
openlight-work/                 a folder you create, anywhere you keep documents
├── openlight/                  the shared toolkit, downloaded from GitHub
└── yourlibrary-metadata/       your private workspace
```

1. **Make a parent folder.** Create a folder such as `openlight-work` in your Documents.
2. **Get the toolkit.** On the [OpenLight page on GitHub](https://github.com/notch8/openlight),
   choose the green Code button, then Download ZIP. Unzip it into your parent folder and rename
   the result to `openlight`. If you use Git, cloning the repository does the same thing and makes
   later updates easier. If you expect to contribute changes back, fork the repository on GitHub
   first and download your fork.
3. **Open the parent folder in VS Code.** Use File, then Open Folder, and pick `openlight-work`.
   Both folders now show in the left-hand file list, and the harness can see both.
4. **Choose a small set of works to start with.** Ten to twenty-five items from one collection is
   plenty for a first look. Pick a mix of easy and awkward items. You will copy them into your
   workspace in the next part.

You do not need to build the workspace folder by hand. The harness will set it up with you in
your first session, following [The adjacent institution workspace](adjacent-workspace.md).

**Key points**

- Two folders, side by side: the shared toolkit and your private workspace.
- Your works, notes, and review decisions stay in your workspace and are never uploaded to the
  shared project.
- Start small. A first sample is for learning how the tool behaves with your material.

## Part 4. Your first session

**Questions**

- What do I type?
- How do I keep the tool from running ahead of me?
- What should I have at the end?

A session is one conversation with the harness. It remembers what has been said in that
conversation and nothing else, so the first message of a session sets the scene.

### Set the mode and the model

Before you type anything, look at the bottom of the prompt box.

The mode comes first. New conversations in Claude Code start in Auto mode, in which the assistant
edits files without asking. For your first session, click the mode name and choose Plan. In Plan
mode the assistant reads, asks questions, and proposes what it will do, and it changes nothing
until you agree. Switch to Manual or Auto once you are comfortable with the plan.

Next, the model. Setting up a new collection involves a lot of open questions, so use the most
capable model your plan includes.
[Best practices](best-practices.md#choosing-a-model-and-an-effort-level) covers when a smaller
model is the better choice.

Last, the effort level, which is set in the model picker. Medium is a reasonable default. Raise it
for planning and for deciding what to change after a review.

### Open with a prompt that sets the scene

Write the first message the way you would brief a capable new colleague: what you have, what you
want, and how you want to work. For example:

```
I'm a metadata librarian and this is my first time using OpenLight.

The folder "openlight" holds the shared toolkit. Please read its instruction file
(AGENTS.md or CLAUDE.md) and docs/adjacent-workspace.md.

Help me set up a workspace folder next to it called "yourlibrary-metadata" for my
institution. I want to test on a small sample from one collection of digitized
photographs. Our metadata application profile is at [link or file path].

Ask me questions one at a time. Do not draft any records until we have agreed on
a plan and you have told me which works you will sample.
```

Then answer its questions. Expect it to ask things such as whether each image gets its own record,
which part of a file name is the item number, and which vocabulary you use for which field. These
questions are the tool working as intended. Early testers found the assistant good at asking them
and at pointing out gaps in the metadata their profile requires.

### Point it at the documentation you already have

You do not need to restate your standards in the chat. Give the assistant your metadata
application profile, your local cataloguing guidelines, and a few finished records you consider
exemplary, as files or as links to public pages. It reads them and builds the
[application profile](application-profiles.md) from them. In the first pilot, pointing the
assistant at an institution's published application profile and related documentation was enough
for it to produce records in the local shape.

### Draft a small sample and review it

Ask for a first sample spread across the folder, and ask for the review in a form you like to
work in:

```
Pick ten works spread across the folder, not the first ten. Draft a record for
each. Give me the results as a spreadsheet with one row per value, a column for
my verdict (accept, edit, reject), a column for my corrected value, and a link
to each image file so I can open it while I review.
```

Open each item and review its draft. Accept what is right, edit what is close, and reject what
should not be there. You will notice patterns quickly: a field that is consistently too specific,
a vocabulary used in the wrong place, a description that is longer than your house style. Those
patterns are what you refine next, and [Best practices](best-practices.md#reviewing-drafts)
describes the common ones.

### Save your opening prompt

Before you close the session, ask the assistant to save the prompts you used into your workspace:

```
Save the prompts from this session, in order and with today's date, as a Markdown
file in yourlibrary-metadata/prompt-log/. Note the model, the effort setting, and
the harness version at the top.
```

Two colleagues who start from the same saved prompt get comparable results. Two colleagues who
each improvise an opening can get quite different ones, as the first pilot found: one was walked
through a ten-item sample in a spreadsheet and asked how the images should be grouped into
records, and the other received a CSV that appeared to cover the whole folder at once. A saved prompt also survives the harness's own housekeeping. Claude Code, for
example, archives old sessions after two weeks and deletes them after thirty days by default.

**Key points**

- Start in Plan mode. Read the plan before anything is written.
- Brief the assistant as you would a new colleague, and let it ask you questions.
- Give it your existing standards documents instead of retyping them.
- Review a small, spread-out sample first.
- Save your prompts, with the model and settings, in your workspace.

## Part 5. What comes next

You now have a workspace, a profile, a reviewed sample, and a saved prompt. From here:

- To refine and measure, read [The improvement loop](the-improvement-loop.md). It explains how to turn
  your review into better instructions, how to measure the share of records that need no edit, and
  why a second sample that was kept aside is the real test.
- For day-to-day working habits, [Best practices](best-practices.md) collects what early testers
  learned about sessions, prompts, model choice, review, and audio, video, and PDF material.
- When you have results, [Share what you learn](sharing.md) shows where to post your prompt,
  model, settings, and results so other institutions can compare, and where to read theirs.
- To look things up, the [glossary](glossary.md) defines the terms, and the
  [reference index](reference.md) lists the design documents.
- If your team would like someone to work through this with them, [Get help](get-help.md) lists
  where to ask questions and how to reach Notch8 about onboarding and training. That help is
  optional.

This lesson has no screenshots yet. If you take some while following it, please contribute them.
The page footer has a link for suggesting an edit.
