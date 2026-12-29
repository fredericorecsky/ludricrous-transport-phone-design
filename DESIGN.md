# LGP7 — the design language

How the interface is laid out, how the screens stack, and the visual language of the default skin.
Component usage lives in `docs/examples/`; the hierarchy diagrams in `docs/diagrams.md`.

## What it is for

Calm, unhurried interfaces: read, think, change a little, look again. The framework takes turns with
other tools instead of trying to be all of them — it renders and edits content; running, testing and
debugging happen elsewhere.

## Principles

- **Content over chrome.** No toolbar, no status bar, no icons. Section titles are the menus, and a
  menu opens as a page over the content column, its name as the heading and its items in large type.
- **One gesture to see more.** A click on the active tab cycles its views. No view switcher.
- **Questions only at decisions.** Dialogs appear when something irreversible or ambiguous is about to
  happen, and offer every reasonable answer, not just yes or no.
- **State is visible without words.** Frames and letters say unsaved / staged / broken; a dot on a
  title says something is wrong. Colour is never the only signal.
- **A change says what it did.** When something happens that may not be in view, a notification bar
  slides in across the top and leaves after a few seconds, in the page's colours inverted.
- **The OS decides light or dark, unless the user does.** Every skin follows the OS's mode;
  `<html data-mode>` can fix it.

## Where the rules come from

The reference is Microsoft's *UI Design and Interaction Guide for Windows Phone 7* (July 2010, v2.0) —
we borrow its ideas only: no code, fonts, images or icons.

| Guide | Rule | LGP7 |
|---|---|---|
| p.11 five principles | clean/light/open/fast, content not chrome, world-class motion, soulful | the Principles above |
| p.63 themes | dark or light background + one accent; default dark + blue; verify contrast in both | `data-mode` follows the OS; accent `#1ba1e2` in dark mode, `#0d6e9e` in light (Metro blue), with `--on-accent` for text on accent fills (AA-passing in both modes); danger `#e51400` (Metro red); full 10-color palette noted in tokens.css |
| p.41 fonts | Segoe WP is the system font; do not redistribute it | Selawik (SIL OFL, Segoe-metric compatible) ships in `docs/src/fonts/` with a system fallback |
| p.195 capitalization | lowercase for page titles, list titles, list items, button commands | titles, tabs, actions and lists are all lowercase |
| p.53–57 pages | frame + pages, Back button; big page title that does not scroll | menu/sheets stack over the content column, ← back button, fixed huge title |
| p.165–169 panorama | full-bleed background, huge plain-text title, no title animation | the menu page: 56px lowercase title over the page background |
| p.175 pivot | horizontal text headers, similar-type items, never nested, not for task flow | `.pivot` row; view filters and help documents only |
| p.31/37 app bar menu | dismissed by outside tap, back, or choosing an item; stays until an action | the selection menu closes on outside click/Escape/choice; toggles flip in place and stay open |
| p.69 settings | apply immediately, no OK dialog, give feedback; irreversible actions need Cancel | appearance applies at once and toasts the result; dialogs always offer cancel, danger in red |
| p.193–197 text | human, clear, no computerese; no colons on labels; punctuation rules | our copy follows this; labels carry no colons |
| p.16/20 touch | minimum millimeter touch targets | `@media (pointer: coarse)` gives every control a 44px target |

Deliberate adaptations — LGP7 is desktop and web, not a phone:

- Text is smaller than the phone's 15pt minimum because there is a mouse; on coarse pointers the
  44px target rule above applies instead.
- Section titles are actionable menus (WP7 page titles are not) — our "menus explain themselves".
- Toasts/notifications are lowercase like everything else (the guide puts status text in sentence
  caps) — one voice, consistently.
- "delete…" keeps the ellipsis to signal a dialog (the guide bans ellipsis in button labels) — our
  tailoring.

## Layout

```
+---------------------+------------------------------------------------+
| side panel          |  tab bar                                       |
|  section title      |----------------------------------------------  |
|  list / tree        |                                                |
|                     |   the active view (or, with none open,        |
|                     |   the lobby)                           |
+---------------------+------------------------------------------------+
```

- **Frame:** `.side` (left column) + `.main` (right column: `.tabbar` and `.views`).
- **Responsive:** below 800px the shell stacks to one column (`.side` on top, capped at 45vh) and
  pages go full-screen — the Metro phone layout.

## Screens, and their names

One window, two columns; everything else stacks on the right column. These are the names the markup,
the CSS and the documents use, so a note or a report can point at them.

