# Best practices

These are working habits, drawn from early pilot use of OpenLight by metadata librarians and from
the people who supported them. They are offered as practices to try and adapt. The rules that
never bend are a separate, shorter list: the eight hard rules in the toolkit's
[operating instructions](../CLAUDE.md).

The practices are written to apply whichever model and harness you use. Where an example names a
specific product, it is there because that is what was tested, and an equivalent exists in most
tools. If your experience differs, or you have a practice that belongs here, the page footer has a
link for suggesting an edit, and [Share what you learn](sharing.md) explains how to post results.

## Keep your expertise where it counts

### Let the tool do the legwork, and spend your time on review

The assistant is good at the repetitive parts: reading file names, looking up headings, filling
rows, reformatting a spreadsheet. Hand those over freely. Your training is in judging whether a
description is accurate, appropriate, and useful to a researcher, and that is where your hours
should go. One way to hold the relationship in mind is that you manage the work and the assistant
carries it out, with every result coming back to you for a decision.

### Human review stays critical

The first pilot's own summary is worth repeating: the approach shows promise, and human review
remains critical. Title, summary, and subject values in particular needed a person's attention
throughout. Plan your time on that basis. A draft changes where a cataloguer starts, and the
cataloguer still decides.

### Expect review to run in both directions

When you give feedback, a careful model reads it against the works and will sometimes question
you. In the pilot, the assistant pointed out that a reviewer's note about which photographs showed
a named person did not match some of the images, noticed a second person in a photograph the
reviewer had described as showing one, and asked whether an item number in the feedback was a
typo. Treat this as a second reader. You remain the one who decides, and a question from the
assistant is a prompt to look again.

## Sessions and context

### Keep one topic to a session

Every session has a limit on how much it can hold in view at once, called its context window.
When a long session fills up, the harness summarizes the earlier conversation to make room, and
detail is lost in the summary. A session that has covered three collections and a dozen side
questions will start to blur them.

Start a new session when the topic changes: a different collection, a different type of material,
or a different task such as moving from review to export. Finish what you are in the middle of
first. If you are on the third review round of a sample, complete it in the session that has the
history, then close it.

You can keep several sessions open at once, each on its own piece of work.

### Close a session by saving what it learned

Before you leave a long session, ask it what should outlast the conversation:

```
I'm going to start a new session to work on a different type of material.
Is there anything from this session that should be written into our workspace
so that a new session will know it? List what you would add and where, and
wait for me to review the list before you change any files.
```

Review the list, then tell it to make the changes you agree with. Decisions belong in files in
your workspace, such as your house-style notes and your application profile. A decision that lives
only in a chat is gone when the chat is.

### Keep a starter note for each collection

For any collection you return to, keep a short note in your workspace that brings a new session up
to speed: what the collection is, where its works and profile live, which decisions are settled,
and what you are doing next. Ask the assistant to draft it and keep it current. Opening each
session with the same note also gives you a fair comparison when you try a different model or a
different approach on the same material.

## Prompts

### Save your prompts, with the settings

Record the prompts you use, in order, with the date, the model, the effort setting, and the
harness version. A dated Markdown file in a `prompt-log/` folder in your workspace is enough. Ask
the assistant to write it at the end of each session.

The first pilot showed why. Two colleagues began from
unsaved, improvised prompts and had noticeably different first experiences, which made their
results hard to compare. Saved prompts make a run repeatable by a colleague, comparable across
models, and shareable with other institutions.

### Plan before you run

For anything new, ask for a plan first and read it. Most harnesses have a planning mode in which
the assistant can read and ask questions and cannot change files. Use it when you start on a new
collection or a new type of material:

```
Let's plan how to use OpenLight on a new set of material. It is different from
the photograph collection we tested before: mostly recorded lectures, with
transcripts already made for some of them. The files are in [folder].

Look at what is there first. How many files, how large, what formats? Then let's
work out a plan together that helps me find out where this approach will be
accurate for this material and where it will not.
```

### Let it ask you questions

Invite questions in your opening prompt, and answer them. A question such as "does each image get
its own record, or is this a single record for the set?" is far cheaper to answer at the start
than to discover in the output.

### Ask the assistant how to work with it better

One of the most useful prompts is a question about the process itself:

```
Looking at how this session went, what could I have told you at the start that
would have saved us time? What should I put in my starter note for next time?
```

The answers improve your prompts, and they are a practical way to learn how these tools behave.

### Say how far a decision reaches

When you correct something, say whether the correction applies to this record, this folder, this
project, or everything you do. "Use Getty AAT for Genre in this project" and "change this one
term" are different instructions, and the assistant will sometimes offer to apply a decision more
widely than you meant. In the pilot, a reviewer declined one such offer because the decision
belonged to a single project.

When a decision is meant to stand, say so, and ask where it was recorded:

