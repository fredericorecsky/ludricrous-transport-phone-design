# LGP7 — hierarchy diagrams

Sources for the mermaid diagrams, rendered by [diagrams.html](diagrams.html). Update this file and
`../DESIGN.md` in the same commit as any component change.

## 1. Screen stack

One window, two columns; pages stack on the right column, overlays above everything.

```mermaid
flowchart TB
    W["window"] --> SHELL["shell: .side + .main"]
    SHELL --> SIDE["side panel (.side)<br/>section titles open menus<br/>list / tree"]
    SHELL --> MAIN["main (.main)"]
    MAIN --> TABBAR["tab bar (.tabbar .tabs .tab)<br/>click active tab cycles views"]
    MAIN --> VIEWS["views (.views .view)"]
    VIEWS --> EMPTY["lobby (.lobby)<br/>pivot, actions, info panel"]
    VIEWS --> VIEW["view (.view)<br/>content, preview, info"]
    EMPTY --> MENUPAGE["menu page (.menu-page)<br/>back or Escape; outside click keeps it open"]
    MENUPAGE --> APPPAGE["sheet (.sheet)<br/>back, outside click or Escape returns to the menu"]
    W --> MODAL["dialog (.modal) — above all"]
    W --> MENU["selection menu (.menu) — beside the pointer"]
    W --> TOAST["toast (.toast) — across the top"]
```

## 2. Component hierarchy

```mermaid
flowchart TB
    subgraph shell["Frame — frame.js"]
        SIDE["SidePanel (.side)"]
        TREE["Tree — tree.js<br/>.tree .tree-item .tree-children .mark"]
        FB["FolderBrowser — picker.js<br/>.picker-crumbs .picker-crumb .folders"]
        MAIN2["Main (.main)"]
    end
    subgraph main["Main"]
        TABS["TabBar — tabs.js<br/>.tabbar .tabs .tab"]
        VIEWS2["Views (.views .view)"]
        EMPTY2["ActionScreen (.lobby .mode-pivot .actions)"]
        CHAT["Chat — chat.js<br/>.chat .chat-messages .msg .bubble .chat-composer"]
    end
    subgraph pages["Pages over the right column"]
        MP["MenuPage — menu.js<br/>.menu-page"]
        AP["AppPage — menu.js<br/>.sheet"]
        LU["Ludicrama — ludicrama.js<br/>.ludicrama .ludicrama-track .ludicrama-section<br/>panning sections under a huge title"]
        VLU["ViewLudicrama — view_ludicrama.js<br/>.ludicrama of .sec-body views (lazy, .sec-placeholder)<br/>side nav a[data-view].current · pushState"]
        TILE["Livetile — livetile.js<br/>.livetile(.wide .c1..c10) .livetile-inner .livetile-face(.front/.back)<br/>auto-turn 5s±2s + livetileupdate · flipLiveTile/flipLiveTiles · data-flip=off"]
    end
    subgraph overlays["Overlays"]
        VW["VoidWindow — voidwindo.js<br/>.voidwindo-layer > .voidwindo (.voidwindo-title .voidwindo-btns .voidwindo-close .voidwindo-body)<br/>draggable, position in localStorage"]
        MOD["Modal — modal.js<br/>.modal"]
        CM["SelectionMenu — menu.js<br/>.menu"]
        TO["Toast — toast.js<br/>.toast"]
    end
    subgraph controls["Controls"]
        PIV["Pivot — pivot.js<br/>.pivot .mode-pivot"]
        SW["Switch (.switch .switch-track .switch-thumb + words)"]
        RAD["RadioGroup — radio.js<br/>.radio-group .radio .radio-mark"]
        CB["Codeblock — codeblock.js<br/>.codeblock > .copy + pre · markdown.js renders .md"]
        COPY["CopyButton — copy.js<br/>[data-copy] copies the selected element (or the literal value)"]
        BTN["Button — text outside dialogs, outlined inside"]
        SEL["DropDown (select)"]
        FLD["Field (input / textarea .field)"]
    end
    shell --> main
    main --> pages
    main --> LU
    main --> CHAT
    SIDE --> TREE
    SIDE --> FB
    shell --> overlays
    pages --> controls
```

## 3. Class vocabulary

