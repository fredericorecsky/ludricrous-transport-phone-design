// A tiny self-test harness for the example pages. Each mock builds its UI, then runs
// `await runTests([[name, fn], ...])`: results render in a <details> panel at the bottom and the
// page title becomes "PASS n/n — …" / "FAIL n/n — …", so a headless run can check the title:
//   chromium --headless --virtual-time-budget=20000 --dump-dom …/examples/music/ | grep <title>
import { element } from '../src/js/index.js';

export { element };
export const assert = (cond, msg) => { if (!cond) throw new Error(msg || 'assertion failed'); };
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
export const click = (el) => el.dispatchEvent(new MouseEvent('click', { bubbles: true, composed: true }));
export const esc = () => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));

export async function runTests(suite) {
  const results = [];
  const list = element('ul', { style: 'margin:4px 0;padding-left:18px;max-height:30vh;overflow:auto;list-style:none' });
  const summary = element('summary', { text: 'self-tests' });
  const panel = element('details', { id: 'selftest', open: true,
    style: 'position:fixed;bottom:0;left:0;right:0;z-index:99;max-height:30vh;overflow:auto;background:var(--lgp-surface);color:var(--lgp-fg);padding:4px 16px;font:12px/1.5 var(--mono)' },
    summary, list);
  document.body.append(panel);
  for (const [name, fn] of suite) {
    try { await fn(); results.push([true, name, '']); }
    catch (e) { results.push([false, name, String((e && e.message) || e)]); }
    const [ok, n, err] = results[results.length - 1];
    list.append(element('li', { text: (ok ? 'pass ' : 'FAIL ') + n + (err ? ' — ' + err : ''),
      style: 'color:' + (ok ? 'var(--accent)' : 'var(--danger)') }));
  }
  const passed = results.filter((r) => r[0]).length;
  summary.textContent = `self-tests ${passed}/${results.length}` + (passed === results.length ? '' : ' — FAILURES ABOVE');
  document.title = `${passed === results.length ? 'PASS' : 'FAIL'} ${passed}/${results.length} — ${document.title}`;
  window.__testsDone = true;
  return results;
}
