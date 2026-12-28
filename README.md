# Full-stack TypeScript starter

[![Built with dot-agents](https://img.shields.io/badge/built_with-dot--agents-176552)](https://github.com/hidsp/dot-agents)

Start a Next.js App Router project with one set of instructions for Claude Code, Cursor, Codex CLI, Windsurf, Cline and GitHub Copilot. The example turns a title into a URL slug through both a server-rendered form and a JSON endpoint.

## Use this template

1. Select **Use this template → Create a new repository** on GitHub. Clone your new repository and open its root.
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

Edit rules in `.agents/rules/` and list new files in the manifest. Edit skills in `.agents/skills/`. Claude Code exposes `/create-api-route` after sync. Run `npm run agents:sync`, review the Git changes and commit the source and generated outputs together. Use `npm run agents:diff` to detect drift and `npm run agents:doctor` to check configuration. PRs run both along with lint, strict type checking, tests and a production build.

## Agent access

Claude Code and Cursor launch the [bundled MCP server](vendor/README.md) from the project root after npm ci. Review the generated client configs before trusting them. Ask the agent to edit the Markdown with its file tools, preview with `agents_sync` and `dryRun: true`, apply the reviewed sync and verify with `agents_doctor`. MCP can write configs. Append `--read-only` to the server args in the source TOML and resync to restrict it. Codex receives AGENTS.md. MCP targets are scoped to avoid changing home settings.

MIT licensed. See [dot-agents](https://github.com/hidsp/dot-agents) for CLI and remote pack documentation.
