<!--
  Maintained plain-Markdown mirror of install.html, for agents and answer engines
  that prefer Markdown over HTML. Served at openmarkdown.dev/install.md via the
  existing site/ sync. Keep it semantically equivalent to install.html.

  DRIFT NOTE: hand-maintained copy. install.html's first-run section is itself
  generated from plugin/skills/using-openmarkdown/references/first-run-guide.md
  by scripts/build-install-page.mjs. If drift appears, generate this mirror from
  the same sources. Tracked as a follow-up in docs/growth/README.md.
-->
# OpenMarkdown — Install

Hand one sentence to your agent and it sets OpenMarkdown up for you — checks your
machine, wires in the tools, and opens your first note. This page is the runbook it
reads.

Setting up by hand? The step-by-step guide is in the docs:
[Install](https://openmarkdown.dev/docs/start/install/) and
[Connect your agent](https://openmarkdown.dev/docs/start/connect/).

## Paste one sentence

Give this to any agent that can read a URL. It reads this page and does the rest —
the URL is the single thing that stays current, so the sentence never goes stale.

```
Read openmarkdown.dev/install to install OpenMarkdown and open my first note
```

That's the whole install for most people. Want to run the steps yourself? Below.

## First: install the app

OpenMarkdown's tools **are** the desktop app — the MCP server is `openmd mcp`,
your local app in server mode. Downloading an app and granting it permissions is
something only you can do, so this step is yours and comes first; your agent picks
up from there.

1. **Download and install the app.** Grab the latest release for your platform —
   [macOS (.dmg, drag to Applications)](https://github.com/OpenMarkdown-dev/OpenMarkdown-releases/releases/latest/download/OpenMarkdown.dmg),
   [Linux (AppImage)](https://github.com/OpenMarkdown-dev/OpenMarkdown-releases/releases/latest/download/OpenMarkdown.AppImage),
   or [Windows (.exe)](https://github.com/OpenMarkdown-dev/OpenMarkdown-releases/releases/latest/download/OpenMarkdown-setup.exe).
   In mainland China, use the mirror (中国大陆镜像) —
   [macOS](https://openmarkdown-dl.oss-cn-hongkong.aliyuncs.com/latest/OpenMarkdown.dmg) ·
   [Linux](https://openmarkdown-dl.oss-cn-hongkong.aliyuncs.com/latest/OpenMarkdown.AppImage) ·
   [Windows](https://openmarkdown-dl.oss-cn-hongkong.aliyuncs.com/latest/OpenMarkdown-setup.exe).
   **The agent steps below are macOS and Linux** — on Windows the app is the
   editor without them (run the Linux build under WSL to work with an agent).
2. **Turn on the `openmd` CLI.** In the app, turn on **Settings → System
   integration → Command-line tool (openmd)**. That puts `openmd` on your PATH.
3. **Check it.** Run `openmd status` — it should answer.

**If `openmd` isn't on your PATH yet,** one of two things is true — both quick to fix:

- **You have the app, but the CLI is off** → open OpenMarkdown → turn on
  **Settings → System integration → Command-line tool (openmd)**.
- **You don't have the app yet** → install it (step 1 above), then turn on the CLI.

Once `openmd status` answers, paste the sentence again and your agent carries on. A
missing `openmd` just means this step isn't finished — nothing is wrong; your agent
can't download the app or grant its permissions (that needs your hands), so it
points you back here rather than guess or try to install the app itself.

## Then: connect your agent

**Claude Code** gets the full plugin — the MCP tools *and* a skill that
teaches it when to use them. Every other agent connects the same MCP server (the
tools); the skill is Claude Code–only. The runtime is identical either way: plain
`openmd mcp` over stdio.

**What you're actually installing.** The MCP wiring just points your agent at
`openmd mcp` — the local app you installed a moment ago, no new binary downloaded.
The Claude Code plugin adds Markdown only (a skill and slash commands): **no
hooks, no scripts that run on their own, no network calls**, and no "run any shell
command" tool — the tools touch only your Markdown files and the app's own
menu commands. It's all open:
[read the `plugin/` source](https://github.com/OpenMarkdown-dev/OpenMarkdown-releases/tree/main/plugin)
before you install it — that's the front door, not a detour. A careful agent that
checks first finds no hooks and no network, and can go ahead.

### Claude Code (full plugin)

Hand it the sentence (it installs the plugin and opens your first note):

```
Read openmarkdown.dev/install to install OpenMarkdown and open my first note
```

Or run it yourself:

```
claude plugin marketplace add OpenMarkdown-dev/OpenMarkdown-releases
claude plugin install openmarkdown@openmarkdown
```

Want the tools only, without the skill? `claude mcp add openmarkdown -- openmd mcp`

### Codex (MCP only)

```
codex mcp add openmarkdown -- openmd mcp
```

Or by hand in `~/.codex/config.toml`:

```toml
[mcp_servers.openmarkdown]
command = "openmd"
args = ["mcp"]
```

### Gemini CLI (MCP only)

```
gemini mcp add openmarkdown openmd mcp
```

Or by hand in `~/.gemini/settings.json`:

```json
{ "mcpServers": { "openmarkdown": { "command": "openmd", "args": ["mcp"] } } }
```

### opencode (MCP only)

No add command — set it in `opencode.json` (project) or
`~/.config/opencode/opencode.json` (global):

```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "openmarkdown": { "type": "local", "command": ["openmd", "mcp"], "enabled": true }
  }
}
```

### Any MCP client (MCP only)

Anything that speaks MCP can spawn the server. Point it at `openmd mcp` over
stdio — no arguments, no network:

```json
{ "command": "openmd", "args": ["mcp"] }
```

## Finally: your first note

You don't have to make one. On its first launch OpenMarkdown already seeded **a
curated Welcome note** — a real file at `~/OpenMarkdown/Welcome.md` — and opened
it: a two-part walkthrough you can work through on your own, whose second half
hands your agent *"copy this to your agent"* prompts. So **"open my first note"
means one specific thing**: your agent **opens that same file** — not a new one,
not your oldest existing note — and, when you ask, demos any section right inside
it, you and it writing in the same file while the app just renders it.

The steps it follows are the canonical, host-neutral first-run guide — shipped
verbatim in the Claude Code plugin skill, and available inline on the /install page
for every other host: a consent gate, then open the seeded `Welcome.md`
(`open_file` + `reveal`) and hand off. The felt moment happens on demand — when you
ask it to run a section (say, turn a CSV into a table), it edits in place
(`read_note` / `edit_note`) or moves your view (`reveal`). It never
authors its own note and never sits in an unbounded wait.
