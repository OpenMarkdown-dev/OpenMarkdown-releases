# Command palette

Press <kbd>⌘P</kbd>. One box does three things, picked by the first character you type:

| Type | To |
| --- | --- |
| a name, or a path | open a file |
| `@` | jump to a heading in this note |
| `>` | run a command |

<kbd>⇧⌘P</kbd> opens it straight on commands. The chips under the box show which mode you are in; <kbd>←</kbd> and <kbd>→</kbd> switch between them.

## Files

Matching is fuzzy: `lpl` finds `launch-plan.md`. With nothing typed, the list shows the files you opened most recently. Paste a full path to open any file on your disk.

No match? <kbd>⇧↩</kbd> creates a note with the name you typed.

## Headings

`@` lists the headings of the open note. Pick one to scroll to it.

## Commands

`>` lists everything the app can do, grouped by what it acts on (File, Edit, Table, View, Theme, Tab and so on), with its shortcut where it has one. Type and each match shows its group in front, like **Theme: Dark**; the group's name finds its commands too. A command that can't run right now is greyed out, with the reason. Some to try:

- **File: Open daily note**
- **Edit: Insert Callout Note**
- **File: Copy path**
- **Theme: Dark**
- **Help: Open Welcome guide**

Your agent can run the same commands with the [`run_app_command`](/docs/reference/mcp-tools/#run_app_command) tool.
