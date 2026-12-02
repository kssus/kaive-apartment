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
import { img } from "../lib/assets";

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/community",
  head: () => pageMetadata(
    "카이브 유보라 커뮤니티 | 아넥스 클럽",
    "계양신도시 카이브 유보라 AC3BL·AC4BL의 입주민 커뮤니티 시설과 지하 1층 아넥스 클럽 배치도를 확인하세요.",
  ),
  component: CommunityPage,
});

function CommunityPage() {
  const [block, setBlock] = useState<0 | 1>(0);
  const imageNumber = block === 0 ? "01" : "02";
  const blockName = block === 0 ? "AC3BL" : "AC4BL";
  return (
    <ProjectContent
      eyebrow="COMMUNITY"
      title="단지 내 커뮤니티 아넥스 클럽 (B1)"
      desc="입주민의 품격을 한 차원 높인"
    >
      <BlockSelector block={block} onChange={setBlock} />
      <ZoomImage
        name={`community_img${imageNumber}.jpg`}
        alt={`${blockName} 커뮤니티 배치도`}
      />
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {[1, 2, 3].map((number) => (
          <figure key={number} className="relative">
            <img
              src={img(`community_cont${imageNumber}-${number}.jpg`)}
              alt={`${blockName} 커뮤니티 시설 ${number}`}
              className="w-full"
              loading="lazy"
            />
            <figcaption className="absolute bottom-0 right-0 bg-black/70 px-2 py-1 text-xs text-white">
              이미지컷
            </figcaption>
          </figure>
        ))}
      </div>
      <ProjectNotices
        items={[
          "상기 CG 및 이미지, 내용, 문구 등은 실제와 다를 수 있습니다.",
          "세부 설계내용은 향후 인허가 과정에서 변동될 수 있습니다.",
          "상기 CG는 소비자의 이해를 돕기 위해 제작된 것으로 벽체, 바닥 및 마감재 등의 재질과 색상은 실제 시공 시 변경될 수 있습니다.",
        ]}
      />
    </ProjectContent>
  );
}
