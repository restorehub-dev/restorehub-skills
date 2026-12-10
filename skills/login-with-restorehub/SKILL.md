---
name: login-with-restorehub
description: "Use when adding \"Login with Restore Hub\" (sign in with Discord, verified on a Restore Hub server) to any website, backend or app. Restore Hub is a standard OpenID Connect provider: issuer https://api.restorehub.net/api/oauth2, code + PKCE S256, scopes openid profile email guilds offline_access, sub = Discord user id. Covers Auth.js/NextAuth, Authlib, openid-client, the @restorehub/sdk and restorehub Python oauth helpers, public vs confidential clients, id_token verification, userinfo and refresh. This is the primary integration path; prefer it over the deprecated widget. Trigger on \"login with Restore Hub\", \"Restore Hub OAuth\", \"Restore Hub OIDC\", \"rhc_\", \"sign in with Discord via Restore Hub\"."
---

# Login with Restore Hub (OIDC)

The primary way to integrate Restore Hub. Use any standard OIDC library; nothing Restore Hub-specific is needed.

| | |
|---|---|
| Issuer | `https://api.restorehub.net/api/oauth2` |
| Discovery | `https://api.restorehub.net/.well-known/openid-configuration` (also `{issuer}/.well-known/openid-configuration`) |
| Endpoints | `{issuer}/authorize`, `/token`, `/userinfo`, `/revoke`, `/.well-known/jwks.json` |
| Flow | `response_type=code` only, PKCE `S256` (required for public clients) |
| Scopes | `openid` (required) `profile` `email` `guilds` `offline_access` |
| Client auth | `client_secret_post`, `client_secret_basic`, or `none` (public PKCE client) |
| id_token | RS256, `aud` = client id, 1 h |

## Key facts

- Each OAuth client (`rhc_...`) is bound to **one** Restore Hub server. Signing in runs that server's verify
  flow (Turnstile, security checks), so a successful login means the member is verified there.
- `sub` is the Discord user id. Extra claims: `discord_id`, `discord_guild_id`, `restorehub_server_id`;
  `name`, `picture` with `profile`; `email`, `email_verified` with `email`.
- `guilds` is only returned by `/userinfo` (with the `guilds` scope), never in the id_token.
- Access tokens (`rha_...`) are opaque and last 1 h. `offline_access` adds a refresh token (`rhr_...`, 60 d) that
  is **rotated on every use**: store the new one. Reusing an auth code revokes the tokens it issued.
- Errors before `redirect_uri` is validated are JSON 400s; after that they redirect with `error`, `error_description`, `state`.
- Redirect URIs must match the client's registered list exactly. Create clients in the dashboard or via
  `POST /api/v1/servers/{id}/oauth-clients` (scope `oauth-clients:write`).

## Recipes

**Next.js (Auth.js v5)**: custom provider:

```ts
{ id: "restorehub", name: "Restore Hub", type: "oidc", issuer: "https://api.restorehub.net/api/oauth2",
  clientId, clientSecret, checks: ["pkce", "state", "nonce"],
  client: clientSecret ? undefined : { token_endpoint_auth_method: "none" },
  authorization: { params: { scope: "openid profile email guilds" } } }
```

Callback URL: `/api/auth/callback/restorehub`. Full app: https://github.com/restorehub-dev/restorehub-nextjs-quickstart

**FastAPI / Starlette (Authlib)**: `oauth.register("restorehub", client_id=..., client_secret=..., server_metadata_url="https://api.restorehub.net/api/oauth2/.well-known/openid-configuration", code_challenge_method="S256", client_kwargs={"scope": "openid profile email guilds"})`.
Full app: https://github.com/restorehub-dev/restorehub-fastapi-quickstart

**No framework, TypeScript** (`@restorehub/sdk` >= 1.3):

```ts
import { oauth } from "@restorehub/sdk";
const { url, codeVerifier, state, nonce } = oauth.createAuthorizationUrl({ clientId, redirectUri, scope: "openid profile email guilds" });
// callback: compare state, then
const tokens = await oauth.exchangeCode({ clientId, clientSecret, code, redirectUri, codeVerifier });
const claims = await oauth.verifyIdToken(tokens.id_token, { clientId, nonce });
const info = await oauth.userinfo(tokens.access_token); // guilds
```

**No framework, Python** (`restorehub` >= 1.1, `pip install "restorehub[oauth]"`): `restorehub.oauth.create_authorization_url`,
`exchange_code`, `verify_id_token`, `userinfo`, `refresh_token` (same arguments, snake_case).

## Rules

- Always use PKCE and check `state`; send and check `nonce`.
- Verify the id_token (signature via JWKS, `iss`, `aud`, `exp`, `nonce`) or let your library do it. Never trust
  identity data passed from the browser.
- Keep the client secret server-side. Browser / mobile apps use a public client (no secret, PKCE).
- Gate on roles or other guilds with `POST /api/v1/members/membership` (see restorehub-discord-gated-access).
