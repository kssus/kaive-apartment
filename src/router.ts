import { createRouter, type RouterHistory } from "@tanstack/react-router";
import { rootRoute } from "./routes/root";
import { Route as indexRoute } from "./routes/index";
import { Route as aboutRoute } from "./routes/about";
import { Route as locationRoute } from "./routes/location";
import { Route as designRoute } from "./routes/design";
import { Route as communityRoute } from "./routes/community";
import { Route as systemRoute } from "./routes/system";
import { Route as unitsRoute } from "./routes/units";
import { Route as brandRoute } from "./routes/brand";
import { Route as comercialFacilityRoute } from "./routes/comercial-facility";
import { Route as contactRoute } from "./routes/contact";

const pages = [
  indexRoute,
  aboutRoute,
  locationRoute,
  designRoute,
  communityRoute,
  systemRoute,
  unitsRoute,
  brandRoute,
  comercialFacilityRoute,
  contactRoute,
] as const;

export const routeTree = rootRoute.addChildren(pages);
export const pagePaths = pages.map(({ options }) => {
  if (!("path" in options)) throw new Error("Every page needs a route path");
  return options.path;
});

export function createSiteRouter(history?: RouterHistory) {
  return createRouter({
    routeTree,
    history,
    basepath: import.meta.env.BASE_URL,
    trailingSlash: "always",
    scrollRestoration: true,
  });
}

declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof createSiteRouter>;
  }
}
