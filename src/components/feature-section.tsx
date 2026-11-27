import { useEffect, useRef, useState } from "react";
import { img } from "../lib/assets";
import "./feature-section.css";

const features = [
  {
    image: "premium-01.jpg",
    lead: "서울과 연계된 미래 교통망 계획",
    headline: ["인천 1호선 박촌역,", "공항철도 계양역"],
    desc: "인천 1호선 박촌역에서 서울까지 3개 정거장 그리고 계양AX파크와 계양역까지 대장홍대선 연장 예정.",
  },
  {
    image: "premium-02.jpg",
    lead: "자연 친화적인 쾌적한 3기 신도시",
    headline: ["신개념 선형 녹지축에 조성된", "계양벼리 선형공원"],
    desc: "여의도 공원의 약 4배에 달하는 사람 중심으로 보행 특화된 계양벼리 선형공원.",
  },
  {
    image: "premium-03.jpg",
    lead: "약 335만㎡ 첨단 분야 자족도시",
    headline: ["계양AX파크", "대장 도시첨단산업단지"],
    desc: "판교 4배인 75.7만㎡의 AI 전환 분야 계양AX파크, 56만㎡의 대기업 중심의 첨단 R&D, 제조를 포함하는 부천 도시첨단산업단지",
  },
  {
    image: "premium-04.jpg",
    lead: "인천 계양과 부천 대장 신도시 차이는?",
    headline: ["계양 민간분양 중심 ", "대장 공공분양 중심"],
    desc: "현재 서울 출퇴근은 공항철도 그리고 대장홍대선은 2031년 개통(계양역 연장 예정)",
  },
];

export function FeatureSection() {
  return <FeatureCarousel id="Feature" ariaLabel="입지 특장점" label="FEATURE" slides={features} />;
}

export function FeatureCarousel({
  id,
  ariaLabel,
  label,
  slides,
}: {
  id: string;
  ariaLabel: string;
  label: string;
  slides: typeof features;
}) {
  const [{ index, wraps }, setSlide] = useState({ index: 0, wraps: false });
  const [playing, setPlaying] = useState(
    () => typeof window === "undefined" || !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [hovered, setHovered] = useState(false);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  function moveSlide(direction: -1 | 1) {
    setSlide(({ index }) => {
      const next = index + direction;
      return {
        index: (next + slides.length) % slides.length,
        wraps: next < 0 || next >= slides.length,
      };
    });
  }

  useEffect(() => {
    if (!playing || hovered) return;

    const timer = window.setInterval(() => {
      if (!touchStart.current) moveSlide(1);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [index, hovered, playing]);

  return (
    <section
      id={id}
      className="feature-carousel"
      aria-label={ariaLabel}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={(event) => {
        if (event.target.matches(":focus-visible")) setPlaying(false);
      }}
      onKeyDown={(event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        moveSlide(event.key === "ArrowLeft" ? -1 : 1);
      }}
    >
      <div
        className="feature-carousel__track"
        data-wrap={wraps}
        style={{ transform: `translateX(-${index * 100}%)` }}
        onTouchStart={({ touches }) => {
          touchStart.current = { x: touches[0].clientX, y: touches[0].clientY };
        }}
        onTouchCancel={() => {
          touchStart.current = null;
        }}
        onTouchEnd={({ changedTouches }) => {
          const start = touchStart.current;
          touchStart.current = null;
          if (!start) return;
          const offsetX = changedTouches[0].clientX - start.x;
          const offsetY = changedTouches[0].clientY - start.y;
          if (Math.abs(offsetX) > Math.max(50, Math.abs(offsetY))) {
            moveSlide(offsetX < 0 ? 1 : -1);
          }
        }}
      >
        {slides.map((feature, slideIndex) => (
          <article className="feature-carousel__slide" key={feature.image} aria-hidden={slideIndex !== index}>
            <div className="feature-carousel__image">
              <img src={img(feature.image)} alt="" loading="lazy" />
            </div>
            <div className="feature-carousel__content">
              <p className="feature-carousel__label">
                {label} <strong>{String(slideIndex + 1).padStart(2, "0")}</strong>
              </p>
              <p className="feature-carousel__lead">{feature.lead}</p>
              <h2 className="feature-carousel__headline">
                {feature.headline.map((line) => <span key={line}>{line}</span>)}
              </h2>
              <p className="feature-carousel__description">{feature.desc}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="feature-carousel__nav" role="group" aria-label="슬라이드 조작">
        <button type="button" aria-label="이전 슬라이드" onClick={() => moveSlide(-1)}>
          <span className="feature-carousel__arrow feature-carousel__arrow--prev" aria-hidden="true" />
        </button>
        <span className="feature-carousel__count" aria-live={playing && !hovered ? "off" : "polite"}>
          <span>{String(index + 1).padStart(2, "0")}</span>
          <span className="feature-carousel__divider">/</span>
          {String(slides.length).padStart(2, "0")}
        </span>
        <button type="button" aria-label="다음 슬라이드" onClick={() => moveSlide(1)}>
          <span className="feature-carousel__arrow" aria-hidden="true" />
        </button>
        <button type="button" aria-label={playing ? "자동 재생 일시정지" : "자동 재생 시작"} onClick={() => setPlaying(!playing)}>
          <span className={playing ? "feature-carousel__pause" : "feature-carousel__play"} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
