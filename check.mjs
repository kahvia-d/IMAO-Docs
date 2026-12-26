import { readFileSync, readdirSync } from 'node:fs';
import { parse } from 'parse5';

const site = new URL('https://kahvia-d.github.io/IMAO-Docs/');
const files = new Set(readdirSync('dist', { recursive: true }).map(file => file.replaceAll('\\', '/')));
const pages = new Map();
const errors = new Set();
let links = 0;

for (const file of files) {
  if (!file.endsWith('.html')) continue;
  const ids = new Set();
  const refs = [];
  let searchable = false;
  function visit(node) {
    const attrs = Object.fromEntries((node.attrs ?? []).map(({ name, value }) => [name, value]));
    if (attrs.id) ids.add(attrs.id);
    if ('data-pagefind-body' in attrs) searchable = true;
    if (attrs.src) refs.push(attrs.src);
    if (attrs.href && !(file === '404.html' && attrs.rel === 'canonical')) refs.push(attrs.href);
    for (const child of node.childNodes ?? []) visit(child);
  }
  visit(parse(readFileSync('dist/' + file, 'utf8')));
  pages.set(file, { ids, refs, searchable });
}

for (const [file, { refs }] of pages) {
  const source = new URL(file.replace(/index\.html$/, ''), site);
  for (const ref of refs) {
    const url = new URL(ref, source);
    if (url.origin !== site.origin) continue;
    links++;
    if (!url.pathname.startsWith(site.pathname)) {
      errors.add(file + ' leaves Pages base: ' + ref);
      continue;
    }
    const target = decodeURIComponent(url.pathname.slice(site.pathname.length)) +
      (url.pathname.endsWith('/') ? 'index.html' : '');
    if (!files.has(target)) errors.add(file + ' missing file: ' + ref);
    if (url.hash && pages.has(target) && !pages.get(target).ids.has(decodeURIComponent(url.hash.slice(1)))) {
      errors.add(file + ' missing anchor: ' + ref);
    }
  }
}

const { languages } = JSON.parse(readFileSync('dist/pagefind/pagefind-entry.json', 'utf8'));
const indexed = languages['zh-cn']?.page_count;
const expected = [...pages.values()].filter(page => page.searchable).length;
if (!expected || expected !== indexed) errors.add('Pagefind indexed ' + indexed + ', expected ' + expected);
if (errors.size) throw new Error([...errors].join('\n'));
console.log('Verified ' + pages.size + ' HTML files, ' + links + ' local references and ' + indexed + ' searchable pages.');
