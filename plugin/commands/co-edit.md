---
description: Co-edit a markdown file with the user — put it in front of them, make the edits, handle their @agent markers, and watch it only if they ask.
argument-hint: [file]
---

Co-edit **$ARGUMENTS** with the user (if empty, ask which file, or infer the one this conversation is about — `get_context` can tell you what's open).

**Write-back discipline lives in `references/write-back.md`; `@agent` markers, claiming, receipts and the watch loop live in `references/watch-loop.md`; replying on the intercom lives in `references/intercom.md` — follow them.** This recipe only fixes the tool order:

1. **Probe** — `get_context`. Confirm the app is reachable and note `version`. Handle `running:false` / `degraded:true` per the SKILL's state semantics (opening the file in step 2 gets you a window).
2. **Present** — `open_file` the target (launches the app if closed), then `reveal` the section under discussion if there is one. Don't re-`open_file` a file already in their tabs — `reveal` instead.
3. **Edit** — make the changes asked for, section by section, per `write-back.md`.
4. **Markers** — `read_note` the file and handle any unticked `@agent` markers per `watch-loop.md` (yours only, claim, tick and sign).
5. **Reply** — if this request came to you on the intercom, answer it with `post_message` per `intercom.md`. Otherwise answer in your terminal as usual.
6. **Watch — only if the user explicitly asked you to watch this file.** Then enter the single-file `wait_for_change` loop from `watch-loop.md` on it, and leave it when they say stop. If they did not ask, you are done: go back to your prompt. Never start any wait for intercom messages.
