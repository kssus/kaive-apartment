import { createHashHistory, createRouter } from "@tanstack/react-router";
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

export const routeTree = rootRoute.addChildren([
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
]);

export const router = createRouter({
  routeTree,
  history: import.meta.env.MODE === "github-pages" ? createHashHistory() : undefined,
  scrollRestoration: true,
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
