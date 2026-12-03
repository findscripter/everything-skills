# Composition retrieval batches

Baseline: `8f6302afceca415a4e708e6678424dbfc5aa99fd`.

- RED: the HTTP/CLI regression in `remote-cli.test.mjs` executes the follow-up printed for a 12-skill plan. The old command exits 1 with `bundle needs 1–10 distinct skill IDs`.
- RED: the online-control regression in `site.test.mjs` rejects the same-size plan with `selection` before it can expose a reading action.
- GREEN: the CLI emits 10+2 retrieval commands, both execute against real static HTTP responses, and their returned bodies cover every main/prerequisite/companion ID. The SDK keeps complete `bundle_ids` and exposes `bundle_batches`.
- Boundaries: a direct 12-ID bundle still fails; cancellation and a changed snapshot between batches still reject. The default composition remains one readable batch.
- Current-library check: generated development static files for `docs-architect --limit 50` return 12 bodies in 10+2 batches through both CLI and SDK; each body matches the source bytes and SHA-256.
- Browser check: a local HTTP fixture with 11 required skills exposes two batch buttons. Reading the first ten, returning to the plan and reading the remaining two succeeds, with no console errors.

The browser fixture and HTTP checks do not execute skill helpers. They verify retrieval, completeness and the unchanged per-request bound. Separate CLI calls expose separate `meta` values; consumers must compare revisions before combining them. A single SDK client pins the revision across all batches.

## Resource navigation follow-up

A controls regression executes the actual submit/click handlers against deterministic JSON responses: compose a 12-skill plan, read batch one, open its resource, return to its skill, then return to the plan and read batch two. Before the follow-up fix, the parent composition route disappeared after the resource read. Propagating the existing `returnTo` context through both transitions restores the route without changing retrieval or selection limits.
