# Helper data semantics regressions (2026-12-04)

Baseline: `0627c5090ec6d36f91fd4327702fcef27431b96f`.

## Paginated Workspace NDJSON

RED checkpoint `51854a6` supplies two real JSON pages containing three file records. The old CLI reports two records and projects null IDs/names from the page wrappers. The repair unwraps each document before processing and rejects the whole input for a malformed/error page instead of returning partial data. The same CLI regression covers stdin, files, ordinary records, mixed record/page streams, empty pages and invalid collection shapes.

## Grouped CSV

RED checkpoint `b14d82c` groups department names containing commas, quotes, LF and CRLF. The old branch manually joins values, breaking CSV structure; Windows also adds an extra carriage return inside a supplied CRLF. The repair uses `csv.writer` and disables CSV newline translation. Expected serialized output includes escaped headers, quoted multiline fields and an empty grouping result.

## Persona interaction style

RED checkpoint `8dfdbdc` supplies eleven distinct observed features. The old scripts always report `Focused` because they examine a preference list already truncated to five entries. Both independently packaged programs now classify using the full distinct-feature counter and retain only five preferences for display. Regressions cover ten, eleven and twelve distinct features and fifteen observations containing only five distinct features.

Verification runs the actual Python CLIs in temporary directories with an explicit environment containing no user credentials or executable service tools. It does not access Google/cloud services or establish statistical validity of the persona heuristics. The original source/license evidence is preserved; only distributed script hashes are refreshed.

## Nested record follow-up

Cross-review found that treating every `items`/`groups` field as a page could discard ordinary parent record fields. RED checkpoint `ce45940` covers that regression through the real CLI. Unwrapping now requires an explicit page shape: collection fields plus controlled response metadata, with known page kinds checked where present. Other payload fields and unknown kinds remain ordinary records. Tests include ID and non-ID records, multiple nested collections, JSON object/array/NDJSON forms, Drive/Calendar/Gmail pages, mismatched kind/collection rejection, and mixed streams. This is bounded response-shape recognition, not a claim that every service-specific JSON structure is automatically understood.

RED checkpoint `bda329c` additionally catches recognized page kinds falling through as records when their collection is absent or an error is present. Known page kinds are now validated before ordinary-record detection. Missing/invalid collections, page errors and unsupported payload fields reject the entire stream; only explicit empty collections count as zero. Mixed valid/error streams produce no partial stdout.
