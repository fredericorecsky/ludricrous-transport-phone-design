# ROADMAP — ludi components

Every component, with a flag: **done** (shipped in `docs/src/`, example + harness tests green),
**partial** (exists but incomplete — note says what's missing), **todo** (not started).

Items marked *(from_companion_01)* landed on branch `from_companion_01`, pending review/merge
(likely the v0.4.0 release).

## Screens and shell

| Component | What it is | Flag | Note |
|---|---|---|---|
| Frame | Persistent two-column app frame: `.side` + `.main` (`buildFrame`) | done | stacks to one column below 800px |
| Tab bar | Row of open items (`.tabbar`/`.tab`, `createTabs`); clicking the active tab cycles its views | done | |
| View / lobby | Right-column content slot (`.view`); empty state `.lobby` | done |
| Ludicrama | Horizontal snap-pan canvas of sections under a fixed parallax title (`createLudicrama`) | done | drag/flick/arrows/click-peek |
| View ludicrama | Panorama of whole app views (`createViewLudicrama`): lazy `.sec-body` partials, side nav `.current`, pushState/popstate | done | *(from_companion_01)* |
| Menu page | Page over the right column from a side title (`.menu-page`); back button + Escape close it | done | name open: lobby menu / app bar menu (see RENAME_GUIDE.md) |
| Sheet | Page stacked above the menu page that opened it (`.sheet`) | done | |
| Dialog | Blocking modal (`.modal`); `openModal` / promise-based `ask()` | done | |
| Selection menu | Pointer-anchored context menu (`.menu`) | done | desktop right-click; no tap-and-hold |
| Toast | Top notification bar (`.toast`), one at a time | done | JS: `toast(title, text, ms)` → `{ dismiss() }`; anywhere: `ludi:toast` CustomEvent |
| Statusline | One-unit bottom bar, plain text; ▸ expands multiline mono panel; kinds read tokens (info=accent, error=danger) so they follow light/dark | done | `attachStatusline()` → `{ el, set(line, {kind, detail}), clear(), toggle }`; the examples' self-test footer is this component |
| Pivot | Single-choice text row (`.pivot`, `.current` marked, `createPivot`) | done | |
| Stage | Full-screen body pattern (`body.stage`): centers one element, dialog in flow | done | *(from_companion_01)* |
| Application bar | Fixed bottom strip: icon buttons + menu | partial | menu half exists via side-title menus; no icon strip |
| Push / raw notifications | Non-toast system notifications | todo | only toast exists |

## Controls

| Component | What it is | Flag | Note |
|---|---|---|---|
| Button | Text button outside dialogs, outlined inside | done | |
| Switch | Toggle with the state in words (`.switch`, `createSwitch`) | done | also usable as a menu toggle entry |
| Radio group | Native radios, square accent marks (`createRadioGroup`) | done | |
| Check box | Native checkbox, square accent mark; indeterminate = accent dash (`createCheckbox`) | done | `checked()` / `set()` / `indeterminate()` |
| Drop-down | Native `select` | done | |
| Field | Text input / textarea / password (`.field`) | done | |
| Date/time picker | Date/time input control | partial | native `input type=date/time`; no styled picker popup |
| Slider | Native range themed: thin track, accent fill to value (`--fill`), square thumb (`createSlider`) | done | `value()` / `set()` |
| Progress bar | Thin track + accent fill; indeterminate slides a segment (`createProgress`) | done | `set(v)` / `set(null)` = indeterminate |
| List | Vertical item list (`.list`) | done | |
| Auto-complete field | Field + datalist; the browser draws/filters suggestions (`createAutocomplete`) | done | |
| Scroll viewer | Scrollable region | done | native scroll on panels/sections |
| Gestures | Touch/pointer gesture set | partial | tap + drag pan done; no pinch / touch-and-hold |

## Content and app-specific

| Component | What it is | Flag | Note |
|---|---|---|---|
| Tree | Folder/file tree with expandable twisties (`createTree`) | done | |
| Change marks | Per-item letter badge on tree rows (`.mark` M/A/D/U, staged dot) | done | git-aware; `marksByPath`, `markFor`, `isStaged` |
| Picker | Breadcrumb trail over a folder list, for pickers (`picker`) | done | |
| Codeblock | `pre` with copy button (`div.codeblock > button.copy + pre`) | done | `copyText` with clipboard-API + execCommand fallback |
| Markdown | Safe markdown subset renderer (`.md`, `renderMarkdown`) | done | text nodes only, never raw HTML |
| Chat | Messaging window, square bubbles with CSS tail (`createChat`) | done | markdown in bubbles by default |
| Voidwindo | Floating draggable panel over the page (`attachVoidwindos`, `.voidwindo`) | done | position in localStorage, closed-state in sessionStorage; *(from_companion_01)* |
| Livetile | Flip plate with two faces (`.livetile`, `attachLiveTiles`/`flipLiveTile`/`flipLiveTiles`) | done | auto-turn 5s±2s, `livetileupdate` event, `data-flip="off"`, muted palette c1..c10; *(from_companion_01)* |
| Copy button | Click-to-copy for `[data-copy]` (selector or literal) | done | *(from_companion_01)* |
| Label / spacer | Heading style and spacing utility (`.label`, `.spacer`) | done | |
| Layout panels | Grid/flex content blocks (`.block`) | done | CSS only, no JS control |
| Map | Embedded map view | todo | low value for current apps |
| Web browser | Embedded browser view | todo | plain `iframe` embed suffices |
| Media element | Audio/video playback region | todo | |
| Ink presenter | Freehand stroke-capture surface | todo | |
| Deep-zoom image | Multi-resolution image viewer (MultiScaleImage) | todo | |
| Wrap panel | Flow layout that wraps children to the next line | todo | pure CSS |
