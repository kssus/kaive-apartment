import { createRouter } from "@tanstack/react-router";
import { rootRoute } from "./routes/root";
import { Route as indexRoute } from "./routes/index";
import { Route as aboutRoute } from "./routes/about";
import { Route as premiumRoute } from "./routes/premium";
import { Route as designRoute } from "./routes/design";
import { Route as communityRoute } from "./routes/community";
import { Route as systemRoute } from "./routes/system";
import { Route as unitsRoute } from "./routes/units";
import { Route as brandRoute } from "./routes/brand";
import { Route as locationRoute } from "./routes/location";
import { Route as contactRoute } from "./routes/contact";

export const routeTree = rootRoute.addChildren([
  indexRoute,
  aboutRoute,
  premiumRoute,
  designRoute,
  communityRoute,
  systemRoute,
  unitsRoute,
  brandRoute,
  locationRoute,
  contactRoute,
]);

export const router = createRouter({ routeTree, scrollRestoration: true });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
