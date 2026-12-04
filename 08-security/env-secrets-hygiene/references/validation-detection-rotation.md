# Environment validation, detection and rotation

Modified by Everything Skills from the fixed MIT reference in RESOURCES.md.
The original examples printed matching secret lines, searched GitHub for a secret,
and suggested broad history rewrites. This version keeps secret values out of
reports and confines mutation to explicitly selected credentials and Git refs.

## Required-variable validation (inline-defined)

Save the following as a project-owned startup check only when its required names
match the application. It prints names, never values; missing/short requirements
fail closed. It does not read a .env file or install a hook.

```bash
#!/usr/bin/env bash
set -euo pipefail
missing=()
required=(APP_SECRET APP_URL DATABASE_URL AUTH_JWT_SECRET AUTH_REFRESH_SECRET)
for name in "${required[@]}"; do
  if [ -z "${!name:-}" ]; then missing+=("$name"); fi
done
if [ "${APP_ENV:-}" = production ]; then
  for name in STRIPE_SECRET_KEY STRIPE_WEBHOOK_SECRET SENTRY_DSN; do
    if [ -z "${!name:-}" ]; then missing+=("$name"); fi
  done
fi
if [ "${#missing[@]}" -gt 0 ]; then
  printf 'Missing required names: %s\n' "${missing[*]}" >&2
  exit 1
fi
if [ "${#AUTH_JWT_SECRET}" -lt 32 ]; then
  printf 'AUTH_JWT_SECRET must contain at least 32 characters\n' >&2
  exit 1
fi
printf 'Required-variable checks passed; values were not logged\n'
```

A successful check proves presence and the stated length rule only. Database
connectivity, permissions, signing strength and provider validity require their
own authorized checks. Variable names here are illustrative, not universal.

## Working-tree and history detection

Use the bundled `scripts/env_auditor.py` through an absolute skill path and an
explicit target directory. It reports file/line/pattern with the entire matching
source line redacted. Exit 1 means a finding, 0 means no match in the inspected
candidate files. Large files, excluded directories, unreadable content and unknown
patterns mean coverage gaps; a clean report is not evidence that no secret exists.

For history scanning choose the project's approved scanner and verify its installed
version/help, redaction mode and selected refs before running. Write results to a
new access-controlled local path outside tracked sources. Keep commit/file/line,
rule and a one-way fingerprint; never include a token or a matching source line.
Do not send suspected secrets to GitHub code search or any external search engine.
Do not use `git log -p | grep` in logs or CI because it prints source values.

## CI and hooks

Use the actual scanner's exit code, not a grep of its report. Distinguish tool
failure from findings and missing coverage; fail the security gate on either a
required-check failure or a confirmed finding. Add a synthetic token fixture and
an ordinary negative fixture before enabling the gate. Preserve existing hooks;
do not overwrite `.git/hooks/pre-commit` or bypass hooks with `--no-verify`.
Project hook/config files are user-project outputs, not resources supplied here.

## Credential incident workflow

1. Identify the credential owner/provider, affected environments, first/last
   known exposure and actual access evidence using redacted local reports. Preserve
   required incident evidence in restricted storage; do not copy it to a public PR.
2. If active compromise is suspected, revoke/disable the exposed credential
   immediately and handle the outage as an incident. For planned rotation without
   compromise, create the new credential, update every consumer, verify health,
   then revoke the old one. Do not mix these two timelines.
3. Use a provider console or approved secret manager so values are not in command
   arguments, shell history, screenshots or logs. Record only secret IDs/versions.
4. Check each consumer's authentication/authorization with a bounded authorized
   request and verify the old credential is rejected; avoid writes in health checks.
5. Revocation is the primary containment. If history removal is needed, inventory
   affected commits, refs, releases, forks, caches and CI artifacts; make a backup
   and a concrete rewrite plan. Rehearse on an isolated clone, review exact changed
   refs and coordinate their update under existing authorization. Never issue an
   undifferentiated force-push of all branches from this skill.
6. Re-scan selected history and artifacts with redaction, record coverage gaps,
   monitor provider audit logs for the exposure window, and document owners,
   dates, evidence and prevention changes. A Git rewrite cannot recall downloaded
   copies, so it never substitutes for revocation.
