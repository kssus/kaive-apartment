import { RouterProvider } from "@tanstack/react-router";
import { createRoot } from "react-dom/client";
import { createSiteRouter, pagePaths } from "./router";
import "./styles.css";

const container = document.getElementById("root");
if (!container) throw new Error("Missing application root");

// Keep links shared before the switch from hash routing usable.
if (
  window.location.pathname === import.meta.env.BASE_URL &&
  window.location.hash.startsWith("#/")
) {
  const oldUrl = new URL(window.location.origin + window.location.hash.slice(1));
  const path = pagePaths.find(
    (pagePath) => pagePath === oldUrl.pathname || `${pagePath}/` === oldUrl.pathname,
  );
  if (path) {
    const destination = `${import.meta.env.BASE_URL}${path === "/" ? "" : `${path.slice(1)}/`}`;
    window.history.replaceState(window.history.state, "", destination + oldUrl.search + oldUrl.hash);
  }
}

const router = createSiteRouter();
document.head.querySelectorAll("[data-prerendered-head]").forEach((element) => element.remove());
createRoot(container).render(<RouterProvider router={router} />);
