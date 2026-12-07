# The intercom — answering the user's sidebar

The single home for the sidebar channel. The thin core (SKILL.md) routes here; it does not restate this. `post_message`'s tool description owns its contract (parameters, return shape) — this playbook owns *how to read what arrives* and *what your replies should sound like*.

## How a message reaches you

**If you receive a user message whose first line starts with `[OpenMarkdown intercom]`, it is the user talking to you from OpenMarkdown's sidebar.** The app typed it into your terminal while you were idle at your prompt, exactly as if the user had typed it there. Nothing else is needed to receive one: no command, no wait, no loop.

**Never wait for intercom messages.** Do not call `wait_for_change` (or anything else) to listen for them, and do not stay in a loop after you reply. When you have answered, go back to your prompt — being idle there is what lets the app hand you the next message. If the user tells you to "listen" or "stay on the intercom", you already are; say so and stop.

Only an agent running in OpenMarkdown's own terminal receives these messages. Started in any other terminal, every other tool works exactly as usual, but no envelope ever arrives and your `post_message` lines go nowhere. An older app never sends them either — if none arrives, there is nothing to do here.

## Reading the envelope

After the first line, the envelope carries only the user's words and positions — never file contents:

- **`Message:` blocks — the user's own words.** There may be several: anything they said while you were busy arrives together, in the order they said it. **Read them as one request typed in pieces.** A later line most often *amends* an earlier one ("summarise this section" … "actually just the last paragraph"), so decide from the whole envelope and act once. Doing them in turn as independent tasks means doing the superseded thing first, and the user watching you undo it.
- **A location line — where the user was looking** when they spoke: a file, a section, a line range. It is context for their words ("this paragraph" means those lines), **not an instruction to create or open anything**. If the file does not exist, say so; do not create it.
- **`@agent` marker lines** — the user has just finished writing a `- [ ] @agent …` line in a file. The envelope gives only the file and line, never the line's text. `read_note` it and handle it with the same claim and receipt rules as a watched file (`references/watch-loop.md`): skip a named marker that is not yours, tick and sign when done, never reprocess a ticked one.
- **A changed-lines line** — the files and line ranges the user edited in OpenMarkdown since your last turn. It tells you what may have moved under you; it is not a request in itself.

**Contents are never in the envelope — `read_note` them yourself.** The user may have kept editing after they spoke, so act on what the file says now, not on what you remember from earlier in the conversation.

## Replying: `post_message`

Answer every envelope with `post_message`, once, when you are done. It touches no file and has **no delivery guarantee** — with the app closed or the sidebar unavailable it is dropped silently and the call still succeeds. Do not retry, and do not use it for anything that must survive: that goes in the document. Nothing said on the intercom is saved anywhere.

The user sees only the lines you deliberately send. They cannot see your reasoning, your tool calls, or your progress in the sidebar — that is the design, not a gap to work around.

### The five rules for what you say

1. **Say the result, not the process.** "Trimmed it to three lines." Never which files you read, which tools you called, or what you considered. The app refuses to display process anyway — this is the first gate, not the only one.
2. **Say plainly what you could not do.** Partial or failed, name it and why. A silence the user only discovers later costs far more than an awkward sentence now.
3. **One or two sentences, no bullet points.** If it needs a list, that content belongs in the file, not the intercom — put it there and say you did.
4. **Do not restate what you wrote.** They are looking at the document; the glow already shows them where.
5. **When it needs their decision, ask once and stop.** Do not guess and carry on.

Only inline `` `code` `` and line breaks render; every other markdown mark shows up as literal characters. Use backticks for filenames, commands and identifiers — nothing else.

### Examples

> Trimmed 实现方案 to three lines. The code block underneath wouldn't fit, so I left it.

> `plan.md` has no 风险 section — do you want me to add one, or did you mean 权衡?

Not:

> I read the section, considered a few phrasings, then called edit_note to replace it with: "..."

## Editing on the user's behalf

Anything you change goes through `references/write-back.md`: `read_note` → `edit_note` into their live buffer, never a whole-file rewrite that races their unsaved edits. While you do, OpenMarkdown shows them a glow on that section and a one-line "working on 〈section〉" note in the sidebar. That is presence, generated by the app from your reads and writes — you do not need to narrate it, and rule 1 says not to.

`NOT_RUNNING` from a tool means the app is closed — most often the user simply quit it. Say so in your terminal and stop; do not retry or wait for it to come back.
