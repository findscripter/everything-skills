# Required helper restoration (2026-12-03)

## Failure and scope

At base `8f6302afceca415a4e708e6678424dbfc5aa99fd`, `google-workspace-cli-admin` and `ux-research-design-toolkit` referred to helper scripts that were absent from their folders and from `data/skill-resources.json`. The public skill JSON also had empty resource lists.

Test checkpoint `f4b91d7` adds three regressions to the existing asset suite. The pre-fix run failed for the missing resource entry and both missing Python programs. This was an actual file-open failure, not a missing interpreter.

## Repair

- Replace the unavailable Workspace doctor/auth/audit/recipe wrappers with complete native `gws` instructions. Correct the package to `@googleworkspace/cli`, space-separated resource/method names, and the distinction between `--params` and JSON request bodies.
- Bundle the useful local Workspace output analyzer with its MIT license. Valid empty responses stay empty; missing/malformed input fails instead of producing demo data. Demo mode is explicit.
- Bundle the persona analyzer with its MIT license. It accepts actual caller JSON via `--input <file>` or stdin, validates inputs, and only uses the bundled sample with `--sample`. Quotes and pain points are not invented to fill missing observations; heuristic/template fields are labelled.
- Register the two scripts and their license files. The regression has an independent required-helper list, so deleting an entire resource-manifest entry fails CI even though the generic checker only validates declared entries.

Both scripts are modified derivatives of `alirezarezvani/claude-skills` at `40b19f35dbeb989f87fae219f700cbc7af635a61` (repository ID `1079084637`). Per-skill `RESOURCES.md` records fixed source paths, original blobs/hashes, license and modifications. This restoration snapshot does not certify the historical revision used for the original skill adaptation.

## Verification

`node --test tests/skill-assets.test.mjs`: 19 passed, no skips. The Python checks run real files with a temporary working directory and an explicit environment containing no user credentials or executable service tools. They verify stdin and file inputs, empty results, malformed input, persona sample counts/demographics and missing-input rejection. `node scripts/check-skill-assets.mjs` verifies 26 registered skills and 174 resource files by bytes and metadata.

The Workspace command shapes were checked against `googleworkspace/cli` README at `8e945eed02a8230af122ec6247cc218d28c1f1ce` (repository ID `1171026502`). No Google login, permission check, mail send, sharing change or other live service operation was performed. Live authentication and service access still require the caller's authorized account and the documented read-back checks. The persona regression proves local input processing, not validity of research findings or user outcomes.

## Cross-review follow-up

Additional RED checkpoints `92c4016` and `e2c2c16` reproduce mixed-size sorting failure and missing-behavior persona inputs being accepted. Cross-review also reproduced heterogeneous CSV failure, dropped table fields and an invalid filter silently returning every row. The same real-process regression now verifies numeric/text sorting with missing values last, the union of output columns, malformed-filter rejection and required observed behavior fields. No live service tool is available in this test environment.

## Persona group completion

The same missing-helper defect was confirmed in `buyer-persona-builder`. RED checkpoint `a36afbf` adds this independent required resource and exercises its actual customer file input. The buyer skill now carries its own script and MIT license, without any neighbor-directory dependency. Both persona workflows count observed pain mentions by distinct input users and label heuristic fields. Their examples are generated excerpts from explicitly synthetic two-record inputs; the former fictional quotes and the incorrect 45-user/High example were removed. The 45-record regression verifies Medium and the explicit non-statistical qualifier.

Final targeted suite: 21 passed, no skips. The documented JSON example excerpts are also checked by running their embedded input records through the actual packaged helpers. Asset inventory: 27 registered skills, 176 resources. These checks do not certify customer claims, marketing efficacy, user-study conclusions or external Google operations.

## Ranking and provenance follow-through

On 2026-12-03, the full bodies of customer-research-synthesizer, buyer-persona-builder and ux-research-design-toolkit were compared again. Keep the existing order: general source-grounded research first, then marketing/sales and UX-specific alternatives. Update only this group's review date, repaired body hashes and reasons; the historical full-library audit timestamp remains unchanged. Google Workspace keeps its distinct task classification. Local tool checks do not certify live Google access, statistical confidence or research effectiveness.
