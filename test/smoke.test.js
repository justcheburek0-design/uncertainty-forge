import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const files = ['index.html', 'src/styles.css', 'src/app.js', 'src/core.js', 'README.md'];

for (const file of files) {
  test(`${file} exists and is not empty`, async () => {
    const content = await readFile(new URL(`../${file}`, import.meta.url), 'utf8');
    assert.ok(content.trim().length > 100);
  });
}

test('index references app assets', async () => {
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  assert.match(html, /src\/styles\.css/);
  assert.match(html, /src\/app\.js/);
});
