import { rootRoute } from "./root";
import { createRoute } from "@tanstack/react-router";
import { PageHero } from "../components/site-layout";
import { img } from "../lib/assets";
import { MODEL_HOUSE, SITE_AC3, SITE_AC4 } from "../lib/site-data";

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/location",
  head: () => ({
    meta: [
      { title: "오시는길 | 카이브 유보라" },
      {
        name: "description",
        content:
          "카이브 유보라 견본주택(부천 도당동)과 현장(인천 계양구 동양동) 위치 안내.",
      },
      { property: "og:title", content: "오시는길 | 카이브 유보라" },
      {
        property: "og:description",
        content:
          "카이브 유보라 견본주택(부천 도당동)과 현장(인천 계양구 동양동) 위치 안내.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

const q = (s: string) => encodeURIComponent(s.replace("번지 일원", ""));

function Page() {
  return (
    <>
      <PageHero
        eyebrow="MAP"
        title="오시는길"
        desc="견본주택 및 현장 위치를 안내해 드립니다."
      />
      <section className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-2">
        <div>
          <img
            src={img("section5-map1.jpg")}
            alt="견본주택 위치 안내 지도"
            className="w-full"
          />
          <h2 className="mt-4 font-serif text-2xl font-bold text-primary">
            견본주택
          </h2>
          <p className="mt-1">{MODEL_HOUSE}</p>
          <div className="mt-3 flex gap-2 text-sm">
            <a
              className="rounded border px-3 py-1"
              href={`https://map.naver.com/p/search/${q(MODEL_HOUSE)}`}
              target="_blank"
              rel="noreferrer"
            >
              네이버지도
            </a>
            <a
              className="rounded border px-3 py-1"
              href={`https://map.kakao.com/?q=${q(MODEL_HOUSE)}`}
              target="_blank"
              rel="noreferrer"
            >
              카카오맵
            </a>
          </div>
        </div>
        <div>
          <img
            src={img("section5-map2.jpg")}
            alt="현장 위치 안내 지도"
            className="w-full"
          />
          <h2 className="mt-4 font-serif text-2xl font-bold text-primary">
            현장 주소
          </h2>
          <p className="mt-1">AC3BL : {SITE_AC3}</p>
          <p>AC4BL : {SITE_AC4}</p>
          <div className="mt-3 flex gap-2 text-sm">
            <a
              className="rounded border px-3 py-1"
              href={`https://map.naver.com/p/search/${q(SITE_AC3)}`}
              target="_blank"
              rel="noreferrer"
            >
              네이버지도
            </a>
            <a
              className="rounded border px-3 py-1"
              href={`https://map.kakao.com/?q=${q(SITE_AC3)}`}
              target="_blank"
              rel="noreferrer"
            >
              카카오맵
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