| Name | Class / id | What it is |
|---|---|---|
| side panel | `.side` | the left column: section titles (each opens a menu) and a list or tree |
| main | `.main` | the right column: tab bar and views |
| tab bar, tab | `.tabbar`, `.tabs`, `.tab` | open items; a click on the active tab cycles its views |
| view | `.view` | what a tab shows: content, preview, info… |
| lobby | `.lobby` | the right column with no tab open: the pivot, the actions list, an info panel |
| ludicrama | `.ludicrama` | a long horizontal canvas of sections that pans under a huge fixed title (the "panorama", parodied) — drag, flick, arrow keys or click a peeking section; no separator lines between sections, scrollbars appear only on hover |
| view ludicrama | `.ludicrama` of `.sec-body` views | a panorama of whole views loaded into panels (`createViewLudicrama`): a nav row plus sliding `.sec-body` panels, pushState-aware, lazy-loading each view's partial on first pan |
| stage | `body.stage` | a full-screen page: the body centers one thing (a dialog, a login) with no app chrome around it |
| menu page | `.menu-page` | a section title's menu, as a page over the right column |
| sheet | `.sheet` | a page over the lobby, above the menu that opened it |
| dialog | `.modal` | a question that needs an answer before anything happens |
| selection menu | `.menu` | the right-click menu, small, beside the pointer |
| toast | `.toast` | the notification bar across the top |
| statusline | `.statusline` | a one-unit bar pinned to the bottom: one plain-text line in the UI font, kinds colored from tokens (info = accent, error = danger — they follow light/dark mode), a ▸ triangle expands a multiline mono panel when there is detail (`attachStatusline`) |
| pivot | `.pivot`, `.mode-pivot` | a row of text choices; the current one stands out |

The stack, bottom first: **lobby ← menu page ← sheet**. An sheet opened from a menu keeps
the menu underneath: its back button (←), a click outside, or Escape closes the page back to the menu.
The menu page itself has a back button (←) and closes on Escape — a click outside it leaves it open.
Dialogs, the selection menu and the toast sit above everything.

Controls keep a small vocabulary too: a **button** is outlined inside dialogs and plain text outside
them; a **switch** is a toggle that says its state in words ("on" / "off") beside a track; a **radio
group** is a fieldset of native radios with square accent-filled marks; a **check box** is a native
checkbox with the same square mark (checked = accent fill, indeterminate = accent dash); a **drop-down**
is a `select`; a **field** is an input or textarea; an **auto-complete** is a field backed by a datalist
(the browser draws and filters the suggestion dropdown); a **slider** is a native range with a thin
track, accent fill up to the value and a square accent thumb; a **progress bar** is a thin track with an
accent fill, or a sliding segment when indeterminate; a **list** is a menu's items or the action list; a **tree** is the
side panel's folder view — folders load as they open and changed files carry a letter mark (M / A / D /
U, green when fully staged, a dot on folders that hold a change); a **picker** is a breadcrumb
trail over a list, for pickers; a **codeblock** is a `pre` with a copy button (`div.codeblock >
button.copy + pre`); **markdown** (`.md`, `renderMarkdown`) renders chat/AI text — headings, lists, bold,
italic, code, links, images from links — safely, text only ever as text nodes; a **chat** is a messaging
window — square bubbles with a small caret (theirs "<" on the left edge, yours ">" on the right), your own
messages right on the accent and the others' left on the surface, message text rendered as markdown by
default (override with `render`), plus a composer (field + send). Each bubble carries a square tail drawn
in CSS (a 45°-rotated square in the bubble's colour — pointing down at the bottom-right of yours, up at
the top-left of theirs). Chat is the one surface allowed to
rest on the accent colour, exactly as the original WP7 messaging app did. A **toast** is the
notification bar across the top, one at a time. Fire it from JS with `toast(title, text, ms)` — which
returns a handle with `dismiss()` — or from anywhere at all (inline script, htmx `hx-on`, a
server-pushed event) without importing the kit:
`dispatchEvent(new CustomEvent('ludi:toast', { detail: { title, text, ms } }))` (a plain string
detail works too).

