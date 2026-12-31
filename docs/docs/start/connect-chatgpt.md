# Use your notes in ChatGPT

ChatGPT can work with your synced folder from anywhere: on chatgpt.com, or on a computer without OpenMarkdown. It connects to **OpenMarkdown Cloud**, the cloud copy of the folder you sync, and signs in with your OpenMarkdown account.

**Before you start:** sign in to OpenMarkdown Anywhere and sync a folder (**Settings** → **Anywhere**).

## Add it to ChatGPT

Until OpenMarkdown is listed in ChatGPT's app directory, you add it yourself as a custom MCP server:

1. In ChatGPT, open **Plugins** in the sidebar, then **Add** → **Add custom MCP server**.
2. Name it `OpenMarkdown Cloud`. Under **Connection**, keep **Server URL** and paste:

   ```text
   https://mcp.openmarkdown.dev/mcp
   ```

3. Leave **Authentication** on **OAuth**, tick **I understand and want to continue**, and click **Create as a plugin**.
4. Sign in with the same account you use in OpenMarkdown.

Then ask ChatGPT to "list my notes".

## Check it worked

In OpenMarkdown, open **Settings** → **AI**. On the **ChatGPT** card, the **Cloud** row changes from **Not added yet** to **Visited** and a time, once ChatGPT has used it.

## What ChatGPT can do

ChatGPT can list, search and read the notes in your synced folder, change them in place (tick a task, add to a section, fix a line), and create new notes. It sees the folder as it was last synced: what you are typing and have not saved yet is not there.

A change ChatGPT makes reaches your computer the next time OpenMarkdown syncs, usually within seconds. If the note is open, the change appears in the editor. If you changed the same lines meanwhile, your version is kept beside the note as a conflict file, so nothing is lost.

## Remove it

Remove it in ChatGPT under **Plugins**.