```
Make this a standing rule for this project: Subject uses LCSH for topics and
LCNAF for names, and no Getty terms. Tell me which files you updated.
```

## Choosing a model and an effort level

### Match the model to how open the question is

Models come in tiers. The most capable ones cost more per use and are better at open-ended work.
Smaller ones cost less and do well at defined, repetitive tasks. A workable rule:

| The work | What it needs | A reasonable choice |
|---|---|---|
| Setting up a new collection, planning, deciding what to change after a review | Judgment under ambiguity | The most capable model available to you |
| Drafting records once the profile and instructions are settled | Following a defined procedure many times | A mid-tier or smaller model |
| Material that cannot leave your institution | Staying on your own hardware | A local open-weight model |

Ask yourself how hard the thinking is. If the process is settled and the task is to run it, a
smaller model is often enough, and the loop's per-field pass rates will show you whether it is.
[Models and cost](models-and-cost.md) explains the roles in more detail.

### Use the effort setting deliberately

Many models let you choose how much reasoning they apply before answering. Medium suits routine
work. Raise it for planning and for reflecting on a review round. The highest settings take longer
and use more of your plan, so reserve them for the questions that warrant it.

### Expect models to behave differently

Models differ in working style as well as capability. In early use, one model tended to work
independently and return a nearly finished result, and another checked in with questions as it
went. Neither is wrong. Choose the style that suits the task, and tell the model which you want:
"ask me before each decision" or "carry on and list your assumptions at the end."

### Record what you used

The model, its version, the effort setting, and the harness all affect the result. OpenLight
writes the model and prompt version into every record's provenance. Put the same details at the
top of your prompt log and in anything you share.

## Reviewing drafts

### Prefer accurate to specific

Models tend toward specific description even when the evidence supports only a general one. A
pilot reviewer found buildings in a landscape photograph described as "farm buildings" across the
title, summary, and subject fields. They may have been farm buildings, and the photograph did not
show enough to say, so the reviewer changed each value to "buildings." Most summaries in that
first sample needed a guess removed.

If you see this pattern, tell the assistant your preference and make it a standing rule: describe
only what is visibly or documentably there, prefer the general term when the specific one is
uncertain, and keep summaries short.

### Know where your own review reaches its limit

A model will use specialist vocabulary with confidence. In a collection of field photographs from
a scientist's papers, the drafts used specialist scientific terms that the reviewing librarian
could not verify from their own expertise. When that happens, you have three honest options: ask a subject
specialist, instruct the assistant to use only terms a generalist cataloguer can confirm from the
image, or flag those values in the record as unverified. Accepting a term because it sounds
authoritative is the option to avoid.

### Read confidence as evidence

OpenLight asks the model to mark each value high, medium, or low confidence and to state its
basis. Pilot reviewers found that the mark mostly tracked how much evidence the model had, such as
embedded file metadata, and was a weaker guide to whether the value suited the record. Local
practice overrode a confident value more than once.

Use the marks to decide what to look at first. Read the stated basis, which is often more useful
than the level. If the assistant summarizes its confidence in general terms, ask it to be exact:
confident about which fields, on what evidence?

### Define what "accepted" means for prose fields

A subject heading is either the right heading or it is not. A summary is harder to score. Decide
in advance what counts as acceptable for free-text fields, for example that a summary which is
accurate and needs no factual correction passes even if you would have worded it differently, and
record that definition in your workspace. Without one, pass rates for prose fields shift with the
reviewer's mood.

### Check how internal fields map to yours

OpenLight's record has its own field names, and your export maps them onto your schema. Look at
that mapping early. In the pilot, the draft's "depicted entities" field used one vocabulary, and
the institution's export sent that field to Subject, where local policy allows a different one.
The fix was a standing rule, and it took a careful reader to find the cause.

### Verify headings and identifiers

OpenLight checks proposed headings against the authority files in a separate lookup step, and the
review spreadsheet should show the identifier or URI for each controlled term. Spot-check them. The
lookup can catch details a quick search misses. In one case the assistant noted that "Boats"
exists in LCSH only as a subdivision and proposed the established heading "Boats and boating." It
can also be wrong, so a sample of identifiers opened in the authority file itself is time well
spent.

Decide early what a verdict means when a draft value has no matching controlled term. Reviewers in
the pilot were unsure whether "reject" was the right answer in that case. Ask the assistant what
each verdict will do to the record, and write your convention down.

### Make bulk changes by prompt, and keep backups

Changes you might otherwise make in OpenRefine can be made by asking: switch every Genre term from
one vocabulary to another, or replace one term with another across the sample. The assistant
updates the affected rows and should tell you what it changed and what it left alone.

Ask it to save a dated copy of the review spreadsheet before each bulk change, so that you can go
back. Ask it also to keep a running file of your decisions. The assistant did both in the pilot,
and both proved useful.

