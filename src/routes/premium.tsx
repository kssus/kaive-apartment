import { rootRoute } from "./root";
import { createRoute } from "@tanstack/react-router";
import { PageHero } from "../components/site-layout";
import { img } from "../lib/assets";
import { premiums, locationPoints, disclaimer } from "../lib/site-data";

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/premium",
  head: () => ({
    meta: [
      { title: "입지환경 | 카이브 유보라" },
      {
        name: "description",
        content:
          "서울 단 3정거장, 여의도공원 약 4배 보행특화도시, 계양AX파크 등 카이브 유보라의 입지 프리미엄.",
      },
      { property: "og:title", content: "입지환경 | 카이브 유보라" },
      {
        property: "og:description",
        content:
          "서울 단 3정거장, 여의도공원 약 4배 보행특화도시, 계양AX파크 등 카이브 유보라의 입지 프리미엄.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero
        eyebrow="LOCATION"
        title="주거 중심의 편리한 생활 인프라"
        desc="서울을 잇는 공항철도 계양역과 대장홍대선(예정), 인천 1호선, 학세권와 공세권까지"
      />
      <section className="mx-auto max-w-6xl px-6 py-16">
        <img
          src={img("location-map-new.png")}
          alt="계양신도시 광역 교통망과 계양AX파크 입지 지도"
          className="w-full"
        />
        <img
          src={img("location-transit.png")}
          alt="박촌–귤현–계양–김포공항–마곡나루: 3정거장 약 15분 서울생활권, 4정거장 약 18분 마곡생활권"
          className="mx-auto mt-10 w-full max-w-4xl"
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 md:grid-cols-5">
          {locationPoints.map((p) => (
            <div key={p.strong} className="text-center">
              <img src={img(p.img)} alt="" className="mx-auto h-24 w-auto" />
              <p className="mt-3 text-xs text-muted-foreground">{p.lead}</p>
              <p className="font-semibold text-primary">{p.strong}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-secondary py-16">
        <div className="mx-auto grid max-w-6xl gap-6 px-6 md:grid-cols-2">
          {premiums.map((p) => (
            <article key={p.no} className="bg-card">
              <img
                src={img(p.img)}
                alt={p.strong}
                className="aspect-[16/9] w-full object-cover"
              />
              <div className="p-6">
                <p className="text-xs tracking-[0.3em] text-gold">
                  PREMIUM {p.no}
                </p>
                <p className="mt-2">{p.lead}</p>
                <p className="font-serif text-xl font-bold text-primary">
                  {p.strong}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <p className="mx-auto max-w-6xl px-6 py-10 text-xs leading-relaxed text-muted-foreground">
        {disclaimer}
      </p>
    </>
  );
}
