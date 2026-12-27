const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { createHash } = require('node:crypto');

test('published dashboard capture matches its current-renderer provenance and discloses demo data', () => {
  const root = join(__dirname, '..');
  const provenance = JSON.parse(readFileSync(join(root, 'docs/screenshot-provenance.json'), 'utf8'));
  const image = readFileSync(join(root, provenance.image));
  const html = readFileSync(join(root, 'site/index.html'), 'utf8');
  assert.equal(createHash('sha256').update(image).digest('hex'), provenance.image_sha256);
  assert.equal(image.subarray(1, 4).toString(), 'PNG');
  assert.equal(image.readUInt32BE(16), 1360);
  assert.equal(image.readUInt32BE(20), 860);
  assert.match(html, /assets\/current-podman-dashboard\.png/);
  assert.match(html, /Browser capture with demonstration jail data/);
  assert.match(html, /not a native FreeBSD desktop capture/);
  assert.equal(provenance.demonstration_data, true);
  assert.equal(provenance.native_freebsd_desktop_capture, false);
  assert.doesNotMatch(html, /mock-sidebar|role="tab"|app\.js/);
});
