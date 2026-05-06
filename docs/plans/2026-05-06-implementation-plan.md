# Implementation plan

## Task 1 — Core engine
- Define default decision state.
- Implement scoring from evidence, assumptions, risks, tests, and confidence.
- Implement recommendation rules.
- Implement markdown export.
- Verify with `node --test`.

## Task 2 — UI shell
- Build semantic HTML layout.
- Add polished responsive CSS.
- Add form sections for decision fields.

## Task 3 — App wiring
- Connect UI to core state.
- Persist to LocalStorage.
- Add sample, reset, export actions.

## Task 4 — Verification
- Run automated tests.
- Run a smoke check that all referenced assets exist.
- Document usage in README.
