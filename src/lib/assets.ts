const images = import.meta.glob<string>("../assets/site/**/*.{jpg,png,svg}", {
  eager: true,
  import: "default",
  query: "?url",
});

export function img(name: string): string {
  const url = images[`../assets/site/${name}`];
  if (!url) throw new Error(`Unknown site image: ${name}`);
  return url;
}

export const HERO_VIDEO = "https://logosimg.cafe24.com/gybando/kaive_mov02.mp4";
const TEL = "010-3553-5290";
export const TEL_LABEL = TEL.replace(/^010-/, "");
export const TEL_HREF = `tel:${TEL.replaceAll("-", "")}`;
