# ludricrous-transport-phone-design

**LGP7** — a design language and component framework in plain CSS/JS/HTML. No build step, no
dependencies, ES modules only. A "bulma with JS" for the Metro design language: typography carries
the hierarchy, one accent colour, square corners, text-buttons outside dialogs and outlined buttons
inside them.

Extracted from the LGP7 IDE (`../editor`) so the UI/UX abstractions — screens, menu pages, action
screen, dialogs, toasts, tabs, pivots — can be reused on other projects, desktop or mobile.

> LGP7 stands for "Ludicrous Good Phone 7". The skin is inspired by the Metro design language that
> Microsoft introduced with Windows Phone 7 in 2010. It uses no Microsoft code, images or icons, and
> is not affiliated with or endorsed by Microsoft. Windows Phone is a trademark of Microsoft
> Corporation.

## Quick start

```html
<link rel="stylesheet" href="docs/src/fonts.css">
<link rel="stylesheet" href="docs/src/css/tokens.css">
<link rel="stylesheet" href="docs/src/css/base.css">
<link rel="stylesheet" href="docs/src/css/layout.css">
<link rel="stylesheet" href="docs/src/css/components.css">
<link rel="stylesheet" href="docs/src/css/lgp7.css">      <!-- the one design, always on -->
<script type="module">
  import { buildFrame, attachMenu, ask, toast, createTabs } from './docs/src/js/index.js';
</script>
```

Mode is `<html data-mode="light|dark">` (default follows the OS unless the page fixes it). There is no
skin switch: LGP7 is the only look.

## Live demo

