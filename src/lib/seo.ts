import { img } from "./assets";

export const SITE_ORIGIN = "https://kaive-ubora.site";

const pageImages: Partial<Record<string, string>> = {
  "/": "about_img01.jpg",
  "/about": "about_img02.jpg",
  "/location": "location/environment_cont01.jpg",
  "/design": "design_img01.jpg",
  "/community": "community_img01.jpg",
  "/system": "system_img01.jpg",
  "/units": "unit/unit_84a_img01.jpg",
  "/brand": "business-03-a.jpg",
  "/comercial-facility": "commercial/premium-01.jpg",
  "/contact": "location-map-new.png",
};

export function canonicalUrl(path: string) {
  return new URL(path.endsWith("/") ? path : `${path}/`, SITE_ORIGIN).href;
}

export function pageImageUrl(path: string) {
  const image = pageImages[path === "/" ? path : path.replace(/\/$/, "")];
  return image ? new URL(img(image), SITE_ORIGIN).href : undefined;
}

export function pageMetadata(title: string, description: string) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
    ],
  };
}
