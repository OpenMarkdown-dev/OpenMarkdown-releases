<!-- Generated from site-src/learn/long-prompts-in-claude-code.md by scripts/build-learn.mjs — do not edit; edit the source and re-run. -->
# Stop Claude Code from sending half your prompt: 5 ways to write long prompts

In Claude Code, Enter sends. That is right for a one-line question and wrong for everything longer: a task with three requirements, a bug report with the error pasted in, a plan you want Claude to follow step by step. Press Enter to start a new paragraph and half a sentence goes off to Claude.

There are five ways around this. They suit different lengths of prompt, so it helps to know all of them.

## 1. New lines in the prompt box

Claude Code has several ways to add a line break without sending:

| Keys | Where it works |
| --- | --- |
| `\` then Enter | every terminal |
| Ctrl+J | every terminal, no setup |
| Shift+Enter | natively in iTerm2, WezTerm, Ghostty, Kitty, Warp and Windows Terminal 1.25+; run `/terminal-setup` first in the VS Code and Cursor terminals |
| Option+Enter | macOS, after you set the terminal to treat Option as Meta |

This is enough for a few lines. It gets awkward when the prompt grows: to change a sentence in the middle you move the cursor there with the arrow keys, and the box shows only part of what you wrote.

## 2. Paste it in

You can write the prompt anywhere else and paste it. When the paste is longer than 800 characters or three lines, Claude Code collapses it into a placeholder such as `[Pasted text #1 +120 lines]`. The full text is still sent.

That keeps the prompt box tidy, but you can no longer see or edit what you pasted. If you spot a mistake, you fix it in the other app and paste again.

## 3. Put it in a file and point Claude at it

For a long brief, write it in a Markdown file and mention the file with `@`:

```text
Implement the plan in @docs/plan.md, one step per commit
```

Claude reads the file into the conversation. Typing `@` opens a path picker. This works well for briefs you want to keep, review in git, or reuse, and for text too large to paste comfortably. Very large files are not included in full: the docs give a 256 KB limit for text files.

## 4. Save prompts you repeat as skills

If you write the same kind of prompt every week (a review checklist, a release routine), save it once as a skill in `.claude/skills/<name>/SKILL.md` and call it with `/<name>`. Anything you type after the name is passed in as `$ARGUMENTS`. Older `.claude/commands/*.md` files still work.

This removes the typing for repeat prompts. It does not help with the one-off long prompt you are writing right now.

## 5. Ctrl+G: write the prompt in an editor

Press **Ctrl+G** in Claude Code and the prompt you have typed so far opens in a text editor. Write as much as you like, save, close the editor, and the text is back in the prompt box, ready to send. (Ctrl+X Ctrl+E does the same.)

![Press Ctrl+G in Claude Code, write the prompt in OpenMarkdown, press Cmd+Enter and it is back in Claude Code](media/long-prompts-ctrl-g.mp4)

In an editor, Enter is a new line, you can click anywhere to change a word, and the whole prompt is in view. You can press Ctrl+G halfway through a prompt, so it costs nothing to start in the box and switch when it gets long.

Which editor opens depends on how your system is set up. Often it is a terminal editor such as vim or nano, which is fine if you already use one.

## Make Ctrl+G open OpenMarkdown

[OpenMarkdown](https://openmarkdown.dev/) is a Markdown app for macOS, Linux and Windows. On macOS and Linux it can be the editor Ctrl+G opens: the prompt opens in its own tab as plain Markdown, and Cmd+Enter sends it back to Claude Code.

One switch in OpenMarkdown's settings turns it on, for Claude Code and Codex, without changing the editor your other tools use. Setup and what each button does: [$EDITOR handoff](https://openmarkdown.dev/docs/agent/editor-handoff/).

## Which one to use

| Your prompt | Use |
| --- | --- |
| A few lines | Shift+Enter or `\` then Enter |
| A log or error to include | paste it |
| A brief you will keep or reuse | a file and `@` |
| The same prompt every week | a skill |
| A long one-off you want to write and edit properly | Ctrl+G |
