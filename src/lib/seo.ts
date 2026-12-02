export const SITE_ORIGIN = "https://kaive-ubora.site";

export function canonicalUrl(path: string) {
  return new URL(path.endsWith("/") ? path : `${path}/`, SITE_ORIGIN).href;
}
