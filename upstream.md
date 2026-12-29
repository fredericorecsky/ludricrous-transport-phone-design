# upstream.md — changes prepared by companion, to land upstream

Source project: **companion** (`shost.frederico.me/CodeJunk/companion`) vendors this repo's
`docs/src/` verbatim into `src/companion/static/vendor/ludi/`, pinned at tag `8bb490d`
(see companion's `static/vendor/README.md`; `diff -rq` against `docs/src` is empty).
Companion-local additions live in `src/companion/static/vendor/ludi-x/` and in the app's own
`static/css/app.css` / `static/js/`. This file lists what is ready to upstream and how.

When something lands here, companion updates by copying `docs/src/` from the new tag and deleting
the corresponding `ludi-x/` file / app.css override.

**Status: items 1, 1b, 2, 3, 4 AND 5, 5b, 5c LANDED on `from_companion_01` (checkpoint 02a395e)** (uncommitted, pending
review/merge — likely the next release). Final upstream names: **voidwindo**, **livetile**,
**stage**, **view_ludicrama**, **copy** (see the table). Items 5, 5b, 5c are still
companion-local proposals, not yet landed.

## 0. The list — components changed or created vs the pinned kit (`8bb490d`)

| # | component | kind | lives in companion today | one-liner |
|---|-----------|------|--------------------------|-----------|
| 1 | **voidwindo** (floating window) — landed on `from_companion_01` | new component `docs/src/js/components/voidwindo.js` + css in `components.css` | was `vendor/ludi-x/panel.{js,css}` | draggable title bar, text buttons, close; `attachVoidwindos(root)` re-callable after swaps; classes `.voidwindo-layer/.voidwindo/…`; storage `ludi.voidwindopos.<id>` (localStorage) / `ludi.voidwindohidden` (sessionStorage) |
| 1b | **livetile** (Metro flip livetile) — landed on `from_companion_01` | new component `docs/src/js/components/livetile.js` + css in `components.css` | was `vendor/ludi-x/livetile.{css,js}` | two-face flip plate, whole plate turns; muted palette classes `c1..c10` (`--livetile-bg`, white fg, AA-tested); `data-flip="off"` static; `flipLiveTile`/`flipLiveTiles` command; `livetileupdate` event; front Segoe/Open, back mono; `attachLiveTiles(root,{intervalMs,jitterMs,event})` |
| 2 | **stage** (fullscreen page) — landed on `from_companion_01` | page pattern in `docs/src/css/layout.css` | was `templates/login.html` + `app.css` `body.fullscreen` | `body.stage` centers one thing (e.g. a `<dialog>`) on a clear screen |
| 3 | **view_ludicrama** (view panorama helper) — landed on `from_companion_01` | new helper `docs/src/js/components/view_ludicrama.js` | was `static/js/ludi-app.js` `buildPanorama/loadView` | `createViewLudicrama(host, {title, views, active, nav, onChange, load})`; `.sec-body` partial contract, lazy fetch, nav `.current`, pushState/popstate; returns `{el,pano,go,index,load}`. Only real views are panorama sections; meta pages live on the menu |
| 4 | **copy** (`[data-copy]` clipboard button) — landed on `from_companion_01` | small util `docs/src/js/components/copy.js` | was `static/js/app.js` | `attachCopyButtons(root)`; uses `copyText` from `codeblock.js`, "copied" label 1.2s |
| 5 | **drop ludicrama section separators** — landed | kit css change | was `app.css` override | rule removed from `components.css`; sections have no border-left |
| 5b | **section scrollbars hidden until hover** — landed | kit css change | was `app.css` overrides | `.ludicrama-section`: `scrollbar-color: transparent transparent`, thin 6px webkit thumb `var(--line)` on `:hover`/`:focus-within`, `var(--accent)` on thumb hover |
| 5c | **doc tabs (`.page` + `.doc-tabs`)** — landed | kit css pattern + pivot href support | was `templates/help.html` + `app.css` `.help-page` rules | `.doc-tabs` modifier on `.doc` in `components.css` (sections switch by `:target`, pure CSS); `createPivot` options accept `href` and render anchors; example `local/pivot/` |

Not upstream (companion-app-specific, stay in `app.css`/`app.js`): ledger row styles,
`.livetile-mark`, inline entry forms, statusbar clock, `anchorToday`, menu/theme wiring.

Details and landing steps per item below.

## 1. Floating panel component — LANDED as **voidwindo** on `from_companion_01`

Landed: `docs/src/js/components/voidwindo.js` (`attachVoidwindos`), CSS appended to
`docs/src/css/components.css`, exported from `docs/src/js/index.js`, example
`docs/examples/local/voidwindo/`. Renamed from the companion name `panel` to `voidwindo`:
classes are now `.voidwindo-layer` / `.voidwindo` / `.voidwindo-title` / `.voidwindo-name` / `.voidwindo-btns` /
`.voidwindo-close` / `.voidwindo-body`, storage keys `ludi.voidwindopos.<id>` (localStorage, position) / `ludi.voidwindohidden` (sessionStorage, closed-this-session).

Contract (as used by companion): server renders plain markup, JS only binds behaviour, and
`attachVoidwindos(root)` must be re-callable after DOM swaps (htmx):

```html
<div class="voidwindo-layer" id="views">
  <div class="voidwindo" id="view-12">
    <div class="voidwindo-title">
      <span class="voidwindo-name">…</span>
      <span class="voidwindo-btns"><button …>…</button></span>
      <button class="voidwindo-close" title="close">×</button>
    </div>
    <div class="voidwindo-body">…</div>
  </div>
</div>
```

## 1b. Metro flip livetile — LANDED as **livetile** on `from_companion_01`

Landed: `docs/src/js/components/livetile.js` (`attachLiveTiles`, `flipLiveTile`, `flipLiveTiles`), CSS appended to
`docs/src/css/components.css`, exported from `docs/src/js/index.js`, example
`docs/examples/local/livetile/`. Companion source was `vendor/ludi-x/livetile.{css,js}`. Livetiles are solid
color blocks, square corners, no border; `.livetile` = small square, `.livetile.wide` = double
rectangle. Each livetile is a flip plate with two faces — the server renders both, `livetile.js`
only turns the plate (the kit stays a dumb component):

```html
<div class="livetile wide c3" id="…" data-interval="5000">   <!-- c1..c10: palette variant -->
  <div class="livetile-inner">
    <div class="livetile-face livetile-front">…what shows first…</div>
    <div class="livetile-face livetile-back">…what shows when turned…</div>
  </div>
</div>
```

CSS: `.livetile` has `perspective` and carries `--livetile-bg` / `--livetile-fg`; `.livetile-inner` is
`preserve-3d` and turns `rotateY(180deg)` when the livetile gets `.flipped`; `.livetile-face` are
`backface-visibility: hidden`, `.livetile-back` pre-rotated 180deg. The color lives on the
FACES (`background: var(--livetile-bg)`), not on `.livetile` — so the whole plate turns, not just
its text. Colors are the MUTED variants of the 10-color Metro palette from tokens.css
(desaturated + darkened, not bright), one class per hue `.livetile.c1` … `.livetile.c10` (default
c1); the app may declare a variant per livetile, otherwise it picks one randomly (companion:
a stable pseudo-random pick per cell id). `--livetile-fg` is white on every variant — companion
ships a test that recomputes the WCAG contrast ratio from the css and asserts >= 4.5 for
all 10 variants plus the default. Fonts: `.livetile-front` is always the Segoe/Open stack
(`"Segoe UI Open", "Segoe UI", "Open Sans", var(--sans)`), `.livetile-back` uses `var(--mono)`.

JS contract — from `docs/src/js/components/livetile.js`, exported from `index.js`:

- `attachLiveTiles(root, { intervalMs = 5000, jitterMs = 2000, event = 'livetileupdate' })` —
  idempotent, re-callable after DOM swaps (htmx `afterSwap`). Every livetile turns on its
  own schedule — `intervalMs ± jitterMs`, re-randomized each turn (per-livetile override
  via `data-interval`) — EXCEPT livetiles marked `data-flip="off"`, which stay static.
- `flipLiveTile(livetile, { event })` / `flipLiveTiles(root, opts)` — the COMMAND interface: turn
  one plate (or all under root) on demand, e.g. when the cell's data was updated or
  the ledger recalculated. Works on `data-flip="off"` livetiles too. Both toggle
  `.flipped` and fire the bubbling `livetileupdate` CustomEvent on the livetile, so a face
  can refresh itself every turn with htmx:

```html
<span hx-get="/views/12/value" hx-trigger="livetileupdate from:closest .livetile" hx-target="this">
```

Companion wires it as: on `htmx:afterSwap`, `attachLiveTiles(document)` re-binds, and when
the swap touched the livetiles section itself (target/elt `id="sec-livetiles"`, incl. oob
swaps — deduped per task since one swap fires several events), `flipLiveTiles(sec)` turns
the fresh plates once so the update is visible.

Used by companion for `>> expr` float cells: one wide livetile per cell on their own view
("pinned"), front face = the cell's recalculated value (refetched on every turn),
back face = raw line + date, palette class c1..c10 (declared or stable-random per
cell); plus a small square mark on the cell's ledger row.

## 2. Fullscreen page — LANDED as **stage** on `from_companion_01`

Landed as `body.stage` in `docs/src/css/layout.css` (page-level), example
`docs/examples/local/stage/`:

```css
body.stage { height: 100vh; display: flex; align-items: center; justify-content: center; }
body.stage dialog.modal { position: static; margin: 0; }
```

Companion's login page was `<body class="fullscreen">` with a `<dialog class="modal modal-small" open>`
centered on it; renamed to `stage` ("present something full-screen").

## 3. Lazy view-panorama — LANDED as **view_ludicrama** on `from_companion_01`

Landed: `docs/src/js/components/view_ludicrama.js` —
`createViewLudicrama(host, { title, views: [{id,title,url,href?,content?}], active, nav, onChange, load })`,
exported from `docs/src/js/index.js`, example `docs/examples/local/view_ludicrama/` (with
`views/*.html` partials). Companion wiring was `ludi-app.js` `buildPanorama/loadView`.

Contract: the host holds a server-rendered `.sec-body` for the active view; the helper adopts it and
fills the other views as `.sec-body.sec-placeholder`, lazy-loading each from `views[].url` on first
pan (default `load` fetches the URL and expects the `.sec-body` element itself — the partial
contract). A nav row marks `.current`; pushState/popstate keep the URL in sync. Returns
`{ el, pano, go, index, load }`. Companion keeps only real views in the panorama (pinned / log /
ledger); meta pages (settings, help) and session actions (logout) are plain shell pages reached
from the app menu, not panorama sections.

## 4. `[data-copy]` clipboard buttons — LANDED as **copy** on `from_companion_01`

Landed: `docs/src/js/components/copy.js` — `attachCopyButtons(root)` delegates clicks on
`[data-copy]` to `copyText` (from `codeblock.js`, async clipboard API + execCommand fallback) and
shows "copied" for 1.2s. Exported from `docs/src/js/index.js`; demo row added to the
`docs/examples/local/components/` vocabulary reference. Companion source was `static/js/app.js`.

## 5. Proposed change to existing kit CSS — drop the ludicrama section separators

`docs/src/css/components.css:166`:

```css
.ludicrama-section + .ludicrama-section { border-left: 1px solid var(--line); }
```

Companion overrides it locally (`app.css`: `border-left: 0` — the vertical lines between
panorama views read as clutter when sections are full app views). Propose removing the rule
upstream (or making the separator opt-in, e.g. `.ludicrama.divided`). Companion removes its
override once this lands.

## 5b. Proposed change to existing kit CSS — hide ludicrama section scrollbars until hover

`.ludicrama-section` (`docs/src/css/components.css:162`) scrolls with a default OS
scrollbar (the track hides its own, the sections don't). Companion overrides locally in
`app.css`: the section scrollbar is transparent by default and appears only on
`:hover` / `:focus-within`, slim (6px) and themed from tokens (`var(--line)` thumb,
`var(--accent)` on the thumb itself; `scrollbar-width: thin` + transparent
`scrollbar-color` for Firefox):

```css
.ludicrama-section { scrollbar-width: thin; scrollbar-color: transparent transparent; }
.ludicrama-section:hover, .ludicrama-section:focus-within { scrollbar-color: var(--line) transparent; }
.ludicrama-section::-webkit-scrollbar { width: 6px; }
.ludicrama-section::-webkit-scrollbar-thumb { background: transparent; border-radius: 3px; }
.ludicrama-section:hover::-webkit-scrollbar-thumb,
.ludicrama-section:focus-within::-webkit-scrollbar-thumb { background: var(--line); }
.ludicrama-section::-webkit-scrollbar-thumb:hover { background: var(--accent); }
.ludicrama-section::-webkit-scrollbar-track { background: transparent; }
```

Propose upstream (or make it opt-in, e.g. `.ludicrama.autohide-scrollbars`). Companion
removes its override once this lands.

## 5c. Doc pages pattern (as used by companion's help/settings)

Menu/meta pages render inside the kit's `.page` component (`components.css:79` —
`padding: 24px 32px; overflow: auto; max-width: 48rem`), so the space around the content
is the component's own padding, never glued to the host column's edge. Long docs use a
`.pivot` row (`components.css:148`) as the tab strip over `<section id="…">` topics; the
show-one-at-a-time behavior is pure CSS and can live in the kit:

```css
.doc-tabs section { display: none; scroll-margin-top: var(--space-4); }
.doc-tabs section:first-of-type { display: block; }
.doc-tabs:has(section:target) section:not(:target) { display: none; }
.doc-tabs section:target { display: block; }
```

(currently companion-local in its `app.css`, scoped to `.help-page`, with per-topic
`:has(#id:target)` rules highlighting the active pivot entry). Candidate: a
`.doc-tabs` modifier on `.doc` in `components.css` + example `docs/examples/local/pivot/`.

## Process reminder

1. branch off the current release tag, add component + example + harness tests under `docs/`,
   update `docs/src/js/index.js` exports;
2. `./build-dist.sh` (rebuilds `dist/`), commit, `./push-tag.sh`;
3. companion then re-vendors: copy `docs/src/` from the new tag into
   `src/companion/static/vendor/ludi/`, delete the graduated `ludi-x/` files and the app.css
   overrides that upstream now covers, bump the pin in `static/vendor/README.md`.
