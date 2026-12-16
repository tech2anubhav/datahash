import React from "react";
import { createRoot } from "react-dom/client";
import reportWebVitals from "./reportWebVitals";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { routes } from "./utils/routes";
import App from "./App";
import "./index.css";
import "./assets/css/bootstrap.min.css";
import "./assets/css/style.css";
import "./assets/css/developer.css";

export const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <App />,
      children: routes.map((route) => ({
        index: route.path === "/",
        path: route.path === "/" ? undefined : route.path,
        element: route.element,
      })),
    },
  ],
  { basename: "/datahash" }
);

const root = createRoot(document.getElementById("root"));
root.render(<RouterProvider router={router} />);
reportWebVitals();
