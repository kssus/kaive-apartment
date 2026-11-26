import {
  createRootRoute,
  HeadContent,
  Link,
  Outlet,
} from "@tanstack/react-router";
import { SiteFooter, SiteHeader } from "../components/site-layout";

export const rootRoute = createRootRoute({
  head: () => ({
    meta: [
      { title: "계양신도시 카이브 유보라" },
      {
        name: "description",
        content:
          "계양신도시 카이브 유보라의 사업개요, 단지설계, 평면 및 견본주택 안내",
      },
    ],
  }),
  component: SiteLayout,
  notFoundComponent: NotFound,
});

function SiteLayout() {
  return (
    <>
      <HeadContent />
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:block focus:p-4"
      >
        본문 바로 가기
      </a>
      <SiteHeader />
      <main id="content">
        <Outlet />
      </main>
      <SiteFooter />
    </>
  );
}

function NotFound() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <h1 className="font-serif text-3xl font-bold">
        페이지를 찾을 수 없습니다
      </h1>
      <Link
        to="/"
        className="mt-6 inline-block rounded bg-primary px-5 py-3 text-primary-foreground"
      >
        홈으로 돌아가기
      </Link>
    </section>
  );
}
