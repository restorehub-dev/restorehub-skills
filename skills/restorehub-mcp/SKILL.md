---
name: restorehub-mcp
description: "Use when connecting Claude Code, Claude Desktop, Cursor or another MCP client to the Restore Hub MCP server (https://mcp.restorehub.net/mcp), choosing API key scopes for an agent, or deciding how an agent should handle destructive Restore Hub tools. Trigger on \"Restore Hub MCP\", \"mcp.restorehub.net\", \"connect Claude to Restore Hub\"."
---

# Restore Hub MCP server

The MCP server is a thin proxy over the public v1 API: every tool call runs with your API key's scopes.

## Claude Code

```bash
claude mcp add --transport http restorehub https://mcp.restorehub.net/mcp \
  --header "Authorization: Bearer $RESTOREHUB_API_KEY"
```

or `.mcp.json`:

```json
{ "mcpServers": { "restorehub": { "type": "http", "url": "https://mcp.restorehub.net/mcp",
  "headers": { "Authorization": "Bearer ${RESTOREHUB_API_KEY}" } } } }
```

Self-hosted / stdio: see https://github.com/restorehub-dev/restorehub-mcp.

## Pick scopes for the agent's job

| Job | Scopes |
|---|---|
| Read-only assistant | `servers:read members:read backups:read analytics:read widget:read` |
| Config helper | above + `servers:write verify-page:write widget:write firewall:write` |
| Backup operator | `backups:read backups:write` (+ `backups:restore` only if a human approves each restore) |

Avoid `*`. Mint a separate key per agent so you can revoke one.

## Agent behaviour

1. Call `GET /api-keys/me` (or the matching tool) first, and plan from `scopes` and `writesAllowed`.
2. Destructive scopes (`servers:delete`, `backups:restore`, `members:pull`, `templates:apply`, `bots:delete`,
   `marketplace:payout`, `account:delete`): describe the effect, wait for an explicit yes.
3. On `403 details.requiredScope`, tell the user which scope is missing. Don't route around it.
4. Dry-run widget changes (`dryRun: true`) and show the diff before saving.

Example: https://github.com/restorehub-dev/restorehub-ai-agent-quickstart
