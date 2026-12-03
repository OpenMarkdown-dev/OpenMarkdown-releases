# `openmd` CLI reference

> Generated from `openmd --help` — the single source is the `USAGE` string in
> `openmd-cli/src/cli.rs`. Do not hand-edit; run `node scripts/build-cli-reference.mjs`.

```
openmd — OpenMarkdown CLI

USAGE:
  openmd [open] [OPTIONS] <file>...       open file(s) in OpenMarkdown; an image
                                          (png, jpg, gif, webp, svg) opens
                                          read-only in the viewer beside the
                                          document and is never created
  openmd [open] <folder>                  open a folder as a workspace
                                          (an existing directory, or `openmd .`;
                                          not combinable with --wait or files)
  openmd reveal [--json] <file> [heading]  open a file and scroll to a heading
                                          (exact, then case-insensitive, never by
                                          prefix; `::` path and #k as in
                                          read_note; no heading = open and
                                          activate only)
  openmd status [--json]                  report app state (never launches the app)
  openmd mcp                              run an MCP server on stdio (for MCP
                                          clients to spawn, e.g. `claude mcp add
                                          openmarkdown -- openmd mcp`; stays
                                          alive until stdin closes)
  openmd --version                        print the version and exit
  openmd --help

OPTIONS:
  --wait             block until the tab is closed (single file only);
                     suitable for EDITOR="openmd --wait"
  --source <name>    label shown on the session tab (e.g. git, claude)
  --json             machine-readable single-line JSON on stdout

EXIT CODES:
  0  success; with --wait: the user finished (content saved to disk)
  1  runtime error (connection failed, timeout, channel closed mid-wait,
     heading not found — the file is still opened; a folder path written with
     a trailing '/' that does not exist)
  2  usage error (unknown command/flag; --wait or extra files with a folder;
     --wait with an image)
  3  with --wait: the user explicitly discarded the session
```
