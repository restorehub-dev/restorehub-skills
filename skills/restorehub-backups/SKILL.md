---
name: restorehub-backups
description: "Use when taking, scheduling, diffing or restoring Restore Hub Discord server backups through the API, SDK, CLI or MCP. Covers POST /servers/{id}/backups, the backup-schedule endpoints, the diff against the live server, and the restore options, plus the confirmation rule for the destructive backups:restore scope. Trigger on \"Restore Hub backup\", \"restore my Discord server\", \"backup schedule\", \"backup diff\"."
---

# Backups and restore

| Step | Call | Scope |
|---|---|---|
| List | `GET /api/v1/servers/{id}/backups` | `backups:read` |
| Take one now | `POST /api/v1/servers/{id}/backups` `{ "name"?: "..." }` | `backups:write` |
| Schedule | `GET` / `POST /api/v1/servers/{id}/backup-schedule` `{ intervalDays: 1-30, maxBackups: 1-50, isActive }`; `PUT`/`DELETE .../backup-schedule/{scheduleId}` | `backups:read` / `backups:write` |
| Diff | `GET /api/v1/servers/{id}/backups/{backupId}/diff` (vs live; `?against=<backupId>` for two backups) | `backups:read` |
| Restore | `POST /api/v1/servers/{id}/backups/{backupId}/restore` | `backups:restore` (destructive) |

Note: AGENTS.md mentions `PUT /backups/schedule` with a cron; the server actually serves `/backup-schedule` with `intervalDays`.

## Restore safely

1. `GET .../diff` and show the user `deleted`, `added`, `changed` for channels and roles
   (items match by ID, then by name + channel type, `matchedBy: "name"`).
2. Say what the restore will overwrite and wait for an explicit yes.
3. Restore body (all optional):

```json
{ "targetServerId": "<uuid, another of your servers>", "restoreChannels": true, "restoreRoles": true,
  "restorePermissions": true, "restoreEmojis": false, "restoreSettings": false, "restoreMemberRoles": false }
```

4. The restore runs as a job; poll the job it returns. Don't re-send on timeout; re-read first.

Errors: `429` + `Retry-After` on Discord rate limits; `502` with `BOT_TOKEN_INVALID`, `BOT_NO_ACCESS` or
`DISCORD_ERROR` when the bot can't read the server (fix the bot, don't retry). `MAX_BACKUPS_REACHED` is a plan limit.

GitHub Actions nightly backup: https://github.com/restorehub-dev/restorehub-github-action
