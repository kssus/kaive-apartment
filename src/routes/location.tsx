import { createRoute } from "@tanstack/react-router";
import { useRef, type PointerEvent } from "react";
import { PageHero } from "../components/site-layout";
import { img } from "../lib/assets";
import { rootRoute } from "./root";
import "./location.css";

const pageTitle = "입지환경 | 카이브 유보라";
const description = "서울로 이어지는 교통망과 단지 앞 학교·공원, 계양신도시 첫 민간분양 입지를 안내합니다.";

const features = [
  {
    label: "FAST TRAFFIC",
    title: "서울을 잇는 쾌속교통",
    lines: ["마곡나루역 4정거장, 김포공항역 단 3정거장", "수도권제１순환고속도로, 경인고속도로 등"],
    image: "environment_cont01.jpg",
  },
  {
    label: "PREMIUM EDU",
    title: "단지 앞 안심학세권",
    lines: ["유치원 · 초등학교 · 중학교까지(예정)", "한 걸음에 연결되어 안전한 통학환경"],
    image: "environment_cont02.jpg",
  },
  {
    label: "RELAXED LIFE",
    title: "바로 누리는 문화공원",
    lines: ["약 1km 문화공원 '계양벼리(예정)'를", "단지 바로 앞에 품은 힐링 프리미엄"],
    image: "environment_cont03.jpg",
  },
  {
    label: "FIRST VISION",
    title: "계양신도시 첫 민간분양",
    lines: ["서울과 맞닿은 3기 신도시를", "먼저 누리는 자리 – 카이브 유보라"],
    image: "environment_cont04.jpg",
  },
];

