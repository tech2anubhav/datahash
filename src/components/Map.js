import React, { useContext, useEffect, useRef, useState } from "react";
import { Context } from "../context";
// import { IN } from "../assets/images/maps";

export default function Map({ zoom }) {
  const mapRef = useRef();
  const [map, setMap] = useState(null);
  const { allCountries, selectedCountry } = useContext(Context);

  useEffect(() => {
    if (zoom === "show" && map) {
      zoomToCountry();
    }
  }, [zoom]); // eslint-disable-line

  function zoomToCountry() {
    let area = map.getObjectById(
      JSON.parse(localStorage.getItem("selectedArea"))[0].id
    );
    if (area) map.zoomToGroup([area]);
    // else defaultZoom.fn(false);
  }

  useEffect(() => {
    if (mapRef.current && allCountries.var && selectedCountry.var && map) {
      let sCountry = allCountries.var.find(
        (country) => country.key === selectedCountry.var
      );

      if (sCountry) {
        map.dataProvider.areas = [
          {
            id: sCountry.code,
            customData: sCountry.country,
            link: sCountry.country.toLowerCase(),
          },
        ];
        localStorage.setItem(
          "selectedArea",
          JSON.stringify(map.dataProvider.areas)
        );
      }
    }
  }, [selectedCountry.var]); // eslint-disable-line

  useEffect(() => {
    /*global AmCharts */

    setMap(
      AmCharts.makeChart(mapRef.current, {
        type: "map",
        dragMap: false,
        zoomOnDoubleClick: false,
        zoomControl: {
          zoomControlEnabled: false,
          panControlEnabled: false,
        },

        dataProvider: {
          map: "worldHigh",
          areas: JSON.parse(localStorage.getItem("selectedArea") || "[]"),
        },
        areasSettings: {
          autoZoom: false,
          selectable: false,
          color: "red",
          unlistedAreasColor: "#222a3b",
        },
      })
    );
  }, [selectedCountry.var]); // eslint-disable-line

  return <div className="map1" ref={mapRef} />;
}
