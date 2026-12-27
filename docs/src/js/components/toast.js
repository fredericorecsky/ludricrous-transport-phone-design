// A notification bar across the top of the page, gone after a few seconds: what a shortcut did (which nothing
// on screen may show), or what anything else wants the user to see now. One at a time; a new one replaces the
// current one. It takes the page's colours inverted, so it stands out without a new colour.

import { element } from '../dom.js';

const SHOWN_MS = 2500;
let enabled = true;
let bar = null;
let timer = null;

export function setNotificationsOn(on) { enabled = on; }

export function toast(title, text = '', shownMs = SHOWN_MS) {
  if (!enabled) return;
  if (!bar) {
    bar = element('div', { class: 'toast', role: 'status', 'aria-live': 'polite' });
    document.body.append(bar);
  }
  bar.replaceChildren(element('strong', { text: title }), text ? element('span', { text }) : '');
  bar.classList.add('shown');
  clearTimeout(timer);
  timer = setTimeout(() => bar.classList.remove('shown'), shownMs);
}
