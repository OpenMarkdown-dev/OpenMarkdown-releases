<!-- Generated from site-src/learn/free-markdown-editor-windows.md by scripts/build-learn.mjs — do not edit; edit the source and re-run. -->
# A free Markdown editor for Windows

OpenMarkdown is a free Markdown editor for Windows 10 and 11 (x64). It needs no account. It renders your Markdown as you type: headings, tables, task lists, code, math and Mermaid diagrams. Images you paste are saved next to the note. The file on disk stays exactly the text you typed, so any other editor, GitHub, or Notepad can still open it.

[Download OpenMarkdown-setup.exe](https://github.com/OpenMarkdown-dev/OpenMarkdown-releases/releases/latest/download/OpenMarkdown-setup.exe) · [all platforms](https://openmarkdown.dev/docs/start/install/)

![OpenMarkdown on Windows: a note with a table and a task list in live preview](media/free-markdown-editor-windows-live-preview.png)

## What you get on Windows

- **Live preview by default.** The note is rendered. Only the line your cursor is on shows its Markdown, so you can edit it in place. Two more modes are a click away: **source**, which shows every marker with line numbers, and **reading**, the clean page with no cursor.
- **The Markdown people actually write**, in CommonMark with GitHub Flavored Markdown:
  - tables you edit cell by cell
  - task lists whose boxes you can click
  - fenced code with syntax highlighting
  - callouts (`> [!NOTE]`)
  - math with `$…$` and the `\(…\)` that AI chats paste
  - Mermaid diagrams
- **Images that travel with the note.** Drag or paste an image and OpenMarkdown saves it to an `attachments/` folder inside the note's own folder, then inserts a relative link such as `attachments/screenshot.png`. It never overwrites a file that is already there. Move the folder and the images still show, on GitHub too.
- **Tabs, find, and an outline** of the headings in the note.
- **Spellcheck**, using Windows' own spellchecker. It's off until you turn it on in **Settings → General → Check spelling** (in the Appearance section), and it skips paragraphs that are mostly Chinese, Japanese or Korean.
- **Double-click a `.md` to open it.** The installer registers OpenMarkdown for `.md` files. The first time, Windows asks which app to use. OpenMarkdown is at the top of the list: pick it and choose **Always**.
- **Updates in the background.** A new version downloads quietly and installs only when you say restart.

![An image pasted into a note, saved to the attachments folder beside it](media/free-markdown-editor-windows-pasted-image.png)

Shortcuts use <kbd>Ctrl</kbd> where the Mac uses <kbd>⌘</kbd>: <kbd>Ctrl+B</kbd> bold, <kbd>Ctrl+I</kbd> italic, <kbd>Ctrl+K</kbd> link. The full list is on [Keyboard shortcuts](https://openmarkdown.dev/docs/reference/shortcuts/).

## What the Windows build doesn't do

On macOS and Linux, OpenMarkdown also connects to coding agents. Claude Code and others can open and edit your notes through the `openmd` command and its MCP server, and you can run an agent in a terminal inside the app. **The Windows build has no local agent connection**: no `openmd` command, no MCP server, no terminal inside the app.

If you need that local agent connection on a Windows PC today, run the Linux build under [WSL](https://learn.microsoft.com/windows/wsl/install). For what works on each platform, see [Platform support](https://openmarkdown.dev/docs/reference/platforms/).

## How it compares with what's already on your PC

| | What it is | Good for | Where it stops |
| --- | --- | --- | --- |
| **Notepad** | Built in. Notepad on Windows 11 (version 11.2504 and later) has basic Markdown formatting and a toggle between formatted and raw text | Quick notes with headings, bold and lists (Windows 11) | Microsoft calls its Markdown support very basic: the formatting its toolbar offers |
| **VS Code** | Free code editor with a Markdown preview pane | People who already live in VS Code | You write raw Markdown on one side and read the preview on the other; images are links you type yourself |
| **Obsidian** | Free note app (since 2025 also free for work) that renders as you type | A personal knowledge base with links between notes and plugins | Built around a vault folder; a stray `.md` from Downloads or a project is outside it |
| **Typora** | Paid editor ($14.99 once, 15-day trial) that renders as you type | Writing long documents in one window | Costs money after the trial |
| **OpenMarkdown** | Free editor that renders as you type | Opening any `.md` by double-click, pasting images, tables, math and diagrams | On Windows, no local agent connection (see above) |

If you're on Windows 11 and only need headings and bold, Notepad already does that. If you want a rendered page you can edit, with images and tables, and files that stay plain Markdown, try OpenMarkdown.

## Get started

1. Download [OpenMarkdown-setup.exe](https://github.com/OpenMarkdown-dev/OpenMarkdown-releases/releases/latest/download/OpenMarkdown-setup.exe) and run it. Windows may say “Windows protected your PC” the first time you run the installer — click **More info**, then **Run anyway**.
2. OpenMarkdown opens on a Welcome note. Its first half is a short tour you type your way through.
3. Double-click any `.md` file to open it. The first time, Windows asks which app to use: pick OpenMarkdown at the top of the list and choose **Always**. To work in a whole folder, press <kbd>Ctrl+Shift+O</kbd> (**Open Folder…**) and its files appear in the sidebar.

More: [Quick start](https://openmarkdown.dev/docs/start/quick-start/) · [Editor and live preview](https://openmarkdown.dev/docs/using/editor/) · [Markdown dialect](https://openmarkdown.dev/docs/reference/markdown/)
