import { img } from "../lib/assets";
import "./home-location-section.css";

const locationFeatures = [
  {
    icon: "location-traffic.png",
    detail: "박촌역에서 김포공항역 3정거장, 마곡나루역 4정거장",
    title: "서울로 이어지는 교통망",
  },
  {
    icon: "location-life.png",
    detail: "생활·교육·자연을 가까이 누리는 입지",
    title: "계양신도시 주거의 중심축",
  },
  {
    icon: "location-park.png",
    detail: "선형공원 계양벼리를 중심으로 조성",
    title: "여의도공원 약 4배 규모의 보행특화도시",
  },
  {
    icon: "location-school.png",
    detail: "단지에서 걸어서 통학할 수 있는 환경",
    title: "단지 앞 유치원·초등학교·중학교",
  },
  {
    icon: "location-tech.png",
    detail: "수도권 서부의 AI 기반 첨단산업 거점",
    title: "판교 약 1.4배 규모의 계양AX파크",
  },
  {
    icon: "location-mall.png",
    detail: "단지 안에서 누리는 쇼핑과 생활 편의",
    title: "반도건설 브랜드 몰 ‘시간(時間)’",
  },
];

export function HomeLocationSection() {
  return (
    <section id="section3" className="home-location" aria-labelledby="section3-title">
      <div className="home-location__layout">
        <div className="home-location__copy">
          <div className="home-location__heading">
            <h2 id="section3-title">
              <span>서울은 빠르게, 학교와 공원이 바로 앞</span>
              <strong>계양신도시 <br />주거의 최중심</strong>
            </h2>
            <img
              className="home-location__transit"
              src={img("location-transit.png")}
              width="600"
              height="293"
              alt="박촌역에서 김포공항역까지 3정거장 약 15분, 마곡나루역까지 4정거장 약 18분"
              loading="lazy"
            />
          </div>

          <ul className="home-location__features" aria-label="계양신도시 입지 프리미엄">
            {locationFeatures.map(({ icon, detail, title }) => (
              <li key={icon}>
                <img src={img(icon)} width="47" height="47" alt="" loading="lazy" />
                <span>{detail}</span>
                <strong>{title}</strong>
              </li>
            ))}
          </ul>

          <div className="home-location__notes">
            <p>※ 입지 지도와 홍보 내용은 이해를 돕기 위한 자료입니다. 실제 위치는 다를 수 있으며, 교통시설과 주변 개발계획은 관계기관과 지자체 사정에 따라 변경되거나 취소될 수 있습니다.</p>
            <p>※ 계획 자료는 계양신도시 토지이용계획(국토교통부고시 제2026-473호), 경기도청 GTX 노선도(2026.06.26), 대장홍대선(국토교통부고시 제2025-493호), 경명대로(인천광역시 고시 제2023-93호), 벌말로(서울특별시 강서구 고시 제2025-26호), 3기신도시 홈페이지(인천공항고속도로 IC 접속도로)를 참고했습니다.</p>
            <p>※ 서울 3정거장은 박촌역에서 김포공항역까지의 정거장 수입니다. 면적 비교는 제1판교테크노밸리, 서울의 공원 및 인천계양테크노밸리 고시 자료를 참고했습니다. 계양벼리 1㎞는 네이버지도 직선거리이며, 대장·마곡의 기업 위치와 입주 현황은 달라질 수 있습니다.</p>
          </div>
        </div>

        <figure className="home-location__map" aria-label="계양신도시 광역 입지 지도">
          <img
            src={img("location-map-new.png")}
            width="1345"
            height="1299"
            alt="박촌역과 계양신도시, 서울·인천 광역 교통망과 계양AX파크 입지 지도"
            loading="lazy"
            decoding="async"
          />
          <a href={img("location-map-detail.jpg")} target="_blank" rel="noopener noreferrer" aria-label="지도 크게 보기, 새 창">
            지도 크게 보기
          </a>
        </figure>
      </div>
    </section>
  );
}
