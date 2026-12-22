// The shell: a side panel and a main column. The main column holds a tab bar over the views; with no tab open
// the views show the action screen (a pivot, the actions list, an info panel).
//
//   const shell = buildShell(document.body, { sideSections: [{ title: 'worktree', content }] });
//   attachMenu(shell.sideSections[0].title, items);
//   const tabs = createTabs(shell.tabs, shell.views, shell.empty);

import { element } from '../dom.js';

export function buildShell(root, { sideSections = [] } = {}) {
  const side = element('aside', { class: 'side' });
  const sections = [];
  for (const s of sideSections) {
    const title = element('button', { type: 'button', class: 'title', text: s.title });
    const section = element('section', { class: 'block' + (s.grow ? ' grow' : '') },
      element('h2', { class: 'label' }, title), s.content ?? '');
    side.append(section);
    sections.push({ title, section });
  }

  const tabs = element('nav', { class: 'tabs', role: 'tablist' });
  const views = element('div', { class: 'views' });
  const pivot = element('p', { class: 'mode-pivot', 'aria-label': 'View' });
  const actions = element('div', { class: 'actions' });
  const hint = element('p', { class: 'muted', text: 'or pick an item on the left.' });
  const info = element('aside', { class: 'info-panel', hidden: '' });
  const empty = element('div', { class: 'empty' },
    element('div', { class: 'empty-main' }, pivot, actions, hint), info);
  views.append(empty);
  const main = element('main', { class: 'main' },
    element('div', { class: 'tabbar' }, tabs), views);

  root.append(side, main);
  return { side, main, tabs, views, empty, pivot, actions, info, sideSections: sections };
}
