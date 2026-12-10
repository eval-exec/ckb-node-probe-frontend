// Package the static export for serving under a path prefix on Cloudflare Pages.
//
// `next build` with `output: 'export'` and `basePath: '/ckb-global-map'` emits
// the routes and assets at the root of `out/`, while the generated HTML points
// at `/ckb-global-map/...`. Cloudflare Pages serves the project root at `/`, so
// move everything under `deploy/ckb-global-map/` and add a root redirect.

import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '/ckb-global-map';
const prefix = basePath.replace(/^\//, '');

rmSync('deploy', { recursive: true, force: true });
mkdirSync('deploy', { recursive: true });

// `out` does not exist yet at `deploy/<prefix>`, so this copies its contents.
cpSync('out', join('deploy', prefix), { recursive: true });

// Pages serves /404.html from the project root.
cpSync(join('out', '404.html'), join('deploy', '404.html'));

writeFileSync(
  join('deploy', 'index.html'),
  '<!doctype html><meta charset="utf-8">' +
    `<meta http-equiv="refresh" content="0;url=${basePath}/">` +
    `<link rel="canonical" href="${basePath}/">` +
    '<title>CKB Node Probe</title>\n'
);
