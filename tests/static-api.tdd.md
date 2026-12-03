# Static skill API validation scope

Baseline: `39b57598cfcedad41c930fd7a8202ffd4171704d`.

The feature serves generated files through GitHub Pages. Search and arbitrary
composition run in the SDK/CLI; there is no query-processing server or skill
execution. Tests must not describe a query parameter on a static file as a
server-side search endpoint.

## Version consistency regression

Independent local HTTP probes found that a client could read an A-version
bundle or search index, then accept B-version skill details/resources after a
deployment. Checking a resource against newly fetched B details alone did not
bind it to the earlier A instructions.

Four regression cases failed before the client-wide pin was implemented:
bundle then resource, index then details, details then index, and concurrent
first responses from different versions. The static SDK suite then passed all
13 cases. The fix establishes a revision/source-commit pair only after complete
validation and checks it before any later cache write or result. A mismatch
requires a fresh client; it never silently changes the pin.

## End-to-end local evidence

- The real library generates 1,094 current skill entries, 195 resource JSON
  envelopes, four authored workflows and 6,108 external repository records.
- The index contains metadata/relationships, not bodies or base64 resources.
- The static HTTP fixture supports only published file paths. SDK search,
  details, bundles, composition and individual resources pass through actual
  HTTP reads. Commit-pinned raw requests are mapped to exact generated fixture
  bytes in offline tests, not sent to an external production service.
- The actual npm-packed client runs from an empty consumer directory. No skill
  installation, checkout or catalog file is written there. npx's separate
  client cache is expected and explicitly documented.
- Path/identity/hash/size checks, output ownership, removed-file cleanup,
  same-origin resource access and revision mismatch have negative tests.
- Linux's Arch staging test invokes both local and remote behavior through the
  packaged entry point. Windows skips that platform-specific check and may
  skip a file-symlink case when the host lacks that permission; the directory
  junction escape case is still exercised.

Browser QA additionally exercises the actual built page: selection, composition
handoffs, batch reading, inert resource text, clipboard output, ten-item limit,
cross-search/session navigation, bilingual docs and a 390-pixel viewport.
Online Pages/CORS and immutable GitHub source availability require separate
post-publication checks; local fixtures and CI alone do not prove them.

No candidate skill, helper script or paid API was executed by these checks.

## npm executable symlink regression

The first Linux PR checks passed 174/175 tests and exposed an empty CLI result
through the actual npm-installed executable. ESM resolved the file target while
`process.argv[1]` retained npm's symlink; comparing the two paths textually skipped
the entry point. Windows command shims did not expose that case before submission.

A directory-link invocation reproduced the same empty output locally before the
fix. Entry-point detection now compares real paths. The linked invocation and
packed-client integration pass locally; the Linux npm execution remains a
required check on the new PR head. The Arch source pin must include this fix.

## Cold GitHub metadata request

Public validation measured one successful gzip index request at 16.214 seconds,
while the published client's 15-second deadline aborted its first search. A
real local HTTP fixture delaying a valid metadata response for 16.1 seconds
reproduces that timeout. The default is now 30 seconds; explicit shorter limits
and cancellation still have their original negative tests. The 0.1.1 client
uses the revised default, and the original 0.1.0 download is retained byte for
byte with a recorded checksum. This is a bounded network allowance, not a
guarantee of GitHub or client-network availability.
