#!/usr/bin/env node
/*
Adds Subresource Integrity (SRI) `integrity` attributes to the self-hosted
JS/CSS tags in dist/index.html after Vite's build. Vite doesn't do this
natively, and content-hashed filenames already guarantee cache-busting, but
adding integrity hashes closes the "Subresource Integrity Attribute Missing"
finding raised by security scanners (e.g. OWASP ZAP) for a near-zero cost
since the hash is computed from files we just built ourselves.

Google Fonts' stylesheet link is intentionally left alone: it's cross-origin
and serves different CSS per browser (font format negotiation), so a static
SRI hash would only match one browser and break the rest.
*/
import { readFile, writeFile } from 'fs/promises';
import { createHash } from 'crypto';
import path from 'path';

const distDir = path.resolve('dist');
const indexPath = path.join(distDir, 'index.html');

async function hashFor(assetUrlPath) {
  const filePath = path.join(distDir, assetUrlPath.replace(/^\//, ''));
  const content = await readFile(filePath);
  return `sha384-${createHash('sha384').update(content).digest('base64')}`;
}

async function addIntegrity(html, tagRegex) {
  const matches = [...html.matchAll(tagRegex)];

  for (const match of matches) {
    const [fullTag, src] = match;
    if (!src.startsWith('/assets/') || fullTag.includes('integrity=')) continue;

    const integrity = await hashFor(src);
    const newTag = fullTag.replace(src, `${src}" integrity="${integrity}`);
    html = html.replace(fullTag, newTag);
  }

  return html;
}

let html = await readFile(indexPath, 'utf8');
html = await addIntegrity(html, /<script[^>]*\ssrc="([^"]+)"[^>]*><\/script>/g);
html = await addIntegrity(html, /<link[^>]*\shref="([^"]+)"[^>]*>/g);
await writeFile(indexPath, html, 'utf8');

console.log('Added SRI integrity attributes to dist/index.html');
