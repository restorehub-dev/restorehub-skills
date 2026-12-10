---
name: restorehub-widget
description: "DEPRECATED: for new sign-in use login-with-restorehub (OIDC). Use only when maintaining or migrating an existing Restore Hub Login with Discord widget integration: widget.js / @restorehub/widget (init, open, destroy, verify, React button), configuring it via PUT /servers/{id}/widget, and checking the returned JWT server-side with POST /widget/verify-token or the JWKS. Trigger on \"RestoreHub.init\", \"@restorehub/widget\", \"widget.js\", \"verify-token\", \"login with Discord widget\"."
---

# Restore Hub widget (deprecated)

> The widget is deprecated. New integrations use **Login with Restore Hub** (standard OIDC), see the
> `login-with-restorehub` skill. To migrate: create an OAuth client (`rhc_...`) for the same server, replace
> `RestoreHub.init/open` + `POST /widget/verify-token` with an OIDC login (Auth.js, Authlib, or the SDK `oauth`
> helpers). `sub` in the id_token is the same Discord user id as the widget's `user.id`, so existing accounts
> keep matching. Replace `POST /widget/membership` with `POST /api/v1/members/membership` (same body).
> Don't add the widget to new projects.

## Front end

```html
<script src="https://restorehub.net/widget.js"></script>
<script>
  RestoreHub.init({
    serverSlug: "your-server",
    onSuccess: ({ token }) => fetch("/api/auth/restorehub", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ token }) }),
    onError: (err) => console.error(err),
  });
  document.querySelector("#login").onclick = () => RestoreHub.open();
</script>
```

- npm: `@restorehub/widget` exports `init`, `open`, `destroy`, `verify(serverSlug): Promise<{ token, user }>`;
  React: `import { RestoreHubButton } from "@restorehub/widget/react"`.
- Auto-init: `<script src="https://restorehub.net/widget.js" data-server-id="<slug>">` renders a button and calls
  `window.restoreHubOnVerify(user)` / `window.restoreHubOnError(err)`. Add `data-mode="manual"` to skip the button.
- The page origin must be in the widget's `allowedOrigins`.

## Back end: never trust `user` from the browser

```
POST https://api.restorehub.net/api/v1/widget/verify-token     (no auth)
{ "token": "<jwt>", "include": ["guilds"] }
-> { valid, user: { id, username, avatar, globalName, email, ..., guilds? }, serverId, discordGuildId, autoPull: { attempted, result, reason } }
```

Create your own session from `user.id` (Discord snowflake). Or verify offline (RS256) against
`/api/v1/.well-known/jwks.json`. `autoPull.result` is `joined`, `already_member`, `failed` or `null`.
Each sign-in re-adds a member who left the auto-pull target guild.

## Configure (scopes `widget:read`, `widget:write`)

```
GET /api/v1/servers/{id}/widget
PUT /api/v1/servers/{id}/widget?dryRun=1   -> { data: { dryRun: true, changes: { field: { from, to } } } }
PUT /api/v1/servers/{id}/widget
```

PUT always needs `isEnabled`, `allowedOrigins` (max 20), `buttonText`, `buttonColor`, `buttonTextColor` (`#RRGGBB`).
Omitted fields keep their value **except `successRedirectUrl` and `webhookUrl`, which become null**. Always
dry-run first and show the diff. Useful fields: `autoPullEnabled`, `autoPullTargetGuildId`, `autoPullRoleId`,
`verifyAction` + `giveRoleIds`/`removeRoleIds`, `scopeGuildMembers` (needed for role checks),
`scopeAccessTokenShare`, `nativeVerifyEnabled`, `webhookEvents`, `watchRoleIds`.
Ready-made configs: https://github.com/restorehub-dev/restorehub-recipes

Other token endpoints: `POST /widget/access-token` (member's Discord tokens, only if the owner allows sharing),
`POST /widget/refresh-token` (rotates; on `REFRESH_TOKEN_INVALID` call access-token again).

OIDC example app (migration target): https://github.com/restorehub-dev/restorehub-nextjs-quickstart
