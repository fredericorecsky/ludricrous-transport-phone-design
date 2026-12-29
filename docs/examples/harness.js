// A tiny self-test harness for the example pages. Each mock builds its UI, then runs
// `await runTests([[name, fn], ...])`: results render in a <details> panel at the bottom and the
// page title becomes "PASS n/n — …" / "FAIL n/n — …", so a headless run can check the title:
//   chromium --headless --virtual-time-budget=20000 --dump-dom …/examples/music/ | grep <title>
import { element, attachStatusline } from '../src/js/index.js';

export { element };
export const assert = (cond, msg) => { if (!cond) throw new Error(msg || 'assertion failed'); };
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
export const click = (el) => el.dispatchEvent(new MouseEvent('click', { bubbles: true, composed: true }));
export const esc = () => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));

// The footer IS a shipped component: the statusline. One line shows the result (accent when all
// pass, danger on failures); the triangle expands the multiline detail (each test's line).
export async function runTests(suite) {
  const bar = attachStatusline();
  bar.set(`running ${suite.length} self-tests…`, { kind: 'plain' });
  const results = [];
  for (const [name, fn] of suite) {
    try { await fn(); results.push([true, name, '']); }
    catch (e) { results.push([false, name, String((e && e.message) || e)]); }
  }
  const passed = results.filter((r) => r[0]).length;
  const allOk = passed === results.length;
  const detail = results.map(([ok, n, err]) => (ok ? 'pass ' : 'FAIL ') + n + (err ? ' — ' + err : '')).join('\n');
  bar.set(`self-tests ${passed}/${results.length}` + (allOk ? '' : ' — FAILURES, expand ▸'), { kind: allOk ? 'info' : 'error', detail });
  document.title = `${allOk ? 'PASS' : 'FAIL'} ${passed}/${results.length} — ${document.title}`;
  window.__testsDone = true;
  return results;
}
