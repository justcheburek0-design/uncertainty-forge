# Uncertainty Forge

A tiny local-first web app for turning messy uncertainty into an honest next action.

It does **not** pretend to be an oracle. It asks for the pieces that make a decision real:

- evidence — what you actually know,
- assumptions — what you are treating as true,
- risks — what can break or waste time,
- tests — what can teach you something cheaply.

Then it calculates a deterministic clarity score and recommends the next move.

## Why this project

Most decision tools reward confident wording. This one rewards grounded thinking. If confidence is high but evidence is weak, the app calls that out. If assumptions outrun proof, it tells you to test the biggest assumption instead of polishing the plan.

## Run

No build step. Open `index.html` in a browser.

For a local static server:

```bash
python3 -m http.server 8080
```

Then open <http://localhost:8080> from this folder.

## Test

```bash
npm test
npm run smoke
# or
npm run check
```

## Features

- Offline single-page app.
- LocalStorage autosave.
- Sample decision.
- Clarity score, grade, pressure, missing pieces.
- Copy/download markdown decision brief.
- Tested scoring/export engine using Node's built-in test runner.

## Scoring model

The score intentionally stays simple and inspectable:

- evidence adds up to 42 points,
- small tests add up to 32 points,
- risk awareness adds up to 14 points,
- useful context adds up to 12 points,
- unresolved assumptions subtract up to 32 points,
- overconfidence without evidence subtracts points.

The output is a nudge, not a verdict. The user still owns the judgment.

## Daily project status

Built on 2026-05-06 as a complete daily project: design doc, implementation plan, app, tests, and README.
