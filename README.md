# Restore Hub skills

[![ci](https://github.com/restorehub-dev/restorehub-skills/actions/workflows/ci.yml/badge.svg)](https://github.com/restorehub-dev/restorehub-skills/actions/workflows/ci.yml)
[![license](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

[Agent Skills](https://docs.claude.com/en/docs/claude-code/skills) that teach Claude Code (and other
SKILL.md-aware agents) to work with [Restore Hub](https://restorehub.net).

| Skill | Use it for |
|---|---|
| [login-with-restorehub](skills/login-with-restorehub/SKILL.md) | **Start here.** Login with Restore Hub (OIDC): Auth.js, Authlib, SDK helpers |
| [restorehub-api](skills/restorehub-api/SKILL.md) | REST API and SDKs, scopes, errors, pagination, safety rules |
| [restorehub-webhooks](skills/restorehub-webhooks/SKILL.md) | Signed webhooks, events, verification |
| [restorehub-widget](skills/restorehub-widget/SKILL.md) | **Deprecated.** Maintaining or migrating old widget integrations |
| [restorehub-backups](skills/restorehub-backups/SKILL.md) | Backups, schedules, diff, restore |
| [restorehub-member-pulls](skills/restorehub-member-pulls/SKILL.md) | Member pulls and cooldowns |
| [restorehub-cli](skills/restorehub-cli/SKILL.md) | The `restorehub` CLI and shell scripting |
| [restorehub-mcp](skills/restorehub-mcp/SKILL.md) | MCP server setup and agent scopes |
| [restorehub-discord-gated-access](skills/restorehub-discord-gated-access/SKILL.md) | Gate content on guild membership / roles |

## Install

Claude Code plugin marketplace:

```
/plugin marketplace add restorehub-dev/restorehub-skills
/plugin install restorehub-skills@restorehub
```

Or copy a folder from `skills/` into `~/.claude/skills/` (personal) or `.claude/skills/` (project).

## Develop

`npm test` checks every SKILL.md frontmatter (name = folder, description < 1024 chars, valid YAML) and that relative links resolve.

MIT License.