Two more pieces live outside the shell vocabulary, as components you attach to your own markup. A
**voidwindo** (`attachVoidwindos`, `.voidwindo`) is a floating panel over the page — draggable by
its title, closable; the position is remembered in localStorage (`ludi.voidwindopos.<id>`) and a closed
window stays closed for the session (sessionStorage, `ludi.voidwindohidden`). A **livetile** (`attachLiveTiles`,
`.livetile`) is a Metro live livetile: a square (or `.wide` double) that turns on an interval (default 5s ± 2s
jitter, re-randomized each turn) to show its other face — every turn, auto or commanded, fires a
bubbling `livetileupdate` event on the livetile; flip it on demand with `flipLiveTile` / `flipLiveTiles`, or turn the
auto-turn off per livetile with `data-flip="off"`; faces take their text colour from the livetile so the muted
palette (`.livetile.c1`…`.c10`) always stays readable, front in the UI font and back in the mono font. Any
element with a **`data-copy`** attribute gets a click handler (`attachCopyButtons`) that copies the
value/text of the element the attribute selects (`data-copy="#token"`) — or the attribute's own value
when it is not a selector — and says "copied" for a moment.

## The look: LGP7 (Metro)

The one and only look, always on (there are no skins to switch). It is inspired by the Metro design
language of Windows Phone 7 (2010): typography as the interface, flat surfaces, content before
decoration, motion and colour used sparingly. No Microsoft code, images or icons are used; Windows
Phone is a trademark of Microsoft Corporation.

### Rules

- **Type carries the hierarchy.** Section titles, tab names and the action list are large, thin and
  lowercase; details are small. No rules or boxes where size and space can do it.
- **Buttons live in dialogs.** Outside a dialog, an action is a line of text; inside a dialog, every
  button has the same outline — the accent fills the one under the pointer, red a destructive one.
- **One accent, used for attention.** The accent marks what the pointer is on, the focus, the cursor
  and panel headings. Nothing rests in the accent colour.
- **Square corners, no shadows, no gradients.**
- **Form controls match the page.** Drop-downs and fields use the page's colours and font, outlined
  like a dialog button.

### Typography

| Use | Font | Size | Weight |
|---|---|---|---|
| Section titles | Selawik | 24 px | 200, lowercase |
| Action list | Selawik | 26 px | 200, lowercase |
| Tab names | Selawik | 18 px | 200, lowercase |
| Dialog titles | Selawik | 32 px | 200, lowercase |
| Menu page titles | Selawik | 56 px | 200, lowercase, letter-spacing −1.5px |
| Body, lists, panels | Selawik | 13–15 px | 300 |
| Code | the chosen monospace | 13 px by default | 400 |

Selawik is an open-source font (SIL OFL 1.1) metrically compatible with Segoe UI, shipped in
`docs/src/fonts/` unmodified. Where missing, the stack falls back to the system's interface font.

### Colour (the tokens)

| Token | Dark | Light | Used for |
|---|---|---|---|
| `--bg` | `#000000` | `#ffffff` | the page |
| `--fg` | `#ffffff` | `#000000` | everything readable |
| `--muted` | `#a0a0a0` | `#6b6b6b` | secondary text, labels |
| `--line` | `#333333` | `#dddddd` | hairlines |
| `--surface` | `#1f1f1f` | `#f2f2f2` | dialogs, menus |
| `--accent` | `#1ba1e2` | `#0d6e9e` | pointer, focus, cursor, panel headings, filled surfaces |
| `--on-accent` | `#04222e` | `#fff` | text on accent fills (chat bubble, primary button, selection) — contrast >= 4.5 in both modes |
| `--danger` | `#e51400` | `#e51400` | destructive buttons, errors |
| `--added` / `--removed` / `--changed` | `#12361f` / `#4a1414` / `#3a3210` | `#d9f2de` / `#f9dcdc` / `#f7efcd` | diff and status tints |

Diff tints are dark in dark mode and pale in light mode, so text on them keeps its contrast.

## Accessibility

- Every control is reachable by keyboard and shows a visible focus outline in the accent colour.
- Colour is never the only signal: states are also letters or words, problems are underlined, and a
  dialog names its choices.
- Light and dark follow the OS, or the page's `data-mode`; text keeps its contrast on every tinted
  background.
- Motion respects `prefers-reduced-motion`.

## Changing the design

- The look is CSS only, in `docs/src/css/lgp7.css`; it changes how things look, never the markup or the
  behaviour.
- Colours and fonts are tokens defined once per mode in `docs/src/css/tokens.css`; rules read the tokens,
  not literal colours. The mode is `<html data-mode>`; the CSS never asks the OS itself.
- Components are ES modules in `docs/src/js/components/`; each owns its CSS classes in
  `docs/src/css/components.css`.
- A change to a component updates `DESIGN.md`, `docs/diagrams.md` and `docs/tests/index.html` in the same
  commit.
