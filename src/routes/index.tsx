import { rootRoute } from "./root";
import { createRoute } from "@tanstack/react-router";
import { useLayoutEffect, useRef } from "react";
import { FeatureSection } from "../components/feature-section";
import { HomeLocationSection } from "../components/home-location-section";
import { img, HERO_VIDEO } from "../lib/assets";
import { pageMetadata } from "../lib/seo";
import "./index.css";

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  head: () => {
    const { meta } = pageMetadata(
      "계양신도시 카이브 유보라",
      "인천 계양구 동양동 계양신도시 카이브 유보라 AC3BL·AC4BL 분양 안내. 사업개요, 입지환경, 단지설계, 평면 및 관심고객등록을 확인하세요.",
    );
    return { meta: [...meta, { name: "twitter:card", content: "summary_large_image" }] };
  },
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
            계양신도시 카이브 유보라
          </h1>
          <p className="mt-6 inline-flex w-fit items-center gap-2 rounded bg-gold px-4 py-2 font-semibold text-accent-foreground">
            견본주택 OPEN 상담 중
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
    if (popup && !popup.open) {
      popup.showModal();
      popup.focus();
    }
  }, []);

  return (
    <dialog
      ref={dialog}
      open={typeof window === "undefined"}
      aria-label="분양 및 모델하우스 방문 이벤트 안내"
      className="home-popup"
    >
      <img
        src={img("pop-up.png")}
        width={356}
        height={600}
        alt="잔여 세대 아파트 및 상업시설 선착순 분양. 모델하우스 내방 고객 상품 증정 이벤트: 고급 와인, 신세계상품권, 생활용품."
        className="home-popup__image"
      />
      <form method="dialog" className="home-popup__footer">
        <button
          type="submit"
          aria-label="팝업 닫기"
          className="home-popup__close"
        >
          POP UP <span aria-hidden="true">×</span>
        </button>
      </form>
    </dialog>
  );
}
