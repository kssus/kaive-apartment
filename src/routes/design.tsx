import { rootRoute } from "./root";
import { useState } from "react";
import { createRoute } from "@tanstack/react-router";
import { pageMetadata } from "../lib/seo";
import {
  BlockSelector,
  ProjectContent,
  ProjectNotices,
  ZoomImage,
} from "../components/project-content";

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/design",
  head: () => pageMetadata(
    "카이브 유보라 단지설계 | 단지배치도·조경",
    "계양신도시 카이브 유보라 AC3BL·AC4BL 단지배치도에서 남향 위주 세대 배치와 조경 설계를 확인하세요.",
  ),
  component: DesignPage,
});

function DesignPage() {
  const [block, setBlock] = useState<0 | 1>(0);
  return (
    <ProjectContent
      eyebrow="SITE PLAN"
      title="단지설계"
      desc="전 세대의 남향 위주 배치 및 특화된 조경 그리고 원스톱 라이프 맞춤 설계."
    >
      <BlockSelector block={block} onChange={setBlock} />
      <ZoomImage
        name={block === 0 ? "design_img01.jpg" : "design_img02.jpg"}
        alt={block === 0 ? "AC3BL 단지배치도" : "AC4BL 단지배치도"}
      />
      <ProjectNotices
        items={[
          "상기 CG는 소비자의 이해를 돕기 위한 것으로 분양대상물을 축소 표현하여 실제 크기 및 거리 등과 차이가 있습니다.",
          "단지를 제외한 기타 배경은 소비자의 이해를 돕기 위한 개략도로 실제와 차이가 있을 수 있으며, 지구계획 변경 등으로 조정될 수 있습니다. 기재된 현황, 개발계획 및 예정사항 등은 관계기관의 인·허가 변경 등에 따라 추후 변경 및 취소될 수 있으며, 이는 당사와 무관합니다.",
          "건물의 색채, 외관, 조경, 식재 및 보행로는 입주자의 이해를 돕기 위한 것으로 실제와 다소 차이가 있으며, 추후 인허가 과정 및 실제 시공 시 변경될 수 있습니다. 또한 구획선과 시설물의 위치 및 규모 역시 측량결과 및 각종 평가에 따라 시공 시 변경될 수 있습니다.",
          "단지 앞 문화공원(계양벼리)은 LH기본계획을 바탕으로 소비자의 이해를 돕기 위해 제작한 것으로 추후 시공 시 세부조성계획, 설계변경 등 사정에 따라 변경될 수 있으며 이는 시공사와 무관합니다.",
        ]}
      />
    </ProjectContent>
  );
}
