/** Prefix for anything served from the public directory, so the same build
    works at the domain root and under a GitHub Pages project path. */
export function asset(path: string): string {
  return import.meta.env.BASE_URL + path.replace(/^\/+/, '')
}
