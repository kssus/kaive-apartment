import { rootRoute } from "./root";
import { createRoute } from "@tanstack/react-router";
import { useLayoutEffect, useRef } from "react";
import { FeatureSection } from "../components/feature-section";
import { HomeLocationSection } from "../components/home-location-section";
import { img, HERO_VIDEO } from "../lib/assets";
import "./index.css";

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
      <HomePopup />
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

      <HomeLocationSection />

      <FeatureSection />
    </>
  );
}

function HomePopup() {
  const dialog = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const popup = dialog.current;
    if (popup && !popup.open) popup.showModal();
  }, []);

  return (
    <dialog
      ref={dialog}
      open={typeof window === "undefined"}
      aria-label="분양 및 모델하우스 방문 이벤트 안내"
      className="home-popup fixed inset-0 m-auto w-fit max-w-[calc(100vw-2rem)] overflow-visible bg-transparent p-0"
    >
      <img
        src={img("pop-up.png")}
        width={356}
        height={600}
        alt="잔여 세대 아파트 및 상업시설 선착순 분양. 모델하우스 내방 고객 상품 증정 이벤트: 고급 와인, 신세계상품권, 생활용품."
        className="block h-auto max-h-[calc(100dvh-5rem)] w-auto max-w-full object-contain"
      />
      <form method="dialog" className="flex justify-end bg-white">
        <button
          type="submit"
          autoFocus
          className="min-h-11 px-5 text-sm font-semibold text-black hover:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-2"
        >
          닫기
        </button>
      </form>
    </dialog>
  );
}
