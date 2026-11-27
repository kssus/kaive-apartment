import { useRef } from "react";
import { img } from "../lib/assets";

const locationItems = [
  {
    icon: "environment_icon05.png",
    title: "우수한 광역교통망",
    description: "인천 1호선 박촌역 인접, 대장홍대선 계양신도시 연장 추진",
  },
  {
    icon: "environment_icon06.png",
    title: "항아리 상권",
    description: "계양AX파크의 직장인과 주변 아파트 입주민을 배후에 둔 상권",
  },
  {
    icon: "environment_icon01.png",
    title: "공원 도보권 수요 확보",
    description: "약 1㎞ 길이의 문화공원 계양벼리를 사이에 둔 상권",
  },
  {
    icon: "environment_icon02.png",
    title: "원스톱 학세권 상권",
    description: "유치원·초등학교·중학교 예정지에 인접한 생활 상권",
  },
  {
    icon: "environment_icon03.png",
    title: "풍부한 배후수요",
    description: "계획인구 약 4만 3천 명의 계양신도시 배후 수요",
  },
  {
    icon: "environment_icon04.png",
    title: "계양신도시 가치선점",
    description: "계획적으로 조성되는 신도시의 상업 입지",
  },
];

export function CommercialLocationSection() {
  const dialog = useRef<HTMLDialogElement>(null);
  const map = img("commercial/main_environment_map.jpg");
  const detail = img("commercial/environment_map.jpg");

  return (
    <>
      <section id="section-location" aria-labelledby="main-location-title">
        <div className="location-layout">
          <figure className="location-map">
            <a
              href={detail}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="입지환경 지도 크게 보기"
              aria-haspopup="dialog"
              aria-controls="main-map-dialog"
              onClick={(event) => {
                if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !dialog.current) return;
                event.preventDefault();
                dialog.current.showModal();
              }}
            >
              <img src={map} width="3580" height="2377" alt="시간 상업시설 입지환경 지도" loading="lazy" decoding="async" />
              <span>지도 크게 보기</span>
            </a>
          </figure>

          <div className="location-copy">
            <h2 id="main-location-title">
              <span>공원이 앞에 · 학교가 옆에 · 문화가 안에</span>
              <strong>계양신도시 상업의 중심축</strong>
            </h2>
            <ul className="location-items" aria-label="입지환경 6가지 장점">
              {locationItems.map((item) => (
                <li key={item.icon}>
                  <img src={img(`commercial/${item.icon}`)} alt="" width="60" height="56" loading="lazy" decoding="async" />
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </li>
              ))}
            </ul>
            <div className="main_note" role="region" aria-label="입지환경 안내사항">
              <p>※ 지도와 이미지는 이해를 돕기 위한 자료이며 실제와 다를 수 있습니다. 지구단위계획, 개발계획 및 예정 사항은 관계기관의 인·허가에 따라 변경되거나 취소될 수 있습니다.</p>
              <p>※ 계양신도시 토지이용계획 및 계획인구 43,869명은 국토교통부고시 제2026-473호(2026.09.09)를 참고했습니다. 계양벼리 약 1㎞는 네이버지도 기준 직선거리입니다.</p>
              <p>※ 교통계획은 경기도청 GTX 노선도, 국토교통부고시 제2025-493호(대장홍대선), 인천광역시 고시 제2023-93호(경명대로), 서울특별시 강서구 고시 제2025-26호(벌말로), 3기신도시 홈페이지(인천공항고속도로 연결 도로)를 참고했습니다.</p>
            </div>
          </div>
        </div>
      </section>

      <dialog ref={dialog} id="main-map-dialog" aria-labelledby="main-map-dialog-title">
        <form method="dialog" className="main-map-dialog-header">
          <strong id="main-map-dialog-title">입지환경 지도 크게 보기</strong>
          <button type="submit" aria-label="입지환경 지도 닫기">×</button>
        </form>
        <div className="main-map-dialog-scroll" tabIndex={0} role="region" aria-label="확대 지도, 스크롤하여 전체 영역 확인">
          <img src={detail} width="3278" height="2039" alt="시간 상업시설 입지환경 확대 지도" loading="lazy" decoding="async" />
        </div>
      </dialog>
    </>
  );
}
