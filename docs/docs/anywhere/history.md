# Version history and deleted files

Every note in your synced folder keeps its history in the cloud: a version every few minutes while you write, and always your latest save. Free accounts keep 7 days of history, Anywhere+ keeps 90 ([plans](/docs/anywhere/plans/)).

## Open a note's history

With a note from the synced folder open, open the right sidebar (the button at the top right, or <kbd>⌥⌘\</kbd>) and click the history button (the clock) at its top. You can also choose **File** → **Version History…**, run **Version history…** from the command palette, or right-click a file in the sidebar.

The **History** panel opens on the right, the versions grouped by day. Each one shows when it was made and where: one of your devices by name, or **Web AI** for a change made by Claude or ChatGPT.

## Bring back an earlier version

Click a version to see what restoring it would change: lines that would go are struck through in red, lines that would come back are in blue. Press **Restore this version**.

*(Screenshot: The History panel next to the note Weekly plan: versions from today and yesterday, the one from Mac mini selected, its changes shown and a Restore this version button)*

The note now holds that version, and <kbd>⌘Z</kbd> undoes the restore. The version it replaced stays in the history, marked **Before restore**, so a restore never loses anything either.

## Restore a deleted file

Deleting a file in the synced folder deletes it on your other devices too, but the cloud keeps it for as long as your history lasts. Open **Settings** → **Anywhere** and click **Deleted files** under **Sync** (or run **Recover deleted files…** from the command palette). The list shows each file with its folder, and you can search it by name or folder; **Restore** puts a file back where it was, on every device.

*(Screenshot: Settings › Anywhere › Deleted files: a search field, then Porto.md in Trips and Newsletter 12.md in Old drafts, each with a Restore button)*

## When many files disappear at once

If a large share of the synced files goes missing on a device (the folder was moved, or a drive is not mounted), sync pauses instead of deleting them everywhere. Settings › Anywhere says how many are missing and offers two ways on: **Restore from the cloud** brings them back to this device; **I deleted them — delete them in the cloud too** confirms you meant it. Until you choose, nothing is deleted from the cloud.

## Undo an AI's change

When Claude, ChatGPT or Gemini changes a note you have open, **Undo agent's last edit** in the command palette takes it back. For a note that was not open, open its history and restore the version before the **Web AI** one. How a change reaches your computer: see [Use your notes in Claude](/docs/start/connect-claude/#what-claude-can-do).
