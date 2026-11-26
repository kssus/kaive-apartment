import { rootRoute } from "./root";
import { createRoute } from "@tanstack/react-router";
import { PageHero } from "../components/site-layout";
import { img } from "../lib/assets";
import { business } from "../lib/site-data";

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/brand",
  head: () => ({
    meta: [
      { title: "브랜드 스토리 | 카이브 유보라" },
      {
        name: "description",
        content:
          "많이 짓기보다 바르게 짓는 반도건설, 카이브 유보라의 브랜드 이야기.",
      },
      { property: "og:title", content: "브랜드 스토리 | 카이브 유보라" },
      {
        property: "og:description",
        content:
          "많이 짓기보다 바르게 짓는 반도건설, 카이브 유보라의 브랜드 이야기.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

const stats = [
  ["2025년 단기 신용등급", "NICE평가정보(주)", "A3+"],
  ["2025년 신용 평가등급", "주택도시보증공사", "AA"],
  ["중견건설사 온라인 호감도", "데이터앤리서치(2023년)", "1위"],
];

function Page() {
  return (
    <>
      <PageHero
        eyebrow="BRAND STORY"
        title="많이 짓기보다 바르게 짓는 반도건설"
        desc="50여 년간 축적된 기술력과 ESG경영으로 다양한 분야에서 눈부신 성장과 변화를 이끄는 대한민국 대표 건설사로 성장하고 있습니다."
      />
      <section className="mx-auto max-w-6xl px-6 py-16 text-center">
        <div className="grid gap-6 md:grid-cols-3">
          {stats.map(([a, b, c]) => (
            <div key={a} className="border-t-2 border-gold bg-card p-6">
              <p className="font-semibold">{a}</p>
              <p className="text-sm text-muted-foreground">{b}</p>
              <p className="mt-2 font-serif text-4xl font-bold text-primary">
                {c}
              </p>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-secondary py-16">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="font-serif text-2xl font-bold text-primary">
            해외사업
          </h2>
          <p className="mt-2 text-muted-foreground">
            국내 건설사 최초 중동 개발사업과 미국 LA 주상복합사업의 성공,
            반도건설이 해냈습니다.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-5">
            {business.map(([f, t]) => (
              <figure key={f}>
                <img
                  src={img(f)}
                  alt={t}
                  className="aspect-[4/3] w-full object-cover"
                />
                <figcaption className="mt-2 text-xs">{t}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
