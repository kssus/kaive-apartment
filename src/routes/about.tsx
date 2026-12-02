import { rootRoute } from "./root";
import { useState } from "react";
import { createRoute } from "@tanstack/react-router";
import {
  BlockSelector,
  ProjectContent,
  ProjectNotices,
} from "../components/project-content";
import { img } from "../lib/assets";
import { pageMetadata } from "../lib/seo";

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about",
  head: () => pageMetadata(
    "카이브 유보라 사업개요 | 계양신도시 AC3BL·AC4BL",
    "인천 계양구 동양동에 들어서는 카이브 유보라 AC3BL·AC4BL의 단지 위치, 공급 세대수와 주택형을 확인하세요.",
  ),
  component: AboutPage,
});

const blocks = [
  {
    name: "AC3BL",
    image: "about_img01.jpg",
    address: "인천광역시 계양구 동양동 458-3번지 일원",
    homes: 614,
    land: "33,824.00㎡",
    total: "131,078.6485㎡",
    types: "84A·B·C·D·E / 92A / 93A·B",
  },
  {
    name: "AC4BL",
    image: "about_img02.jpg",
    address: "인천광역시 계양구 동양동 420-3번지 일원",
    homes: 496,
    land: "27,280.00㎡",
    total: "104,494.8890㎡",
    types: "84A·B·C·D·E / 93A·B",
  },
];

function AboutPage() {
  const [selected, setSelected] = useState<0 | 1>(0);
  const block = blocks[selected];
  return (
    <ProjectContent
      eyebrow="PROJECT OVERVIEW"
      title="계양신도시의 첫 시작 '카이브 유보라'"
      desc="계양신도시의 중심에서 선보이는 프리미엄 주거공간"
    >
      <BlockSelector block={selected} onChange={setSelected} />
      <div className="grid items-center gap-8 md:grid-cols-2">
        <img
          src={img(block.image)}
          alt={block.name + " 사업개요 조감도"}
          className="w-full"
        />
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-4 border-y border-border py-5 text-sm [&>dt]:font-semibold">
          <dt>사업명</dt>
          <dd>인천계양지구 {block.name} 주상복합 건설공사</dd>
          <dt>대지위치</dt>
          <dd>{block.address}</dd>
          <dt>건설규모</dt>
          <dd>
            공동주택 지하 2층 ~ 지상 15층, {block.homes}세대
            <br />
            근린생활시설 · 판매시설 지상 1층 ~ 2층
          </dd>
          <dt>대지면적</dt>
          <dd>{block.land}</dd>
          <dt>전체 연면적</dt>
          <dd>{block.total}</dd>
          <dt>타입</dt>
          <dd>{block.types}</dd>
        </dl>
      </div>
      <ProjectNotices
        items={[
          "상기 등에 따른 소비자 피해보상은 관련법 규정에 따라 적용됩니다.",
          "본 홈페이지에 사용되는 이미지는 소비자의 이해를 돕기 위한 이미지컷으로 실제와 다릅니다.",
          "본 홈페이지에 기재된 내용은 사업 및 허가상의 문제로 인해 다소 변경될 수 있습니다.",
        ]}
      />
    </ProjectContent>
  );
}
