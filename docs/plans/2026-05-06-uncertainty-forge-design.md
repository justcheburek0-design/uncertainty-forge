# Uncertainty Forge — design

## Daily project choice
Build a small, polished offline web app that helps a person make better decisions by separating:
- what they know,
- what they assume,
- what would change their mind,
- and the smallest honest next experiment.

The point is not to generate confident-sounding advice. The point is to make uncertainty visible enough to act responsibly.

## Target user
A solo builder who has an idea, project decision, or messy thought and needs to turn it into a grounded next action without outsourcing judgment.

## Core loop
1. Write a decision/question.
2. Add evidence, assumptions, risks, and possible tests.
3. Get a clarity score and next-action recommendation.
4. Export a short decision brief.

## Product principles
- Local-first: no server, no account, no analytics.
- Fast: usable in one browser tab, no build step needed.
- Honest: confidence rises from evidence and tests, not from polished wording.
- Beautiful enough to feel like a real product, small enough to finish today.

## V1 scope
- Single-page app.
- LocalStorage persistence.
- Decision model with evidence/assumptions/risks/tests.
- Scoring engine with deterministic recommendations.
- Markdown export.
- Node tests for core logic.

## Out of scope
- AI calls.
- Cloud sync.
- Multi-user collaboration.
- Heavy frameworks.
