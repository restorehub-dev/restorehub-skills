---
name: restorehub-webhooks
description: "Use when receiving or configuring Restore Hub widget webhooks: setting webhookUrl/webhookEvents/watchRoleIds, rotating the webhook secret, verifying the X-RestoreHub-Signature header (t=...,v1=... HMAC-SHA256 of t.rawBody), de-duplicating deliveries and handling the eight event types. Trigger on \"Restore Hub webhook\", \"X-RestoreHub-Signature\", \"member.verified event\", \"pull.completed webhook\"."
---

# Restore Hub webhooks

## Configure

```
PUT  /api/v1/servers/{id}/widget                 # webhookUrl, webhookEvents[] (empty = all), watchRoleIds[]
POST /api/v1/servers/{id}/widget/webhook-secret  # rotate; returns { data: { webhookSecret } } ONCE
```

Scope `widget:write`. The widget PUT always needs `isEnabled`, `allowedOrigins`, `buttonText`, `buttonColor`,
`buttonTextColor`, and it **clears `webhookUrl` and `successRedirectUrl` when you omit them**. GET the
config first, change only what you mean to, dry-run (`?dryRun=1`), then save.
Rotate the secret once to get one you can verify with; the old one stops working immediately.

## Verify (on the raw body, before JSON parsing)

Headers: `X-RestoreHub-Signature: t=<unix seconds>,v1=<hex>`, `X-RestoreHub-Event`, `X-RestoreHub-Delivery` (= event `id`).

```js
import crypto from "node:crypto";
export function verify(secret, rawBody, header, toleranceSec = 300) {
  const { t, v1 } = Object.fromEntries(header.split(",").map((p) => p.split("=")));
  if (!t || !v1 || Math.abs(Date.now() / 1000 - Number(t)) > toleranceSec) return false;
  const expected = crypto.createHmac("sha256", secret).update(`${t}.${rawBody}`).digest("hex");
  return v1.length === expected.length && crypto.timingSafeEqual(Buffer.from(v1), Buffer.from(expected));
}
```

```python
import hmac, hashlib, time
def verify(secret: str, raw: bytes, header: str, tolerance=300) -> bool:
    parts = dict(p.split("=", 1) for p in header.split(","))
    t, v1 = parts.get("t"), parts.get("v1")
    if not t or not v1 or abs(time.time() - int(t)) > tolerance: return False
    expected = hmac.new(secret.encode(), f"{t}.".encode() + raw, hashlib.sha256).hexdigest()
    return hmac.compare_digest(v1, expected)
```

Express: `app.post("/webhooks/restorehub", express.raw({ type: "application/json" }), ...)`. Next.js: `await req.text()`.
Return 2xx fast and do work async. A 4xx other than 408/429 is not retried; anything else is retried
8 times with backoff from 10 s. Deliveries can repeat or arrive out of order: **de-duplicate on `id`**.

## Events

Envelope: `{ id: "evt_...", type, createdAt, serverId, data }`.

| type | data |
|---|---|
| `member.verified` | `memberId, discordUserId, username, avatar` |
| `member.unverified` | `discordUserId, reason` (`deleted`, `privacy_request`, `unverify_command`, `deluser_command`) |
| `member.token_revoked` | `discordUserId, detectedBy` (`token_refresh`, `pull`) |
| `member.joined_guild` | `guildId, discordUserId, watchedRoleIds` |
| `member.left_guild` | `guildId, discordUserId` |
| `member.role_changed` | `guildId, discordUserId, added[], removed[], watchedRoleIds[]` |
| `pull.completed` | job: `pullJobId, targetGuildId, pulledCount, failedCount, skippedCount`; widget: `discordUserId, targetGuildId, result, reason` |
| `pull.failed` | job: `pullJobId, targetGuildId, reason`; widget: `discordUserId, targetGuildId, result: "failed", reason` |

Guild events cover only the server's own guild and come from polling (about every 30 min, first 10k members), not live.
The legacy unsigned payload `{ "event": "verification_complete", ... }` still arrives on each widget sign-in:
tell them apart by `type` (signed) vs `event` (legacy), and don't trust the legacy one for anything sensitive.

Full example: https://github.com/restorehub-dev/restorehub-express-webhooks-quickstart
