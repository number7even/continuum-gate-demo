/**
 * Turn a title into a URL slug: lower case, words joined by single hyphens.
 * With `maxLength`, the slug is cut at that length and never ends in a hyphen.
 */
export function slug(title, maxLength = Infinity) {
  const full = String(title)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return full.slice(0, maxLength).replace(/-+$/, '');
}
