import { readFile, stat } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../dist/', import.meta.url));
const html = await readFile(path.join(root, 'index.html'), 'utf8');
const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]);
assert.equal(new Set(ids).size, ids.length, 'HTML IDs must be unique');
for (const match of html.matchAll(/(?:href|src)="\.\/([^"]+)"/g)) {
  assert.ok((await stat(path.join(root, match[1]))).isFile(), `Missing asset: ${match[1]}`);
}
for (const match of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(match[1]), `Missing anchor: ${match[1]}`);
assert.match(html, /data-layout="\{'id':'INLINE'\}"/);
assert.match(html, /data-form-id="ohTrjN49w9f8qJ3mv5ea"/);
assert.match(html, /name="viewport"/);
assert.equal((html.match(/<h1\b/g) || []).length, 1);
assert.ok(!html.includes('display:none'), 'The inline form must remain visible');
assert.ok(!/GTM-|fbq\(/.test(html), 'No unconfigured advertising trackers');
const csp = (await readFile(path.join(root, '_headers'), 'utf8')).match(/Content-Security-Policy: (.+)/)[1];
assert.ok(!csp.includes('unsafe-eval'));
assert.match(csp, /frame-src https:\/\/api\.leadconnectorhq\.com/);
assert.match(csp, /object-src 'none'/);
console.log('Passed: local assets, anchors, unique IDs, form integration, metadata, and security configuration.');
