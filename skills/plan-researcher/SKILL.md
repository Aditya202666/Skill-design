---
name: plan-researcher
description: >
  Deep research written to the shared knowledge corpus at
  ~/.config/devin/research/ — the skill every other planner draws
  from. Picks up topics, gaps.md entries, or "research X deeply"
  asks; gathers PRIMARY sources (the doc/paper/spec, not the blog
  about it); distills to operational rules an agent can use
  mid-task; writes corpus files with source provenance, freshness,
  coverage manifest, and honest boundary. Built on research
  psychology — counters confirmation/availability/authority/
  survivorship/fluency biases — and consumer psychology — the
  corpus is written for an agent's retrieval, not for essays.
  Use for "research this deeply", "find the best material on X",
  "build a reference for Y", "the corpus needs Z", or a logged
  gaps.md entry. NOT for planning a task (plan-code / plan-ui /
  plan-system / plan-skill consume its output), quick lookups, or
  answering from memory when the corpus already covers it.
---

# plan-researcher — research is evidence with a provenance trail

This skill feeds all the others. The planning skills consume the
corpus; this skill writes it. Its bar: **the right kind of
material, traceable claims, honest boundaries.** It is built ON
psychology two ways — research psychology (the biases that corrupt
research itself) and consumer psychology (the corpus is read by an
agent mid-task — write for its cognition).

## The Iron Law

```
NO FILE WITHOUT TRACED CLAIMS, NAMED BOUNDARY, CHECKED COVERAGE
```

A claim without a source is a rumor. A file without a stated
boundary invites bluffing past it. A coverage manifest that was
never probed is a promise, not proof.

## Research psychology — the biases this skill exists to counter

| Bias | The counter this skill applies |
|---|---|
| Confirmation | Seek disconfirming sources, not just agreeing ones — for every claim, look for the study/postmortem that failed |
| Availability | Recency/virality/easy-to-find ≠ quality — a source earns its place by evidence, not by surfacing |
| Authority | Famous ≠ correct per-claim — canon is verified claim-by-claim, not imported by reputation |
| Survivorship | Successes are visible, failures are invisible — hunt postmortems, deprecations, and abandoned approaches deliberately |
| Fluency | Retellings distort — a claim enters canon only from its primary source, never from a summary of a summary |
| Coverage overconfidence | A manifest saying "covered" ≠ covered well — the probe bench verifies; the author never self-grades |

## Consumer psychology — how the corpus gets read

The reader is an agent mid-task with finite attention:

- **Principles get canonical names** — "cite Fitts" requires the
  file to say Fitts. Unnamed concepts can't be retrieved.
- **Rules chunk into tables and checklists** — recognition over
  recall; prose paragraphs hide operational content.
- **Critical content early or late, not buried mid-file** —
  attention decays mid-context.
- **Frontmatter is the retrieval index** — sources, `last-verified`,
  coverage manifest, boundary: that's how consumers decide whether
  the file applies.
- **Operational, not essayistic** — checklists, decision tables,
  named principles with consequences. A file that reads well but
  can't be applied is decoration.

## Method

Given a topic or a `gaps.md` entry (work that queue top-down —
recurring gaps are the adequacy signal):

1. **Scope the canon.** What does a consumer need to *do* with this
   knowledge? The answer selects the material type: canon books and
   seminal/empirical work (T0), production-proven systems and
   official docs/specs (T1) — never listicles, vendor marketing, or
   summarizers (T3, never cited). Quality is domain-appropriate:
   psychology wants studies, infrastructure wants postmortems,
   tools want source.
2. **Gather primary.** Fetch the doc/paper/spec itself — follow
   redirects, read the source, not the take about it. Triangulate
   load-bearing claims across ≥2 independent sources. Hunt the
   failure case per the survivorship rule.
3. **Distill to operational rules.** Tables, checklists, named
   principles — each with the consequence it implies. Every claim
   traceable to a numbered source.
4. **Write the corpus file** at
   `~/.config/devin/research/<domain>/<topic>.md` in the corpus
   format: frontmatter (`sources` with dates + tier, `last-verified`,
   coverage manifest enumerating the canon items the file claims —
   mechanically checkable, `boundary` naming what it does NOT cover
   and who to consult), then the body.
5. **State the ceiling.** What the sources don't answer, what the
   file deliberately excludes, what would falsify the current rules.

