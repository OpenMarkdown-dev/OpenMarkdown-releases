# Changelog

What changed in each release, newest first. Download the latest from the [home page](/#download).

## 0.17.0

*(Screenshot: OpenMarkdown Anywhere: your notes, anywhere)*

OpenMarkdown Anywhere: your notes, anywhere
- Sync a folder between your Macs, free to start
- Edit your notes from Claude, ChatGPT or Gemini, even on your phone
- PDFs already in a synced folder start uploading and count toward storage
- Linux: the app now needs only glibc 2.35 (Ubuntu 22.04, Debian 12 and newer)

## 0.16.7

*(Screenshot: Drag Homes and panels into your favorite order)*

Drag Homes and panels into your favorite order
- Export saves straight to a file, with a new look and PDF bookmarks
- Settings adds Images, Shortcuts and About & updates pages
- Note windows open with their text, under a quieter top row
- Right-click menus now have icons and shortcuts

## 0.16.6

*(Screenshot: Introducing the new right sidebar)*

Introducing the new right sidebar
- A folded card still shows what it's doing
- Fixed cases where typing with a Chinese input method dropped or jumped text

## 0.16.5

*(Screenshot: Note windows: give any note its own window)*

Note windows: give any note its own window
- Drag a tab out, or right-click › Move to new window; drag its name back to return
- Windows remember their size and place; Window › Reset to Default Size puts one back
- Help › Send feedback

## 0.16.4

*(Screenshot: Intercom 2.0: fewer tokens, true status, and a Stop button)*

Intercom 2.0: fewer tokens, true status, and a Stop button
- No more listening loop: the app hands your message to the agent when it's free
- Listening / busy now shows what the agent is really doing; press Stop to end its turn
- Works with your favorite: Claude Code, Codex and OpenCode, or an @agent task in a note
- Back and forward arrows at the top left; line numbers in source mode

## 0.16.3

*(Screenshot: New UI: Fewer lines. More room to write.)*

New UI: Fewer lines. More room to write.
- Hover Homes to jump between folders
- Spellcheck, now on Windows
- Send with Enter or ⌘Enter; IME-safe
- Notices now wait until you've read them

## 0.16.2

Meet the new OpenMarkdown MCP, for better co-editing
- Agents change only the words they mean, so your typing elsewhere is never lost
- With the app closed, agents still edit notes on disk and keep your editor's saves
- Agent tools renamed: read_note, edit_note, create_note, run_app_command

## 0.16.1

*(Screenshot: Widen your text view)*

Widen your text view
- Text width: Standard or Wide, in Settings or from the command palette
- Mermaid: Large diagrams wait for Render instead of slowing typing
- Property edits always save as valid YAML

## 0.16.0

Diagrams in your notes, and notes you can share
- Mermaid code blocks now draw as diagrams
- Export a note as one HTML, PDF on macOS
- Share through the macOS share sheet

## 0.15.6

The window comes to the desktop you're on
- One setup card: open .md files here, install openmd, write agent prompts with ⌃G
- Menu-bar icon: left-click summons the window to your desktop, right-click shows the menu
- ⌥⌘M shrinks the window to a mini size; narrow windows get a compact top row
- Tables now show strikethrough and math inside cells

## 0.15.5

*(Screenshot: Images open beside your document + a new Welcome guide)*

Images open beside your document + a new Welcome guide
- Images open in a viewer next to the document
-  ⌘⇧T now brings closed folders from the home list
- Fixed: pinyin in an empty list item, code fonts, the window bouncing on hard scroll

## 0.15.4

Change card is now available
- Korean is now a full UI language
- Right-click in the file tree for the folder's menu
- Updates now route by region

## 0.15.3

### What's new

**Intercom**

- Improved intercom UI
- Fixed codex mcp

## 0.15.2

### What's new

**Editor**

- Each tab keeps its own undo history, folds and selection. Switching tabs and back no longer loses them.
- A file you reopen comes back where you left it.
- Drag an image's bottom-right corner to resize it. Letting go writes the width into the file (`|W`), and one undo puts it back. 
- Images without a size now scale with the editor zoom.

**Menu bar**

- When an agent in a terminal finishes or replies while you are in another app, the icon gets an orange dot and the menu lists the session at the top. Clicking it takes you there.
- New submenus: Terminals (sessions grouped by home) and Homes (open a home, or one of its recent files).
- New Note from Clipboard (macOS) starts a note with the copied text.
- On macOS the icon is a plain `#M` that follows light and dark menu bars.

## 0.15.1

### What's new

**Editor**

- Spell checking for English on macOS
	- turn it on in Settings → Appearance.
    - Misspelled words get a dotted red underline; right-click one for up to five corrections.
    - Code, links, formulas and frontmatter are left alone.
- Images inside table cells now show as images, sizes included (write `![alt\|120](image.png)` inside a table).
- `![alt|300](image.png)` shows the image 300 wide, and `|300x200` sets both sides. A width larger than the picture enlarges it; nothing gets wider than the text column.

**Workspace**

- The file tree follows the disk: files created, renamed or deleted elsewhere show up without a refresh.
- Opening the terminal panel (macOS and Linux) starts a shell straight away. Closing its last tab closes the panel.

## 0.15.0

### What's new

**Terminal**

- The right side panel now has a terminal (macOS and Linux). `+` opens a shell, and agents started from the intercom run in their own tab.
- Each session gets an animal name drawn at random, never shared by two open sessions.
- An agent's tab shows its icon: an orange arc while it works, a blink while it starts, grey once it exits.
- After a restart, the terminal offers to reopen the agent that was last there.

**Homes**

- Every file opens in its home: the nearest opened folder, else the nearest `.git` folder, else its own folder. 
- Closing the last tab leaves the home's empty page, and typing there creates the note.

**Editor**

- Frontmatter shows as editable properties: one row per property, edited in place, the rest of the YAML left untouched.
- Skill mode is sunset.
- Table cells are edited in place with live preview, and the arrow keys move between cells.
- Folding a list item folds its whole subtree.

## 0.14.0

### What's new

- **agent co-edit sidecar**
    - right side panel to launch/monitor/chat with terminal agent (connected over MCP)
    - the conversation clears on quit
    - `/openmarkdown:listen` starts an agent listening on a workspace (plugin 0.6.0).

- **workspaces**
    - support for multiple folders/workspace 
    - left side panel update: a dropdown at the top of the sidebar and a collapsible rail

- **Look and layout**
    - unified icon sizes, buttons and menus
    - Settings is regrouped into five groups, with rows measured against one ruler.

### Minors

- The `openmd` sidecar now reads JSON-RPC notifications, so a cancelled agent stops leaving a ghost listener behind.

## 0.13.11

### What's new

#### Formatless copy
- Cmd/Ctrl+Shift+C copies the selection as rendered plain text, in any editor mode.
- Right-clicking a selection in the editor offers "Copy as plain text" and "Copy as Markdown source"; both are in the command palette under the same names.
- 0.13.9 reading mode copying is reverted.

### Minors

- Selected text stays readable in dark mode. Since dark mode shipped it was drawn dark-on-dark and effectively vanished.
