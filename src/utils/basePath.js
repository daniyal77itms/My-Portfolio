const rawBasePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const BASE_PATH =
  rawBasePath && rawBasePath !== '/'
    ? `/${rawBasePath.replace(/^\/+|\/+$/g, '')}`
    : '';

/**
 * Prefixes a root-relative public asset path with the configured basePath
 * so assets resolve properly both at root (/) and on GitHub Pages subpaths (/repo-name).
 */
export function withBasePath(path) {
  if (!path) return '';
  if (/^(https?:|mailto:|tel:|data:|#)/.test(path)) {
    return path;
  }
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${BASE_PATH}${normalizedPath}`;
}
