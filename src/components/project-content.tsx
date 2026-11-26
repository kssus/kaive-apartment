import { useRef, type ReactNode } from "react";
import { img } from "../lib/assets";
import { PageHero } from "./site-layout";

export function ProjectContent({
  eyebrow,
  title,
  desc,
  children,
}: {
  eyebrow: string;
  title: string;
  desc: string;
  children: ReactNode;
}) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} desc={desc} />
      <section className="mx-auto max-w-6xl px-6 py-16">
        {children}
      </section>
    </>
  );
}

export function BlockSelector({
  block,
  onChange,
}: {
  block: 0 | 1;
  onChange: (block: 0 | 1) => void;
}) {
  return (
    <div
      role="group"
      aria-label="단지 선택"
      className="mx-auto mb-8 grid max-w-md grid-cols-2"
    >
      {([0, 1] as const).map((index) => (
        <button
          key={index}
          type="button"
          aria-pressed={block === index}
          onClick={() => onChange(index)}
          className="border border-border px-6 py-3 font-semibold aria-pressed:bg-primary aria-pressed:text-primary-foreground"
        >
          {index === 0 ? "AC3BL" : "AC4BL"}
        </button>
      ))}
    </div>
  );
}

export function ZoomImage({ name, alt }: { name: string; alt: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const src = img(name);
  return (
    <figure>
      <img src={src} alt={alt} className="mx-auto w-full" />
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        className="mx-auto mt-4 block rounded border border-border px-5 py-2 font-semibold"
      >
        크게 보기
      </button>
      <dialog
        ref={dialog}
        aria-label={alt}
        className="m-auto max-h-[90vh] w-[min(94vw,80rem)] max-w-none overflow-auto bg-background p-4 text-foreground backdrop:bg-black/75"
      >
        <form method="dialog" className="sticky top-0 mb-2 flex justify-end">
          <button className="rounded bg-primary px-4 py-2 text-primary-foreground">
            닫기
          </button>
        </form>
        <img src={src} alt={alt} className="mx-auto w-full" />
      </dialog>
    </figure>
  );
}

export function ProjectNotices({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-8 list-disc space-y-1 bg-secondary py-4 pl-9 pr-4 text-sm text-muted-foreground">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
