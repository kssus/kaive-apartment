import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { img } from "../lib/assets";
import { units } from "../lib/site-data";
import { PageHero } from "./site-layout";

const unitPlanIntro = {
  eyebrow: "UNIT PLAN",
  title: "나의 취향을 담고 일상의 여유를 더하다",
  desc: "라이프스타일에 맞춰 선택하는 카이브 유보라의 8가지 주거공간",
};

export function UnitPlanSection({ standalone = false }: { standalone?: boolean }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedUnit = units[selectedIndex]!;
  const UnitHeading = standalone ? "h2" : "h3";

  return (
    <>
      {standalone && <PageHero {...unitPlanIntro} />}
      <section className={`mx-auto max-w-6xl px-6 ${standalone ? "py-16" : "py-20"}`}>
        {!standalone && (
          <>
            <p className="text-xs tracking-[0.3em] text-gold">{unitPlanIntro.eyebrow}</p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-primary">
              {unitPlanIntro.title}
            </h2>
            <p className="mt-2 text-muted-foreground">{unitPlanIntro.desc}</p>
          </>
        )}
        <div className={`flex flex-wrap gap-2${standalone ? "" : " mt-8"}`}>
          {units.map((unit, index) => (
            <button
              key={unit.id}
              type="button"
              aria-pressed={index === selectedIndex}
              onClick={() => setSelectedIndex(index)}
              className={`rounded border px-4 py-2 text-sm ${index === selectedIndex ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}
            >
              {unit.id.slice(0, 2)}㎡{unit.id.slice(2)}
            </button>
          ))}
        </div>
        <div className="mt-8 grid items-center gap-10 md:grid-cols-2">
          <img
            src={img(selectedUnit.img)}
            alt={`${selectedUnit.id} 유니트 평면도`}
            className="w-full bg-card"
          />
          <div>
            <UnitHeading className="font-serif text-4xl font-bold text-primary">
              {selectedUnit.id.slice(0, 2)}㎡{selectedUnit.id.slice(2)}
            </UnitHeading>
            <p className="mt-2 text-muted-foreground">
              공간의 기준을 높이는 카이브 유보라
            </p>
            <dl className="mt-6 divide-y divide-border border-y border-border text-sm">
              <div className="flex justify-between py-3">
                <dt>전용면적</dt>
                <dd>{selectedUnit.ex}㎡</dd>
              </div>
              <div className="flex justify-between py-3">
                <dt>공급면적 AC3BL</dt>
                <dd>{selectedUnit.s3}㎡</dd>
              </div>
              {selectedUnit.s4 && (
                <div className="flex justify-between py-3">
                  <dt>공급면적 AC4BL</dt>
                  <dd>{selectedUnit.s4}㎡</dd>
                </div>
              )}
              <div className="flex justify-between py-3">
                <dt>총 세대수</dt>
                <dd>{selectedUnit.n}세대</dd>
              </div>
            </dl>
            {!standalone && (
              <Link
                to="/units"
                className="mt-6 inline-block rounded bg-primary px-5 py-3 text-primary-foreground"
              >
                주택형 자세히 보기
              </Link>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
