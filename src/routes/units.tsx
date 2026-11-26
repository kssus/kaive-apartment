import { rootRoute } from "./root";
import { createRoute } from "@tanstack/react-router";
import { UnitPlanSection } from "../components/unit-plan-section";

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/units",
  head: () => ({
    meta: [
      { title: "평면안내 | 카이브 유보라" },
      {
        name: "description",
        content:
          "84㎡A~E, 92㎡A, 93㎡A·B 카이브 유보라 8가지 주택형 평면과 면적을 확인하세요.",
      },
      { property: "og:title", content: "평면안내 | 카이브 유보라" },
      {
        property: "og:description",
        content:
          "84㎡A~E, 92㎡A, 93㎡A·B 카이브 유보라 8가지 주택형 평면과 면적을 확인하세요.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <UnitPlanSection standalone />,
});
