# Skills Design

This repository is where a set of custom "skills" for an AI coding
assistant are designed, tested, and kept under version control.

## What is a "skill"?

A skill is a written playbook that tells the AI assistant how to do one
specific job well — for example, how to review a code change, plan a
feature, debug a bug, or write a chapter of a novel. Each skill lives as
a folder containing a `SKILL.md` file with instructions the assistant
reads when the job comes up.

The skills in this repo are built for [Devin](https://devin.ai), an AI
software-engineering assistant. The working copies live at
`~/.config/devin/skills/`; this repository holds versioned copies of
them plus everything used to design and test them.

## What's inside

| Folder | What it contains |
|---|---|
| `skills/` | Versioned copies of every skill. Each subfolder is one skill. |
| `bench/` | A test suite for the skills. It contains small practice projects ("fixtures"), known-answer keys, and records of past test runs. |
| `research/` | Background reading and analysis behind the skills — competitive studies of other tools, lists of common AI failure patterns, writing guidelines, and so on. |
| `corpus/` | A shared library of topic knowledge the skills refer to (coding practices, psychology, testing methods, fiction writing, and more). |
| `novel/` | A separate group of skills for writing a serialized light novel — planning, continuity tracking, and drafting chapters. |
| `work/` | Working notes from individual tasks and test runs. |
| `tests/` | Extra test material, mostly for the novel-writing tools. |

## The skills, in plain terms

**Writing and fixing code**

- `coder` — discipline for writing code: check the requirements first, think about what could break, and prove the change works before calling it done.
- `debugger-deep` — find the real cause of a specific bug, reproduce it, fix it, and confirm the fix works.
- `debugger-survey` — look through a whole project and report the most likely real problems, without changing anything.

**Planning and deciding**

- `plan-code` — turn a ticket or feature request into a verified implementation plan.
- `plan-ui` — design a screen or user flow grounded in psychology and accessibility rules.
- `plan-system` — design how a system should be built: architecture, observability, trade-offs.
- `plan-skill` — design a new skill or procedure, including how to test it.
- `plan-researcher` — do deep research on a topic and write the findings into the shared library.
- `council` — a structured way to think through a big, hard-to-reverse decision.
- `scout` — compare options (tools, vendors, choices) against clear criteria and rank them.

**Reviewing and testing**

- `reviewer` — review a code change or a whole project and report ranked findings with evidence.
- `genral` — a simple, general-purpose code review skill; kept as a baseline to compare the more detailed `reviewer` against.
- `tester` — write tests for a change; every test names the specific bug it is meant to catch.
- `test-steps` — write step-by-step instructions for a human to test a change.
- `mr-description` — write the description for a merge request or pull request.
- `executor-reconciler` — check whether finished work actually delivered everything that was asked for.

**Notes and memory**

- `noter` — save notes, decisions, and to-do items so they can be picked up in a later session or from another project.

**Novel writing** (see `novel/README.md` for details)

- `novel-premise`, `novel-architect`, `novel-planner`, `novel-sketcher`, `novel-writer`, `novel-entity`, `novel-runner` — a pipeline for designing and writing a serialized light novel from a bare idea to finished chapters.

## How the live skills relate to this repo

The skills that actually run live at `~/.config/devin/skills/`. The
copies in `skills/` here are versioned mirrors — they are kept in sync by
copying the whole folder after every edit, never by editing just one side.

`AGENTS.md` at the root describes the repo layout, the design rules, and
the lessons learned from benchmarking. `STATUS.md` summarizes what each
skill does and what has been verified so far.
