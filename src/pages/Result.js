import React, { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { logo } from "../assets/images";
import BackButton from "../components/BackButton";
import Loader from "../components/Loader";
import { Context } from "../context";
import { costButtonsFixer, CostButtonNamesFixer } from "../utils/fixers";
import { getRecoveryCost } from "../_api/server";
import { bucket, water } from "../assets/images";

export default function Final() {
  const { result, cost, inputs, selectedCountry } = useContext(Context);
  const [activeTab, activateTab] = useState("0");
  const [loading, setLoading] = useState(null);
  const [error, setError] = useState(null);
  const [activeOptions, activateOptions] = useState(
    JSON.parse(localStorage.getItem("activeOptions") || "[]")
  );
  const [hiddenHoles, hideHole] = useState(
    JSON.parse(localStorage.getItem("hiddenHoles") || "[]")
  );
  const navigate = useNavigate();
  const [lossAmount, updateLossAmount] = useState(0);
  const [lossPercentage, updateLossPercentage] = useState(0);
  const [isBucketLoaded, loadBucket] = useState(false);

  useEffect(() => {
    let lossAmount = result.var[activeTab]?.loss_amount - cost.var.total;
    let lossPercentage = Math.round(
      ((result.var[activeTab]?.loss_amount - cost.var.total) /
        result.var[activeTab]?.total_amount) *
        100
    );
    if (!isNaN(lossAmount))
      updateLossAmount(
        lossAmount?.toLocaleString("en-US", {
          style: "currency",
          currency: "USD",
          maximumFractionDigits: 0,
        })
      );
    if (!isNaN(lossPercentage)) updateLossPercentage(lossPercentage);
  }, [cost.var]); // eslint-disable-line

  useEffect(() => {
    localStorage.setItem("activeOptions", JSON.stringify(activeOptions));
  }, [activeOptions]);

  useEffect(() => {
    localStorage.setItem("hiddenHoles", JSON.stringify(hiddenHoles));
  }, [hiddenHoles]);

  function handleRecoveryCost(e = null) {
    if (!loading) {
      let filteredInputs = [];
      if (e && e.target && e.target.id) {
        setLoading(e.target.id);
        if (activeOptions.includes(e.target.id))
          filteredInputs = activeOptions.filter(
            (active) => active !== e.target.id
          );
        else filteredInputs = [...activeOptions, e.target.id];
      } else if (!e) {
        filteredInputs = [...activeOptions];
        setLoading(true);
      }
      let sInputs = { ...result.var[activeTab] };
      for (let i = 0; i < filteredInputs.length; i++) {
        sInputs = {
          ...sInputs,
          [filteredInputs[i]]: 1,
        };
      }

      let body = new FormData();
      for (let key in sInputs) {
        body.append([key], sInputs[key]);
      }

      // fetch recovery cost
      getRecoveryCost({
        body,
        inputs: filteredInputs,
        setError,
        setLoading,
        activateOptions,
        hideHole,
        updateCost: cost.fn,
      });
    }
  }

  function handleTab(e) {
    activateTab(e.target.id);
  }

  useEffect(() => {
    if (!inputs.var.email) {
      navigate("/result");
    }
  }, []); // eslint-disable-line

  useEffect(() => {
    handleRecoveryCost();
  }, [activeTab]); // eslint-disable-line

  return (
    <div className="main-wrapper lastPage">
      <div className="container">
        <div className="topbar">
          <BackButton to={`/select_social/${selectedCountry.var}`} />
          <div className="brand-logo text-center">
            <img className="img-fluid" src={logo} alt="datahash logo" />
          </div>
        </div>

        <ul className="nav nav-pills mb-3" id="pills-tab" role="tablist">
          <li className="nav-item" role="presentation">
            <button
              id="0"
              onClick={handleTab}
              className={`nav-link${activeTab === "0" ? " active" : ""}`}
            >
              2020
            </button>
          </li>
          <li className="nav-item" role="presentation">
            <button
              id="1"
              onClick={handleTab}
              className={`nav-link${activeTab === "1" ? " active" : ""}`}
            >
              2024
            </button>
          </li>
        </ul>

        <div className="buckt-title">
          Fix Your Leaky Bucket With First-Party Data
        </div>
        <div className="bucket_section">
          <div className="bucket_img">
            <img
              className="img-fluid"
              src={bucket}
              alt="bucket"
              onLoad={() => loadBucket(true)}
            />
          </div>

          {isBucketLoaded && (
            <div className="infobtn">
              <div className="bckwrp">
                <div className="contact_btns">
                  {costButtonsFixer.map((button, key) => (
                    <Link
                      to=""
                      key={key}
                      id={button.id}
                      onClick={handleRecoveryCost}
                    >
                      {" "}
                      <img
                        id={button.id}
                        src={button.icon}
                        alt="lastName icon"
                      />{" "}
                      <span id={button.id}>{button.text}</span>
                      {loading === button.id && (
                        <Loader color="#9ca3aa" subClassName="onBkt" />
                      )}
                    </Link>
                  ))}
                  {error && (
                    <span className="loader-center onBtn fs-lg">{error}</span>
                  )}
                </div>

                <div className="holes">
                  {CostButtonNamesFixer.map((button, key) => (
                    <span
                      key={key}
                      className={`hole${key + 1}${
                        activeOptions.includes(button) &&
                        hiddenHoles.includes(button)
                          ? " hide"
                          : ""
                      }`}
                    >
                      <div className={`wf wf-${key + 1}`}>
                        <img
                          className={`img-fluid${
                            activeOptions.includes(button) ? " hide" : ""
                          }`}
                          src={water}
                          alt="water"
                        />
                      </div>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
        {/* <!-- end bucket_section--> */}

        <div className="text-center">
          <div className="lostmediatext">
            <span className="ltxt">{lossAmount}</span>
            <span className="stxt" style={{ background: "red", color: "#fff" }}>
              {lossPercentage}%
            </span>

            <span className="mtxt">Lost Media Spends</span>
            {loading && (
              <div className="loss-load">
                <Loader color="#9ca3aa" width={10} height={50} />
              </div>
            )}
          </div>

          <ul className="footer-text">
            <li>
              Expected Datahash Cost{" "}
              <span>
                {cost.var?.expected_cost &&
                  parseInt(cost.var?.expected_cost).toLocaleString("en-US", {
                    style: "currency",
                    currency: "USD",
                    maximumFractionDigits: 0,
                  })}
              </span>
            </li>
            <li>
              Datahash ROAS{" "}
              <span>
                {loading ? (
                  <Loader color="#9ca3aa" />
                ) : (
                  cost.var?.datahash_roas + "%"
                )}
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
