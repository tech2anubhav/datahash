import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import WheelPicker from "react-simple-wheel-picker";
import { logo } from "../assets/images";
import Loader from "../components/Loader";
import Map from "../components/Map";
import { Context } from "../context";
import { getCountries } from "../_api/server";

export default function SelectCountry() {
  const {
    allCountries,
    selectedCountry,
    cost,
    inputs,
    ranges,
    result,
    defaultZoom,
  } = useContext(Context);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const [zoom, setZoom] = useState(true);

  useEffect(() => {
    if (!allCountries.var?.length)
      getCountries({
        setCountries: allCountries.fn,
        setLoading,
        setError,
      });

    localStorage.removeItem("activeOptions");
    cost.fn({});
    inputs.fn({});
    ranges.fn({});
    result.fn([]);
  }, []); // eslint-disable-line

  useEffect(() => {
    function handleZoom() {
      defaultZoom.fn(false);
    }

    if (allCountries.var.length) {
      window.addEventListener("wheel", handleZoom);
      window.addEventListener("scroll", handleZoom);
      window.addEventListener("click", handleZoom);
    }

    return () => {
      window.removeEventListener("wheel", handleZoom);
      window.removeEventListener("scroll", handleZoom);
      window.removeEventListener("click", handleZoom);
    };
  }, [allCountries.var]); // eslint-disable-line

  function handleConfirm() {
    setZoom("show");
    defaultZoom.fn(true);
    setTimeout(() => {
      navigate(`/select_social/${selectedCountry.var}`);
    }, 1000);
  }

  function handleSelection({ id }) {
    let sCountry = allCountries.var.find((country) => country.key === id);

    if (sCountry) {
      selectedCountry.fn(id);
      localStorage.setItem("selectedCountry", id);
      localStorage.setItem(
        "selectedArea",
        JSON.stringify([
          {
            id: sCountry.code,
            customData: sCountry.country,
            link: sCountry.country.toLowerCase(),
          },
        ])
      );
    }
  }

  return (
    <div className="main-wrapper">
      <div className="container">
        <div className="topbar">
          <div className="brand-logo text-center mb-20">
            <img className="img-fluid" src={logo} alt="datahash logo" />
          </div>
        </div>

        <div className="selectcnt mapsection text-center">
          <Map zoom={zoom} />
          {loading ? (
            <div className="loader-lg">
              <p>Loading countries ..</p>
              <Loader color={"#fff"} height={30} width={10} />
            </div>
          ) : !allCountries.var.length && error ? (
            <span className="server-error">{error}</span>
          ) : (
            <>
              <div className="titles">
                <span className="nml-text">Where are you ?</span>
              </div>
              <form className="country-picker">
                {/* <Picker /> */}
                <div className="custom_select_wrap mb-5">
                  <div className="custom_selectbox mCustomScrollbar">
                    {allCountries.var.length && selectedCountry.var ? (
                      <WheelPicker
                        data={allCountries.var}
                        onChange={handleSelection}
                        height={150}
                        width={"100%"}
                        itemHeight={50}
                        selectedID={selectedCountry?.var}
                        color="#7a838d"
                        activeColor="#ef992f"
                        backgroundColor="transparent !important"
                      />
                    ) : null}
                  </div>
                </div>
                <button
                  onClick={handleConfirm}
                  type="button"
                  className="default-btn mb-5"
                >
                  Confirm
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
