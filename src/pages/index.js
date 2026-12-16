import React from "react";
import { logo } from "../assets/images";
import { Link } from "react-router-dom";
// import { useEffect } from "react";
// import { getCountries } from "../_api/server";
// import { Context } from "../context";
// import { useContext } from "react";
// import { useState } from "react";

export default function Home() {
  // const { allCountries } = useContext(Context);
  // const [loading, setLoading] = useState(false);
  // const [error, setError] = useState("Data not found");

  // useEffect(() => {
  //   if (!allCountries.var?.length) {
  //     getCountries({
  //       setCountries: allCountries.fn,
  //       setLoading,
  //       setError,
  //       // setRefresh,
  //     });
  //   } else {
  //     setError(null);
  //   }
  // }, []); // eslint-disable-line

  return (
    <div className="main-wrapper black_pattern_bg">
      <div className="container">
        <div className="brand-logo-center mb-4">
          <img className="img-fluid" src={logo} alt="datahash logo" />
        </div>

        <div className="getstart_btn">
          <h3>Cookie-Less Future?</h3>
          <h1 className="nml-text">See what'll you lose</h1>
          <Link to="/select_country" className="default-btn mb-5">
            Know now
          </Link>
        </div>

        <ul className="footer-menu">
          <li>
            <Link className="disabled-cursor" disabled to="/">
              Terms & Conditions
            </Link>
          </li>
          <li>
            <Link className="disabled-cursor" disabled to="/">
              Privacy Policy
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}
