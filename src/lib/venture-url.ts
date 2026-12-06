import { site } from '../data/site';

/** A venture url with UTM tags. placement becomes utm_content, e.g. "card" or "footer". */
export function ventureUrl(url: string, placement: string): string {
  const sep = url.includes('?') ? '&' : '?';
  return `${url}${sep}${site.ventureUtm}&utm_content=${encodeURIComponent(placement)}`;
}
