import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { img, TEL_HREF, TEL_LABEL } from "../lib/assets";
import "./site-layout.css";

const phoneClassName =
  "font-['Bahnschrift',sans-serif] text-[24px] text-[#1f2021]";

const nav = [
  { to: "/about/", label: "사업개요" },
  { to: "/location/", label: "입지환경" },
  { to: "/design/", label: "단지설계" },
  { to: "/community/", label: "커뮤니티" },
  { to: "/system/", label: "시스템" },
  { to: "/units/", label: "평면안내" },
  { to: "/brand/", label: "브랜드" },
  { to: "/comercial-facility/", label: "상업시설" },
  { to: "/contact/", label: "관심고객등록" },
] as const;

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const mobileLayout = window.matchMedia("(max-width: 768px)");
    const closeMenu = () => setMenuOpen(false);
    const closeOutside = (event: MouseEvent) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) {
        closeMenu();
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
        toggle.current?.focus();
      }
    };

    mobileLayout.addEventListener("change", closeMenu);
    document.addEventListener("click", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      mobileLayout.removeEventListener("change", closeMenu);
      document.removeEventListener("click", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  return (
    <header ref={header} className="site-header sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-3">
        <Link to="/" aria-label="카이브 유보라 홈" onClick={() => setMenuOpen(false)}>
          <img
            src={img("logo-b.png")}
            alt="KAIVE UBORA 카이브 유보라"
            className="h-8 w-auto"
          />
        </Link>
        <button
          ref={toggle}
          type="button"
          className="site-menu-toggle"
          aria-label="메뉴"
          aria-expanded={menuOpen}
          aria-controls="site-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span aria-hidden="true" />
        </button>
        <nav
          id="site-navigation"
          aria-label="주 메뉴"
          className="site-navigation flex flex-wrap items-center gap-5 text-sm"
        >
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setMenuOpen(false)}
              className="text-muted-foreground hover:text-primary"
              activeProps={{ className: "font-semibold text-primary" }}
            >
              {item.label}
            </Link>
          ))}
          <a
            href={TEL_HREF}
            className={`site-header-phone ${phoneClassName} inline-flex items-center gap-1.5 font-semibold`}
          >
            <span className="text-[20px]">문의</span> {TEL_LABEL}
          </a>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-6 py-10 text-sm">
        <div className="space-y-2">
          <img
            src={img("footer-logo.png")}
            alt="BANDO 반도건설"
            className="h-8 w-auto"
          />
          <div className="space-y-2 opacity-85">
            <p className="font-semibold">
              계양신도시 카이브 유보라 모델하우스
            </p>
            <p className="text-xs opacity-75">
              본 홈페이지의 이미지 및 내용은 소비자의 이해를 돕기 위한 것으로
              실제와 다를 수 있습니다.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <a
            href={TEL_HREF}
            className="whitespace-nowrap font-['Bahnschrift',sans-serif] text-[24px]"
          >
            분양문의 {TEL_LABEL}
          </a>
          <img
            src={img("footer-sikong.png")}
            alt="시행·시공 반도건설"
            className="h-8 w-auto"
          />
        </div>
      </div>
    </footer>
  );
}

export function MobileInquiry() {
  return (
    <a className="site-mobile-inquiry" href={TEL_HREF}>
      분양문의 <span>{TEL_LABEL}</span>
    </a>
  );
}

export function PageHero({
  eyebrow,
  title,
  desc,
}: {
  eyebrow: string;
  title: string;
  desc: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-primary text-primary-foreground">
      <img
        src={img("sub_vis_about.jpg")}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-primary/50" />
      <div className="mx-auto max-w-6xl px-6 py-16">
        <p className="text-xs tracking-[0.3em] text-gold">{eyebrow}</p>
        <h1 className="mt-3 font-serif text-4xl font-bold">{title}</h1>
        <p className="mt-4 max-w-xl opacity-80">{desc}</p>
      </div>
    </section>
  );
}
