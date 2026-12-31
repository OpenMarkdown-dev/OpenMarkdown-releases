# Get started with Anywhere

OpenMarkdown Anywhere keeps one folder of notes in step across your devices, gives each note a history, and lets Claude and ChatGPT read and write it from the web and your phone. The app works without it; you only sign in to sync.

## Sign in

Open **Settings** (<kbd>⌘,</kbd>) → **Anywhere**, or click the cloud icon at the bottom of the sidebar, and press **Sign in**.

*(Screenshot: Settings › Anywhere before signing in: three lines on what Anywhere does, a Sign in button, Free to start and a Learn more link)*

The sign-in page opens in your browser. Sign in with your email address, or with Google, GitHub or Apple. When you are done, the browser sends you back to the app on its own.

## Pick the folder to sync

An account syncs one folder. Under **Sync**, the folder you have open is already there: press **Sync this folder**, or **Choose another folder…**.

*(Screenshot: Settings › Anywhere after signing in: the plan Anywhere Free and, under Sync, the open folder Notes with the buttons Choose another folder… and Sync this folder)*

Before anything moves, the app compares the folder with the cloud and shows what it will do: files to upload, files to download, files that are already the same, and files that differ on each side. Where a file differs, nothing is lost: the cloud's version stays in the file and this device's version is saved beside it as `<name> (conflict <this device>).md`. Press **Start sync** to go ahead, or **Cancel** to leave everything as it was.

The summary also shows this device's name. Conflict files, the device list and version history use it, so give it a name you will recognise.

## See that it is synced

The bottom of the sidebar shows your initial and the sync state: **Synced**, **Syncing 3**, **Offline** (changes sync once you are back online) or **Paused** with the reason. Click it to open Settings › Anywhere.

*(Screenshot: The app with the sidebar open; at its bottom, the account initial with a green dot and the word Synced)*

Settings › Anywhere shows the rest: your plan and how much of it you use, the synced folder, deleted files you can bring back, and your devices.

*(Screenshot: Settings › Anywhere while synced: Alice Liddell, plan Anywhere Free, 304.7 KB of 1 MB used, up to 1 MB per file, 7 days of history; under Sync the folder Notes, synced just now)*

## Add your other devices

On your other Mac, install OpenMarkdown and sign in with the same account. The app sees that your notes are already in the cloud and offers to download them: pick where (a new or empty folder; nothing is merged with files that are already there) and press **Download and open**. From then on both devices stay in step.

## When two devices change the same lines

If you edit the same lines on two devices before either has synced (one was offline, say), both versions are kept. The version that reached the cloud first stays in the note; the other is saved beside it as a conflict file, and the note shows a bar that opens it. **Take a look** in Settings › Anywhere lists every conflict file until you delete it.

## Stop syncing

- **Replace synced folder…** under the synced folder makes another folder the one your account syncs. It replaces what is in the cloud: the current cloud copy and its history are deleted first (the app asks before anything happens, and you type the folder's name to confirm), the old folder on this device is left as it is, and your other devices stop syncing until you download the new folder there.
- **Sign out** (the **⋯** next to your name) stops syncing this device. The files on it stay as they are.
- To remove your notes from the cloud as well, see [Delete the cloud copy](/docs/anywhere/plans/#delete-the-cloud-copy).

Next: [use your notes in Claude](/docs/start/connect-claude/), [ChatGPT](/docs/start/connect-chatgpt/) or [Gemini](/docs/start/connect-gemini/).
