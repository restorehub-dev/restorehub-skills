---
name: restorehub-api
description: "Use when calling the Restore Hub REST API (https://api.restorehub.net/api/v1) directly or through the @restorehub/sdk (TypeScript) or restorehub (Python) SDKs. Covers rh_ API keys and scopes, the error envelope, plan errors, pagination, rate limits and the safety rules for destructive scopes. Trigger on \"Restore Hub API\", \"rh_ key\", \"@restorehub/sdk\", \"restorehub python\", \"api.restorehub.net\"."
---

# Restore Hub REST API

- Base: `https://api.restorehub.net/api/v1`. Spec: `GET /openapi.json`. Agent playbook: https://restorehub.net/agents.md
- Auth: `Authorization: Bearer rh_...` (minted at https://restorehub.net/dashboard/api-keys, shown once).
- First call on any new key: `GET /api-keys/me` (no scope needed) returns scopes, plan, rate limit,
  `writesAllowed` and `blockedReasons`. Plan around what it says instead of trying and failing.

```ts
import { RestoreHub } from "@restorehub/sdk";            // npm i @restorehub/sdk
const rh = new RestoreHub({ apiKey: process.env.RESTOREHUB_API_KEY });
const me = await rh.request({ method: "GET", path: "/api/v1/api-keys/me" }); // raw escape hatch
```

```python
from restorehub import RestoreHub                        # pip install restorehub
rh = RestoreHub()                                        # reads RESTOREHUB_API_KEY
```

Without an SDK: `fetch(base + path, { headers: { Authorization: "Bearer " + key } })`.

## Scopes (`resource:action`, `*` = all)

- Read: `servers:read`, `members:read`, `backups:read`, `widget:read`, `verify-page:read`, `firewall:read`, ...
- Write: `servers:write`, `backups:write`, `widget:write`, `verify-page:write`, `firewall:write`, `panels:write`, ...
- Destructive: `servers:delete`, `backups:restore`, `members:pull`, `templates:apply`, `bots:delete`,
  `marketplace:payout`, `account:delete`.
- API key management (`/api-keys` list/create/delete) needs `*`.

Ask for the smallest set. Full list: [references/endpoints.md](references/endpoints.md).

## Rules an agent must follow

1. **Confirm destructive calls.** Before any destructive scope, say exactly what will change and wait for an explicit yes.
2. **403 with `details.requiredScope`**: tell the user which scope to add. Don't look for another endpoint that does the same thing.
3. **Plan errors** (`403`/`429` with `code` and `upgradeUrl`, e.g. `MAX_SERVERS_REACHED`, `PLAN_READ_ONLY`, `FEATURE_NOT_AVAILABLE`): show `upgradeUrl`, don't retry.
4. **429**: wait `Retry-After` seconds. `5xx`: exponential backoff, max 3 retries.
5. **Timeouts on writes**: writes are not idempotent. Re-read state before retrying.
6. `404` means "not yours" too. Don't enumerate IDs.

## Envelope, pagination, limits

- Errors: `{ "error": "...", "details": { ... } }`; validation errors put issues in `details.issues`.
- Lists: `?limit=` (default 50, max 200) and `?cursor=`; follow `nextCursor` until it is null. Don't fetch pages in parallel.
- Rate limits per key: Free 50 / 10 s, Premium 100 / 10 s, Business 200 / 10 s. Headers `X-RateLimit-*`.
- Breaking changes go to `/api/v2`, never inside v1.
