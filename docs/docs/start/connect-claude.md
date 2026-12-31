# Use your notes in Claude

Claude can work with your synced folder from anywhere: on claude.ai, in the Claude phone app, or on a computer without OpenMarkdown. It connects to **OpenMarkdown Cloud**, the cloud copy of the folder you sync, and signs in with your OpenMarkdown account.

**Before you start:** sign in to OpenMarkdown Anywhere and sync a folder (**Settings** → **Anywhere**).

## Add the connector

1. On claude.ai, open **Plugins** in the sidebar, then **Add** → **Add custom connector**.
2. Paste this URL:

   ```text
   https://mcp.openmarkdown.dev/mcp
   ```

   Claude fills in the name, **OpenMarkdown Cloud**, and detects **OAuth** sign-in. Click **Add**.
3. Sign in with the same account you use in OpenMarkdown.

That's it. The connector is in the Claude phone app too. To try it, ask Claude to "list my notes".

## Check it worked

In OpenMarkdown, open **Settings** → **AI**. On the **Claude** card, the **Cloud** row changes from **Not added yet** to **Visited** and a time, once Claude has used it.

## What Claude can do

Claude can list, search and read the notes in your synced folder, change them in place (tick a task, add to a section, fix a line), and create new notes. It sees the folder as it was last synced: what you are typing and have not saved yet is not there.

A change Claude makes reaches your computer the next time OpenMarkdown syncs, usually within seconds. If the note is open, the change appears in the editor. If you changed the same lines meanwhile, your version is kept beside the note as a conflict file, so nothing is lost.

## Remove it

Remove it in Claude under **Plugins**.
