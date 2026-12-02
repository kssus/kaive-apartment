import {
  createRootRoute,
  HeadContent,
  Link,
  Outlet,
} from "@tanstack/react-router";
import { SiteFooter, SiteHeader } from "../components/site-layout";
import { canonicalUrl } from "../lib/seo";

export const rootRoute = createRootRoute({
  head: ({ matches }) => {
    const url = canonicalUrl(matches.at(-1)?.fullPath ?? "/");
    return {
      links: [{ rel: "canonical", href: url }],
      meta: [{ property: "og:url", content: url }],
    };
  },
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
