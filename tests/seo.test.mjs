import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
const origin = process.env.TEST_ORIGIN || 'http://127.0.0.1:3011';
const host = 'https://plannorium.com';
const routes = readdirSync('app', { withFileTypes: true }).filter(e => e.isDirectory() && !e.name.startsWith('_')).filter(e => { try { return readdirSync(`app/${e.name}`).includes('page.tsx'); } catch { return false; } }).map(e => '/' + e.name);
const blogs = readdirSync('content/blog').filter(f => /\.mdx?$/.test(f)).map(f => '/blog/' + f.replace(/\.mdx?$/, ''));
const paths = ['/', ...routes, ...blogs];
test('sitemap lists every public route and blog exactly once on the canonical host', async () => {
 const xml = await (await fetch(origin + '/sitemap.xml')).text();
 const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
 assert.equal(new Set(urls).size, urls.length);
 assert.deepEqual(urls.sort(), paths.map(p => host + (p === '/' ? '' : p)).sort());
 for (const u of urls) assert.equal(new URL(u).origin, host);
 assert.ok(!urls.some(u => /\/(api|auth|dashboard|onboarding)\//.test(u)));
});
test('all public pages render distinct canonical, title, share image and zoom metadata', async () => {
 const rows = [];
 for (const path of paths) {
  const response = await fetch(origin + path); assert.equal(response.status, 200);
  const html = await response.text();
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  assert.equal(canonical, host + (path === '/' ? '' : path));
  assert.match(html, /property="og:image" content="https:\/\/plannorium.com\/plannorium-og.png"/);
  assert.match(html, /maximum-scale=5/); assert.match(html, /user-scalable=yes/);
  if (blogs.includes(path)) { assert.match(html, /property="og:type" content="article"/); assert.match(html, /property="article:published_time"/); }
  rows.push([path, html.match(/<title>(.*?)<\/title>/)?.[1], canonical]);
 }
 console.log('\n| Page | Title | Canonical |\n| --- | --- | --- |\n' + rows.map(r => '| ' + r.map(v => v?.replaceAll('|', '&#124;')).join(' | ') + ' |').join('\n'));
});
test('robots blocks private route prefixes and serves sitemap', async () => {
 const text = await (await fetch(origin + '/robots.txt')).text();
 for (const prefix of ['api','auth','dashboard','onboarding']) assert.ok(text.includes(`Disallow: /${prefix}/`));
 assert.ok(text.includes(`Sitemap: ${host}/sitemap.xml`));
});
