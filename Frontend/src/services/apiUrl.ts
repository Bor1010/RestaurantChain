export function getApiUrl(path: string, baseUrl: string | undefined = import.meta.env?.VITE_API_BASE_URL): string {
  const configuredUrl = baseUrl?.trim();
  if (!configuredUrl) {
    return path;
  }

  const url = new URL(configuredUrl);
  if ((url.protocol !== 'https:' && url.protocol !== 'http:') || url.username || url.password || url.pathname !== '/' || url.search || url.hash) {
    throw new Error('VITE_API_BASE_URL must be an HTTP(S) origin without credentials, a path, query, or fragment.');
  }

  return `${url.origin}${path}`;
}
