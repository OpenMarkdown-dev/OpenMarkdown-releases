# Connect your agent

Your agent reaches OpenMarkdown through its MCP server, `openmd mcp`, named `openmarkdown` in every client (it shows as **OpenMarkdown**). It is the app you already installed, answering over stdio: nothing new is downloaded and nothing goes over the network. Connect once per agent.

Want Claude, ChatGPT or Gemini on the web or your phone to use your notes instead? That goes through OpenMarkdown Anywhere: see [Claude](/docs/start/connect-claude/), [ChatGPT](/docs/start/connect-chatgpt/) or [Gemini](/docs/start/connect-gemini/).

This works on macOS and Linux. Agents in your own terminal also need the [command-line tool turned on](/docs/start/install/#turn-on-the-command-line-tool).

## From the intercom

On macOS and Linux, the quickest way is the app itself. Press <kbd>⇧⌘A</kbd> to open the intercom: it lists the agents installed on this computer, one row each. A row that still needs OpenMarkdown says so under its name. Clicking it connects OpenMarkdown in the sidebar terminal, then starts the agent:

- Claude Code: installs the plugin (the two commands under [Claude Code](#claude-code) below).
- Codex: registers the MCP server (`codex mcp add openmarkdown -- openmd mcp`).

**See what runs** shows the exact commands before you click, with how to remove them. OpenCode needs no step: when the intercom starts it, OpenMarkdown is connected for that one session, and your OpenCode config is left as it is.

## Desktop chat apps (macOS)

Open **Settings** (<kbd>⌘,</kbd>) → **AI**. Under **Chat apps** there is one row per chat app: its state, one button and a **⋯**. Nothing is registered until you click; **⋯ → See what runs** shows the exact commands first. An app that is not installed shows **Download**, which opens the vendor's own download page.

- **ChatGPT:** **Connect** registers the MCP server with the Codex command-line tool that ships inside ChatGPT (ChatGPT and Codex share `~/.codex/config.toml`), then opens a new ChatGPT thread. Once connected, the row reads **Connected** and the button **Open**. If an `openmarkdown` entry is already there, nothing is changed, unless that entry is one OpenMarkdown made and its `openmd` can no longer be found: then the row reads **Needs repair**, and **Repair** registers it again by full path. An entry OpenMarkdown made under its old name, `openmd`, also reads **Needs repair**: **Repair** removes it and registers `openmarkdown` in its place (settings you changed by hand on that entry are not carried over). **⋯ → Remove from ChatGPT** removes only the entry OpenMarkdown made (the same as `codex mcp remove openmarkdown`).
- **Claude:** **Install** makes a Desktop Extension (`OpenMarkdown.mcpb`) and hands it to Claude, which shows its own install dialog. The extension contains no copy of `openmd`: it runs the one inside your OpenMarkdown app, so it stays current as the app updates. Remove it in Claude → Settings → Extensions (**⋯ → Remove from Claude** shows the same, under the row).

Both register the app's own `openmd` by its full path (for example `/Applications/OpenMarkdown.app/Contents/MacOS/openmd`), so they do not need the command-line tool turned on. If you move OpenMarkdown.app, connect again.

## Let your agent do it

For an agent you run in your own terminal, paste this to it (any agent that can read a web page):

```text
Read openmarkdown.dev/install to install OpenMarkdown and open my first note
```

It checks that `openmd` is there, connects itself, and opens your Welcome note. If `openmd` is missing, it stops and tells you what to turn on.

Or connect by hand:

## Claude Code

Claude Code gets the full plugin: the MCP tools plus a [skill and slash commands](/docs/agent/plugin-skills/) that teach it when to use them.

```sh
claude plugin marketplace add OpenMarkdown-dev/OpenMarkdown-releases
claude plugin install openmarkdown@openmarkdown
```

The plugin is Markdown only: no hooks, no scripts that run on their own, no network calls. [Read its source](https://github.com/OpenMarkdown-dev/OpenMarkdown-releases/tree/main/plugin) before you install it if you like.

Tools only, without the skill:

```sh
claude mcp add openmarkdown -- openmd mcp
```

## Codex

```sh
codex mcp add openmarkdown -- openmd mcp
```

Or in `~/.codex/config.toml`:

```toml
[mcp_servers.openmarkdown]
command = "openmd"
args = ["mcp"]
```

## OpenCode

In `opencode.json` (one project) or `~/.config/opencode/opencode.json` (everywhere):

```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "openmarkdown": { "type": "local", "command": ["openmd", "mcp"], "enabled": true }
  }
}
```

## Any other MCP client

Have it start `openmd mcp` over stdio, with no arguments:

```json
{ "command": "openmd", "args": ["mcp"] }
```

Agents other than Claude Code get the [MCP tools](/docs/reference/mcp-tools/) and no skill; their tool descriptions say when to use each one.

## Connected before 0.16.3?

The server used to be named `openmd`. An entry OpenMarkdown made itself moves to `openmarkdown` the next time you click its row (Codex in the intercom, ChatGPT under **Chat apps**); the click shows `codex mcp remove openmd` and the new `codex mcp add` first. An entry you added by hand stays as it is: remove it (for example `claude mcp remove openmd` or `codex mcp remove openmd`) and add it again with the name above, so the client does not list OpenMarkdown twice.

## Check it worked

Ask your agent:

```text
What do I have open in OpenMarkdown?
```

It should name your open folder and file. If it says OpenMarkdown is not running, open the app and ask again. More in [Troubleshooting](/docs/help/troubleshooting/).
