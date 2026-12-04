# Prose resource audit — batch A (2026-12-04)

Scope: the frozen 32-skill A batch at
`824d53661e7e645e35c41f68e5673000eb523ddf`. All 32 SKILL bodies were read in
full. The two deprecated entries remain byte-for-byte unchanged. No global
skills, real credentials, provider accounts or paid model calls were used.

## RED evidence

Test checkpoints: `cbe15e4` (first five cases), `52580db` (two additional
numeric-input cases). Missing files in the repository are static distribution
defects; they are not counted as successful execution or confused with the
additional runtime failures below.

For three missing helpers, the fixed upstream blobs were first read and copied
without modification, then executed only with synthetic local inputs. This
separately established that copying the bytes alone would not satisfy the
documented workflow.

| Actual input / observation before repair | Evidence origin | After repair |
|---|---|---|
| Option CLI requested S=100/K=100/365 days/20% volatility/5% rate, but printed the hard-coded S=180 demonstration and ignored flags | TraderMonty `c5d3e5d6d10276bf149db8108a253de22e141252`, options-strategy-advisor/scripts/black_scholes.py | Explicit arguments; known call price 10.450583572185565; put-call parity; invalid finite/time inputs rejected |
| Synthetic GitHub-token-shaped string was reproduced in scanner JSON; finding returned exit 0 | Existing bundled env_auditor.py at repository baseline | Matching source line entirely redacted, finding exit 1, ordinary negative input exit 0 |
| URL-only mode silently selected Elite from a synthetic FINVIZ_API_KEY environment value | TraderMonty fixed snapshot, finviz-screener/scripts/open_finviz_screener.py | Public default; Elite only with explicit flag; injection rejected and grouped slugs encoded |
| PPTX with grouped text, a table and notes produced empty content; existing output was silently overwritten | sickn33 `df309ba1c51f7aefddfb0cdc3457c7345595e281`, frontend-slides/scripts/extract-pptx.py | Group/text/table/notes retained; unsupported objects flagged; existing output directory rejected |
| First evaluation exited 1 and reset the temporary Git repository's current baseline to its parent | Existing bundled run_experiment.py at repository baseline | Baseline retained; later candidate rollback requires a clean target-only commit directly after the last keep |
| CLI accepted both --stop and --atr, using different distances for sizing and final risk | Existing bundled position_sizer.py at repository baseline | Conflicting modes rejected; valid constrained example produces 51 shares and $331.50 risk |
| featureCounts value 2.75 was accepted and silently converted to integer 2 | Existing bundled build_counts_matrix.py at repository baseline | Fractional/negative/nonfinite counts and duplicate identifiers rejected before cast |

The first five regression cases failed **5/5** on the pre-repair resources.
The two later numeric cases failed **2/2** before their repair. No missing
Python dependency was counted as a behavioral RED result.

## GREEN execution

Run with a Python environment containing the optional scientific/document
dependencies, selected explicitly through `PROSE_RESOURCES_PYTHON`:

```bash
node --test tests/prose-resources-a.test.mjs
```

Observed result: **13 passed, 0 failed, 0 skipped**. Python 3.12 was used in
an isolated temporary virtual environment; gseapy 1.3.2, medchem 2.1.1,
datamol 0.12.5 and statsmodels 0.15.0 were actually exercised. Dependencies
are not vendored or added to the repository package manifest. Without optional
dependencies, the corresponding tests explicitly skip rather than masquerade
as successful scientific execution.

After the final runner log/exit handling and enrichment input/organism hardening,
the three affected autoresearch/enrichment cases were rerun: **3 passed,
0 failed, 0 skipped**. Unaffected cases were not repeatedly rerun.

Beyond the seven regressions, the suite executed local GMT ORA and GSEA,
medchem rules/PAINS/NIBR against synthetic molecules (including an invalid
SMILES retained in the output), an offline synthetic cointegration screen,
the voice helper's missing-dependency/no-live boundary, all five JSON workflow
patterns, and the real Git keep/improve/discard/unrelated-commit sequence.

