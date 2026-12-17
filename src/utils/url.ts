/**
 * Memvalidasi URL eksternal agar hanya skema https:// yang diizinkan.
 * Mencegah protokol berisiko seperti javascript:, data:, vbscript:, atau protocol-relative (//).
 */
export function getSafeExternalHref(rawUrl: string | undefined): string | null {
  if (!rawUrl) return null;
  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed.startsWith('//')) return null;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') return null;
    return parsed.href;
  } catch {
    return null;
  }
}

/**
 * Memvalidasi tautan kontak (https:// atau mailto: sederhana tanpa header injection).
 */
export function getSafeContactHref(rawHref: string | undefined): string | null {
  if (!rawHref) return null;
  const trimmed = rawHref.trim();
  if (!trimmed) return null;

  if (trimmed.toLowerCase().startsWith('mailto:')) {
    const addressPart = trimmed.slice('mailto:'.length).split('?')[0] ?? '';
    const simpleEmailPattern = /^[^\s@<>()\[\]\\,;:"']+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!simpleEmailPattern.test(addressPart)) return null;
    return `mailto:${addressPart}`;
  }

  return getSafeExternalHref(trimmed);
}

/**
 * Memvalidasi path internal relatif agar selalu dimulai dengan "/" tunggal.
 */
export function isSafeInternalPath(path: string): boolean {
  const trimmed = path.trim();
  return trimmed.startsWith('/') && !trimmed.startsWith('//') && !trimmed.includes('\\');
}

/**
 * Membentuk canonical URL hanya ketika Astro.site tersedia (PUBLIC_SITE_URL telah dikonfigurasi).
 */
export function buildCanonicalUrl(site: URL | undefined, pathname: string): string | null {
  if (!site) return null;
  const safePath = isSafeInternalPath(pathname) ? pathname : '/';
  try {
    return new URL(safePath, site).href;
  } catch {
    return null;
  }
}