const notes = [
  "본 홍보물의 내용과 지역도는 소비자의 이해를 돕기 위한 것으로 실제와 차이가 있을 수 있습니다.",
  "본 홍보물의 지역도 내 교통시설과 주변환경 및 개발계획 등은 해당기관, 지자체의 사정에 따라 변경 및 취소될 수 있습니다.",
  "계양신도시 토지이용계획 : 국토교통부고시 제2026-473호(2026.09.09)",
  "GTX-D(계획) : 경기도청 홈페이지 \u0027GTX노선도\u0027 (2026.06.26.)",
  "대장홍대선 : 국토교통부고시 제2025-493호(2025.09.26.)",
  "경명대로 확장(예정) : 인천광역시 고시 제2023-93호(2023.04.24.)",
  "벌말로 확장(예정) : 서울특별시 강서구 고시 제2025-26호(2025.03.26)",
  "인천공항고속도로 IC신설 (접속도로) : 3기신도시 홈페이지를 참고한 것으로 개발계획은 변경될 수 있습니다.",
  "\u0027서울 단 3정거장\u0027의 문구는 당 사업지가 포함된 인천계양테크노밸리와 인접한 박촌역을 출발하여 김포공항역 도착까지의 지하철 역사의 개수를 기준으로하였습니다.",
  "‘판교 약 1.4배’, ‘여의도 공원 약 4배’, ‘약 335만㎡’의 문구는 제1판교테크노밸리 공식 홈페이지, 서울의 공원 공식 홈페이지, 국토교통부 인천계양테크노밸리 공공주택지구 고시문 등을 참고하여 기재하였습니다.",
  "\u00271㎞ 문화공원 계양벼리\u0027의 문구는 네이버지도를 기준으로 직선상의 거리로 표기하였으며 실제와 다를 수 있습니다.",
  "부천대장공공주택지구 입주 기업 현황은 부천시 부천대장 도시첨단산업단지 홈페이지의 내용을 참고하였으며, 마곡지구 기업현황은 네이버 지도를 참고하여 표기 하였습니다. 기업의 위치나 입주 현황은 기업의 사정에 따라 변경 될 수 있으며, 당사와 무관합니다.",
  "본 홍보물을 근거로 시행사 및 시공사에게 이의를 제기하거나 민·형사상 소송자료로 사용할 수 없습니다.",
];

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/location",
  head: () => ({
    meta: [
      { title: pageTitle },
      { name: "description", content: description },
      { property: "og:title", content: pageTitle },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function LocationMap() {
  const dialog = useRef<HTMLDialogElement>(null);
  const lens = useRef<HTMLSpanElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const map = img("location-map-detail.jpg");

  function moveLens(event: PointerEvent<HTMLImageElement>) {
    if (event.pointerType !== "mouse" || !lens.current) return;

    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - left;
    const y = event.clientY - top;
    const radius = lens.current.offsetWidth / 2;

    Object.assign(lens.current.style, {
      left: x + "px",
      top: y + "px",
      backgroundSize: (width * 2) + "px " + (height * 2) + "px",
      backgroundPosition: (radius - x * 2) + "px " + (radius - y * 2) + "px",
    });
  }

  function openMap() {
    dialog.current?.showModal();
    const scroll = viewport.current;
    if (scroll) {
      scroll.scrollTo((scroll.scrollWidth - scroll.clientWidth) / 2, (scroll.scrollHeight - scroll.clientHeight) / 2);
    }
  }

  return (
    <>
      <figure className="apartment-location__map">
        <img
          src={map}
          width="3840"
          height="2450"
          alt="입지환경 지도"
          onPointerMove={moveLens}
        />
        <span
          ref={lens}
          className="apartment-location__lens"
          style={{ backgroundImage: "url(" + map + ")" }}
          aria-hidden="true"
        />
        <button
          type="button"
          className="apartment-location__zoom"
          aria-label="입지환경 지도 크게 보기"
          aria-haspopup="dialog"
          aria-controls="apartment-map-dialog"
          onClick={openMap}
        >
          <span aria-hidden="true" />
          크게 보기
        </button>
      </figure>

      <dialog
        ref={dialog}
        id="apartment-map-dialog"
        aria-labelledby="apartment-map-title"
        className="apartment-location__dialog"
      >
        <form method="dialog">
          <h2 id="apartment-map-title">입지환경 지도</h2>
          <button type="submit" aria-label="확대 이미지 닫기" />
        </form>
        <div ref={viewport} tabIndex={0} role="region" aria-label="확대 지도">
          <img src={map} width="3840" height="2450" alt="입지환경 지도 확대 이미지" loading="lazy" />
        </div>
      </dialog>
    </>
  );
}

function Page() {
  return (
    <div className="apartment-location">
      <PageHero eyebrow="LOCATION" title="입지환경" desc={description} />

      <section className="apartment-location__inner apartment-location__content" aria-labelledby="location-heading">
        <div className="apartment-location__intro">
          <div>
            <p>서울은 빠르게,<br />학교와 공원이 바로 앞</p>
            <h2 id="location-heading">계양신도시 주거의 최중심</h2>
          </div>
          <img
            src={img("location/environment_traffic.jpg")}
            width="1360"
            height="419"
            alt="박촌역에서 귤현역과 계양역을 거쳐 김포공항역까지 3정거장, 마곡나루역까지 4정거장"
          />
        </div>

        <LocationMap />

        <div className="apartment-location__features">
          {features.map(({ label, title, lines, image }) => (
            <article key={label} className="apartment-location__feature">
              <p lang="en">{label}</p>
              <h3>{title}</h3>
              <p>{lines[0]}<br />{lines[1]}</p>
              <figure>
                <img src={img("location/" + image)} width="800" height="395" alt="" loading="lazy" />
                <figcaption>이미지컷</figcaption>
              </figure>
            </article>
          ))}
        </div>

        <aside aria-label="입지환경 안내사항" className="apartment-location__notes">
          <span aria-hidden="true">!</span>
          <ul>
            {notes.map((note) => <li key={note}>{note}</li>)}
          </ul>
        </aside>
      </section>
    </div>
  );
}
