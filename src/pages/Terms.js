import React from "react";
import { logo } from "../assets/images";
import BackButton from "../components/BackButton";

export default function Terms() {
  return (
    <div className="main-wrapper">
      <div className="container">
        <div className="topbar">
          <BackButton to="/" />
          <div className="brand-logo text-center">
            <img className="img-fluid" src={logo} alt="datahash logo" />
          </div>
        </div>
        <div className="titles usd mb-5">
          <h3>Terms & Conditions</h3>
        </div>
      </div>
    </div>
  );
}
