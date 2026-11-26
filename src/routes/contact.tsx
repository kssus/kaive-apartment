import { rootRoute } from "./root";
import { TEL } from "../lib/assets";
import { createRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { PageHero } from "../components/site-layout";

const unitTypes = [
  "84㎡A",
  "84㎡B",
  "84㎡C",
  "84㎡D",
  "84㎡E",
  "92㎡A",
  "93㎡A",
  "93㎡B",
];

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/contact",
  head: () => ({
    meta: [
      { title: "관심고객등록 | 카이브 유보라" },
      {
        name: "description",
        content: "카이브 유보라 관심 주택형과 분양 상담 연락처를 확인하세요.",
      },
      { property: "og:title", content: "관심고객등록 | 카이브 유보라" },
      {
        property: "og:description",
        content: "카이브 유보라 관심 주택형과 분양 상담 연락처를 확인하세요.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const [done, setDone] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setDone(true);
  }

  return (
    <>
      <PageHero
        eyebrow="CONTACT"
        title="관심고객등록"
        desc="관심 주택형과 분양 상담 연락처를 확인하세요."
      />
      <section className="mx-auto max-w-xl px-6 py-16">
        <p className="mb-6">
          실제 분양 상담은{" "}
          <a
            href={`tel:${TEL.replaceAll("-", "")}`}
            className="font-semibold underline"
          >
            {TEL}
          </a>
          로 문의해 주세요. 아래 양식은 입력 확인용이며 개인정보를 전송하거나
          저장하지 않습니다.
        </p>
        {done ? (
          <p
            role="status"
            className="border border-gold bg-card p-8 text-center font-serif text-xl"
          >
            입력을 확인했습니다.
          </p>
        ) : (
          <form className="space-y-4" onSubmit={handleSubmit}>
            <label className="block">
              <span className="sr-only">성함</span>
              <input
                required
                name="name"
                autoComplete="name"
                maxLength={50}
                placeholder="성함"
                className="w-full border border-input bg-card px-4 py-3"
              />
            </label>
            <label className="block">
              <span className="sr-only">연락처</span>
              <input
                required
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                maxLength={20}
                placeholder="연락처"
                className="w-full border border-input bg-card px-4 py-3"
              />
            </label>
            <label className="block">
              <span className="sr-only">관심 타입</span>
              <select
                required
                name="unitType"
                defaultValue=""
                className="w-full border border-input bg-card px-4 py-3"
              >
                <option value="" disabled>
                  관심 타입 선택
                </option>
                {unitTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </label>
            <button
              type="submit"
              className="w-full bg-primary py-3 font-semibold text-primary-foreground"
            >
              입력 확인
            </button>
          </form>
        )}
      </section>
    </>
  );
}
