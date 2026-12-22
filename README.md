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
<link rel="stylesheet" href="src/fonts.css">
<link rel="stylesheet" href="src/css/tokens.css">
<link rel="stylesheet" href="src/css/base.css">
<link rel="stylesheet" href="src/css/layout.css">
<link rel="stylesheet" href="src/css/components.css">
<link rel="stylesheet" href="src/css/lgp7.css">      <!-- the one design, always on -->
<script type="module">
  import { buildShell, attachMenu, ask, toast, createTabs } from './src/js/index.js';
</script>
```

Mode is `<html data-mode="light|dark">` (default follows the OS unless the page fixes it). There is no
skin switch: LGP7 is the only look.

## Structure

```
├── README.md            this file
├── DESIGN.md            the design language: principles, tokens, type, colour, accessibility
├── docs/
│   ├── diagrams.md      mermaid sources: screen stack, component hierarchy, class vocabulary, tokens
│   └── index.html       renders diagrams.md (vendored mermaid, no network)
├── src/
│   ├── css/  tokens.css (the LGP7 palette, dark + data-mode="light") · base · layout · components · lgp7
│   ├── js/   dom.js + components/ (menu, modal, toast, tabs, pivot, screen) + index.js
│   └── fonts/  Selawik (SIL OFL 1.1, licence beside the files)
├── vendor/   mermaid (MIT) + licences — used only by docs/
├── examples/
│   ├── index.html       gallery: applications + in-context component examples
│   ├── harness.js       the self-test harness every example page runs on load
│   ├── ide/ music/ notebook/ chat/ files/   application mocks (6/6, 6/6, 6/6, 5/5, 6/6)
│   └── local/           components in context, each with a prose note + live demo + self-tests:
│       ├── menu/        title menu page, app page on top, toggles, right-click menu (7)
│       ├── ludicrama/   the panorama, parodied: panning sections under a huge title (6)
│       ├── help/        documents as an app page with a pivot — the abstraction showcase (4)
│       ├── tabs/        open items, view cycling, closing, the action screen (5)
│       ├── meta/        the action screen: pivot, actions, info panel (5)
│       └── hints/       tooltips, hover descriptions, toasts (5)
└── tests/               component behaviour suite, run in a browser:
    ├── index.html       shell, pivot, menu page, app page, selection menu, toast, tabs — 7 tests
    └── modal.html       dialog + dirty-tab-close — 4 tests (own page: headless browsers stall
                         timers after a modal dialog opens)
```

Every example page is also a test: it runs its assertions on load, shows them in a panel at the bottom,
and sets the title to `PASS n/n` / `FAIL n/n`. The mocks are 100% static — clicks only change in-memory
state.

## Run the demo and the tests

Any static server works. To check from other machines on the network, bind all interfaces
(not just localhost) — it is all static files, nothing is executed server-side:

```sh
cd ludricrous-transport-phone-design
python3 -m http.server 8080 --bind 0.0.0.0
# then open from any machine:  http://<this-machine>:8080/examples/
#                               http://<this-machine>:8080/tests/  and  /tests/modal.html
#                               http://<this-machine>:8080/docs/
```

Headless check (CI-style) — the page title carries the result:

```sh
for p in tests/ examples/ide/ examples/music/ examples/notebook/ examples/chat/ examples/files/ \
         examples/local/menu/ examples/local/ludicrama/ examples/local/help/ examples/local/tabs/ \
         examples/local/meta/ examples/local/hints/; do
  chromium --headless --no-sandbox --virtual-time-budget=20000 --dump-dom \
    "http://127.0.0.1:8080/$p" | grep -o '<title>[^<]*</title>'
done
chromium --headless --no-sandbox --timeout=25000 --dump-dom \
  "http://127.0.0.1:8080/tests/modal.html" | grep -o '<title>[^<]*</title>'
# green: TESTS 7/7 PASS · MODAL TESTS 4/4 PASS · then PASS 6/6 · 6/6 · 6/6 · 5/5 · 6/6 · 7/7 · 6/6 · 4/4 · 5/5 · 5/5 · 5/5
# (modal.html uses --timeout, not --virtual-time-budget: headless chromium stalls timers after a
#  modal dialog opens, so that page asserts synchronously instead of awaiting timers)
```

## Definition of done (the goal)

- [x] Every component in the vocabulary (DESIGN.md) exists as a JS component + CSS, usable standalone.
- [x] Screens: shell (side + main), action screen, menu page, app page stack as documented
      (action screen ← menu page ← app page; dialog, selection menu, toast as overlays).
- [x] Behaviours: menu page closes on back button or Escape, not on outside click; app page closes on
      back, outside click or Escape; modal returns its choice; toast slides in and leaves by itself;
      clicking the active tab cycles its views; pivot switches the current item.
- [x] Both modes (`data-mode`: dark default, light), keyboard-operable with a visible accent focus
      outline, colour never the only signal.
- [x] Responsive: below 800px the shell stacks to one column and pages go full-screen.
- [x] One look only: LGP7 (no skin switch).
- [x] Static clickable mocks: applications (ide / music / notebook / chat / files) and in-context
      component examples (menu / help / tabs / meta / hints) under `examples/`, each running its own
      self-tests on load (65 assertions total, all green headless).
- [x] tests green (7/7 + 4/4 headless); docs diagrams match the implementation; DESIGN.md updated in the
      same change as any component change.

## Provenance and licences

Extracted from the LGP7 IDE. Selawik (SIL OFL 1.1) in `src/fonts/`, mermaid (MIT) in `vendor/` —
licences beside each. This directory is meant to be its own git repository.
