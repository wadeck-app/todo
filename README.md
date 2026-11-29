# todo

A small todo list for AI agents: an agent adds items (name, description, priority, dependency, status), lists them and asks for the next one. The user sees where each agent stands, and an agent cannot end its turn while an item is open or in progress.

| Package | Role |
|---|---|
| `packages/todo-core` | Item model, local store, next-item rule |
| `packages/todo-cli` | `todo` command (add, list, next, status, check, install) |
| `packages/todo-mcp` | MCP server (stdio) over the core |
| `packages/app-module-todo` | app-core module showing the lists of all agents |

Node >= 24, TypeScript, JS-only packages (no native binary). Packages are published on GitHub Packages (`@wadeck-app`).

This repo is built by the software factory running on a separate machine; see `CLAUDE.md`.
