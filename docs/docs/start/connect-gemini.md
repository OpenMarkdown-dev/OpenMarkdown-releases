# Use your notes in Gemini

Gemini can work with your synced folder from anywhere: on gemini.google.com, in the Gemini app on your phone, or on a computer without OpenMarkdown. It connects to **OpenMarkdown Cloud**, the cloud copy of the folder you sync, and signs in with your OpenMarkdown account.

**Before you start:**

- Sign in to OpenMarkdown Anywhere and sync a folder (**Settings** → **Anywhere**).
- Google offers custom apps in Gemini only to people who are 18 or over and in the US, signed in with a personal Google Account (not a work or school account), with Gemini's **History** turned on, and in English for now.

## Add it to Gemini

Until OpenMarkdown is listed in Gemini, you add it yourself as a custom connector. You can only add it on gemini.google.com in a browser; once it is added, it works in the Gemini app on your phone too.

1. In Gemini, open **Customize** in the left sidebar, then **Connectors** → **+ Custom**, and paste this as the **MCP Server URL**:

   ```text
   https://mcp.openmarkdown.dev/mcp
   ```

   Keep the `/mcp` at the end. Leave **Client ID** and **Client secret** empty.

2. Sign in with the same account you use in OpenMarkdown.
3. Gemini shows **OpenMarkdown Cloud** and the actions it can use. Click **Connect**.

## Check it worked

Ask Gemini "what plan is my OpenMarkdown account on?". It answers with your plan and how much storage you use.

## What Gemini can do

Gemini can list, search and read the notes in your synced folder, change them in place (tick a task, add to a section, fix a line), and create new notes. Gemini asks you to confirm each change before it makes it. It sees the folder as it was last synced: what you are typing and have not saved yet is not there.

A change Gemini makes reaches your computer the next time OpenMarkdown syncs, usually within seconds. If the note is open, the change appears in the editor. If you changed the same lines meanwhile, your version is kept beside the note as a conflict file, so nothing is lost.

## If it does not connect

- **"This URL does not appear to be a valid MCP server"**: the address is missing `/mcp` at the end.
- **"Account linking is required"**: sign-in did not finish. Try again, and leave Client ID and Client secret empty.
