# Explicit local-resource coverage (2026-12-04)

Baseline: `0627c5090ec6d36f91fd4327702fcef27431b96f`.

## Failure and coverage

The asset checker validated only entries already in `data/skill-resources.json`.
Deleting an entire entry could therefore hide a required helper. A full review of
the seven skills with explicit skill-relative `scripts/...` tool declarations
confirmed eight missing programs in UI design tokens, MDR evidence preparation,
Azure architecture and GCP architecture. The three previously repaired skills
remained complete. The separate 96 prose-only script candidates were not fully
reviewed and are not represented as resolved by this change. A later,
separate review completes that frozen set; see
[`data/skill-prose-resources-2026-12-04.audit.md`](../data/skill-prose-resources-2026-12-04.audit.md).

The test checkpoints record failing coverage checks and the real Python
file-open failure of the missing token generator. The repaired checks inspect
controlled source frontmatter, not the generated index or a fixed skill list.
Flow/block arrays, supported quoted escapes, exact path case, labelled paths and
comments are handled without an executable YAML parser. Full YAML validity
remains the responsibility of distribution validation. Archived sources and
nested checkouts do not become active resource dependencies.

## Resolutions

- UI: bundle a shortened MIT derivative of the fixed upstream token generator,
  with source and license notices. JSON, CSS, SCSS and summary exports use real
  caller inputs. Invalid input fails; primary 500 retains the brand color;
  reported contrast covers only named solid-color pairs. The absent SCSS method
  and mismatched positional arguments of the old workflow are no longer used.
- Azure/GCP: replace absent wrappers with complete requirement, architecture,
  IaC, native validation, cost-evidence and post-deployment acceptance steps.
  Do not invent prices, savings, permissions or production-ready templates.
- MDR: replace the absent gap tool and oversimplified regulatory conclusions
  with controlled-source requirements, evidence references, an executable inline
  CSV organizer and qualified human review. The program does not classify devices
  or certify conformity. The official MDCG guidance directory was read; the
  EUR-Lex endpoint did not expose the full legal text to this session, so no
  classification, deadline or applicability claim is attributed to that text.

## Verification

The new source-coverage and local-workflow suite passes. It runs the UI script
from an isolated single-skill copy with no account credentials/service tools,
checks three styles and four exports, and rejects invalid arguments. It extracts
the complete MDR code and sample input from the actual SKILL.md, runs it in a
temporary environment and verifies review/missing-evidence states and duplicate
ID rejection. These are document-organizing results, not regulatory acceptance.

A separate actual static build → local HTTP → SDK resource retrieval check uses
the four repaired skill bodies. The retrieved UI script, notices and instruction
file form an independent consumer directory; the script then runs and returns
the supplied brand color. This fixture verifies distribution of the selected
files, not a deployment of the full public site.

Asset validation reports 31 registered skills and 178 resource files; the original
27 resource entries are unchanged. Standard YAML/visibility/marketplace checks
pass for the full source inventory. The parent release must refresh only the
changed skill hashes/recommendations and regenerate indexes before publishing.
No Azure/GCP authentication, provider initialization, cloud validation/deployment,
medical judgment or regulatory submission was performed. Those environment- and
authority-dependent acceptance steps remain explicit in the skill instructions.

## Declaration and CSV cross-review

Additional RED coverage reproduces quoted `tools` keys hiding a required file,
unsupported YAML alias/merge and multiline forms being ignored, and Windows
stdout changing a CRLF embedded in an evidence reference into CRCRLF. Declaration
keys now follow the index generator's plain-key contract; quoted/escaped keys
and unsupported syntax are rejected with a path-specific error rather than
being interpreted differently by the checker and index generator. The contract
deliberately does not implement full YAML alias/merge semantics.
The inline matrix program explicitly emits UTF-8 with newline translation off.
A real Python `csv.reader` round-trip verifies quoted references containing
commas and CRLF, alongside the existing review-state and duplicate-ID checks.

## Published regression checkpoints

The release history retains `73d4651` (whole-entry resource omission), `7839efb` (missing UI program), `328240f` (hidden declarations and CSV reference preservation), and `2b4856b` (Windows relative paths and case-varied script directory spellings). These commit IDs belong to the published release branch and remain reachable after merge. Each corresponds to the targeted failure described above; the final suite validates the repaired behavior.
