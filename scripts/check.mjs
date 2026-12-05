import { readFile, stat } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../dist/', import.meta.url));
const html = await readFile(path.join(root, 'index.html'), 'utf8');
const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]);
assert.equal(new Set(ids).size, ids.length, 'HTML IDs must be unique');
for (const match of html.matchAll(/(?:href|src)="\.\/([^"]+)"/g)) {
  const file = match[1].split('?')[0];
  assert.ok((await stat(path.join(root, file))).isFile(), `Missing asset: ${file}`);
}
for (const match of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(match[1]), `Missing anchor: ${match[1]}`);
assert.match(html, /data-layout="\{'id':'INLINE'\}"/);
assert.match(html, /data-form-id="ohTrjN49w9f8qJ3mv5ea"/);
assert.match(html, /<iframe[^>]*\scredentialless[\s>]/, "The form iframe needs credentialless (prevents the resume dialog)");
assert.match(html, /name="viewport"/);
const expected = ['United Kingdom (UK)', 'United States of America (USA)', 'Canada', 'Australia', 'New Zealand', 'Malaysia', 'Cyprus', 'Hungary', 'South Korea', 'Japan'];
const labels = [...html.matchAll(/name="destination" value="([^"]+)" data-label="([^"]+)"/g)];
assert.deepEqual(labels.map(m => m[2]), expected, 'The 10 destinations must match the LeadConnector dropdown labels exactly');
assert.equal(new Set(labels.map(m => m[1])).size, 10, 'Destination slugs must be unique');
assert.match(await readFile(path.join(root, 'app.js'), 'utf8'), /single_dropdown_5cla/, 'Destination query key for the LeadConnector dropdown');
assert.ok(html.includes('rel="canonical" href="https://tftss.com/explore-tss/"'), 'Canonical must be /explore-tss/');
assert.ok(!/study-in-malaysia|malaysia-skyline/i.test(html), 'No Malaysia-only copy or assets');
assert.equal((html.match(/<h1\b/g) || []).length, 1);
assert.ok(!html.includes('display:none'), 'The inline form must remain visible');
assert.ok(!/GTM-|fbq\(/.test(html), 'No unconfigured advertising trackers');
const csp = (await readFile(path.join(root, '_headers'), 'utf8')).match(/Content-Security-Policy: (.+)/)[1];
assert.ok(!csp.includes('unsafe-eval'));
assert.match(csp, /frame-src https:\/\/api\.leadconnectorhq\.com/);
assert.match(csp, /object-src 'none'/);
console.log('Passed: local assets, anchors, unique IDs, form integration, metadata, and security configuration.');
