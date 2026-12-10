---
name: restorehub-cli
description: "Use when driving Restore Hub from a terminal or shell script with the restorehub command (@restorehub/cli). Covers login with an rh_ key, JSON output for scripts, and the raw api escape hatch for any v1 endpoint. Trigger on \"restorehub CLI\", \"@restorehub/cli\", \"script Restore Hub from bash\"."
---

# Restore Hub CLI (`restorehub`)

```bash
npm install -g @restorehub/cli
export RESTOREHUB_API_KEY=rh_...          # or: restorehub login
restorehub --help                         # the command list is the source of truth; check it first
```

Command names may change while the CLI is pre-1.0. When unsure, use the raw request form, which maps 1:1 to the
REST API (paths under `/api/v1`), or plain curl:

```bash
curl -s https://api.restorehub.net/api/v1/api-keys/me -H "Authorization: Bearer $RESTOREHUB_API_KEY" | jq
curl -s -X POST https://api.restorehub.net/api/v1/servers/$SERVER/backups \
  -H "Authorization: Bearer $RESTOREHUB_API_KEY" -H "content-type: application/json" -d '{"name":"manual"}'
```

Scripting rules:
- Keep the key in the environment, never in shell history or committed scripts.
- Pipe JSON through `jq`; check the HTTP status (`curl -w '%{http_code}'`) before using the body.
- Destructive commands (restore, pull, delete) need a human yes. Don't put them in unattended cron
  without a dedicated key that has only that scope.
- In CI, prefer the GitHub Action: https://github.com/restorehub-dev/restorehub-github-action
