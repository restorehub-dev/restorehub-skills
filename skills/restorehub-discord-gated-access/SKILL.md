---
name: restorehub-discord-gated-access
description: "Use when gating content, discounts, downloads or features on Discord guild membership or roles for users who signed in with Login with Restore Hub (OIDC) or the deprecated widget, via POST /members/membership (deprecated alias /widget/membership). Covers token vs discordUserId vs batch modes, roles needing guilds.members.read, needsReconsent and reconsentUrl, and rate limits. Trigger on \"gate by Discord role\", \"members only discount\", \"widget membership\", \"needsReconsent\"."
---

# Discord-gated access

```
POST https://api.restorehub.net/api/v1/members/membership    # Bearer rh_..., scope members:read (old alias: /widget/membership)
{ "discordUserId": "<id_token sub>", "guildId": "<snowflake>", "roleIds": ["<snowflake>"], "match": "any" }
-> { discordUserId, inGuild, roles, matched, checkedAt, source: "oauth", needsReconsent, reconsentUrl? }
```

- With Login with Restore Hub, pass the id_token `sub` as `discordUserId`. `token` (a widget JWT) is for old widget integrations.
- Identify the user with exactly one of `token`, `discordUserId`, or `discordUserIds` (≤100, returns `{ results: [...] }`;
  unknown users come back as `{ discordUserId, error, code: "MEMBER_NOT_FOUND" }`).
- Works for **any** guild, because it uses the member's own Discord OAuth token, not your bot.
- The token must come from one of your servers; id modes only find members verified on your servers.
- `match`: `any` = holds at least one role, `all` = holds every role.
- Roles need the widget's `scopeGuildMembers: true` (`guilds.members.read`). Without it `roles` and `matched` are `null`:
  treat that as "unknown", not "no".

## Decide on the server, every time

```ts
const r = await fetch(`${API}/members/membership`, { method: "POST",
  headers: { Authorization: `Bearer ${process.env.RESTOREHUB_API_KEY}`, "content-type": "application/json" },
  body: JSON.stringify({ discordUserId: session.sub, guildId, roleIds, match: "any" }) });
if (r.status === 429) return retryLater(Number(r.headers.get("retry-after")));
const m = await r.json();
if (m.needsReconsent) return redirect(m.reconsentUrl);   // not an error: user must re-grant scopes
grant(m.inGuild && m.matched !== false);
```

- `needsReconsent: true` (revoked token, `invalid_grant`, missing scope) is not an error. Send the user to
  `reconsentUrl`; don't re-check until they come back.
- Discord 429s are waited out up to 10 s; beyond that you get `429` + `Retry-After` (batch items: `code: "RATE_LIMITED"`, `retryAfterMs`).
- Cache a result briefly (minutes), keyed by user and rule. Re-check before anything valuable (issuing a code).
- Live updates instead of polling: `member.role_changed` / `member.left_guild` webhooks (own guild only).

Example: https://github.com/restorehub-dev/restorehub-discord-gated-discounts
