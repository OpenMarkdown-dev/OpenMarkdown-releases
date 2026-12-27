# Settings

Open Settings with the gear at the bottom of the sidebar, or press <kbd>⌘,</kbd>. The pages are listed on the left. Changes apply as you make them; there is no Save button. On Windows, the settings for agents and the command line are not shown.

## General

| Setting | What it does |
| --- | --- |
| Language | The interface language. Takes effect after a relaunch. |

**Appearance**

| Setting | What it does |
| --- | --- |
| Theme | Follow system, Light or Dark. |
| Text width | Standard, or Wide: the text grows with the window, so wide tables and code fit. |
| Margin outline | A faint outline of the note in the left margin. Hides when the window is narrow. |

**Writing**

| Setting | What it does |
| --- | --- |
| Check spelling | A dotted red line under misspelled words; right-click for suggestions. macOS and Windows. |

**Files**

| Setting | What it does |
| --- | --- |
| Scratch folder | Where new notes go when they don't belong to a folder you opened. Default `~/OpenMarkdown`. |
| Stay in menu bar | Keeps OpenMarkdown running in the menu bar (the system tray on Linux and Windows) after you close the window, so files reopen instantly. |

**Export**

| Setting | What it does |
| --- | --- |
| Paper | For PDF: by region, A4 or Letter. macOS only. |
| Color | For HTML, PDF and PNG: Light, or Match theme. |
| Margins | For PDF: Narrow, Normal or Wide. macOS only. |

## Images

| Setting | What it does |
| --- | --- |
| A separate image folder for each note | Off (default): a pasted or dropped image goes into `attachments/` beside the note, shared by the notes in that folder. On: into a folder named after the note (`Meeting notes/` for `Meeting notes.md`). Either way the image stays beside the note and moves with it. A change applies to new images only. |
| Use the date as the image name | Off (default): images are named by a content fingerprint (`img-…`), so the same image is stored once. On: by the date and time (`img-20261225-131500.png`). An existing file is never overwritten. |
| Load web images automatically | On by default. Off: each web image shows a placeholder and loads when you click it. |

## Shortcuts

Every keyboard shortcut, searchable. Press <kbd>⌘/</kbd> anywhere to open Settings on this page with the search box ready (press it again to close Settings). See [Keyboard shortcuts](/docs/reference/shortcuts/).

## AI

Under **Coding agents**. macOS and Linux; on Windows the Default agent row is there and says agent co-editing is coming.

| Setting | What it does |
| --- | --- |
| Default agent | The agent listed first in the intercom, marked **Last used**. Follows whichever you started last, until you pick one. If no agent is found it is greyed out and points you to [Connect your agent](/docs/start/connect/). |
| Send key | Which key sends your message in the intercom. The Enter that picks an input-method candidate never sends. |

Below them, **Connection** lists each agent that can reach your notes and how (through the OpenMarkdown plugin or connector).

## System integration

| Setting | What it does |
| --- | --- |
| Default app for .md | Makes OpenMarkdown open `.md` files when you double-click them. Turning it off hands them back to the app before. macOS only. |
| Command-line tool (openmd) | Puts `openmd` on your PATH, for agents and scripts in your own terminal. macOS and Linux. |
| Write agents' long prompts in OpenMarkdown (⌃G) | Makes Claude Code's and Codex's <kbd>⌃G</kbd> open the prompt in OpenMarkdown. It writes into each agent's own config (`~/.claude/settings.json`, `~/.codex/.env`), not your shell, so `git commit` keeps its editor. An editor you set yourself is left alone. See [`$EDITOR` handoff](/docs/agent/editor-handoff/). macOS and Linux. |
| Editor for every terminal tool | Adds `VISUAL` (and `EDITOR`, unless you set your own) pointing at `openmd --wait` to your shell's startup file, in a marked block it can remove again. Every tool in a new terminal that asks for an editor then opens OpenMarkdown — `git commit` included. It never overwrites a `VISUAL` you set yourself. Needs the command-line tool. macOS and Linux. |

## About & updates

The version (click it to see what's new), the changelog of the ten most recent releases (the rest are on the [Changelog](/docs/help/changelog/) page), and Keyboard shortcuts, Open Welcome guide and Send feedback.
