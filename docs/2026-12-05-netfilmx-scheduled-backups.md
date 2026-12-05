# NetFilmx daily encrypted backups and recovery acceptance

`observed`, December 5: installed the new-production backup job and produced its
first encrypted local and off-host copy. Independently retrieved that actual
off-host object, authenticated decryption on the operator computer and completed
an isolated restore before enabling the daily schedule. The running application
remained healthy and unchanged throughout; no application release occurred.

The accepted policy is **one backup daily, seven latest local copies and thirty
encrypted copies in dedicated private R2 storage**. These are copy counts, not
seven executions daily or unconditional age expiry. Local and remote success are
tracked separately; remote rotation follows full retrieval and comparison of the
new upload. An upload outage does not prevent new local copies or expire the last
remote copies. The recovery identity stays on the operator computer.

Recovery included the actual PostgreSQL dump and role definitions, custom database
configuration, runtime configuration, keyring and playback signing key. The exact
running application image passed readiness/catalogue checks against restored data:
24 tables, seven videos, ten subtitle tracks, three migrations and zero users.
Runtime permissions and existing antiforgery continuity passed. Temporary trial
resources and plaintext were removed. Zero users means no administrator-session
recovery claim. Media, legacy data and full-platform recovery were outside scope.

The first attempt exposed an unstable order in Docker's returned mount list.
A failing regression reproduced it; normalization now ignores order while still
detecting actual source/access changes. The corrected production backup and
fourteen focused tests passed. The earlier failed attempt remains recorded.

The timer is enabled for 03:40 UTC daily with up to five minutes jitter and
persistent catch-up. Its first ordinary scheduled trigger is due December 6;
this checkpoint confirms a real manual run plus enabled schedule, not an already
completed scheduled run. Local failure/freshness status is installed; external
delivered alerts are not. The dated external-provider recovery manifest must be
refreshed when its component configuration changes.

`target`: observe that scheduled result, configure/test the actual protected CI
caller, then accept controlled rolling/compatible rollback and bounded overlap
before automatic deployment. No CI activation occurred; switches were last
observed false November 23. Overall delivery remains in progress.

The [November 23 accepted playback and identity inputs](2026-11-23-netfilmx-backup-preparation.md)
remain accepted. Remaining gateway cache/quota acceptance, device/admin/Sintel
deferrals and disabled uploads/transcoding retain their scopes. No percentage or
effort re-estimate, new media qualification or legacy recovery programme.
