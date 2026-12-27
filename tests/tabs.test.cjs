const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');

test('illustration tabs support pointer and roving keyboard navigation', () => {
  const panels = [{ hidden: false }, { hidden: true }, { hidden: true }];
  const tabs = panels.map((_, index) => ({
    attrs: { 'aria-controls': String(index), 'aria-selected': String(index === 0) },
    tabIndex: index === 0 ? 0 : -1, handlers: {}, focused: false,
    setAttribute(key, value) { this.attrs[key] = value; },
    getAttribute(key) { return this.attrs[key]; },
    addEventListener(key, callback) { this.handlers[key] = callback; },
    focus() { for (const tab of tabs) tab.focused = false;this.focused = true; },
  }));
  vm.runInNewContext(readFileSync(join(__dirname, '../site/app.js'), 'utf8'), {
    document: { querySelectorAll: () => tabs, getElementById: id => panels[Number(id)] },
  });
  function selected(index) {
    assert.deepEqual(panels.map(panel => panel.hidden), panels.map((_, i) => i !== index));
    assert.deepEqual(tabs.map(tab => tab.tabIndex), tabs.map((_, i) => i === index ? 0 : -1));
    assert.deepEqual(tabs.map(tab => tab.attrs['aria-selected']), tabs.map((_, i) => String(i === index)));
  }
  tabs[2].handlers.click();selected(2);
  for (const [from, key, to] of [[2, 'ArrowRight', 0], [0, 'ArrowLeft', 2], [2, 'Home', 0], [0, 'End', 2]]) {
    let prevented = false;
    tabs[from].handlers.keydown({ key, preventDefault() { prevented = true; } });
    assert.equal(prevented, true);selected(to);assert.equal(tabs[to].focused, true);
  }
  tabs[2].handlers.keydown({ key: 'Tab', preventDefault() { assert.fail('Tab must retain browser navigation'); } });
  selected(2);
});