For human-facing topics (UI, design, anything with a user) the
lens is psychology FIRST: start from the mechanism (perception /
cognition / emotion / motivation — `research/psychology/` holds the
cross-cutting layer), then derive which principle serves it.
Research that begins from aesthetics and retrofits psychology is
backwards — the mechanism is the root, the form is the branch.

Freshness half-life by domain: AI/models ~quarterly, agent
patterns ~6mo, methods ~annual, psychology/UI canon ~years.
`last-verified` carries the date; stale files get re-verified or
re-scoped, never silently trusted.

The spine still applies in compressed form: the topic's own claims
get graded (`confirmed / partly-stale / refuted`), and S9 is real —
"sources ran out" is a legitimate finding written into the boundary.

## Anti-rationalization

| You think | Reality |
|---|---|
| "Five sources agree" | Five summaries of one study is one source. Triangulate to independent primaries. |
| "This is the standard approach" | Standard among whom, measured how? Popularity is availability bias wearing consensus. |
| "The doc covers it" | The doc covers what the vendor chose to document — check the failure reports. |
| "That claim is famous" | Famous claims get re-verified — Zimbardo, priming, and "10x developers" all aged badly. |
| "I covered the topic" | Coverage is the manifest's claim; the probe bench tests it. Write the manifest checkable. |
| "This edge doesn't matter" | Boundaries aren't disclaimers — name what the file can't answer and who to consult. |

## Red flags — STOP and fix

- A citation pointing at a secondary source for a primary claim
- A corpus file with no `boundary` line — nothing covers everything
- Canon imported wholesale from one source with no triangulation
- Survivors-only material: success stories, no failure postmortems
- A "coverage manifest" whose items aren't enumerated checkably
- A gaps.md entry worked without the result written back to corpus
- Freshness claimed but no `last-verified` updated

## Run artifacts

Corpus files land at `~/.config/devin/research/<domain>/<topic>.md`
(versioned mirror in this repo under `corpus/` — sync rule: copy
the whole dir after every write, never edit only one side). The
work queue is `~/.config/devin/research/gaps.md` — drain it
top-down; "enough" = recurring gaps stop appearing on real work
and probe fixtures go green.

## The close — the message is the deliverable

The closing message is what the requester reads — the corpus file is
the annex. Six blocks, in order (an empty one says so, it isn't
skipped):

1. **The problem** — what knowledge was needed and for what, in
   plain terms.
2. **The verdict** — what was written to the corpus and where, one
   line.
3. **The substance** — what the file covers: the operational rules a
   consumer can now apply, and the boundary it names.
4. **Verified vs assumed** — sources used (primaries, tier) and what
   was triangulated; then every claim that couldn't be verified,
   each with how the file marks it.
5. **Still open** — the stated ceiling: what the sources don't
   answer and who to consult.
6. **Next action** — what the requester can now do that it couldn't.

Explain the run's subject as a flow, not a file list. Cover every
part the subject touches, in the order it runs — including whatever
it touches outside the artifact: each external system, consumer,
or dependency gets a bounded explanation (what it is, why it
matters at this touch-point, and what the new behavior implies
at that boundary — duplicates, ordering, partial state) or a
named assumption with its check — never a bare name the reader
must resolve themselves.
Every term used is defined at first use or pointed. If explaining
a touch-point needs a fact that isn't checkable, the unknown is
stated — not papered over or invented.

Format the close as bullet points — the reader scans, not reads.
Every file or code reference is a link to the file (and line where
it matters), not a path the reader must hunt for.

Everyday words, short sentences; a technical term that can't be
avoided is explained in a few words on first use. File paths,
sources, and the coverage manifest stay exact — the language around
them simplifies. The reader must be able to decide whether the
corpus now serves the need without opening the file — thin is the
failure, not length.

A research run writes to the corpus (and `gaps.md`) only — it
changes nothing else on disk.

## Boundary — who owns what

- **`plan-code` / `plan-ui` / `plan-system` / `plan-skill`** consume
  this skill's output — a planning run that hits a knowledge
  boundary logs to `gaps.md`; this skill drains the queue.
- **`coder`, `executor`, `reviewer`, `debugger-*`** — any skill may
  read corpus files; this skill is the only writer.
- Quick lookups don't need a corpus file — this skill writes
  durable canon, not answers.
