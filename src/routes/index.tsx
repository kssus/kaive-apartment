import { rootRoute } from "./root";
import { createRoute, Link } from "@tanstack/react-router";
import { FeatureSection } from "../components/feature-section";
import { img, HERO_VIDEO } from "../lib/assets";

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  head: () => ({
    meta: [
      { title: "계양신도시 카이브 유보라 | 공식 홈페이지" },
      {
        name: "description",
        content:
          "서울 단 3정거장, 학교·공원 모두 품은 계양신도시 주거의 중심축 카이브 유보라 공식 홈페이지입니다.",
      },
      {
        property: "og:title",
        content: "계양신도시 카이브 유보라 | 공식 홈페이지",
      },
      {
        property: "og:description",
        content:
          "서울 단 3정거장, 학교·공원 모두 품은 계양신도시 주거의 중심축 카이브 유보라 공식 홈페이지입니다.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="relative h-[80vh] min-h-[520px] overflow-hidden bg-primary text-primary-foreground">
        <video
          src={HERO_VIDEO}
          poster={img("about_img01.jpg")}
          aria-hidden="true"
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover opacity-70"
        />
        <div className="relative mx-auto flex h-full max-w-6xl flex-col justify-end px-6 pb-16">
          <p className="text-sm tracking-[0.3em] text-gold">
            서울 단 3정거장 · 계양신도시의 첫 시작
          </p>
          <h1 className="mt-4 font-serif text-4xl font-bold leading-tight md:text-6xl">
            서울 바로 앞, 학교 · 공원 모두 품은
            <br />
            계양신도시 주거의 중심축
          </h1>
          <p className="mt-6 inline-flex w-fit items-center gap-2 rounded bg-gold px-4 py-2 font-semibold text-accent-foreground">
            견본주택 OPEN · 상담중
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 text-center">
        <h2 className="font-serif text-3xl font-bold text-primary">
          서울은 빠르게, 학교와 공원이 바로 앞<br />
          계양신도시 주거의 최중심
        </h2>
        <img
          src={img("location-map-new.png")}
          alt="박촌역과 계양신도시 광역 교통망 지도"
          className="mx-auto mt-10 w-full max-w-4xl"
        />
        <Link
          to="/premium"
          className="mt-8 inline-block rounded border border-primary px-5 py-3 text-primary"
        >
          입지환경 자세히 보기
        </Link>
      </section>

      <FeatureSection />
    </>
  );
}
