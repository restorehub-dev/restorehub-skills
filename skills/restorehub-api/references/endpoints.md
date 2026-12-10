# Endpoint index

Generated from the v1 OpenAPI spec. Paths are under `/api/v1`. `public` = no API key.

| Method | Path | Scope | Summary |
|---|---|---|---|
| GET | `/openapi.json` | public | Get this OpenAPI spec |
| GET | `/public/templates` | public | List public marketplace templates |
| GET | `/public/templates/{id}` | public | Get a public template |
| GET | `/.well-known/jwks.json` | public | Get the JWKS used to sign widget JWTs (RS256, public) |
| POST | `/widget/verify-token` | public | Verify a widget JWT and return the decoded Discord identity |
| POST | `/widget/access-token` | public | Trade a widget JWT for the verified member's Discord OAuth access_token + refresh_token. Requires the server owner to enable 'Share Discord OAuth tokens with widget integrators' in dashboard widget settings. |
| POST | `/widget/refresh-token` | public | Refresh an expired Discord access_token using a refresh_token previously obtained from /widget/access-token. Proxies through Discord's /oauth2/token endpoint using the server's OAuth credentials (which the integrator doesn't have). Requires scopeAccessTokenShare. |
| POST | `/widget/membership` | `members:read` | Check whether widget-verified users are in a Discord guild (and hold roles), live via their OAuth token |
| GET | `/account` | `account:read` | Get the authenticated account |
| PUT | `/account` | `account:write` | Update account profile + notification preferences |
| DELETE | `/account` | `account:delete` | Delete the authenticated account (requires '*' scope) |
| GET | `/servers` | `servers:read` | List your servers |
| POST | `/servers` | `servers:write` | Register a new server |
| GET | `/servers/{id}` | `servers:read` | Get a server |
| PUT | `/servers/{id}` | `servers:write` | Update server settings (partial) |
| DELETE | `/servers/{id}` | `servers:delete` | Delete a server |
| GET | `/servers/{id}/analytics` | `analytics:read` | Server analytics with funnel, device/geo breakdown, daily growth, recent verifications, and blocked-reason categorization |
| GET | `/overview` | `analytics:read` | Cross-server account overview — daily verification chart, per-server stats, top countries, recent members and pulls |
| GET | `/servers/{id}/security` | `servers:read` | Get security config |
| PUT | `/servers/{id}/security` | `servers:write` | Update security config |
| GET | `/servers/{id}/verify-page` | `verify-page:read` | Get verify page config |
| PUT | `/servers/{id}/verify-page` | `verify-page:write` | Update verify page config |
| GET | `/servers/{id}/verify-variants` | `verify-page:read` | List verify-page A/B variants |
| POST | `/servers/{id}/verify-variants` | `verify-page:write` | Create a verify-page variant |
| PUT | `/servers/{id}/verify-variants/reorder` | `verify-page:write` | Bulk reorder verify-page variants by priority (one transaction) |
| PUT | `/servers/{id}/verify-variants/{variantId}` | `verify-page:write` | Update a variant |
| DELETE | `/servers/{id}/verify-variants/{variantId}` | `verify-page:write` | Delete a variant |
| GET | `/servers/{id}/widget` | `widget:read` | Get widget config (created with defaults on first read) |
| PUT | `/servers/{id}/widget` | `widget:write` | Update widget config |
| POST | `/servers/{id}/widget/webhook-secret` | `widget:write` | Rotate the widget webhook signing secret |
| GET | `/servers/{id}/pulls` | `members:read` | List per-member pull outcomes (widget auto-pull) |
| GET | `/servers/{id}/widget/domain-connect-url` | `widget:write` | Build a 1-click Domain Connect apply URL for the requested domain. Returns { supported:false } if the domain's DNS provider does not support Domain Connect — the manual TXT flow remains available. |
| GET | `/servers/{id}/passwords` | `servers:read` | List server passwords |
| POST | `/servers/{id}/passwords` | `servers:write` | Create a server password |
| DELETE | `/servers/{id}/passwords` | `servers:write` | Bulk delete server passwords. Body { ids?: string[] }; if ids is omitted, deletes ALL passwords on the server. |
| DELETE | `/servers/{id}/passwords/{passwordId}` | `servers:write` | Delete a server password |
| GET | `/servers/{id}/discovery` | `servers:read` | Get discovery listing |
| PUT | `/servers/{id}/discovery` | `servers:write` | Update discovery listing |
| GET | `/bots` | `bots:read` | List custom bots |
| POST | `/bots` | `bots:write` | Add a custom bot |
| GET | `/servers/{id}/members` | `members:read` | List verified members |
| POST | `/servers/{id}/pull` | `members:pull` | Trigger a member pull |
| GET | `/pulls/{id}` | `members:read` | Get pull job status |
| GET | `/servers/{id}/backups` | `backups:read` | List backups for a server |
| POST | `/servers/{id}/backups` | `backups:read` | Trigger a new backup |
| GET | `/servers/{id}/backups/{backupId}/diff` | `backups:read` | Compare a backup with the live server |
| POST | `/servers/{id}/backups/{backupId}/restore` | `backups:restore` | Restore a backup |
| GET | `/templates` | `templates:read` | List your templates |
| POST | `/templates` | `templates:write` | Create a template |
| POST | `/templates/from-backup` | `templates:write` | Create a template from an existing backup |
| GET | `/templates/{id}` | `templates:read` | Get a template |
| PUT | `/templates/{id}` | `templates:write` | Update a template |
| DELETE | `/templates/{id}` | `templates:write` | Delete a template |
| POST | `/servers/{id}/apply-template` | `templates:apply` | Apply a template to a server |
| GET | `/servers/{id}/panels` | `panels:read` | List panels |
| POST | `/servers/{id}/panels` | `panels:write` | Create a panel |
| GET | `/servers/{id}/panels/{panelId}` | `panels:read` | Get a panel |
| PUT | `/servers/{id}/panels/{panelId}` | `panels:write` | Update a panel |
| DELETE | `/servers/{id}/panels/{panelId}` | `panels:write` | Delete a panel |
| POST | `/servers/{id}/panels/{panelId}/send` | `panels:write` | Send the panel to a Discord channel |
| GET | `/servers/{id}/alerts` | `alerts:read` | List alerts |
| POST | `/servers/{id}/alerts` | `alerts:write` | Create an alert |
| GET | `/servers/{id}/alerts/{alertId}` | `alerts:read` | Get an alert |
| PUT | `/servers/{id}/alerts/{alertId}` | `alerts:write` | Update an alert |
| DELETE | `/servers/{id}/alerts/{alertId}` | `alerts:write` | Delete an alert |
| GET | `/servers/{id}/team` | `teams:read` | List team members |
| POST | `/servers/{id}/team/invite` | `teams:write` | Invite a team member |
| PUT | `/servers/{id}/team/{memberId}` | `teams:write` | Update a team member's role |
| DELETE | `/servers/{id}/team/{memberId}` | `teams:write` | Remove a team member |
| POST | `/servers/{id}/team/accept` | `teams:write` | Accept a team invite for this server |
| POST | `/servers/{id}/team/transfer` | `servers:delete` | Transfer ownership of the server (requires servers:delete + confirm) |
| GET | `/servers/{id}/domain` | `domains:read` | Get the server's custom domain |
| POST | `/servers/{id}/domain` | `domains:write` | Add a custom domain |
| PUT | `/servers/{id}/domain` | `domains:write` | Update the custom domain |
| DELETE | `/servers/{id}/domain` | `domains:write` | Remove the custom domain |
| POST | `/servers/{id}/domain/verify` | `domains:write` | Verify domain DNS + provision TLS |
| GET | `/servers/{id}/firewall` | `firewall:read` | List firewall rules |
| POST | `/servers/{id}/firewall` | `firewall:write` | Add a firewall rule |
| DELETE | `/servers/{id}/firewall` | `firewall:write` | Delete a firewall rule |
| GET | `/servers/{id}/whitelist` | `whitelist:read` | List whitelist entries |
| POST | `/servers/{id}/whitelist` | `whitelist:write` | Add a whitelist entry |
| DELETE | `/servers/{id}/whitelist` | `whitelist:write` | Delete a whitelist entry |
| GET | `/servers/{id}/oauth-clients` | `oauth-clients:read` | List OAuth clients |
| POST | `/servers/{id}/oauth-clients` | `oauth-clients:write` | Create an OAuth client (returns clientSecret once) |
| GET | `/servers/{id}/oauth-clients/{clientId}` | `oauth-clients:read` | Get an OAuth client |
| PATCH | `/servers/{id}/oauth-clients/{clientId}` | `oauth-clients:write` | Update an OAuth client |
| DELETE | `/servers/{id}/oauth-clients/{clientId}` | `oauth-clients:write` | Delete an OAuth client (ends its sessions) |
| GET | `/api/oauth2/.well-known/openid-configuration` | public | OIDC discovery document |
| GET | `/api/oauth2/.well-known/jwks.json` | public | JWKS for id_token signatures (RS256) |
| GET | `/api/oauth2/authorize` | public | Authorization endpoint (code flow, PKCE S256) |
| POST | `/api/oauth2/token` | public | Token endpoint (authorization_code, refresh_token) |
| GET | `/api/oauth2/userinfo` | public | UserInfo (Bearer access_token) |
| POST | `/api/oauth2/revoke` | public | Revoke an access or refresh token (RFC 7009) |
| GET | `/billing/subscription` | `billing:read` | Get current subscription |
| POST | `/billing/subscribe` | `billing:write` | Create a Stripe or OxaPay checkout session for a plan |
| POST | `/billing/cancel` | `billing:write` | Cancel subscription at period end |
| POST | `/billing/deposit` | `billing:write` | Deposit credit (Stripe or OxaPay) |
| GET | `/billing/transactions` | `billing:read` | List billing transactions |
| GET | `/billing/invoices` | `billing:read` | List Stripe invoices |
| GET | `/marketplace/listings` | `marketplace:read` | Browse marketplace listings |
| POST | `/marketplace/listings` | `marketplace:write` | Create a listing (seller) |
| GET | `/marketplace/orders/{id}` | `marketplace:read` | Get an order |
| GET | `/marketplace/listings/mine` | `marketplace:read` | List your own listings |
| PUT | `/marketplace/listings/{id}` | `marketplace:write` | Update a listing |
| DELETE | `/marketplace/listings/{id}` | `marketplace:write` | Delete a listing |
| GET | `/marketplace/sales` | `marketplace:read` | Your sales history |
| GET | `/marketplace/payouts` | `marketplace:read` | Your payouts |
| POST | `/marketplace/payouts` | `marketplace:payout` | Request a payout |
| GET | `/ads/campaigns` | `ads:read` | List ad campaigns |
| POST | `/ads/campaigns` | `ads:write` | Create a campaign |
| POST | `/ads/creatives` | `ads:write` | Upload an ad creative |
| GET | `/ads/analytics` | `ads:read` | Full ad analytics — overview, daily, byCountry, byDevice, byServer, byCampaign, hourly |
| POST | `/ads/deposit` | `ads:write` | Deposit ad credit (Stripe or OxaPay) |
| POST | `/account/transfer` | `account:delete` | Transfer the account to another email (requires '*' scope) |
| POST | `/account/discord/unlink` | `account:link` | Unlink the linked Discord account |
| POST | `/account/discord/relink` | `account:link` | Get a Discord OAuth URL to re-grant guilds scope |
| GET | `/account/verified-emails` | `account:read` | List the user's verified alert-recipient emails |
| POST | `/account/verified-emails` | `account:write` | Send a verification link to an email so it can be used as an alert recipient (24h expiry) |
| POST | `/account/verified-emails/verify` | `account:write` | Confirm an email-verification token sent to the email |
| DELETE | `/account/verified-emails/{id}` | `account:write` | Remove a verified email from the registry |
| POST | `/servers/{id}/refresh-discord` | `servers:write` | Re-fetch the guild's name/icon/memberCount from Discord |
| GET | `/servers/{id}/members/{memberId}` | `members:read` | Member detail — decrypted email/IP, verification history, account-age |
| GET | `/servers/{id}/members/{memberId}/reconsent-url` | `members:read` | Link that makes a member re-grant the server's currently configured OAuth scopes |
| POST | `/servers/{id}/members/{memberId}/kick` | `members:write` | Kick a verified member (deletes member record from RestoreHub) |
| POST | `/servers/{id}/members/{memberId}/dm` | `members:write` | Send a direct message to a single member |
| POST | `/servers/{id}/members/{memberId}/pull` | `members:pull` | Pull a single member back into the source guild |
| POST | `/servers/{id}/members/{memberId}/blacklist` | `blacklist:write` | Blacklist a member (server-scoped by default) |
| POST | `/servers/{id}/mass-verify` | `members:mass-verify` | Enqueue a mass-verify job (returns 202 + jobId; poll /v1/jobs/{jobId}) |
| POST | `/servers/{id}/massdm` | `members:massdm` | Enqueue a mass-DM job (returns 202 + jobId; poll /v1/jobs/{jobId}) |
| GET | `/jobs/{jobId}` | `audit:read` | Get the status + result of a queued mass-action job (mass-verify, mass-DM) |
| GET | `/audit-log` | `audit:read` | Account-scoped audit log (paginated, filterable) |
| GET | `/servers/{id}/audit-log` | `audit:read` | Server-scoped audit log |
| GET | `/jobs` | `audit:read` | Active + recent pull and backup jobs across your servers |
| GET | `/servers/{id}/backups/{backupId}` | `backups:read` | Get a single backup (full snapshot) |
| DELETE | `/servers/{id}/backups/{backupId}` | `backups:write` | Delete a backup |
| GET | `/servers/{id}/backup-schedule` | `backups:read` | Get the backup schedule for this server |
| POST | `/servers/{id}/backup-schedule` | `backups:write` | Create or replace the backup schedule (Premium+ required) |
| PUT | `/servers/{id}/backup-schedule/{scheduleId}` | `backups:write` | Update the backup schedule |
| DELETE | `/servers/{id}/backup-schedule/{scheduleId}` | `backups:write` | Delete the backup schedule |
| GET | `/blacklist` | `blacklist:read` | Account-level blacklist entries |
| POST | `/blacklist` | `blacklist:write` | Create an account-level blacklist entry |
| DELETE | `/blacklist/{id}` | `blacklist:write` | Delete an account-level blacklist entry |
| GET | `/servers/{id}/blacklist` | `blacklist:read` | List server-scoped blacklist entries |
| POST | `/servers/{id}/blacklist` | `blacklist:write` | Blacklist a Discord user (defaults to server-scoped) |
| DELETE | `/servers/{id}/blacklist/{blacklistId}` | `blacklist:write` | Remove a server-scoped blacklist entry |
| GET | `/discord/guilds` | `discord:read` | Your Discord guilds (admin / manage_guild only) |
| GET | `/servers/{id}/discord-channels` | `discord:read` | Text channels visible to the server's bot |
| GET | `/servers/{id}/discord-roles` | `discord:read` | Assignable roles via the server's bot |
| GET | `/pull/roles` | `discord:read` | Available roles in a destination guild for filtering a pull |
| GET | `/pull/target-servers` | `discord:read` | Candidate destination servers for a pull (uses given bot) |
| GET | `/bots/{botId}` | `bots:read` | Get a custom bot |
| PUT | `/bots/{botId}` | `bots:write` | Update a custom bot |
| DELETE | `/bots/{botId}` | `bots:delete` | Delete a custom bot |
| PUT | `/bots/{botId}/presence` | `bots:write` | Set bot presence (status + activity) |
| POST | `/bots/{botId}/transfer` | `bots:delete` | Transfer bot ownership (also moves all servers using it; requires bots:delete) |
| GET | `/bots/{botId}/guilds` | `bots:read` | Discord guilds this bot is currently in (excludes already-registered) |
| GET | `/bots/{botId}/guilds/{guildId}/roles` | `bots:read` | Assignable roles for a guild via this bot |
| POST | `/billing/portal` | `billing:write` | Get a Stripe billing-portal URL |
| POST | `/billing/resume` | `billing:write` | Resume a cancelled subscription |
| GET | `/marketplace/orders` | `marketplace:read` | Order history (buyer or seller) |
| POST | `/marketplace/orders` | `marketplace:write` | Create an order (purchase a listing) |
| GET | `/marketplace/reviews` | `marketplace:read` | Reviews left on your listings |
| POST | `/marketplace/listings/{id}/reviews` | `marketplace:write` | Post a review for a purchased listing |
| GET | `/marketplace/payouts/summary` | `marketplace:read` | Payout balance + history + eligibility |
| GET | `/ads/campaigns/{id}` | `ads:read` | Get a single ad campaign |
| PUT | `/ads/campaigns/{id}` | `ads:write` | Update an ad campaign |
| DELETE | `/ads/campaigns/{id}` | `ads:write` | Delete an ad campaign |
| POST | `/ads/campaigns/{id}/pause` | `ads:write` | Pause a campaign |
| POST | `/ads/campaigns/{id}/resume` | `ads:write` | Resume a paused campaign |
| GET | `/ads/campaigns/{id}/audience` | `ads:read` | Audience breakdown — countries, devices, unique users |
| GET | `/ads/campaigns/{id}/cpm-insights` | `ads:read` | CPM competitive insights for this campaign |
| GET | `/ads/campaigns/{id}/suggested-bid` | `ads:read` | Suggested CPM bid based on competing campaigns |
| GET | `/ads/campaigns/{id}/publisher-insights` | `ads:read` | Top publisher servers serving this campaign |
| GET | `/ads/campaigns/{id}/report` | `ads:read` | Performance report (default 30 days) |
| PUT | `/ads/creatives/{id}` | `ads:write` | Update an ad creative |
| DELETE | `/ads/creatives/{id}` | `ads:write` | Delete an ad creative (must keep ≥ 1 per campaign) |
| POST | `/upload` | `upload:write` | Upload an image asset to the CDN (multipart/form-data; PNG, JPG, WebP, GIF; max 5MB) |
| GET | `/api-keys/me` |  | Describe the calling API key |
| GET | `/api-keys` | `*` | List API keys for the account (requires '*' wildcard scope) |
| POST | `/api-keys` | `*` | Create a new API key (requires '*' wildcard scope) |
| PUT | `/api-keys/{id}` | `*` | Update an API key (requires '*' wildcard scope; cannot modify the key in use) |
| DELETE | `/api-keys/{id}` | `*` | Revoke an API key (requires '*' wildcard scope; cannot delete the key in use) |

Known spec gaps (the server code wins): `POST /servers/{id}/backups` needs `backups:write`; the backup schedule lives at `/servers/{id}/backup-schedule`.
