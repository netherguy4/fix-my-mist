const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { existsSync, readFileSync } = require('node:fs');
const { join } = require('node:path');
const { runInNewContext } = require('node:vm');
const test = require('node:test');

const root = join(__dirname, '..');
const built = join(root, 'dist', 'chrome');
execFileSync(process.execPath, [join(root, 'build.mjs')]);
const read = (name) => readFileSync(join(built, name), 'utf8');
const manifest = JSON.parse(read('manifest.json'));

test('список правок для окошка совпадает с кодом', () => {
  const fixes = runInNewContext(`${read('fixes.js')};FIXES`);
  const ids = [...read('fix-my-mist.js').matchAll(/\{ id: "([^"]+)", title:/g)].map((match) => match[1]);
  assert.deepEqual(Array.from(fixes, (fix) => fix.id), ids);
});

test('сборка для Firefox отличается только манифестом', () => {
  const firefox = JSON.parse(readFileSync(join(root, 'dist', 'firefox', 'manifest.json'), 'utf8'));
  const { browser_specific_settings: settings, ...shared } = firefox;
  const { minimum_chrome_version, ...chrome } = manifest;
  assert.deepEqual(shared, chrome);
  assert.deepEqual(settings.gecko.data_collection_permissions, { required: ['none'] });
  assert.equal(readFileSync(join(root, 'dist', 'firefox', 'fix-my-mist.js'), 'utf8'), read('fix-my-mist.js'));
});

test('расширение не просит разрешений и содержит все указанные файлы', () => {
  assert.equal(manifest.permissions, undefined);
  assert.equal(manifest.host_permissions, undefined);
  const files = manifest.content_scripts.flatMap((entry) => entry.js)
    .concat(manifest.action.default_popup, Object.values(manifest.icons));
  for (const file of files) assert.ok(existsSync(join(built, file)), file);
});
