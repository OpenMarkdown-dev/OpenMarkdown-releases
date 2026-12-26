const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/workspace-_h9hcN2T.js","assets/index-DMU66YgH.js","assets/index-o9SNzzdC.css","assets/agentSidebar-a0koGzkz.js","assets/switches-DNFNn77E.js","assets/intercomLines-B6FGdP9i.js","assets/ime-dGFEKsGZ.js","assets/event-CnVvEn-J.js","assets/docNotice-vTBWM72D.js","assets/tabStates-D4BiuknD.js","assets/panelLayout-ouwU9r1d.js","assets/home-BsJlynsm.js","assets/terminalMemory-gMdEQhU7.js","assets/terminal-kf_5jKkr.js","assets/uiState-CHdr7siC.js","assets/layout-D86-3pB8.js","assets/lazySurface-CQoQeQdD.js","assets/utils-DCADjnpI.js","assets/cloudSync-ChH_xeY0.js","assets/channelClient-BbTw5fuB.js","assets/startupCards-BL4NeLU4.js","assets/startupCards-BpX3jwwH.js","assets/externalOpen-CbY4xhHR.js","assets/document-Dolpud2X.js","assets/navHistory-QlYoZ8Yu.js","assets/cases-BwF6PrC2.js","assets/TopBar-DHIOvrvw.js","assets/settings-BMoqSDGu.js","assets/linkResolve-iuP1yQHN.js","assets/markup-CDIbMnGf.js","assets/iconMetrics-BEXoEK1n.js","assets/zoom-B1crP-dP.js","assets/webview-CwIHlWYg.js","assets/userInsert-DI2o_GOv.js","assets/scrollLine-BQF4N0x_.js","assets/emptyTier-7mfUOMHG.js","assets/SectionHead-CApWxudP.js","assets/rightRegionCases-C2Xl7OyY.js","assets/syncSwitchCases-B46MBLaQ.js","assets/folderAccessCases-D6MokatK.js","assets/settingsPanel-2f0Qrl3n.js","assets/homeAttention-DjLPo8WH.js","assets/cta-U29W6F7y.js","assets/Overlay-BeJu2Hvz.js","assets/IconButton-B5CKRN1F.js","assets/Spinner-DHAw71-Q.js","assets/Button-DQPeK37_.js","assets/mobileBlock-PZqvoEih.js"])))=>i.map(i=>d[i]);
import{z as jt,A as Gt,B as P,_ as p}from"./index-DMU66YgH.js";import{au as Yt,av as zt,aw as qt,ax as Kt,o as Jt,ay as Xt}from"./switches-DNFNn77E.js";import{s as Qt,a as Zt,b as es,f as ts}from"./imageRules-DX8pmoWA.js";function ss(i,t){const s=new Map;for(const e of i)e.menuKey&&s.set(t(e.menuKey),e.id);return s}function ns(i){window.addEventListener("keydown",t=>{if(!Yt()||t.isComposing)return;const s=ss(zt(),e=>jt(e)).get(qt(t));s&&(t.preventDefault(),t.stopImmediatePropagation(),i("om:menu-command",{id:s}))},{capture:!0})}const M="/Users/harness",R=`${M}/OpenMarkdown`,is="/demo/assets/command-palette-CfoUFeNA.png",os="/demo/assets/window-U_tu_MaJ.png",as={"command-palette.png":is,"window.png":os},m=`${R}/Demo`,O=as,rs=`# About this demo

This is OpenMarkdown itself, running in your browser — not a video, not a
mockup. The same live preview, the same command palette (press \`Cmd+P\`), the
same outline, the same themes.

> [!WARNING]
> **Your writing lives in this browser, and only here.** Files you create or
> edit are stored in this browser's local storage. They never leave your
> device — and they are gone if you clear your browsing data, switch browsers,
> or open the demo on another machine.
>
> To keep your notes, [download the app](https://openmarkdown.dev/#download).
> Your files then live on your own disk, as plain \`.md\` — yours to move,
> back up, and read with anything.

## What this demo cannot do

Two things are missing here, and both are missing for the same reason: a
browser tab has no access to your machine.

- **Opening your own files.** The demo can only see the two files in this
  folder. The desktop app opens any folder on your disk.
- **Working with your coding agent.** This is the part OpenMarkdown exists for:
  your agent edits the same \`.md\` file you are looking at, and you watch it
  happen. That needs a file on a real disk and an agent in a real terminal.

Try pressing anything that looks like it belongs to those two — the app will
tell you where it lives.

## Next

Open \`Welcome.md\` in the sidebar. It is the same guide the desktop app opens
on first run: Markdown basics first, then the part about agents.
`,$="openmd.demo.files.v1",ls=2e6;function cs(i,t,s){const e={};for(const n of i.paths())if(n.startsWith(`${t}/`)&&!i.isDir(n)&&!n.includes("/attachments/")&&s(n))try{e[n]=i.readText(n)}catch{}return e}function hs(i,t,s){try{const e=JSON.stringify(cs(i,t,s));if(e.length>ls)return;localStorage.setItem($,e)}catch{}}function ds(){try{const i=localStorage.getItem($);if(!i)return null;const t=JSON.parse(i);if(!t||typeof t!="object"||Array.isArray(t))return null;const s={};for(const[e,n]of Object.entries(t))typeof n=="string"&&(s[e]=n);return s}catch{return null}}class u extends Error{code;params;constructor(t,s={}){super(`${t} ${JSON.stringify(s)}`),this.code=t,this.params=s}toWire(){return{code:this.code,params:this.params}}}function f(i){const t=i.replace(/\/+$/,"");return t===""?"/":t}function _(i){const t=f(i),s=t.lastIndexOf("/");return s<0?"":s===0?"/":t.slice(0,s)}function us(i){return Kt(i)}function I(i,t){return i===".git"||i==="node_modules"?!1:t||us(i)}const ps=1e4;class fs{nodes=new Map;constructor(){this.nodes.set("/",{kind:"dir"})}reset(){this.nodes.clear(),this.nodes.set("/",{kind:"dir"})}paths(){return[...this.nodes.keys()].sort()}exists(t){return this.nodes.has(f(t))}isDir(t){return this.nodes.get(f(t))?.kind==="dir"}mkdirp(t){const s=f(t);if(s==="/"||s==="")return;const e=s.split("/").filter(Boolean);let n="";for(const o of e){n=`${n}/${o}`;const l=this.nodes.get(n);if(l===void 0)this.nodes.set(n,{kind:"dir"});else if(l.kind!=="dir")throw new u("CREATE_DIR_FAILED",{path:n,detail:"not a directory"})}}readText(t){const s=f(t),e=this.nodes.get(s);if(e===void 0)throw new u("READ_FAILED",{path:s,detail:"no such file"});if(e.kind!=="file")throw new u("READ_FAILED",{path:s,detail:"not a UTF-8 file"});return e.text}readBytes(t){const s=f(t),e=this.nodes.get(s);if(e?.kind!=="bin")throw new u("READ_FAILED",{path:s,detail:"no such binary file"});return e.bytes}writeText(t,s){const e=f(t);this.mkdirp(_(e)),this.nodes.set(e,{kind:"file",text:s})}writeBytes(t,s){const e=f(t);this.mkdirp(_(e)),this.nodes.set(e,{kind:"bin",bytes:s})}createNote(t){const s=f(t);if(this.nodes.has(s))throw new u("CREATE_FAILED",{path:s,detail:"file exists"});this.writeText(s,"")}duplicate(t,s){const e=f(s);if(this.nodes.has(e))throw new u("CREATE_FAILED",{path:e,detail:"file exists"});const n=this.nodes.get(f(t));n?.kind==="file"?this.writeText(e,n.text):this.writeBytes(e,this.readBytes(t))}createFolder(t){const s=f(t);if(this.nodes.has(s))throw new u("CREATE_FOLDER_FAILED",{path:s,detail:"file exists"});this.mkdirp(s)}homeListDir(t){const s=f(t);if(!this.isDir(s))throw new u("LIST_DIR_FAILED",{path:s,detail:"not a directory"});const e=s==="/"?"/":`${s}/`,n=[];for(const[o,l]of this.nodes){if(o===s||!o.startsWith(e))continue;const c=o.slice(e.length);if(c.includes("/"))continue;const d=l.kind==="dir";I(c,d)&&n.push({name:c,path:o,is_dir:d})}return n.sort((o,l)=>Number(l.is_dir)-Number(o.is_dir)||(o.name<l.name?-1:o.name>l.name?1:0)),n}homeFiles(t,s=ps){const e=f(t);if(!this.isDir(e))throw new u("LIST_DIR_FAILED",{path:e,detail:"not a directory"});const n=e==="/"?"/":`${e}/`,o=[];for(const[l,c]of this.nodes){if(c.kind==="dir"||!l.startsWith(n))continue;const d=l.slice(n.length),g=d.split("/"),v=g.pop();g.every(w=>I(w,!0))&&I(v,!1)&&o.push(d)}return o.sort(),o.length>s?{files:o.slice(0,s),truncated:!0}:{files:o,truncated:!1}}rename(t,s){if(s===""||s.includes("/")||s.includes(":"))throw new u("INVALID_NAME",{name:s});const e=f(t);if(!this.nodes.has(e))throw new u("RENAME_FAILED",{path:e,detail:"no such file"});const n=_(e),o=n==="/"?`/${s}`:`${n}/${s}`;if(this.nodes.has(o))throw new u("NAME_EXISTS",{name:s});return this.movePrefix(e,o),o}trash(t){const s=f(t);if(!this.nodes.has(s))throw new u("TRASH_FAILED",{path:s,detail:"no such file"});for(const e of[...this.nodes.keys()])(e===s||e.startsWith(`${s}/`))&&this.nodes.delete(e)}movePrefix(t,s){for(const e of[...this.nodes.keys()]){if(e!==t&&!e.startsWith(`${t}/`))continue;const n=this.nodes.get(e);this.nodes.delete(e),this.nodes.set(s+e.slice(t.length),n)}}}const ws=[],ms=`# Welcome to OpenMarkdown

This is a plain \`.md\` file on your disk — OpenMarkdown just shows it. Edit
anything here; it's yours.

- **Part one — How to write Markdown**. Five minutes.
- **Part two — you and your agent.** Connect it, then work on one file together.

---

## 1. Write

Type markdown and it renders as you go. Put the cursor on anything to see its
source again.

| Type | You get | Or press |
| --- | --- | --- |
| \`#\` to \`######\` | a heading, six levels | |
| \`**bold**\` | **bold** | \`{key:mod+b}\` |
| \`*italic*\` | *italic* | \`{key:mod+i}\` |
| \\\`code\\\` | \`code\` | \`{key:mod+e}\` |
| \`[text](url)\` | a link — {key:mod}-click to open | \`{key:mod+k}\` |
| \`[[\` | a link to another note — pick from your files | |
| \`- \` or \`1. \` | a list | |
| \`- [ ] \` | a checkbox | |
| \`> \` | a quote | |

Try a few on the line below:



Hover any heading and click the triangle on its left to fold it. The **outline**
on the left lists every heading — click one to jump there.

### Bigger blocks

> [!tip]
> A **callout**. Change \`tip\` to \`warning\` and watch it change.
> Five kinds: \`note\` · \`tip\` · \`important\` · \`warning\` · \`caution\`.

| Plan | Owner | Done |
| --- | --- | --- |
| Draft the page | me | |
| Pick a photo | me | |

Click a cell to edit it: \`Tab\` moves across, \`Enter\` adds a row.

\`\`\`html
<h1>Hi, I'm building this page</h1>
\`\`\`

Code highlights itself; the copy button is in the corner.

**Images:** drag or paste one in — it's saved next to this file. Right-click it
→ **View beside** to see it at full size.

Need any of these without remembering the syntax? \`{key:mod+shift+p}\`, then type "callout"
or "table".

That's the whole idea: **you edit the file, the file is the truth, the app just
shows it.**

## 2. Find anything

One box for everything. It opens on your **files**; with the box empty, \`→\` / \`←\`
switch to \`@\` **headings** in this note and \`>\` **commands**.

![The {key:mod+p} palette](attachments/command-palette.png)

## 3. Shortcuts

| | |
| --- | --- |
| \`{key:mod+p}\` · \`{key:mod+shift+p}\` | find a file · run a command |
| \`{key:mod+/}\` | every shortcut |
| \`{key:mod+s}\` · \`{key:mod+f}\` | save · find |
| \`{key:mod+t}\` · \`{key:mod+w}\` · \`{key:mod+shift+t}\` | new tab · close tab · bring the last one back |
| \`{key:mod+1}\`–\`{key:mod+9}\` | jump to a tab |
| \`{key:alt+arrowup}\` / \`{key:alt+arrowdown}\` | move a line |
| \`{key:mod+=}\` · \`{key:mod+-}\` · \`{key:mod+0}\` | bigger · smaller · reset text |

## 4. Your window

![The OpenMarkdown window](attachments/window.png)

1. **Left side** — your **Homes**, the **Files** in the current one, and this
   note's **Outline**. \`{key:mod+\\}\` hides it all.
2. **Tabs** — one per open note.
3. **Top right** — command palette, view mode (live / source / reading),
   settings, keep-on-top, then the three right-side cards:
   **agent sidebar** (\`{key:mod+shift+a}\`), **viewer** for images, **terminal** (\`\` {key:ctrl+\`} \`\`).

**A home is a folder.** \`{key:mod+shift+o}\` opens one; a file you open from outside brings its
folder (or its git repo) along. Click a home to switch — each keeps its own tabs.
\`×\` takes one off the list (your files stay put); \`{key:mod+shift+t}\` brings it back.

---

# OpenMarkdown Agent Experience

> [!WARNING]
>  No coding agent? You're all set. ▲
>
> Everything above works on its own. You now know enough to use OpenMarkdown for real.

## Agent Feature Showdown. ▼

> [!NOTE]
> - use Claude Code (or codex, Pi agent or any coding agents)
> - your agent can edit **this same file** alongside you
> - you both share one whiteboard.

## Connect your agent
*About two minutes. Do it once.*

**Step 1 — start it here.** Press \`{key:mod+shift+a}\` to open the **agent sidebar**. It lists
every coding agent installed on this Mac; click one. It starts in OpenMarkdown's
own terminal, in the current home's folder, and connects itself. If its
OpenMarkdown plugin is missing, the row says so and installs it when you click —
"See what runs" shows the exact command first.

No agent listed? Install one (for example Claude Code), then come back here.

**Step 2 — the command line (optional).** Turn on **Settings → Command-line tool
(openmd)**. Then from any terminal:

\`\`\`
openmd notes.md      # open a file here (creates it if it doesn't exist)
openmd .             # open a folder as a home
\`\`\`

**Step 3 — an agent in your own terminal (optional).** Prefer your usual terminal
app? Follow [openmarkdown.dev/docs/start/connect](https://openmarkdown.dev/docs/start/connect/).
It can open and edit files here; only an agent started from the sidebar can
talk to you *in* the sidebar.

Connected? Ask your agent: \`Are you connected to OpenMarkdown?\` — it answers with
the app's version and what you have open.

## Two ways to work together

**Ask it** *(you send, it answers)* — paste a prompt into the **agent sidebar**
(\`{key:mod+shift+a}\`) and press send — or into your agent's own window, if it runs elsewhere. It
edits *this* file and you watch the change land. Most sections below work this
way — each has a prompt to copy.

**Let it watch** *(it comes to you)* — tell your agent to *watch* this file (on Claude
Code: \`/openmarkdown:co-edit\`). Now you hand off work **without leaving OpenMarkdown**:
type \`- [ ] @agent <task>\` right in the file, save, and it does the work and ticks the
box. The last section tries this.

---

## Ask it: talk in the sidebar
*Shows: the agent sidebar — a conversation that never leaves this window.*

Put your cursor in this section, open the sidebar (\`{key:mod+shift+a}\`), start an agent there
if none is running, and send:

\`\`\`
What is this section for?
\`\`\`

The sidebar attaches **where you are** (file + section), not the text — the agent
reads it fresh. Its replies are short and land in the sidebar; anything worth
keeping it writes into the file. The chat itself is not saved.

(Nothing to set up: an agent started from the sidebar gets what you send the
moment it is idle at its prompt; while it works, your words wait in line.)

## Ask it: build the hero
*Shows: your agent writing into this file — you watch it appear.*

Copy this to your agent:

\`\`\`
Write a punchy hero headline and a one-line subtitle into the
"Ask it: build the hero" section of this file.
\`\`\`

<!-- your agent writes here — you'll see the text appear as it types -->

## Ask it: turn CSV into a table
*Shows: your agent reading what you highlight, then editing the file.*

A color palette as raw CSV. **Highlight it**, switch to your agent, and paste:

name,hex,use
ink,#1a1a2e,headings
sky,#4ea8de,links
paper,#f7f7f2,background

\`\`\`
Turn the CSV I just highlighted into a markdown table.
\`\`\`

## Ask it: punch up the copy
*Shows: your agent rewriting what you highlight.*

A rough draft of the page's intro. **Highlight it** and paste:

> Hi welcome to my website. It is a website that I made. Here you can find
> information about me and also how to contact me if you want to.

\`\`\`
Rewrite the text I highlighted to be punchier — two short sentences.
\`\`\`

## Ask it: jump me to a section
*Shows: reveal — your agent scrolls your view to a spot.*

Long note? Ask your agent (any heading works):

\`\`\`
Take me to where we build the hero.
\`\`\`

## Ask it: make a checklist
*Shows: you and your agent thinking together through a file — the whole point.*

Turn all of this into a plan you can act on:

\`\`\`
List the steps to actually ship this web page as a checklist,
put it in a new file, and open it for me.
\`\`\`

Then tick the boxes it made. Change your mind? Edit them and ask it to react — you're
working the same file from both sides.

## Let it watch: hand off a task
*Shows: the **live** mode — the agent watches this file; you hand off work inside it, no window switch.*

First, put your agent in watch mode:

\`\`\`
Co-edit this file and pick up any @agent tasks I leave in it.
\`\`\`

(On Claude Code, \`/openmarkdown:co-edit\` does this in one step.)

Now drop a task right into the file and save — it does the work and ticks the box.
Uncomment this (or write your own with \`{key:mod+shift+p}\` → *Insert @agent task*):

<!-- - [ ] @agent add a simple footer with a copyright line to the code block above -->

---

## Bonus: write your agent's prompts in OpenMarkdown
*Shows: \`$VISUAL\` / \`$EDITOR\` hand-off.*

In **Settings**, enable the **\`$VISUAL\` editor**. Then in your terminal (or Claude
Code) hit \`{key:ctrl+g}\` to compose your prompt here instead of the cramped input line —
\`{key:mod+enter}\` when you're done. Go back and forth as many times as you like.

---

## Come back any time
*This guide is just a file. Nothing to reinstall, nothing hidden.*

Reopen it whenever you want, three ways:

- **Command palette** (\`{key:mod+p}\`) → **Open Welcome guide**
- **Settings** → **Open Welcome guide**
- Or open the file directly: **\`~/OpenMarkdown/Welcome.md\`**

It lives on disk like any other note — feel free to edit it, keep notes in it, or
delete it. We'll never overwrite your changes.
`,gs=["png","jpg","jpeg","gif","svg","webp"];function N(i){const t=i.split(".").pop()?.toLowerCase();return t!==void 0&&gs.includes(t)}class ys{constructor(t,s="test"){this.fs=t,this.mode=s}fs;mode;unloaded=new Set;seedPaths(){return this.mode!=="demo"?ws:[`${m}/About this demo.md`,`${m}/Welcome.md`,...Object.keys(O).map(t=>`${m}/attachments/${t}`)]}seed(){this.unloaded.clear(),this.fs.mkdirp(R),this.mode==="demo"&&this.fs.mkdirp(`${m}/attachments`);for(const t of this.seedPaths())N(t)?this.fs.writeBytes(t,new Uint8Array):this.fs.writeText(t,""),this.unloaded.add(t)}paths(){return[...this.seedPaths()]}async ensureLoaded(t){if(!this.unloaded.has(t))return;if(this.unloaded.delete(t),this.mode==="demo"){await this.loadDemoPath(t);return}const s=await fetch(t);if(!s.ok)throw new u("READ_FAILED",{path:t,detail:`dev server ${s.status}`});N(t)?this.fs.writeBytes(t,new Uint8Array(await s.arrayBuffer())):this.fs.writeText(t,await s.text())}async loadDemoPath(t){const s=t.slice(t.lastIndexOf("/")+1);if(t.includes("/attachments/")){const e=await fetch(O[s]??"");if(!e.ok)throw new u("READ_FAILED",{path:t,detail:`dev server ${e.status}`});this.fs.writeBytes(t,new Uint8Array(await e.arrayBuffer()));return}if(s==="Welcome.md"){this.fs.writeText(t,await this.welcomeTemplate());return}this.fs.writeText(t,rs)}isPlaceholder(t){return this.unloaded.has(t)}markWritten(t){this.unloaded.delete(t)}async welcomeTemplate(){return Gt(ms)}}class _s{callbacks=new Map;nextCallbackId=1;listeners=new Map;nextEventId=1;transformCallback(t,s=!1){const e=this.nextCallbackId++;return this.callbacks.set(e,{fn:t??(()=>{}),once:s}),e}unregisterCallback(t){this.callbacks.delete(t)}listen(t,s){let e=this.listeners.get(t);return e||(e=new Set,this.listeners.set(t,e)),e.add(s),this.nextEventId++}unregisterListener(t,s){const e=this.listeners.get(t);if(e){for(const n of[...e])this.eventIdOf.get(n)===s&&e.delete(n);e.size===0&&this.listeners.delete(t)}}eventIdOf=new Map;pair(t,s){this.eventIdOf.set(t,s)}emit(t,s){const e=this.listeners.get(t);if(!e)return 0;let n=0;for(const o of[...e]){const l=this.callbacks.get(o);if(!l)continue;const c={event:t,id:this.eventIdOf.get(o)??o,payload:s};l.fn(c),n++,l.once&&this.callbacks.delete(o)}return n}activeEvents(){return[...this.listeners.keys()].sort()}reset(){this.callbacks.clear(),this.listeners.clear(),this.eventIdOf.clear()}}const vs="HARNESS_UNSUPPORTED",W={sync_tray_state:"native tray",relaunch:"native process restart",relaunch_for_update:"native process restart","plugin:window|close":"native window","plugin:window|set_always_on_top":"native window",note_window_open:"native window",note_window_return:"native window",install_cli:"writes to the host filesystem",uninstall_cli:"writes to the host filesystem",install_visual:"writes to the host filesystem",uninstall_visual:"writes to the host filesystem",visual_status:"probes the host filesystem",agent_editor_status:"probes the host filesystem",agent_editor_enable:"writes to the host filesystem",agent_editor_disable:"writes to the host filesystem",desktop_app_connect:"writes another app's settings",desktop_app_disconnect:"writes another app's settings",default_app_status:"OS document-type registration",set_default_app:"OS document-type registration",revert_default_app:"OS document-type registration",open_external:"native shell open",open_listed_file:"native default app",billing_checkout:"opens Stripe Checkout in the system browser",billing_portal:"opens the Stripe portal in the system browser",reveal_in_file_manager:"native file manager",share_file:"native share sheet",export_pdf:"native print-to-file",export_image:"native web view snapshot","plugin:dialog|open":"native file picker",update_attempt:"signed release feed",session_complete:"unix socket bridge",reveal_complete:"unix socket bridge",report_workspace_state:"unix socket bridge",bridge_response:"unix socket bridge",terminal_open:"native PTY",terminal_write:"native PTY",terminal_interrupt:"native PTY",terminal_deliver:"native PTY",terminal_resize:"native PTY",terminal_attach:"native PTY",app_quit:"native process",quit_confirmed:"native process",flush_listening:"native process",flush_done:"native process",watch_file:"no filesystem watcher in a browser",unwatch_file:"no filesystem watcher in a browser",spell_check_paragraphs:"native spell checker",spell_suggestions:"native spell checker",spell_close_document:"native spell checker"},Cs={terminal_open:"cta",install_cli:"cta",uninstall_cli:"cta","plugin:window|set_always_on_top":"cta","plugin:dialog|open":"cta",open_listed_file:"cta",set_default_app:"cta",revert_default_app:"cta",install_visual:"hide",uninstall_visual:"hide",agent_editor_enable:"hide",agent_editor_disable:"hide",desktop_app_connect:"hide",desktop_app_disconnect:"hide",billing_checkout:"hide",billing_portal:"hide",reveal_in_file_manager:"hide",share_file:"hide",export_pdf:"hide",export_image:"hide","plugin:window|close":"hide",note_window_open:"hide",note_window_return:"hide",relaunch_for_update:"hide",app_quit:"hide",quit_confirmed:"hide",spell_check_paragraphs:"hide",spell_suggestions:"hide",spell_close_document:"hide",open_external:"native",relaunch:"native",default_app_status:"mute",visual_status:"mute",agent_editor_status:"mute",sync_tray_state:"mute",update_attempt:"mute",terminal_write:"mute",terminal_interrupt:"cta",terminal_deliver:"cta",terminal_resize:"mute",terminal_attach:"mute",watch_file:"mute",unwatch_file:"mute",bridge_response:"mute",flush_listening:"mute",flush_done:"mute",session_complete:"mute",reveal_complete:"mute",report_workspace_state:"mute"},ks={default_app_status:{is_default:!1,has_previous:!1},visual_status:{state:"not_configured",paths:[]},agent_editor_status:[],update_attempt:{outcome:"no_update"},sync_tray_state:null,watch_file:null,unwatch_file:null,bridge_response:null,flush_listening:null,flush_done:null,session_complete:null,reveal_complete:null,report_workspace_state:null},Ss=new Set(["write_file","create_note","create_folder","rename_path","trash_path","duplicate_file","write_attachment"]);function bs(i){let t;try{t=new URL(typeof i=="string"?i:"")}catch{return{outcome:"refused",reason:"malformed",scheme:null}}return t.protocol!=="https:"&&t.protocol!=="http:"?{outcome:"refused",reason:"scheme",scheme:t.protocol.replace(/:$/,"")}:(window.open(t.href,"_blank","noopener,noreferrer"),{outcome:"opened"})}function L(i){return Cs[i]}function b(i){return{code:vs,params:{command:i,reason:W[i]??"not implemented in the browser harness"}}}function F(){return{resident:!0,language:null,theme:null,scratch_dir:null,welcome_seed_rev:0,preferred_agent:null,check_spelling:!1,last_seen_version:null,setup_card_rev:0,chat_apps_card_seen:!1,chat_app_repair_noticed:[],update_source_memory:{last_good:null,last_good_failed:!1},update_fail_notice:null,send_key:"enter",export_paper:"auto",export_color:"light",export_margin:"standard",image_folder:"attachments",image_name:"content_hash",load_remote_images:!0}}function x(i){return P(i)??P(typeof navigator>"u"?null:navigator.language)??"en"}function As(){const i=new Date,t=s=>String(s).padStart(2,"0");return`${i.getFullYear()}-${t(i.getMonth()+1)}-${t(i.getDate())}`}function Es(i,t){const e={claude:{via:"plugin",install:["claude plugin marketplace add OpenMarkdown-dev/OpenMarkdown-releases","claude plugin install openmarkdown@openmarkdown"],enable:["claude plugin enable openmarkdown@openmarkdown"],undo:"claude plugin uninstall openmarkdown@openmarkdown"},codex:{via:"mcpServer",install:["codex mcp add openmarkdown -- openmd mcp"],enable:[],undo:"codex mcp remove openmarkdown"}}[i];if(!e)return null;const n=t==="missing"?e.install:t==="disabled"?e.enable:[],o=n.length===0?null:t==="missing"?"install":"enable";return{state:t,commands:n,undo:e.undo,via:e.via,step:o}}class k{mode;present;fs=new fs;fixtures;events=new _s;objectUrls=new Map;settings=F();bootedAt=Date.now();startupConsumed=!1;cliInstalled=!1;agentHosts=[];agentSetup={};desktopApps=[];syncDevices=null;syncStatus={state:"off",pending:0};syncConfig={root:null,server:"https://sync-staging.openmarkdown.dev",token:null,account:null,device:null};syncView(){const t=String(this.syncConfig.server??""),s=/^[a-z]+:\/\/(127\.0\.0\.1|localhost|\[::1\])(:|\/|$)/i.test(t),n=(typeof this.syncConfig.root=="string"?this.syncConfig.root:null)?.split("/").filter(Boolean).pop();return{serverEditable:!0,...this.syncConfig,deviceDefault:"Harness-Mac",loopback:s,signedIn:this.syncConfig.account!=null,productionServer:"https://sync.openmarkdown.dev",localServer:"http://127.0.0.1:8787",...n?{folderName:n}:{}}}syncConflicts=[];cloudSummary={files:0,folderName:null,vaultId:"harness-vault"};billingView=k.freeBilling();static freeBilling(){return{account:{plan:"free",paidUntil:null,source:null,beta:!1,lapsed:!1,readOnly:!1,renews:!1,interval:null,marketing:!1},confirmedAt:Date.now(),live:!0}}terminalSessions=[];terminalRunning=[];handlers;constructor(t="test"){this.mode=t,this.fixtures=new ys(this.fs,t),this.handlers=this.buildHandlers(),this.reset(),this.cliInstalled=t==="demo"}reset(){for(const t of this.objectUrls.values())URL.revokeObjectURL(t);this.objectUrls.clear(),this.fs.reset(),this.events.reset(),this.fixtures.seed(),this.mode==="demo"&&this.restoreDemoFiles(),this.settings=F(),this.startupConsumed=!1,this.cliInstalled=this.mode==="demo",this.agentHosts=[],this.agentSetup={},this.desktopApps=[],this.syncDevices=null,this.syncStatus={state:"off",pending:0},this.syncConfig={root:null,server:"https://sync-staging.openmarkdown.dev",token:null,account:null,device:null},this.syncConflicts=[],this.cloudSummary={files:0,folderName:null},this.billingView=k.freeBilling(),this.terminalSessions=[],this.terminalRunning=[]}setTerminalSessions(t,s=[]){this.terminalSessions=t.map(e=>({...e})),this.terminalRunning=[...s]}setCliInstalled(t){this.cliInstalled=t}denyFolder(t,s){this.denied.set(t,s)}allowFolder(t){this.denied.delete(t)}denied=new Map;lastPrivacyPane=null;refuse(t,s){for(const[e,n]of this.denied)if(t===e||t.startsWith(`${e}/`))throw n===null?new u("PERMISSION_DENIED",{path:t,op:s}):new u("FOLDER_ACCESS_DENIED",{path:t,op:s,folder:n,pane:n==="other"?"full-disk-access":"files-and-folders"})}restoreDemoFiles(){const t=ds();if(t)for(const[s,e]of Object.entries(t)){const n=s.slice(0,s.lastIndexOf("/"));this.fs.mkdirp(n),this.fs.writeText(s,e),this.fixtures.markWritten(s)}}setRefusalPresenter(t){this.present=t}setAgentHosts(t){this.agentHosts=[...t]}setDesktopApps(t){this.desktopApps=[...t]}setSyncDevices(t){this.syncDevices=t?[...t]:null}setSync(t,s){this.syncStatus={pending:0,...t},this.events.emit("om:sync-status",{...this.syncStatus}),s&&(this.syncConflicts=s.map(e=>({seen:!1,...e})),this.events.emit("om:sync-conflict",s[0]??{}))}signInFailure=null;setSignInFailure(t,s=0){this.signInFailure=t?{reason:t,delayMs:s}:null}history={items:[],delayMs:0,fail:!1};deleted=[];usage={files:3,textBytes:1200,attachmentBytes:0,usedBytes:1800,limitBytes:64*1048576,currentBytes:1200,historyBytes:600,historyDays:7};revisions={};setRevisions(t){this.revisions={...t}}setDeleted(t){this.deleted=t.map(s=>({...s}))}setUsage(t){this.usage={...this.usage,...t}}setHistory(t){this.history={items:t.items??[],delayMs:t.delayMs??0,fail:t.fail??!1}}setSyncAccount(t){this.syncConfig=t?{...this.syncConfig,account:"alice@example.com",accountName:"Alice Liddell",accountGivenName:"Alice",accountId:"user_01HARNESSALICE",welcomed:!0}:{...this.syncConfig,token:null,account:null,accountName:null,accountGivenName:null,accountId:null}}setSyncConfig(t){this.syncConfig={...this.syncConfig,...t}}setSyncRoot(t){this.syncConfig={...this.syncConfig,root:t}}setCloudSummary(t){this.cloudSummary={vaultId:t.files>0?"harness-vault":null,...t}}setBilling(t){this.billingView={confirmedAt:Date.now(),live:!0,...t,account:{...k.freeBilling().account,...t.account}}}setAgentSetup(t,s){this.agentSetup={...this.agentSetup,[t]:s}}coverage(){return{simulated:Object.keys(this.handlers).sort(),refused:Object.entries(W).map(([t,s])=>({command:t,reason:s,tier:L(t)})).sort((t,s)=>t.command<s.command?-1:1)}}simulatedCommands(){return Object.keys(this.handlers).sort()}async invoke(t,s={}){this.invocations.set(t,(this.invocations.get(t)??0)+1),this.lastArgs.set(t,s);const e=this.handlers[t];if(!e){if(this.mode==="demo"){const n=L(t)??"cta";if(n==="mute")return ks[t]??null;if(n==="native")return this.nativeEquivalent(t,s);throw this.present?.(t,n),{...b(t),presented:!0}}throw b(t)}try{const n=await e(s);return this.mode==="demo"&&Ss.has(t)&&hs(this.fs,m,o=>!this.fixtures.isPlaceholder(o)),n}catch(n){throw n instanceof u?n.toWire():n}}nativeEquivalent(t,s){if(t==="relaunch")return location.reload(),null;if(t==="open_external")return bs(s.url);throw b(t)}assetUrl(t){const s=this.objectUrls.get(t);if(s)return s;if(t.startsWith("/fixtures/"))return t;if(this.mode==="demo"){const e=t.slice(t.lastIndexOf("/")+1),n=O[e];if(n&&t.includes("/attachments/"))return n}try{const e=this.fs.readBytes(t),n=URL.createObjectURL(new Blob([e]));return this.objectUrls.set(t,n),n}catch{return t}}windowTitles=[];invocations=new Map;lastArgs=new Map;menuGates=new Map;listedFileOpens(){return this.invocations.get("open_listed_file")??0}homeVersions=new Map;homeVersion(t){return this.homeVersions.get(t)??1}windowTheme(){return this.settings.theme==="dark"||this.settings.theme==="light"?this.settings.theme:typeof matchMedia=="function"&&matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}scratchDir(){return this.mode==="demo"?m:this.settings.scratch_dir??R}async readFileContent(t){await this.fixtures.ensureLoaded(t);const s=this.fs.readText(t),e=this.provenance.get(t);return{path:t,content:s,source:e&&e.text===s?e.source:"external"}}provenance=new Map;writeAs(t,s,e){this.fs.writeText(t,s),this.provenance.set(t,{text:s,source:e})}buildHandlers(){const t=this.fs;return{startup_elapsed_ms:()=>Date.now()-this.bootedAt,startup_kind:()=>this.startupConsumed?"hot":(this.startupConsumed=!0,"cold"),app_channel:()=>this.mode==="demo"?{channel:"release",productName:"OpenMarkdown",updates:!0,sync:!1}:{channel:"dev",productName:"OpenMarkdown Dev",updates:!1,sync:!0},menu_gate:s=>(this.menuGates.set(String(s.id),String(s.gate)),null),sync_status:()=>({...this.syncStatus}),sync_get_config:()=>this.syncView(),sync_set_config:s=>(this.syncConfig={...s.config,account:this.syncConfig.account,accountName:this.syncConfig.accountName,accountGivenName:this.syncConfig.accountGivenName,accountId:this.syncConfig.accountId,welcomed:this.syncConfig.welcomed},this.setSync(this.syncConfig.root?{state:"connecting",root:this.syncConfig.root}:{state:"off"}),this.syncView()),sync_sign_in:async()=>{const s=this.signInFailure;if(s)throw await new Promise(n=>setTimeout(n,s.delayMs)),{code:"SYNC_SIGN_IN_FAILED",params:{reason:s.reason,detail:"harness"}};this.events.emit("om:sync-sign-in-opened",null);const e=this.syncConfig.welcomed!==!0;return this.syncConfig={...this.syncConfig,account:"alice@example.com",accountName:"Alice Liddell",accountGivenName:"Alice",accountId:"user_01HARNESSALICE",welcomed:!0},this.syncConfig.root&&this.setSync({state:"connecting",root:this.syncConfig.root}),{...this.syncView(),...e?{welcome:!0}:{}}},sync_sign_out:()=>(this.syncConfig={...this.syncConfig,token:null,account:null,accountName:null,accountGivenName:null,accountId:null},this.setSync(this.syncConfig.root?{state:"paused",pause:{kind:"signIn"},root:this.syncConfig.root}:{state:"off"}),this.syncView()),sync_start:()=>this.setSync({state:"connecting",root:this.syncConfig.root}),sync_confirm_import:()=>this.setSync({state:"synced",root:this.syncConfig.root,lastSynced:Date.now()}),sync_cancel_import:()=>this.setSync({state:"stopped",reason:"importCancelled",root:this.syncConfig.root}),sync_keep_deletes:()=>this.setSync({state:"synced",root:this.syncConfig.root,lastSynced:Date.now()}),sync_restore_from_cloud:()=>this.setSync({state:"synced",root:this.syncConfig.root,lastSynced:Date.now()}),sync_conflicts:()=>this.syncConflicts.map(s=>({...s})),sync_conflict_dismiss:s=>{this.syncConflicts=this.syncConflicts.map(e=>e.id===s.id?{...e,seen:!0}:e)},sync_history:async()=>{const s=this.history;if(s.delayMs>0&&await new Promise(e=>setTimeout(e,s.delayMs)),s.fail)throw{code:"SYNC_OFFLINE",params:{}};return{fileId:"00000000-0000-7000-8000-000000000000",items:s.items.map(e=>({...e})),more:!1,checkpointMinutes:10}},sync_revision:s=>{const e=Number(s.seq),n=this.revisions[e];if(n===void 0)throw{code:"SYNC_NOT_FOUND",params:{}};const o=this.history.items.find(l=>l.seq===e);return{seq:e,path:String(o?.path??""),kind:"text",size:n.length,text:n}},sync_deleted:()=>({items:this.deleted.map(s=>({...s})),more:!1}),sync_restore_deleted:()=>null,sync_restore_version:()=>null,sync_mark_restore:()=>null,sync_erase:()=>this.setSync({state:"stopped",reason:"erasedHere",erasedAt:Date.now(),root:this.syncConfig.root}),sync_relink:()=>this.setSync({state:"connecting",root:this.syncConfig.root}),sync_skipped:()=>[],sync_devices:()=>this.syncDevices??[{name:"Harness",platform:"desktop",lastSeen:Date.now(),self:!0,via:null}],sync_usage:()=>({...this.usage}),billing_refresh:()=>JSON.parse(JSON.stringify(this.billingView)),billing_marketing:s=>(this.billingView={...this.billingView,account:{...this.billingView.account,marketing:s.optIn===!0},confirmedAt:Date.now(),live:!0},JSON.parse(JSON.stringify(this.billingView))),sync_retry_uploads:()=>this.setSync({state:"synced",root:this.syncConfig.root,lastSynced:Date.now()}),sync_cloud_summary:()=>({...this.cloudSummary}),sync_erase_cloud:()=>{this.cloudSummary={files:0,folderName:null,vaultId:"harness-vault-2"}},sync_download_target:s=>`/Users/harness/Documents/${String(s.name??"Notes")}`,sync_check_download_folder:s=>{const e=String(s.path);return this.fs.exists(e)?e.endsWith("-same")?{fit:"matches",download:0}:{fit:"differs",files:1}:{fit:"empty"}},sync_make_download_folder:()=>null,sync_trace:()=>null,set_traffic_light_zoom:()=>null,perf_log:s=>(this.mode==="demo"||console.debug("[harness perf]",s.line),null),cli_status:()=>({installed:this.cliInstalled,paths:this.cliInstalled?["/usr/local/bin/openmd"]:[]}),bundled_cli_status:()=>({installed:this.cliInstalled}),desktop_apps:()=>this.desktopApps,agent_profiles:()=>[...[{id:"claude",name:"Claude Code",command:"claude --settings '<turn hooks>'",resumable:!0,stoppable:!0,intercom:!0},{id:"codex",name:"Codex",command:"codex -c '<mcp server>' -c '<turn hooks>'",resumable:!1,stoppable:!0,intercom:!0},{id:"opencode",name:"OpenCode",command:'opencode --port "$OPENMD_EVENTS_PORT"',resumable:!1,stoppable:!0,intercom:!0}].map(e=>{const n=this.agentHosts.includes(e.id),o=this.agentSetup[e.id];return{...e,kind:"agent",installed:n,setup:n&&o?Es(e.id,o):null}}),{id:"shell",name:"shell",kind:"shell",installed:!0,resumable:!1,command:""}],agent_states:()=>[],session_attention:()=>({version:0,rows:[]}),session_attention_seen:()=>null,terminal_list:()=>this.terminalSessions.map(s=>({...s})),terminal_running:()=>[...this.terminalRunning],terminal_close:s=>{const e=s.id;return this.terminalSessions=this.terminalSessions.filter(n=>n.id!==e),this.terminalRunning=this.terminalRunning.filter(n=>n!==e),null},capabilities:()=>({agentBridge:this.mode==="demo"}),feedback_context:()=>({version:"0.0.0-harness",os:`${navigator.platform||"browser"} (harness)`,channel:"dev",language:x(this.settings.language)}),note_window_focus:()=>null,note_window_path:()=>null,note_window_over_main:()=>!1,note_windows_close_under:()=>null,window_reset_size:()=>null,paths_exist:s=>s.paths.map(e=>t.exists(e)),git_root_of:s=>{const e=s.path;let n=t.isDir(e)?e:_(e);for(;;){if(t.exists(`${n==="/"?"":n}/.git`))return{path:e,root:n};if(n==="/"||n==="")return{path:e,root:null};n=_(n)}},default_home_dir:()=>this.scratchDir(),is_dir:s=>t.isDir(s.path),read_file:s=>(this.refuse(s.path,"read"),this.readFileContent(s.path)),open_privacy_settings:s=>(this.lastPrivacyPane=s.pane,null),open_image:s=>{const e=s.path;if(Jt(e)!=="image")throw{code:"NOT_AN_IMAGE",params:{path:e}};if(!t.exists(e)||t.isDir(e))throw{code:"READ_FAILED",params:{path:e,detail:"not found"}};return{path:e}},write_file:s=>{const e=s.path;this.refuse(e,"write"),t.writeText(e,s.content),this.provenance.delete(e),this.fixtures.markWritten(e)},home_list_dir:s=>{const e=s.root,n=s.dir;if(n!==e&&!n.startsWith(`${e==="/"?"":e}/`))throw new u("NOT_IN_HOME",{path:n,root:e});return this.refuse(n,"list"),t.homeListDir(n)},home_files:s=>({...t.homeFiles(s.root),version:this.homeVersion(s.root)}),home_refresh:s=>{const e=s.root,n=s.dir??null,o=this.homeVersion(e)+1;this.homeVersions.set(e,o),this.events.emit("om:home-changed",{root:e,version:o,dirs:[n??e],all:n===null})},create_note:s=>{const e=s.path;t.createNote(e),this.fixtures.markWritten(e)},create_folder:s=>t.createFolder(s.path),trash_path:s=>t.trash(s.path),duplicate_file:s=>{t.duplicate(s.path,s.to),this.fixtures.markWritten(s.to)},native_paste:()=>!1,rename_path:s=>t.rename(s.path,s.newName),write_attachment:s=>{const e=s.docPath,n=Uint8Array.from(s.bytes),o=s.hint,l=Qt(new Date),c=Zt(this.settings.image_folder,e,l),d=`${_(e)}/${c}`,g=es(this.settings.image_name,n,o,l),v=y=>{const S=t.readBytes(y);return S.length===n.length&&S.every((A,E)=>A===n[E])},w=ts(g,y=>t.exists(`${d}/${y}`)?v(`${d}/${y}`)?"same":"other":"free");if(!w)throw new Error("no free name");return w.reused||t.writeBytes(`${d}/${w.name}`,n),`${c}/${w.name}`},open_scratch_note:async()=>{const s=`${this.scratchDir()}/${As()}.md`;return t.exists(s)||(t.writeText(s,""),this.fixtures.markWritten(s)),this.readFileContent(s)},open_welcome_note:async()=>{const s=`${this.scratchDir()}/Welcome.md`;return t.exists(s)||(t.writeText(s,await this.fixtures.welcomeTemplate()),this.fixtures.markWritten(s)),this.readFileContent(s)},welcome_startup:async()=>{if(this.mode==="demo"||this.settings.welcome_seed_rev>=1)return null;const s=`${this.scratchDir()}/Welcome.md`;return t.exists(s)||(t.writeText(s,await this.fixtures.welcomeTemplate()),this.fixtures.markWritten(s)),this.readFileContent(s)},mark_welcome_seeded:()=>{this.settings.welcome_seed_rev=1},fetch_remote_image:async s=>{const e=String(s.url??"");if(!/^https?:\/\//i.test(e))throw{code:"REMOTE_IMAGE_FAILED",params:{detail:"not a web address"}};const n=await fetch(e).catch(()=>null),o=n?.headers.get("content-type")?.split(";")[0].trim().toLowerCase()??"";if(!n?.ok||!/^image\/[a-z0-9.+-]+$/.test(o))throw{code:"REMOTE_IMAGE_FAILED",params:{detail:n?`answered ${n.status} ${o}`:"unreachable"}};const l=new Uint8Array(await n.arrayBuffer()),c=new TextEncoder().encode(o+`
`),d=new Uint8Array(c.length+l.length);return d.set(c),d.set(l,c.length),d.buffer},get_settings:()=>({...this.settings}),patch_settings:s=>{const e=s.patch;for(const n of Object.keys(e))if(!(n in this.settings))throw{code:"UNKNOWN_SETTING",params:{key:n}};return this.settings={...this.settings,...e},this.events.emit("om:settings-changed",{...this.settings}),{...this.settings}},get_language:()=>x(this.settings.language),resolve_language:s=>x(s.pref),take_pending_open:()=>[],take_pending_actions:()=>[],"plugin:event|listen":s=>{const e=s.handler,n=this.events.listen(s.event,e);return this.events.pair(e,n),n},"plugin:event|unlisten":()=>{},"plugin:event|emit":s=>{this.events.emit(s.event,s.payload)},"plugin:event|emit_to":s=>{this.events.emit(s.event,s.payload)},"plugin:app|version":()=>"0.0.0-harness","plugin:path|resolve_directory":s=>{if(s.directory===21)return M;throw b(`plugin:path|resolve_directory(${String(s.directory)})`)},"plugin:window|theme":()=>this.windowTheme(),"plugin:window|set_title":s=>(this.windowTitles.push(String(s.value)),null)}}}const D="main";function Ts(i){window.__TAURI_INTERNALS__={invoke:(t,s)=>i.invoke(t,s??{}),transformCallback:(t,s=!1)=>i.events.transformCallback(t,s),unregisterCallback:t=>i.events.unregisterCallback(t),convertFileSrc:t=>i.assetUrl(t),metadata:{currentWindow:{label:D},currentWebview:{windowLabel:D,label:D}},plugins:{path:{sep:"/",delimiter:":"}}},window.__TAURI_EVENT_PLUGIN_INTERNALS__={unregisterListener:(t,s)=>i.events.unregisterListener(t,s)}}function Is(i){typeof matchMedia=="function"&&matchMedia("(prefers-color-scheme: dark)").addEventListener("change",()=>{i.events.emit("tauri://theme-changed",i.windowTheme())})}const xs=[],Ds=i=>i.replace(/^\[(light|dark)\] /,"");function Os(i,t,s){const e=Ds(t);return s.some(n=>n.case===i&&(n.check.endsWith("…")?e.startsWith(n.check.slice(0,-1)):e===n.check))}function Rs(i,t=xs){return i.map(s=>{const e=s.checks.map(n=>Os(s.case,n.name,t)?n.pass?{...n,stale:!0}:{...n,known:!0}:n);return{...s,checks:e,pass:e.every(n=>n.pass||n.known)}})}let U="test";function Ps(i){U=i.mode;const t={backend:i,mode:i.mode,reset:()=>i.reset(),coverage:()=>i.coverage(),fixturePaths:()=>i.fixtures.paths(),agentSidebar:()=>{const e=h.agentSidebar;if(!e)throw new Error("agent sidebar store not warmed");const n=e.useAgentSidebarStore;return{...n.getState(),threadOf:o=>n.getState().threads[o]??[],send:(o,l,c)=>c===void 0?Promise.resolve(!1):(n.getState().queue(c,{text:o}),Promise.resolve(!0)),homeNeedsYou:o=>h.homeAttention?.useHomeAttention.getState().lit[o]===!0}},editorView:()=>{const e=h.editorRegistry;return e?e.getActiveEditor()?.view??null:null},commands:()=>{const e=h.commands;return e?e.listCommands().map(n=>{const o=e.commandGate(n);return{id:n.id,title:n.title(),state:o.state,...o.state==="disabled"?{reason:o.reason}:{}}}):[]},runCommand:(e,n)=>h.commands?.runCommand(e,n)??!1,openPath:async e=>{const{useWorkspaceStore:n}=await p(async()=>{const{useWorkspaceStore:o}=await import("./workspace-_h9hcN2T.js").then(l=>l.w);return{useWorkspaceStore:o}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24]));await n.getState().openPath(e,{pin:!0})},emit:(e,n)=>i.events.emit(e,n),activeEvents:()=>i.events.activeEvents(),runCase:async e=>{const{editorGeometryCase:n,contextMenuCase:o,listIndentCase:l,listRenderCase:c,listFoldCase:d,longDocumentCase:g,insetsCase:v,tableUndoCase:w,tableLocalityCase:y,blockArrowsCase:S,nestedIsolationCase:A,tableArrowsCase:E,propertiesCase:V,openSafetyCase:H,agentSidebarCase:B,settingsAiChatAppsCase:j,settingsAnywhereCase:G,launchSwitchesCase:Y,navHistoryCase:z,settingsShapeCase:q,panelRegionsCase:K,homePeekStaysCase:J,homesCase:X,emptyStateCase:Q,terminalHostCase:Z,flatStatesCase:ee,panelChromeCase:te,emptyHintCentredCase:se,chromeFollowupsCase:ne,intercomAgentPickerCase:ie,controlRulerCase:oe,paletteOpenCase:ae,panelOpenCase:re,renderFallbackCase:le,mermaidRenderCase:ce,strikeMarksCase:he,editorDialectCase:de,cellTreeCase:ue,cellFixesCase:pe,selectionPaintCase:fe,imageSizeCase:we,calloutSuffixCase:me,tableCellImagesCase:ge,spellcheckCase:ye,tabStateCase:_e,caretRulesCase:ve,whatsNewCase:Ce,setupCardCase:ke,tooltipCase:Se,codeFontCase:be,listCaretHomeCase:Ae,viewerCase:Ee,externalFileCase:Te,syncAttributionCase:Ie,contentWidthCase:xe,shellFitsCase:De,historyLiveCase:Oe,historyEntriesCase:Re,footerSlotsCase:Pe,noticeKindsCase:Ne,windowChromeCase:Le,deletedTabReopenCase:Fe}=await p(async()=>{const{editorGeometryCase:C,contextMenuCase:Me,listIndentCase:$e,listRenderCase:We,listFoldCase:Ue,longDocumentCase:Ve,insetsCase:He,tableUndoCase:Be,tableLocalityCase:je,blockArrowsCase:Ge,nestedIsolationCase:Ye,tableArrowsCase:ze,propertiesCase:qe,openSafetyCase:Ke,agentSidebarCase:Je,settingsAiChatAppsCase:Xe,settingsAnywhereCase:Qe,launchSwitchesCase:Ze,navHistoryCase:et,settingsShapeCase:tt,panelRegionsCase:st,homePeekStaysCase:nt,homesCase:it,emptyStateCase:ot,terminalHostCase:at,flatStatesCase:rt,panelChromeCase:lt,emptyHintCentredCase:ct,chromeFollowupsCase:ht,intercomAgentPickerCase:dt,controlRulerCase:ut,paletteOpenCase:pt,panelOpenCase:ft,renderFallbackCase:wt,mermaidRenderCase:mt,strikeMarksCase:gt,editorDialectCase:yt,cellTreeCase:_t,cellFixesCase:vt,selectionPaintCase:Ct,imageSizeCase:kt,calloutSuffixCase:St,tableCellImagesCase:bt,spellcheckCase:At,tabStateCase:Et,caretRulesCase:Tt,whatsNewCase:It,setupCardCase:xt,tooltipCase:Dt,codeFontCase:Ot,listCaretHomeCase:Rt,viewerCase:Pt,externalFileCase:Nt,syncAttributionCase:Lt,contentWidthCase:Ft,shellFitsCase:Mt,historyLiveCase:$t,historyEntriesCase:Wt,footerSlotsCase:Ut,noticeKindsCase:Vt,windowChromeCase:Ht,deletedTabReopenCase:Bt}=await import("./cases-BwF6PrC2.js");return{editorGeometryCase:C,contextMenuCase:Me,listIndentCase:$e,listRenderCase:We,listFoldCase:Ue,longDocumentCase:Ve,insetsCase:He,tableUndoCase:Be,tableLocalityCase:je,blockArrowsCase:Ge,nestedIsolationCase:Ye,tableArrowsCase:ze,propertiesCase:qe,openSafetyCase:Ke,agentSidebarCase:Je,settingsAiChatAppsCase:Xe,settingsAnywhereCase:Qe,launchSwitchesCase:Ze,navHistoryCase:et,settingsShapeCase:tt,panelRegionsCase:st,homePeekStaysCase:nt,homesCase:it,emptyStateCase:ot,terminalHostCase:at,flatStatesCase:rt,panelChromeCase:lt,emptyHintCentredCase:ct,chromeFollowupsCase:ht,intercomAgentPickerCase:dt,controlRulerCase:ut,paletteOpenCase:pt,panelOpenCase:ft,renderFallbackCase:wt,mermaidRenderCase:mt,strikeMarksCase:gt,editorDialectCase:yt,cellTreeCase:_t,cellFixesCase:vt,selectionPaintCase:Ct,imageSizeCase:kt,calloutSuffixCase:St,tableCellImagesCase:bt,spellcheckCase:At,tabStateCase:Et,caretRulesCase:Tt,whatsNewCase:It,setupCardCase:xt,tooltipCase:Dt,codeFontCase:Ot,listCaretHomeCase:Rt,viewerCase:Pt,externalFileCase:Nt,syncAttributionCase:Lt,contentWidthCase:Ft,shellFitsCase:Mt,historyLiveCase:$t,historyEntriesCase:Wt,footerSlotsCase:Ut,noticeKindsCase:Vt,windowChromeCase:Ht,deletedTabReopenCase:Bt}},__vite__mapDeps([25,1,2,4,26,27,7,28,29,30,31,32,14,6,33,17,15,34,35,36])),T=await p(()=>import("./rightRegionCases-C2Xl7OyY.js"),__vite__mapDeps([37,1,2])),r=s(),a=[];return(e==="editor-geometry"||e==="all")&&a.push(await n(r)),(e==="editor-context-menu"||e==="all")&&a.push(await o(r)),(e==="editor-list-indent"||e==="all")&&a.push(await l(r)),(e==="editor-list-render"||e==="all")&&a.push(await c(r)),(e==="editor-list-fold"||e==="all")&&a.push(await d(r)),(e==="editor-long-document"||e==="all")&&a.push(await g(r)),(e==="editor-insets"||e==="all")&&a.push(await v(r)),(e==="workspace-open-safety"||e==="all")&&a.push(await H(r)),(e==="editor-table-undo"||e==="all")&&a.push(await w(r)),(e==="editor-table-locality"||e==="all")&&a.push(await y(r)),(e==="editor-block-arrows"||e==="all")&&a.push(await S(r)),(e==="editor-nested-isolation"||e==="all")&&a.push(await A(r)),(e==="editor-table-arrows"||e==="all")&&a.push(await E(r)),(e==="editor-properties"||e==="all")&&a.push(await V(r)),(e==="agent-sidebar"||e==="all")&&a.push(await B(r)),(e==="settings-ai-chat-apps"||e==="all")&&a.push(await j(r)),(e==="settings-anywhere"||e==="all")&&a.push(await G(r)),(e==="launch-switches"||e==="all")&&a.push(await Y(r)),(e==="nav-history"||e==="all")&&a.push(await z(r)),(e==="settings-shape"||e==="all")&&a.push(await q(r)),(e==="panel-regions"||e==="all")&&a.push(await K(r)),(e==="scroll-line"||e==="all")&&a.push(await T.scrollLineCase(r)),(e==="right-fold"||e==="all")&&a.push(await T.rightFoldCase(r)),(e==="right-first-open"||e==="all")&&a.push(await T.rightFirstOpenCase(r)),(e==="home-peek-stays"||e==="all")&&a.push(await J(r)),(e==="workspace-homes"||e==="all")&&a.push(await X(r)),(e==="workspace-empty-state"||e==="all")&&a.push(await Q(r)),(e==="terminal-host"||e==="all")&&a.push(await Z(r)),(e==="flat-states"||e==="all")&&a.push(await ee(r)),(e==="panel-chrome"||e==="all")&&a.push(await te(r)),(e==="empty-hint-centred"||e==="all")&&a.push(await se(r)),(e==="chrome-followups"||e==="all")&&a.push(await ne(r)),(e==="notice-kinds"||e==="all")&&a.push(await Ne(r)),(e==="window-chrome"||e==="all")&&a.push(await Le(r)),(e==="deleted-tab-reopen"||e==="all")&&a.push(await Fe(r)),(e==="intercom-agent-picker"||e==="all")&&a.push(await ie(r)),(e==="control-ruler"||e==="all")&&a.push(await oe(r)),(e==="palette-open"||e==="all")&&a.push(await ae(r)),(e==="panel-open"||e==="all")&&a.push(await re(r)),(e==="render-fallback"||e==="all")&&a.push(await le(r)),(e==="mermaid-render"||e==="all")&&a.push(await ce(r)),(e==="strike-marks"||e==="all")&&a.push(await he(r)),(e==="editor-dialect"||e==="all")&&a.push(await de(r)),(e==="cell-tree"||e==="all")&&a.push(await ue(r)),(e==="editor-cell-fixes"||e==="all")&&a.push(await pe(r)),(e==="selection-paint"||e==="all")&&a.push(await fe(r)),(e==="image-size"||e==="all")&&a.push(await we(r)),(e==="callout-suffix"||e==="all")&&a.push(await me(r)),(e==="table-cell-images"||e==="all")&&a.push(await ge(r)),(e==="spellcheck"||e==="all")&&a.push(await ye(r)),(e==="tab-state"||e==="all")&&a.push(await _e(r)),(e==="caret-rules"||e==="all")&&a.push(await ve(r)),(e==="whats-new"||e==="all")&&a.push(await Ce(r)),(e==="setup-card"||e==="all")&&a.push(await ke(r)),(e==="tooltip"||e==="all")&&a.push(await Se(r)),(e==="code-font"||e==="all")&&a.push(await be(r)),(e==="list-caret-home"||e==="all")&&a.push(await Ae(r)),(e==="viewer"||e==="all")&&a.push(await Ee(r)),(e==="external-file"||e==="all")&&a.push(await Te(r)),(e==="sync-attribution"||e==="all")&&a.push(await Ie(r)),(e==="content-width"||e==="all")&&a.push(await xe(r)),(e==="shell-fits"||e==="all")&&a.push(await De(r)),(e==="history-live"||e==="all")&&a.push(await Oe(r)),(e==="history-entries"||e==="all")&&a.push(await Re(r)),(e==="footer-slots"||e==="all")&&a.push(await Pe(r)),(e==="sync-switch-dot"||e==="all")&&a.push(await(await p(async()=>{const{syncSwitchDotCase:C}=await import("./syncSwitchCases-B46MBLaQ.js");return{syncSwitchDotCase:C}},__vite__mapDeps([38,1,2]))).syncSwitchDotCase(r)),(e==="folder-access"||e==="all")&&a.push(await(await p(async()=>{const{folderAccessCase:C}=await import("./folderAccessCases-D6MokatK.js");return{folderAccessCase:C}},__vite__mapDeps([39,1,2]))).folderAccessCase(r)),Rs(a)}};function s(){return{openPath:t.openPath,runCommand:t.runCommand,exists:e=>i.fs.exists(e),removeFile:e=>i.fs.trash(e),writeFile:(e,n,o)=>o?i.writeAs(e,n,o):i.fs.writeText(e,n),readFile:e=>i.fs.readText(e),view:()=>{const e=t.editorView();if(!e)throw new Error("no active editor after opening the case fixture");return e},agentSidebar:t.agentSidebar,emit:(e,n)=>{i.events.emit(e,n)},regions:()=>{const e=h.workspace?.useWorkspaceStore,n=h.panelLayout?.usePanelLayoutStore;if(!e||!n)throw new Error("region stores not warmed");return{memory:()=>{const o=e.getState();return{...o.regions,folded:[...o.regions.folded,...o.windowFolded]}},toggleLeft:o=>e.getState().toggleSidebar(o),setPanelOpen:(o,l)=>e.getState().setPanelOpen(o,l),setPanelFolded:(o,l)=>e.getState().setPanelFolded(o,l),widths:()=>n.getState().regionWidth,setWidth:(o,l)=>n.getState().setRegionWidth(o,l),setRightDocked:o=>e.getState().setRightRegion(o)}},setCliInstalled:e=>i.setCliInstalled(e),denyFolder:(e,n)=>i.denyFolder(e,n),allowFolder:e=>i.allowFolder(e),lastPrivacyPane:()=>i.lastPrivacyPane,invocations:e=>i.invocations.get(e)??0,listedFileOpens:()=>i.listedFileOpens(),lastArgs:e=>i.lastArgs.get(e),menuGate:e=>i.menuGates.get(e),windowTitles:()=>[...i.windowTitles],setAgentHosts:e=>i.setAgentHosts(e),setAgentSetup:(e,n)=>i.setAgentSetup(e,n),setDesktopApps:e=>i.setDesktopApps(e),setSyncDevices:e=>i.setSyncDevices(e),setSync:(e,n)=>i.setSync(e,n),setBilling:e=>i.setBilling(e),setCloudSummary:e=>i.setCloudSummary(e),setHistory:e=>i.setHistory(e),setRevisions:e=>i.setRevisions(e),setDeleted:e=>i.setDeleted(e),setUsage:e=>i.setUsage(e),setSyncRoot:async e=>{i.setSyncRoot(e);const n=h.cloudSync;if(!n)throw new Error("cloud sync store not warmed");n.refreshConfig(),await new Promise(o=>setTimeout(o,50))},setSyncConfig:async e=>{i.setSyncConfig(e);const n=h.cloudSync;if(!n)throw new Error("cloud sync store not warmed");n.refreshConfig(),await new Promise(o=>setTimeout(o,50))},setSyncLinked:async(e,n=!0)=>{i.setSyncAccount(n),i.setSyncRoot(e),i.setSync(e&&n?{state:"synced",root:e,lastSynced:Date.now()}:e?{state:"paused",pause:{kind:"signIn"},root:e}:{state:"off"});const o=h.cloudSync;if(!o)throw new Error("cloud sync store not warmed");o.refreshConfig(),await new Promise(l=>setTimeout(l,50))},setSignInFailure:(e,n)=>i.setSignInFailure(e,n),setLaunch:(e,n)=>Xt(),openSettings:(e,n)=>h.settingsPanel?.useSettingsPanelStore.getState().openSettings(e,n),closeSettings:()=>h.settingsPanel?.useSettingsPanelStore.getState().closeSettings(),terminal:()=>{const e=h.terminal?.useTerminalStore,n=h.terminalMemory;if(!e||!n)throw new Error("terminal store not warmed");return{seed:async(o,l=[])=>{i.setTerminalSessions(o,l),e.setState({sessions:[],selected:{},selectedAgent:{}}),e.getState().sync(o.map(c=>({...c}))),await new Promise(c=>setTimeout(c,40))},storeIds:()=>e.getState().sessions.map(o=>o.id),selected:o=>e.getState().selected[o],selectedAgent:o=>e.getState().selectedAgent[o],remember:(o,l)=>{for(const c of n.readTerminals(o))n.forgetTerminal(o,c);for(const c of l)n.rememberTerminal(o,c);e.getState().loadRemembered(o)}}}}}t.caseContext=s,window.__OPENMD_HARNESS__=t}const h={};async function $s(){h.editorRegistry=await p(()=>import("./switches-DNFNn77E.js").then(i=>i.cO),__vite__mapDeps([4,1,2])),h.commands=await p(()=>import("./switches-DNFNn77E.js").then(i=>i.cP),__vite__mapDeps([4,1,2])),h.agentSidebar=await p(()=>import("./agentSidebar-a0koGzkz.js").then(i=>i.A),__vite__mapDeps([3,1,2,4,5,6])),h.settingsPanel=await p(()=>import("./settingsPanel-2f0Qrl3n.js").then(i=>i.a),__vite__mapDeps([40,18,7,1,2,19,4,20,21,22,14,23,8,9])),h.workspace=await p(()=>import("./workspace-_h9hcN2T.js").then(i=>i.w),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24])),h.panelLayout=await p(()=>import("./panelLayout-ouwU9r1d.js").then(i=>i.a5),__vite__mapDeps([10,11,12,1,2,13,7,14,15,16,3,4,5,6,17,18,19,20,21,22,23,8,9])),h.terminal=await p(()=>import("./terminal-kf_5jKkr.js").then(i=>i.t),__vite__mapDeps([13,1,2,7,12])),h.terminalMemory=await p(()=>import("./terminalMemory-gMdEQhU7.js").then(i=>i.d),[]),h.homeAttention=await p(()=>import("./homeAttention-DjLPo8WH.js"),__vite__mapDeps([41,1,2])),h.cloudSync=await p(()=>import("./cloudSync-ChH_xeY0.js").then(i=>i.aw),__vite__mapDeps([18,7,1,2,19,4,20,21,22,14,23,8,9])),U==="demo"&&await Ns()}async function Ns(){const{useWorkspaceStore:i}=await p(async()=>{const{useWorkspaceStore:t}=await import("./workspace-_h9hcN2T.js").then(s=>s.w);return{useWorkspaceStore:t}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24]));await i.getState().openFolder(m),await i.getState().openPath(`${m}/About this demo.md`,{pin:!0})}async function Ws(i="test"){const t=new k(i);if(i==="demo"){const{installCta:n,showCta:o}=await p(async()=>{const{installCta:c,showCta:d}=await import("./cta-U29W6F7y.js");return{installCta:c,showCta:d}},__vite__mapDeps([42,1,2,43,17,4,44,30,45,46,22])),{installMobileBlock:l}=await p(async()=>{const{installMobileBlock:c}=await import("./mobileBlock-PZqvoEih.js");return{installMobileBlock:c}},__vite__mapDeps([47,1,2,46,17,45,30,4,22]));n(),l(),t.setRefusalPresenter((c,d)=>{d==="cta"&&o(c)})}Ts(t),ns((n,o)=>t.events.emit(n,o)),Is(t),Ps(t);const{simulated:s,refused:e}=t.coverage();if(i==="demo"){console.info("OpenMarkdown demo — this is the real editor with a simulated filesystem. Your files live in this browser only. https://openmarkdown.dev");return}console.info(`[harness] simulated backend installed (${t.mode}) — ${s.length} commands simulated, ${e.length} refused. window.__OPENMD_HARNESS__ for the probe; refusals are deliberate (see openspec/specs/browser-harness).`)}export{Ws as installHarness,$s as warmHarness};
