import { createRef } from "react";
import { Navigate } from "react-router-dom";
import Home from "../pages";
import Privacy from "../pages/Privacy";
import Result from "../pages/Result";
import SelectCountry from "../pages/SelectCountry";
import SocialSelection from "../pages/SocialSelection";
import Terms from "../pages/Terms";

export const routes = [
  { path: "/", name: "Home", element: <Home />, nodeRef: createRef() },
  {
    path: "/select_country",
    name: "Select Country",
    element: <SelectCountry />,
    nodeRef: createRef(),
  },
  {
    path: `/select_social/:selected_country`,
    name: "Select Social",
    element: <SocialSelection />,
    nodeRef: createRef(),
  },
  {
    path: "/result",
    name: "Result",
    element: <Result />,
    nodeRef: createRef(),
  },
  {
    path: "/terms",
    name: "Terms & Conditions",
    element: <Terms />,
    nodeRef: createRef(),
  },
  {
    path: "/privacy",
    name: "Privacy Policy",
    element: <Privacy />,
    nodeRef: createRef(),
  },
  {
    path: "*",
    name: "Select Country",
    element: <Navigate to="/select_country" />,
    nodeRef: createRef(),
  },
];
