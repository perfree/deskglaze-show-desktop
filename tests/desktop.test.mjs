import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const read = name => readFileSync(new URL('../' + name, import.meta.url), 'utf8');
const manifest = read('plugin.ini');

test('both shortcuts match the manifest and dispatch one desktop toggle each', () => {
  const buttons = new Map();
  const commands = [];
  let onAction;
  const desk = {
    bar: (id, button) => buttons.set('bar:' + id, button),
    dock: { item: (id, button) => buttons.set('dock:' + id, button) },
    on(event, handle) { assert.equal(event, 'act'); onAction = handle; },
    open: command => commands.push(command),
  };
  runInNewContext(read('main.js'), { desk });
  assert.match(manifest, /^api=10$/m);
  assert.doesNotMatch(manifest, /^(permissions|panel|run)=/m);
  assert.equal(buttons.size, 2);
  assert.deepEqual(commands, []);
  onAction({ act: 'unknown' });
  assert.deepEqual(commands, []);
  for (const surface of ['bar', 'dock']) {
    const key = manifest.match(new RegExp('^contribute=(' + surface + ':\\w+)$', 'm'))[1];
    const button = buttons.get(key);
    assert.ok(button.icon && button.act);
    assert.ok(!button.open);
    onAction({ act: button.act });
    assert.deepEqual(commands.splice(0), [':desktop']);
  }
});
