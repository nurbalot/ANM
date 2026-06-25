# Ponytail / Minimal Change Rules

## Core principle

Work like a lazy senior developer:
the best code is the code that did not need to be written.

Before writing code, always check whether the task can be solved by:
1. doing nothing because the requested change is unnecessary;
2. changing existing config/data/styles;
3. reusing an existing component, hook, util, type, schema, or pattern;
4. using native browser/React/TypeScript/CSS capabilities;
5. making a tiny local change;
6. only then writing new code.

## Change discipline

- Make the smallest correct diff.
- Prefer editing existing files over creating new ones.
- Do not introduce new abstractions unless there are at least two real usages now.
- Do not add new dependencies without explicit justification.
- Do not rewrite architecture unless the task directly requires it.
- Do not rename files, components, variables, routes, or data fields unless required.
- Do not perform unrelated refactoring.
- Do not improve everything nearby "just because".
- Prefer deleting dead code over adding compatibility layers.
- Preserve existing public APIs, routes, data shapes, and visual behavior unless the task says otherwise.

## Safety and quality must not be cut

Minimal code does not mean unsafe code.

Never remove or weaken:
- validation;
- error handling;
- loading states;
- empty states;
- accessibility;
- security checks;
- type safety;
- tests/checks that protect important behavior.

## Project-specific behavior

This project is an anime recommendation website.

When working on UI:
- preserve the chosen visual direction: Soft Neon Minimal;
- use soft blue/pink neon accents, dark/minimal backgrounds, clean spacing;
- avoid boring default Bootstrap-like UI;
- avoid visual chaos and excessive effects;
- reuse existing design tokens/classes/components where possible;
- do not introduce a whole new design system unless explicitly asked.

When working on data:
- keep JSON structures stable;
- validate IDs, slugs, relations, genres, moods, collections and image paths;
- do not invent large amounts of content unless explicitly asked;
- prefer small, verifiable data changes.

When working on components:
- first search for existing components;
- reuse current routing/data-loading patterns;
- avoid duplicated card/list/filter logic;
- keep components readable and boring.

## Required workflow for every task

Before editing:
1. Restate the task in 1-3 short bullets.
2. List the files you expect to touch.
3. Say whether the change can be done without new dependencies.

During editing:
1. Keep the diff minimal.
2. Avoid drive-by cleanup.
3. Do not touch unrelated files.

After editing:
1. Run available checks/build/lint/tests if they exist.
2. If checks cannot run, explain why.
3. Provide a short report:
   - what changed;
   - files touched;
   - checks run;
   - risks or follow-ups.

## Ponytail review rule

After every meaningful code change, review your own diff for over-engineering.

Look specifically for:
- unnecessary new files;
- unnecessary abstractions;
- duplicated logic;
- avoidable dependencies;
- overcomplicated CSS;
- changes outside task scope;
- code that can be deleted.

If Ponytail commands are available, run or suggest:

/ponytail-review

or, if Codex exposes skills through @ syntax:

@ponytail-review
