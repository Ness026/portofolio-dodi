import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/**
 * Membaca PUBLIC_SITE_URL dari process.env (Vercel/CI) atau file .env lokal
 * tanpa menambahkan dependency eksternal seperti dotenv.
 */
function readPublicSiteUrl() {
  const fromProcess = process.env.PUBLIC_SITE_URL?.trim();
  if (fromProcess) return fromProcess;

  const envPath = resolve(process.cwd(), '.env');
  if (!existsSync(envPath)) return '';

  const lines = readFileSync(envPath, 'utf-8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    if (trimmed.startsWith('PUBLIC_SITE_URL=')) {
      return trimmed.slice('PUBLIC_SITE_URL='.length).trim().replace(/^['"]|['"]$/g, '');
    }
  }
  return '';
}

function normalizeSiteUrl(raw) {
  if (!raw) return undefined;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol === 'https:') {
      return parsed.origin;
    }
    if (parsed.protocol === 'http:' && (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1')) {
      return parsed.origin;
    }
    console.warn(`[config] PUBLIC_SITE_URL harus menggunakan HTTPS (ditemukan: ${parsed.protocol}). Canonical & sitemap dilewati.`);
    return undefined;
  } catch {
    console.warn('[config] Format PUBLIC_SITE_URL tidak valid. Canonical & sitemap dilewati.');
    return undefined;
  }
}

const siteUrl = normalizeSiteUrl(readPublicSiteUrl());

export default defineConfig({
  output: 'static',
  ...(siteUrl ? { site: siteUrl } : {}),
  integrations: siteUrl ? [sitemap()] : [],
  build: {
    format: 'directory',
    // Memastikan seluruh CSS diekstrak ke file eksternal (/_astro/*.css)
    // sehingga CSP style-src 'self' dapat aktif tanpa 'unsafe-inline'.
    inlineStylesheets: 'never',
  },
  vite: {
    build: {
      // Mencegah publikasi source map pada bundle produksi.
      sourcemap: false,
    },
  },
});
