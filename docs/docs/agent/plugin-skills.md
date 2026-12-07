# Plugin skills

The Claude Code plugin `openmarkdown` adds one skill and three slash commands on top of the MCP tools. It is Markdown only: no hooks, nothing that runs on its own. Other agents get the [MCP tools](/docs/reference/mcp-tools/) without these.

## Skills

Claude Code reads a skill's description to decide when to use it; you do not call it yourself.

| Skill | When Claude uses it |
| --- | --- |
| `using-openmarkdown` | Use when producing or editing markdown documents for a user who has OpenMarkdown installed — put documents in front of them via open_file/reveal, sense what they are looking at via get_context, find notes on this computer and in their cloud copy via list_files/search, edit notes they may have open with content-anchored edit_note edits (exact text, or a section) instead of whole-file rewrites, respond correctly to running:false/degraded/NO_WINDOW states instead of retrying or guessing, answer messages from the user's OpenMarkdown sidebar (a user message starting with [OpenMarkdown intercom]) with post_message, and — only when the user asks you to watch a file — hold it open as a live inbox with wait_for_change instead of polling. |

## Slash commands

Type these in Claude Code.

| Command | What it does |
| --- | --- |
| `/openmarkdown:co-edit [file]` | Co-edit a markdown file with the user — put it in front of them, make the edits, handle their @agent markers, and watch it only if they ask. |
| `/openmarkdown:show [note title or topic]` | Put what you just produced in front of the user — land it in a file and open it, no "save it first" dance. |
| `/openmarkdown:status` | One-line connectivity check — is OpenMarkdown reachable, what version, and how many files are you watching. |
