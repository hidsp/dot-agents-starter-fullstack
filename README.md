# Full-stack TypeScript starter

[![CLI on npm](https://img.shields.io/npm/v/dot-agents-cli?label=CLI)](https://www.npmjs.com/package/dot-agents-cli)
[![CI](https://img.shields.io/github/actions/workflow/status/hidsp/dot-agents-starter-fullstack/agents-ci.yml?branch=main&label=CI)](https://github.com/hidsp/dot-agents-starter-fullstack/actions/workflows/agents-ci.yml)
[![License MIT](https://img.shields.io/badge/license-MIT-2864b0)](LICENSE)

Build on a working Next.js App Router project with shared instructions for [12 coding agents](#dot-agents-ecosystem). The form and JSON API share a TypeScript function to turn a title into a URL slug.

![Clone the starter, install dependencies, check agent configs and request a slug from the running Next.js server.](assets/terminal.gif)

<details>
<summary>Run the starter and try the API · Copy commands</summary>

Use Node.js 24 and a signed-in [GitHub CLI](https://cli.github.com/). Start in a directory with no existing `app` folder.

```sh
gh repo clone hidsp/dot-agents-starter-fullstack app
cd app && npm ci
npm run agents:diff
npm run dev -- --hostname 127.0.0.1
```

In a second terminal, run the request once Next.js is ready.

```sh
curl "localhost:3000/api/slug?title=Hello%20World"
```

The endpoint returns `{"slug":"hello-world"}`. Stop the server with Ctrl+C in the first terminal.

</details>

Follow the request from [the route](app/api/slug/route.ts) to [the function](lib/slug.ts), then use the [API route skill](.agents/skills/create-api-route.md) to add your own endpoint. CI checks the app and flags stale agent files.

## Use this template

1. Select **Use this template / Create a new repository** on GitHub. Clone your new repository and open its root.
2. Use Node.js 24 and npm. Run the following commands.

```sh
npm ci
npm run check
npm run dev
```

Open [the app](http://localhost:3000) or request [a sample slug](http://localhost:3000/api/slug?title=Hello%20World). The endpoint returns `{"slug":"hello-world"}`. Missing, repeated or unusable titles return HTTP 400. Use public text only since URLs may appear in logs. The example keeps ASCII letters and digits after normalization and does not guarantee uniqueness.

Run `npm run build` and then `npm start` for production. Rename the package and the project in `.agents/config.toml` when adapting the template.

## Coordinate a change

Give one agent the contract and tests in `lib/` and `tests/`. Give a second the UI in `app/page.tsx` and a third the route in `app/api/slug/route.ts`. Agree on the error shape before starting. The page and handler share the same transformation, so the page needs no internal HTTP call.

Edit rules in `.agents/rules/` and list new files in the manifest. Edit skills in `.agents/skills/`. Sync generates `create-api-route` for Claude Code, Cursor, Google Antigravity and Roo Code. Run `npm run agents:sync`, review the Git changes and commit the source and generated outputs together. Use `npm run agents:diff` to detect drift and `npm run agents:doctor` to check configuration. PRs run both along with lint, strict type checking, tests and a production build.

## Agent access

Claude Code, Cursor, Google Antigravity, Roo Code and Continue can launch the [pinned MCP server](vendor/README.md) from the project root after npm ci. Review the generated client configs before trusting them. Ask the agent to edit the Markdown with its file tools, preview with `agents_sync` and `dryRun: true`, apply the reviewed sync and verify with `agents_doctor`. MCP can write configs. Append `--read-only` to the server args in the source TOML and resync to restrict it. Codex receives AGENTS.md. MCP targets are scoped to avoid changing home settings.

## dot-agents Ecosystem

[![MCP on npm](https://img.shields.io/npm/v/dot-agents-mcp?label=MCP)](https://www.npmjs.com/package/dot-agents-mcp)
[![CLI in HOL Registry](https://img.shields.io/badge/HOL_Registry-CLI-1a7f64)](https://hol.org/registry/plugins)
[![MCP on Glama](https://img.shields.io/badge/Glama-MCP-6750a4)](https://glama.ai/mcp/servers/@hidsp/dot-agents-mcp)

| Project | Role |
| --- | --- |
| [dot-agents](https://github.com/hidsp/dot-agents) | CLI and TypeScript SDK for rules, skills, profiles and MCP configuration |
| [dot-agents-mcp](https://github.com/hidsp/dot-agents-mcp) | Companion MCP server for inspection, previews and repairs over stdio |
| [dot-agents-starter-fullstack](https://github.com/hidsp/dot-agents-starter-fullstack) | Next.js and TypeScript starter with project rules and CI checks |
| [dot-agents-pack-security](https://github.com/hidsp/dot-agents-pack-security) | Installable security rules, audit skill and disabled scanner template |

**CLI 1.4.2** supports 12 agents. The companion server is **dot-agents-mcp 0.2.2**.

| Agent | Target | Rule file |
| --- | --- | --- |
| Claude Code | `claude` | `CLAUDE.md` |
| OpenAI Codex CLI | `codex` | `AGENTS.md` |
| Cursor | `cursor` | `.cursor/rules/dot-agents.mdc` |
| Windsurf | `windsurf` | `.windsurfrules` |
| Cline | `cline` | `.clinerules` |
| GitHub Copilot | `copilot` | `.github/copilot-instructions.md` |
| Google Antigravity | `antigravity` | `.agent/rules/dot-agents.md` |
| Aider | `aider` | `CONVENTIONS.md` |
| Roo Code | `roo` | `.roo/rules/dot-agents.md` |
| Continue | `continue` | `.continue/rules/dot-agents.md` |
| Zed AI | `zed` | `.rules` |
| Amazon Q Developer | `amazonq` | `.amazonq/rules/dot-agents.md` |

[CLI commands](https://github.com/hidsp/dot-agents#cli-reference) include `init`, `sync`, `status`, `diff`, `doctor --fix`, `install <source>`, `update`, `profile list`, `profile create <name>`, `add mcp <name> --command <cmd>` and `completion <shell>`. Use `--profile <name>` with `sync`, `status`, `diff` or `doctor`. The last three also support `--json`.

MIT licensed. See [dot-agents](https://github.com/hidsp/dot-agents) for CLI and remote pack documentation.
