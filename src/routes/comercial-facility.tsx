import { createRoute } from "@tanstack/react-router";
import { CommercialLocationSection } from "../components/commercial-location-section";
import { FeatureCarousel } from "../components/feature-section";
import { PageHero } from "../components/site-layout";
import { rootRoute } from "./root";
import "./comercial-facility.css";

const title = "상업시설";
const pageTitle = `${title} | 카이브 유보라`;
const description = "카이브 유보라 상업시설 ‘시간’의 프리미엄과 입지환경을 안내합니다.";

const premiumSlides = [
  {
    image: "commercial/premium-01.jpg",
    lead: "신도시 내 상업용지 비율이 단, 0.9%",
    headline: ["앵커테넌트 중심의 안정된 상권", "공실 걱정 없는 상업시설"],
    desc: "계양신도시 내 극히 제한된 아파트 단지 중심의 희소성 높은 프리미엄 상업시설 배치로 안정된 상권입니다.",
  },
  {
    image: "commercial/premium-02.jpg",
    lead: "약 5천여 세대 배후의 안정된 상권",
    headline: ["반도건설의 특화된", "브랜드 몰 時間"],
    desc: "신도시 현장에서 검증된 반도건설의 브랜드 몰 MD와 운영 노하우를 그대로 계양에서 선보입니다.",
  },
  {
    image: "commercial/premium-03.jpg",
    lead: "검증된 반도건설의 마스터리스 혜택",
    headline: ["반도건설 직영몰", "마스터리스 임대 운영 관리 계획"],
    desc: "분양과 함께 직영 운영을 통해 상권 활성화로 지속 가능한 상권 성장에 마스터리스가 함께합니다.",
  },
  {
    image: "commercial/premium-04.jpg",
    lead: "계양신도시 계획인구 약 4.3만명과 계양AX파크 첨단 산업단지",
    headline: ["주거와 업무의 만남", "직주 근접형 항아리 상권"],
    desc: "주거와 업무 수요가 함께하는 상권 입지의 강점을 가진 24시 항아리형 상권입니다.",
  },
  {
    image: "commercial/premium-05.jpg",
    lead: "안정적인 상가 수익 기대",
    headline: ["계약 시 임대 계약", "확정수익 보장"],
    desc: "마스터리스에 의한 시행사와 임대 계약으로 확정된 투자 수익 구조로 안심 투자를 기대할 수 있습니다.",
  },
  {
    image: "commercial/premium-06.jpg",
    lead: "판교 약 1.4배 규모의 AI관련 산업단지",
    headline: ["첨단산업단지 계양AX파크", "소비성 높은 젊은 배후수요"],
    desc: "대규모 AI전환 첨단산업단지를 배후로 두어 왕성한 젊은 소비계층에 의한 안정된 높은 수요이 전망됩니다.",
  },
  {
    image: "commercial/premium-07.jpg",
    lead: "계약 시점부터, 투자 수익이 발생하는 이자 지원 혜택",
    headline: ["입주 시까지 혜택주는", "계약금 이자 지원제"],
    desc: "계약과 동시에 계약금에 지원되는 이자 혜택으로 바로 실현되는 투자 수익으로 초기 부담이 크게 줄여듭니다.",
  },
  {
    image: "commercial/premium-08.jpg",
    lead: "보행자 중심의 선형 공원과 함께, 유·초·중(예정)은 옆에",
    headline: ["스트릿트 상권 효과", "생활과 소비를 잇는 중심 공간"],
    desc: "걷고, 쉬면서 사람을 모으는 선형 공원의 집객 효과와 교육관련 특화된 업종까지 기대할 수 있는 밀착형 상권이 안정된 상권을 기대할 수 있습니다.",
  },
];

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/comercial-facility",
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

function Page() {
  return (
    <>
      <PageHero eyebrow="RETAIL" title={title} desc={description} />
      <FeatureCarousel id="premium" ariaLabel="상업시설 프리미엄" label="PREMIUM" slides={premiumSlides} />
      <CommercialLocationSection />
    </>
  );
}