| Component | JS | Classes |
|---|---|---|
| Shell | `frame.js` | `.side`, `.main`, `.block` |
| Tab bar | `tabs.js` | `.tabbar`, `.tabs`, `.tab`, `.tab.active`, `.tab .close` |
| View | `frame.js` | `.views`, `.view`, `.view[hidden]` |
| Lobby | `frame.js` | `.lobby`, `.lobby-main`, `.actions`, `.mode-pivot [data-view]` |
| Menu page | `menu.js` MenuPage | `.menu-page`, `.menu-page-header`, `.menu-page-title`, `.menu-page-items .menu-item`, `.menu-page-about` |
| Sheet | `menu.js` AppPage | `.sheet`, `.sheet-header`, `.sheet-back`, `.sheet-content`, `.page` |
| Ludicrama | `ludicrama.js` | `.ludicrama`, `.ludicrama-head`, `.ludicrama-title`, `.ludicrama-track`, `.ludicrama-section`, `.ludicrama-section-title` |
| Dialog | `modal.js` | `.modal`, `.modal-title`, `.modal-message`, `.modal-buttons`, `button.danger` |
| Selection menu | `menu.js` SelectionMenu | `.menu`, `.menu-item`, `.menu hr` |
| Toast | `toast.js` | `.toast`, `.toast.shown` |
| Statusline | `statusline.js` | `.statusline(.info/.error/.plain)`, `.statusline-toggle`, `.statusline-text`, `.statusline-panel` |
| Pivot | `pivot.js` | `.pivot button`, `.pivot .current` |
| Switch | CSS + aria | `.switch[aria-checked]`, `.switch-track`, `.switch-thumb`, `.switch-text` |
| Tree | `tree.js` | `.tree`, `.tree-item`, `.tree-children`, `.twisty`, `.name`, `.mark` (+ `.staged`, `.ignored`, `.deleted`) |
| Picker | `picker.js` | `.picker-crumbs`, `.picker-crumb`, `.folders`, `.folder`, `.file`, `.picked` |
| Chat | `chat.js` | `.chat`, `.chat-messages`, `.msg(.mine)`, `.chat-meta`, `.who`, `.when`, `.bubble`, `.text`, `.chat-composer` |
| Markdown | `markdown.js` | `.md` (h1–h3, p, ul, strong, em, code, a, img, .codeblock) |
| Codeblock | `codeblock.js` | `.codeblock`, `.codeblock > .copy`, `pre` |
| Radio group | `radio.js` | `.radio-group`, `.radio`, `.radio-mark`, `.radio-text` |
| Check box | `checkbox.js` | `.checkbox`, `.checkbox-mark`, `.checkbox-text` |
| Slider | `slider.js` | `.slider` (input[type=range], `--fill`), `.slider-row` |
| Progress bar | `progress.js` | `.progress`, `.progress-fill`, `.progress.indeterminate` |
| Auto-complete | `autocomplete.js` | `.autocomplete` (input.field + datalist) |
| Voidwindo | `voidwindo.js` | `.voidwindo-layer`, `.voidwindo`, `.voidwindo-title`, `.voidwindo-name`, `.voidwindo-btns`, `.voidwindo-close`, `.voidwindo-body` |
| Livetile | `livetile.js` | `.livetiles`, `.livetile(.wide)`, `.livetile.c1`…`.c10`, `.livetile-inner`, `.livetile-face`, `.livetile-front`, `.livetile-back`, `.livetile.flipped`, `.livetile-close` |
| View ludicrama | `view_ludicrama.js` | `.ludicrama` of `.sec-body` views (`.sec-placeholder` until loaded), nav `a[data-view].current` |
| Copy button | `copy.js` | `[data-copy]` (selector or literal value) |
| Stage | `layout.css` | `body.stage` (full-screen page, dialog in flow) |

## 4. Tokens and modes

```mermaid
flowchart LR
    TOK["tokens.css — the LGP7 palette"] --> MODE["data-mode: dark (black, default) or light (white)"]
    TOK --> COL["colours: bg, fg, muted, line, surface, accent #1ba1e2, danger, tints"]
    TOK --> TYP["type and space: Selawik sans, mono, text sizes, space steps, focus"]
    LOOK["lgp7.css — component rules reading only the tokens"]
```
