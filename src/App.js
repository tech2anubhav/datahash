import { useLocation, useOutlet, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import useGeoLocation from "react-ipgeolocation";
import { routes } from "./utils/routes";
import { CSSTransition, SwitchTransition } from "react-transition-group";
import { Context } from "./context";
import ReactGA from "react-ga";
import useAnalyticsEventTracker from "./components/useAnalytics";

function App() {
  const TRACKING_ID = "UA-257029988-1"; // OUR_TRACKING_ID
  ReactGA.initialize(TRACKING_ID);

  const gaEventTracker = useAnalyticsEventTracker("hit-count");

  useEffect(() => {
    gaEventTracker("got-hit");
  }, []); // eslint-disable-line

  const { pathname } = useLocation();
  const { selected_country } = useParams();
  const currentOutlet = useOutlet();

  const { nodeRef } = routes.find((route) => route.path === pathname) ?? {};

  const { country } = useGeoLocation();
  const [countries, setCountries] = useState(
    JSON.parse(localStorage.getItem("countries") || "[]")
  );

  const [selectedCountry, selectCountry] = useState(
    localStorage.getItem("selectedCountry") || ""
  );

  const [result, updateResult] = useState(
    JSON.parse(localStorage.getItem("result") || "[]")
  );
  const [cost, updateCost] = useState(
    JSON.parse(localStorage.getItem("cost") || "{}")
  );

  const [ranges, setRanges] = useState(
    JSON.parse(localStorage.getItem("ranges") || "{}")
  );

  const [registration, setRegistration] = useState(
    JSON.parse(localStorage.getItem("registration") || "{}")
  );

  const [defaultZoom, setDefaultZoom] = useState(false);

  useEffect(() => {
    if (pathname === "/select_country")
      document.title = "DATAHASH | Select-Country";
    else if (selected_country) document.title = "DATAHASH | Select-Social";
    else if (pathname === "/result") document.title = "DATAHASH | Result";
    else document.title = "DATAHASH";
    window.scrollTo(0, 0);
  }, [pathname]); // eslint-disable-line

  useEffect(() => {
    if (Object.keys(registration).length)
      localStorage.setItem("registration", JSON.stringify(registration));
    else localStorage.removeItem("registration");
  }, [registration]);

  useEffect(() => {
    if (Object.keys(ranges).length)
      localStorage.setItem("ranges", JSON.stringify(ranges));
    else localStorage.removeItem("ranges");
  }, [ranges]);

  useEffect(() => {
    if (result.length) localStorage.setItem("result", JSON.stringify(result));
    else localStorage.removeItem("result");
  }, [result]);

  useEffect(() => {
    if (Object.keys(cost).length)
      localStorage.setItem("cost", JSON.stringify(cost));
    else localStorage.removeItem("cost");
  }, [cost]);

  useEffect(() => {
    localStorage.setItem("countries", JSON.stringify(countries));
    if (!selectedCountry && countries.length) findCountry();
  }, [countries, country]); // eslint-disable-line

  function findCountry() {
    let cnt = countries.find((c) => c.code === country);
    if (!cnt) cnt = countries[0];
    if (country && cnt.country) {
      selectCountry(cnt.key);
      localStorage.setItem("selectedCountry", cnt.key);
      localStorage.setItem(
        "selectedArea",
        JSON.stringify([
          {
            id: cnt.code,
            customData: cnt.country,
            link: cnt.country.toLowerCase(),
          },
        ])
      );
      setTimeout(() => {
        setDefaultZoom(true);
      }, 500);
    }
  }

  return (
    <Context.Provider
      value={{
        allCountries: { var: countries, fn: setCountries },
        selectedCountry: { var: selectedCountry, fn: selectCountry },
        result: { var: result, fn: updateResult },
        ranges: { var: ranges, fn: setRanges },
        inputs: { var: registration, fn: setRegistration },
        cost: { var: cost, fn: updateCost },
        defaultZoom: { var: defaultZoom, fn: setDefaultZoom },
      }}
    >
      <SwitchTransition>
        <CSSTransition
          key={pathname}
          nodeRef={nodeRef}
          timeout={300}
          classNames="page"
          unmountOnExit
        >
          {() => (
            <div ref={nodeRef} className="page">
              {currentOutlet}
            </div>
          )}
        </CSSTransition>
      </SwitchTransition>{" "}
    </Context.Provider>
  );
}

export default App;
