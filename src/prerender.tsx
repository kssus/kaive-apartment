import { createMemoryHistory, RouterProvider } from "@tanstack/react-router";
import { renderToString } from "react-dom/server";
import { createSiteRouter } from "./router";

export { pagePaths } from "./router";
export { canonicalUrl } from "./lib/seo";

export async function renderPage(path: string) {
  const pathname = path === "/"
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}${path.slice(1)}/`;
  const router = createSiteRouter(createMemoryHistory({ initialEntries: [pathname] }));
  await router.load();
  if (router.state.matches.at(-1)?.status !== "success") {
    throw new Error(`Cannot prerender ${pathname}`);
  }

  return renderToString(
    <html>
      <head />
      <body>
        <RouterProvider router={router} />
      </body>
    </html>,
  );
}