## Use the evidence your files already carry

File names and embedded metadata often hold reliable facts: a box and folder number in the file
name, a date or place keyword written into the file by your digitization staff. The assistant can
read these and should confirm with you before relying on them. In the pilot, embedded keywords
supplied the date, the box and folder for the Source field, and a place name that led to the
established LCSH heading, each used after the reviewer agreed.

Tell the assistant which parts of a file name mean what, and which embedded fields your
digitization workflow fills in. If a name was embedded in the files where a known person appears,
give the assistant the authorized form of the name once and have it apply that form wherever the
embedded value occurs.

## Beyond still images

### Audio and video

Description of a recording usually starts from a transcript. If you have transcripts, give them to
the assistant as text or Markdown files alongside the media. If you do not, transcription is a
separate step that comes first, and it can run on your own computer with open-source speech
recognition such as Whisper, or through a transcription service your institution provides.
OpenLight's pre-processing step covers this.

Before you transcribe a large collection, ask whether the picture matters. For a recorded lecture,
the words may carry nearly everything a record needs. For a performance or a demonstration, they
may not. Have the assistant look at a few items and report what the video shows that the
transcript does not.

Then think about review. Checking a draft record for an hour-long recording can take as long as
describing it. Try a handful, time yourself, and decide whether the draft is saving effort for
this material.

### PDFs and text

Give the assistant the PDF itself. Current general-purpose models read born-digital PDFs and
digitized ones, so you generally do not need to transcribe text documents first. Check a few
pages of a difficult scan against the original before you rely on it.

### Languages

General-purpose models handle widely used languages well, including in transcription and
translation. For historical scripts, ancient languages, and other specialist cases, a model's
training may be thin, and a purpose-built model may do better. Test on a few items you can check
yourself or with a colleague who reads the language.

## Choose a fair test

A model may have seen a public collection during its training. If your test collection already has
detailed public descriptions, a good draft might reflect recall more than description. The first
pilot chose a collection that was public and whose existing records were minimal, with titles
such as a place name and an image number and few subject terms, so the drafts had to come from
the images themselves. Look for the same property in your own first test, or use material that
has never been online.

## When the tool asks for permission

A harness will sometimes stop and ask before it does something: run a script, install a helper,
or reach a website. Read the request. A lookup against a public vocabulary service such as Getty's
or the Library of Congress's is expected, since that is how headings are confirmed. Anything you
do not understand is a fair thing to ask about: "what does this do, and what does it send?"

Some harnesses can also run commands inside a restricted area called a sandbox, which limits which
files and websites a command can reach. A pilot reviewer saw a message that the sandbox was
blocking a connection to a vocabulary site and that the assistant would run the lookup outside it.
That message is a request for a wider permission for one command. It is reasonable to approve for
a read-only lookup on a public authority site, and reasonable to decline until you understand it.
If you are unsure what your institution allows, ask your IT group before approving.

## Measure whether it helps

The loop's central number is the share of records that need no edit after review, set against a
threshold your institution chooses. That number is necessary, and early use suggests it is not the
whole picture. The pilot's workflow was fluid, moving between spreadsheet review and follow-up
prompts, and that made effort hard to count. Questions the project has not yet settled:

- How many rounds of prompting does it take to reach an acceptable set of records?
- How many values survive review unedited, by field?
- How long does review take per record, compared with describing from a blank record?
- Does the work show up where it matters: more works published, and more use of them?

If your institution has a way of measuring any of these, please share it. A common set of measures
would let institutions compare results across models and harnesses.

## An honest note about the models

General-purpose AI models were built by training on very large bodies of text and images,
including published books. How that material was gathered, and whether authors and publishers
agreed to it, is contested, and many librarians are uneasy about it for good reason.

OpenLight leaves that question open and does not ask you to set it aside. It keeps the choices
in your hands: which model to use, including open-weight models you run yourself;
which collections to use it on; and a disclosure note on every record that says a model assisted
and a person reviewed. Knowing how these tools work is part of deciding well whether and how to
use them, which is the reason the project treats AI literacy as a goal in its own right.

## Bring what you learn back

As you work, ask the assistant to keep a list of anything that might help other institutions:

```
As we go, keep a running list of anything we change that would help a library
describing completely different material. Keep it separate from decisions that
are specific to our collection.
```

Most of what you tune will be local, and it stays in your workspace. The general improvements are
worth sending back. If you have a fork of the repository, you can ask the assistant to prepare the
contribution:

```
Create a branch with the changes from our testing that would help any
institution, leaving out anything specific to our collection, and open a pull
request for the maintainers to review.
```

[Contributing](../CONTRIBUTING.md) explains the test for what is general and what is local.
Observations, prompts, and results are contributions too, and they do not need a pull request.
[Share what you learn](sharing.md) shows where they go.