The demo is published as GitHub Pages from the **`docs/` folder** (one-time setup: Settings → Pages →
Source "Deploy from a branch" → branch `main` → folder `/docs`). Since the `public→main` proxy only
ever puts release squashes on github/main, the site publishes per release; `./git.deploy` is the
release command (squash to github/main + `v*` tag from CHANGELOG.md's first line).

**https://fredericorecsky.github.io/ludricrous-transport-phone-design/** → redirects to
[examples/](docs/examples/) — the applications and in-context component demos, each self-testing on
load. `docs/` is self-contained: it holds `src/`, `tests/`, `vendor/` beside `examples/`, which is what
makes the examples' relative `../src/` links resolve when `docs/` is the site root.

## Embedding notes

Use `docs/src/` directly, or the built `dist/` from a tagged release — both are plain ES modules + CSS, no
build step on your side. **Pin the tag, never `main`** — via jsDelivr or raw.githubusercontent.com:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/fredericorecsky/ludricrous-transport-phone-design@v0.2.1/dist/lgp7.css">
<script type="module">
  import { buildFrame, attachMenu, ask, toast, createTabs } from
    'https://cdn.jsdelivr.net/gh/fredericorecsky/ludricrous-transport-phone-design@v0.2.1/dist/js/index.js';
</script>
```

One contract to know when swapping the vendored components in over your
own: a menu entry's `page` is a content **function**, called when the item is chosen —
`{ label, page: () => el, run }` — and the sheet it returns stacks on top of the menu page. A
boolean `page: true` flag is not read; move the opening logic into `run`. See CHANGELOG.md (v0.2.1)
for the migration.

## Structure

```
├── README.md            this file
├── DESIGN.md            the design language: principles, tokens, type, colour, accessibility
├── dist/                built assets (build-dist.sh) — what embedders pin from tags
└── docs/                the GitHub Pages site (self-contained; served as the site root):
    ├── index.html       redirects to examples/
    ├── diagrams.md + diagrams.html   mermaid sources + render (vendored mermaid, no network)
    ├── src/
    │   ├── css/  tokens.css (the LGP7 palette, dark + data-mode="light") · base · layout · components · lgp7
    │   ├── js/   dom.js + components/ (screen, menu, modal, toast, tabs, pivot, ludicrama, tree,
    │   │         picker, chat, markdown, codeblock, radio) + index.js
    │   └── fonts/  Selawik (SIL OFL 1.1, licence beside the files)
    ├── vendor/   mermaid (MIT) + licences — used only by diagrams.html
    ├── examples/
    │   ├── index.html       gallery: applications + in-context component examples
    │   ├── harness.js       the self-test harness every example page runs on load
    │   ├── ide/ music/ notebook/ chat/ files/   application mocks (6/6, 5/5, 6/6, 6/6, 6/6)
    │   └── local/           components in context, each with a prose note + live demo + self-tests:
    │       ├── menu/        title menu page, sheet on top, toggles, right-click menu (7)
    │       ├── ludicrama/   the panorama, parodied: panning sections under a huge title (6)
    │       ├── help/        documents as an sheet with a pivot — the abstraction showcase (4)
    │       ├── tabs/        open items, view cycling, closing, the lobby (5)
    │       ├── meta/        the lobby: pivot, actions, info panel (5)
    │       ├── hints/       tooltips, hover descriptions, toasts (5)
    │       ├── tree/        the file tree: all / changed views, expandable folders, change marks (6)
    │       ├── chat/        the WP7 messaging window: square carets, bubbles, markdown messages, composer (9)
    │       ├── components/    the full vocabulary of small components, live — the reference list (8)
    │       └── picker/   breadcrumbs over a folder list, for pickers (5)
    └── tests/               component behaviour suite, run in a browser:
        ├── index.html       shell, pivot, menu page, sheet, selection menu, toast, tabs,
        │                    tree, picker — 10 tests
        └── modal.html       dialog + dirty-tab-close — 4 tests (own page: headless browsers stall
                             timers after a modal dialog opens)
```

Every example page is also a test: it runs its assertions on load, shows them in a panel at the bottom,
and sets the title to `PASS n/n` / `FAIL n/n`. The mocks are 100% static — clicks only change in-memory
state.

Example rules: every example is built **only** from the shipped components in `src/` — no page-local CSS
or JS adaptations (no `<style>` blocks, no inline `style`). On the gallery, each entry links the demo
and its **code** — the source file on github (the repo, never the rendered Pages site); each example page
links its own source the same way. The reusable artifact is always the component in `dist/`, used either
as an external asset pinned at a tag (bulma-style, see "Embedding notes") or vendored into the app
(the editor's `vendor-lgp7.sh`).

## Run the demo and the tests

Any static server works. Never open the pages via `file://` — browsers block ES-module imports there
and the page stays a black screen. During dev, hard-refresh (Ctrl+Shift+R): the server answers
`304 Not Modified` and a module cached while mid-edit broken keeps the page blank until bypassed.
To check from other machines on the network, bind all interfaces
(not just localhost) — it is all static files, nothing is executed server-side:

```sh
cd ludricrous-transport-phone-design
python3 -m http.server 8080 --bind 0.0.0.0
# then open from any machine:  http://<this-machine>:8080/docs/  (the Pages site, self-contained)
#                               http://<this-machine>:8080/docs/examples/  and  /docs/tests/
```

Headless check (CI-style) — the page title carries the result:

```sh
for p in docs/tests/ docs/examples/ide/ docs/examples/music/ docs/examples/notebook/ docs/examples/chat/ docs/examples/files/ \
         docs/examples/local/menu/ docs/examples/local/ludicrama/ docs/examples/local/pivot/ docs/examples/local/tabs/ \
         docs/examples/local/meta/ docs/examples/local/hints/ docs/examples/local/tree/ docs/examples/local/picker/ \
         docs/examples/local/chat/ docs/examples/local/components/ docs/examples/local/livetile/ \
         docs/examples/local/voidwindo/ docs/examples/local/stage/ docs/examples/local/view_ludicrama/ \
         docs/examples/local/finance_app/ docs/examples/local/statusline/; do
  chromium --headless --no-sandbox --virtual-time-budget=20000 --dump-dom \
    "http://127.0.0.1:8080/$p" | grep -o '<title>[^<]*</title>'
done
chromium --headless --no-sandbox --timeout=25000 --dump-dom \
  "http://127.0.0.1:8080/docs/tests/modal.html" | grep -o '<title>[^<]*</title>'
# green: TESTS 10/10 PASS · MODAL TESTS 4/4 PASS · then PASS 6/6 · 5/5 · 6/6 · 6/6 · 6/6 · 7/7 · 6/6 ·
#        4/4 · 5/5 · 5/5 · 5/5 · 6/6 · 5/5 · 6/6 · 9/9 · 9/9 · 4/4 · 3/3 · 3/3 · 4/4 · 4/4 · 4/4
# (modal.html uses --timeout, not --virtual-time-budget: headless chromium stalls timers after a
#  modal dialog opens, so that page asserts synchronously instead of awaiting timers)
```

## Definition of done (the goal)

- [x] Every component in the vocabulary (DESIGN.md) exists as a JS component + CSS, usable standalone.
- [x] Screens: shell (side + main), lobby, menu page, sheet stack as documented
      (lobby ← menu page ← sheet; dialog, selection menu, toast as overlays).
- [x] Behaviours: menu page closes on back button or Escape, not on outside click; sheet closes on
      back, outside click or Escape; modal returns its choice; toast slides in and leaves by itself;
      clicking the active tab cycles its views; pivot switches the current item.
- [x] Both modes (`data-mode`: dark default, light), keyboard-operable with a visible accent focus
      outline, colour never the only signal.
- [x] Responsive: below 800px the shell stacks to one column and pages go full-screen.
- [x] One look only: LGP7 (no skin switch).
- [x] Static clickable mocks: applications (ide / music / notebook / chat / files) and in-context
      component examples (menu / ludicrama / help / tabs / meta / hints / tree / picker) under
      `docs/examples/`, each running its own self-tests on load (89 assertions total, all green headless).
- [x] tests green (10/10 + 4/4 headless); docs diagrams match the implementation; DESIGN.md updated in the
      same change as any component change.

## Provenance and licences

Extracted from the LGP7 IDE. Selawik (SIL OFL 1.1) in `docs/src/fonts/`, mermaid (MIT) in
`docs/vendor/` — licences beside each. This directory is meant to be its own git repository.
