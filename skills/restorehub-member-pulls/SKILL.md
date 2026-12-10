---
name: restorehub-member-pulls
description: "Use when moving verified Discord members into a guild with Restore Hub (member pulls / member restore): POST /servers/{id}/pull, single-member pull, pull status, the widget auto-pull log, cooldowns and the members:pull confirmation rule. Trigger on \"pull members\", \"member restore\", \"migrate members to new server\", \"PULL_COOLDOWN_ACTIVE\"."
---

# Member pulls

A pull adds real Discord users to a guild using the OAuth tokens they granted when they verified.
`members:pull` is **destructive**: show the target guild and count, and wait for an explicit yes.

```
GET  /api/v1/servers/{id}/members?status=verified&limit=200     # who is pullable (members:read)
POST /api/v1/servers/{id}/pull                                  # members:pull
     { "targetGuildId": "<snowflake>", "limit"?: 1-100000, "roleIds"?: ["<role to give>"] }
     -> 202
GET  /api/v1/pulls/{pullId}                                     # progress
POST /api/v1/servers/{id}/members/{memberId}/pull               # one member, NO body, into this server's own guild
     -> { data: { ok, alreadyInGuild } }
GET  /api/v1/servers/{id}/pulls?source=widget&limit=&cursor=    # widget auto-pull log (members:read)
```

- The server's bot must be in the target guild with Manage Roles / Create Invite.
- Pace: 50 members per minute per target guild, on every plan.
- `429` with `code: "PULL_COOLDOWN_ACTIVE"`, `Retry-After` (s) and `cooldownRemainingMs`: wait, don't loop.
- Members whose token was revoked fail and fire `member.token_revoked`; they must verify again.
- Results also arrive as `pull.completed` / `pull.failed` webhooks (see the restorehub-webhooks skill).

Note: AGENTS.md shows `POST /servers/{dst}/members/pull` with `sourceServerId`; the live endpoint is
`POST /servers/{id}/pull` with `targetGuildId` (the source is `{id}`).
