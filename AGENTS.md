# Roadmap editing instructions

December 5 owner-requested future work: [P08 Bitwarden setup and migration](docs/bitwarden-migration.md)
is a separate shared task for account/recovery setup, Chrome passwords and keys,
including the NetFilmx backup recovery identity. Planning only; no import, account
creation, credential deletion or runtime-secret integration is performed here.

Latest checkpoint: [December 5 active backups](docs/2026-12-05-netfilmx-scheduled-backups.md).
First encrypted local/R2 set and isolated produced-set restore passed; daily
7/30 timer enabled. First ordinary scheduled result remains to be observed.
Production unchanged; actual CI caller and rolling/rollback remain open, no CI
activation. Preserve accepted human/OIDC inputs and supplied storage credential.
No progress/effort re-estimate or repeated legacy/media work.

Previous checkpoint: [November 23 backup preparation](docs/2026-11-23-netfilmx-backup-preparation.md).
Owner confirms human playback and expected OIDC fields; actual CI caller remains
open. Daily seven local/thirty encrypted off-host copies selected; storage/tools/
local identity prepared, collector/units not installed. Credential, produced-set
recovery/schedule and rolling remain open. Main publication passed, no new deploy,
both flags false. Do not re-ask the accepted inputs or re-estimate effort.

Previous checkpoint: [new-state recovery and delivery](docs/2026-11-17-netfilmx-recovery-and-delivery.md).
Selected actual backup restore passed; schedule/remote coverage, human playback and
CI caller/rolling remain open. Both flags false; no progress re-estimate.

Previous checkpoint: [compact credits](docs/2026-11-16-netfilmx-credits-presentation.md); eb9f6ca8/07477009 deployed healthy.
Scoped UI direction approved; ui-mobile-credits in progress, wider acceptance open.
Human/provider playback still pending; both CI flags false, no percentage re-estimate.

Previous checkpoint: [player controls/runtime](docs/2026-11-14-netfilmx-player-controls.md); 872ef4c8/fc168de8 deployed healthy.
Human/provider acceptance remains pending, both flags false; no progress re-estimate.

November 5 evening checkpoint: [loading-panel/runtime correction](docs/2026-11-05-netfilmx-loading-overlay.md).
Main 9a72f671/d8669053 is deployed healthy; panel presentation and negative smoke
pass. Positive human/provider playback remains pending, both CI flags false.
Earlier asset/SDK failures and releases remain dated history; no progress re-estimate.

October 29 current checkpoint: [SDK release and pending live acceptance](docs/2026-10-29-netfilmx-cutover-followup.md).
Qualified main 9f67ed88/17a0fcea is deployed and healthy; Invisible and private
R2/Worker remain active. Source/main CI and runtime RO key mount pass. Positive
real-provider/human playback remains pending; protection is not accepted. Preserve
earlier failed live/SDK/CI records as history, admin deferred and CI flags false.
Do not turn fixture/readiness or headless rejection into a positive acceptance.

October 27: read [NetFilmx preparation](docs/2026-10-27-netfilmx-protection-preparation.md)
and the [component release standard](docs/release-components-standard.md).
Implementation/publication, saved provider configuration and active production
protection are separate states. Record versions/owners, workflow coverage,
compatible recovery and real-provider acceptance for each applicable component.

Read [the operating standard](docs/operating-standard.md) before planning tasks.
October 20 clarification applies to all current and future repositories: downtime
is accepted during preparation, bootstrap and migration. Final Coolify closeout
still requires health-gated rolling and backups of necessary durable data/keys/
configuration with proportionate recovery verification. Do not confuse first
routing with final completion. No numeric uptime SLA, permanent replicas or HA.
Further NetFilmx legacy backup/off-host/restore work is withdrawn; new-deployment
backup coverage remains planned. Keep existing release and uncertainty safeguards.
This planning correction does not authorize data deletion, timer changes or deployment.

Edit project tasks/decisions in `projects/*/project.json`, then regenerate reports
with `python3 scripts/sync_reports.py --write`. Preserve stable IDs and dated
results. Do not mark unchecked tasks passed or invent progress/effort estimates.
Update shared instructions for future projects as well as individual records.

For web profiles apply the [web quality standard](docs/web-quality-standard.md).
Record the main user action, deep-link and error behavior, mobile and keyboard
results, applicable privacy and content checks, and independent uptime
evidence. The new controls require their own dated verification.

Apply [the anti-bot standard](docs/anti-bot-standard.md) to public account forms,
anonymous writes and costly browser operations. Record applicability, backend
token validation and separate negative/public acceptance; green functional CI
or a public smoke is not anti-bot acceptance. Keep conditional export protection,
static/read/media exclusions and existing cost budgets explicit. Test keys and
bypasses must not enter production. Planning requirements are not deployed facts.

For NetFilmx, the [October 26 plan](docs/2026-10-26-netfilmx-playback-protection.md)
supersedes public viewer registration/login protection: anonymous viewing,
retained admin, playback grants, private R2 and media Worker. No per-segment
Turnstile, cost alerts or spending cutoff. Preserve other projects' budgets.

Keep private topology, credentials and operator evidence in private infrastructure
docs. Repository hygiene stays planned under [its standard](docs/repository-hygiene-standard.md);
no implicit branch renaming, history rewrite or cleanup. Use neutral new branch names.
Validate JSON/schema/report consistency and the existing site checks.
