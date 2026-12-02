import { rootRoute } from "./root";
import { createRoute } from "@tanstack/react-router";
import { ProjectContent, ZoomImage } from "../components/project-content";

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/system",
  head: () => ({
    meta: [
      { title: "시스템 | 카이브 유보라" },
      { name: "description", content: "카이브 유보라의 홈네트워크와 IoT 등 스마트홈 시스템을 확인하세요." },
    ],
  }),
  component: SystemPage,
});

function SystemPage() {
  return (
    <ProjectContent
      eyebrow="SYSTEM"
      title="스마트 홈 라이프의 시작"
      desc="홈네트워크 시스템에서 IoT서비스까지"
    >
      <ZoomImage
        name="system_img01.jpg"
        alt="카이브 유보라 홈네트워크 및 IoT 시스템 안내"
      />
    </ProjectContent>
  );
}