Additional actual checks used isolated temporary inputs:

- Both required-variable Bash examples: missing values exit 1; complete
  synthetic values exit 0; only variable names are printed.
- Autoresearch setup → baseline runner → Markdown dashboard CLI chain;
  traversal experiment name rejected. The evaluator was a reviewed local
  standard-library program reading a synthetic integer.
- Six sample-path placeholders plus 3+3 design metadata passed samplesheet
  validation; duplicate FASTQ path failed. Two synthetic STAR matrices selected
  the reverse-strand column correctly (G1 counts 3 and 9).
- Standard PyYAML parsed all 32 frontmatter blocks; all frozen baseline hashes
  matched; both archived bodies stayed unchanged; `git diff --check` passed.

## Limits and handoff

These checks do not prove real sequencing/Salmon/Nextflow execution, biological
validity, market data access, trading returns, FinViz account permissions,
complete presentation rendering, model security, regulatory certification or
customer-specific outcomes. Native replacements supply explicit fields,
calculations, steps and outputs; their instruction review is not presented as
real external-client execution.

The Pipecat helper uses the official local/Google examples at
`4563eb5054da49e6b51a60fcc3e70d490216551b` (BSD-2-Clause). Only no-credential
preflight and refusal branches ran here. Full dependency installation, audio
device operation, STT/LLM/TTS provider round trips, context retention and
interruption/exit still require the user's authorized target environment.

Source restoration references do not establish original adaptation revisions.
The independently written medchem/pair adapters follow this repository's
CC-BY-4.0 original-code policy. The integrating maintainer must bind their
resource source URLs, and the Pipecat derivative, to a publicly reachable
source-file commit before publication. Shared manifest/provenance/ranking and
generated indexes are intentionally left to the integration owner.

## Cross-review follow-up

Independent cross-review exposed three further actual failures at `6f24aed`:

- A timed-out shell left an evaluator descendant alive; it wrote a synthetic
  marker after `run_evaluation` returned. Regression checkpoint `e06f156` ran
  this against the real launcher and failed, without leaving a running child.
- Raw duplicate featureCounts `sample.bam` headers were silently renamed by
  pandas and accepted. The actual CLI produced `sample,sample.bam.1` columns.
- `--rules ','` parsed into an empty rule list and wrote `triage_pass=True`
  with `filters={}`. The actual medchem CLI demonstrated this false success.

All three additional tests failed before repair. The fixes now inspect raw
headers before pandas, validate parsed filter selections, and own evaluator
process lifetime. Windows assigns a gated launcher to a Job Object before
running the shell, terminates the job and waits until active-process count is
zero. Normal completion also terminates background descendants. Cleanup errors
propagate and prevent Git rollback. POSIX uses a new process group; that branch
has not run on this Windows host and is not claimed as runtime verified.
Evaluators must not daemonize or deliberately escape through services/setsid;
this is lifecycle control for reviewed tasks, not a hostile-code sandbox.

The follow-up suite uses Python `-B`. Windows timeout/no-late-write, normal-exit
background cleanup, baseline preservation, candidate keep/discard, valid and
fractional/duplicate counts, real medchem filters and empty-selection refusal
were exercised with local synthetic inputs only.

### Setup caller follow-up

At `551b50e`, cross-review demonstrated that setup's separate `run_cmd` still
returned before a background evaluator descendant wrote a marker. Commit
`627ee9b` adds two real RED cases: normal success and timeout; both failed.
Setup now resolves the already reviewed sibling runner by its own absolute
file path and reuses `run_evaluation` for tree ownership/termination. It returns
combined captured output after cleanup; no project-controlled import is used.
The two setup cases plus runner timeout/normal-background cases passed **4/4**,
with no skipped tests. A real isolated setup CLI also created experiment files
and reported the expected synthetic baseline `score: 10`. No provider calls,
credentials or unrelated processes were used.
