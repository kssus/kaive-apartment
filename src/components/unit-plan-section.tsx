import { useEffect, useRef, useState, type PointerEvent } from "react";
import { img } from "../lib/assets";
import { units } from "../lib/site-data";
import { PageHero } from "./site-layout";
import "./unit-plan-section.css";

export function UnitPlanSection({ standalone = false }: { standalone?: boolean }) {
  const [unit, setUnit] = useState(units[0]!);
  const section = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const zoomScroll = useRef<HTMLDivElement>(null);
  const lens = useRef<HTMLSpanElement>(null);
  const type = unit.id.toLowerCase();
  const label = `${unit.id.slice(0, 2)}㎡${unit.id.slice(2)}`;
  const planImage = img(unit.img);

  useEffect(() => {
    const targets = Array.from(section.current?.querySelectorAll<HTMLElement>("[data-reveal]") ?? []);

    let frame: number | undefined;
    function updateReveals() {
      frame = undefined;
      const trigger = window.innerHeight - 120;
      for (const target of targets) {
        if (target.hasAttribute("data-reveal-once") && target.classList.contains("is-visible")) continue;
        const transform = getComputedStyle(target).transform;
        const offset = transform === "none" ? 0 : new DOMMatrixReadOnly(transform).m42;
        target.classList.toggle("is-visible", target.getBoundingClientRect().top - offset <= trigger);
      }
    }

    function scheduleReveals() {
      frame ??= requestAnimationFrame(updateReveals);
    }

    targets.forEach((target) => target.classList.add("will-reveal"));
    scheduleReveals();
    window.addEventListener("scroll", scheduleReveals, { passive: true });
    window.addEventListener("resize", scheduleReveals);
    return () => {
      if (frame !== undefined) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleReveals);
      window.removeEventListener("resize", scheduleReveals);
    };
  }, [unit]);

  function moveLens(event: PointerEvent<HTMLElement>) {
    const magnifier = lens.current;
    if (!magnifier || event.pointerType !== "mouse" || !matchMedia("(min-width: 769px) and (pointer: fine)").matches) return;
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - left;
    const y = event.clientY - top;
    magnifier.style.left = `${x}px`;
    magnifier.style.top = `${y}px`;
    magnifier.style.backgroundSize = `${width * 2}px ${height * 2}px`;
    magnifier.style.backgroundPosition = `calc(50% + ${width - 2 * x}px) calc(50% + ${height - 2 * y}px)`;
    magnifier.hidden = false;
  }

  function openZoom() {
    dialog.current?.showModal();
    const scroll = zoomScroll.current;
    if (scroll) {
      scroll.scrollLeft = (scroll.scrollWidth - scroll.clientWidth) / 2;
      scroll.scrollTop = (scroll.scrollHeight - scroll.clientHeight) / 2;
    }
  }

  return (
    <>
      {standalone && <PageHero eyebrow="UNIT PLAN" title="개성과 첨단 라이프 스타일을 담다" desc="다양한 입주자 취향을 담은 8가지 어번 라이프 주거 공간 - 카이브 유보라 계양" />}
      <div className="unit-plan-frame">
        <section ref={section} className="unit-plan about_wrap" aria-label="주택형안내">
          <div className="two_depth two_depth_supply" role="group" aria-label="주택형 선택" data-reveal="down">
            {units.map((option) => (
              <button
                key={option.id}
                type="button"
                className={option === unit ? "active" : undefined}
                aria-pressed={option === unit}
                onClick={() => setUnit(option)}
              >
                {option.id.slice(0, 2)}㎡{option.id.slice(2)}
              </button>
            ))}
          </div>

          <article key={unit.id} className="unit-tit" aria-label={`${label} 주택형`}>
            <div className="unit-download" data-reveal="up">
              {unit.id === "93B" ? (
                <span className="unit-download__unavailable">마감재 리스트 미제공</span>
              ) : (
                <a href={`${import.meta.env.BASE_URL}unit-materials/${unit.id}.pdf`} target="_blank" rel="noopener noreferrer" aria-label={`${label} 마감재 리스트, 새 창`}>
                  <span>마감재 리스트</span>
                  <span className="unit-download__icon" aria-hidden="true">↓</span>
                </a>
              )}
            </div>
            <h2 data-reveal="up" data-reveal-once><span>{unit.id.slice(0, 2)}</span><small>㎡</small><span>{unit.id.slice(2)}</span></h2>
            <div className={`unit-info unit_${type}_bg`}>
              {unit.blocks.map((block) => {
                const keymap = img(`unit/unit_${type}_keymap_${block.name.slice(0, 3).toLowerCase()}.png`);
                return (
                  <div key={block.name} role="group" aria-label={block.name} data-reveal="up" data-reveal-once>
                    <div>
                      <h3>{block.name}</h3>
                      <p><strong>{block.households}</strong><span>세대</span></p>
                    </div>
                    <div>
                      <a href={keymap} target="_blank" rel="noopener noreferrer" aria-label={`${block.name} 위치도 크게 보기, 새 창`}>
                        <span className={`${block.name.toLowerCase()}_clr`}>{block.name}</span>
                        <img src={keymap} alt={`${label} ${block.name} 위치도`} width="800" height="337" />
                      </a>
                      <dl aria-label={`${block.name} 면적 정보`}>
                        <dt>전용면적</dt><dd>{unit.ex}<small>㎡</small></dd>
                        <dt>주거공용면적</dt><dd>{block.common}<small>㎡</small></dd>
                        <dt>공급면적</dt><dd>{block.supply}<small>㎡</small></dd>
                        <dt>기타공용면적</dt><dd>{block.other}<small>㎡</small></dd>
                        <dt>계약면적</dt><dd>{block.contract}<small>㎡</small></dd>
                      </dl>
                    </div>
                  </div>
                );
              })}
            </div>

            <figure
              className="magnify-wrapper"
              data-reveal="left"
              onPointerMove={moveLens}
              onPointerLeave={() => { if (lens.current) lens.current.hidden = true; }}
            >
              <img src={planImage} className="target" alt={`${label} 평면도`} width="1440" height={unit.imageHeight} />
              <span ref={lens} className="magnifier" style={{ backgroundImage: `url("${planImage}")` }} hidden aria-hidden="true" />
              <button className="image-zoom-button" type="button" onClick={openZoom} aria-label={`${label} 평면도 크게 보기`}>
                <span className="image-zoom-button__icon" aria-hidden="true" />
                크게 보기
              </button>
            </figure>

            <div className="notice_note" data-reveal="up">
              <div className="icon" aria-hidden="true">!</div>
              <ul>
                <li>상기 기재된 면적 및 세대수는 향후 인·허가 과정에서 일부 변경될 수 있습니다.</li>
                <li>평면도는 고객의 이해를 돕기 위한 이미지입니다. 가구, 벽체, 바닥, 마감재의 재질과 색상 및 일부 옵션은 실제 시공 시 변경될 수 있으니 견본주택에서 확인하시기 바랍니다.</li>
                <li>빨래건조대 일부 봉이 하향식 피난구의 문에 닿을 수 있으니 사용 시 주의하시기 바랍니다. 이를 이유로 이의를 제기할 수 없습니다.</li>
                <li>AC3BL과 AC4BL의 전용면적과 평면 구조는 동일합니다. 공용면적 산정에 따라 공급면적, 계약면적 및 대지지분이 달라질 수 있으니 청약·계약 전에 반드시 확인하시기 바랍니다. 이를 이유로 이의를 제기할 수 없습니다.</li>
              </ul>
            </div>
          </article>

          <dialog ref={dialog} className="image-zoom-modal" aria-label={`${label} 평면도 확대`}>
            <form method="dialog" className="image-zoom-modal__header">
              <strong>주택형안내</strong>
              <button type="submit" className="image-zoom-modal__close" aria-label="확대 이미지 닫기"><span /><span /></button>
            </form>
            <div className="image-zoom-modal__body">
              <div ref={zoomScroll} className="image-zoom-modal__scroll">
                <img src={planImage} alt={`${label} 평면도 확대 이미지`} width="1440" height={unit.imageHeight} />
              </div>
            </div>
          </dialog>
        </section>
      </div>
    </>
  );
}
