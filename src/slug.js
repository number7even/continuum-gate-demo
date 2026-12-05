/** Turn a title into a URL slug: lower case, words joined by single hyphens. */
export function slug(title) {
  return String(title)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
