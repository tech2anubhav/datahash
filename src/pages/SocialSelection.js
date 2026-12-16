import React, { useContext, useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import WheelPicker from "react-simple-wheel-picker";
import { location, logo } from "../assets/images";
import BackButton from "../components/BackButton";
// import Loader from "../components/Loader";
import { Context } from "../context";
import {
  socialSelectionFixer,
  socialSelectOptionsFixer,
} from "../utils/fixers";
// import { getLossAmount } from "../_api/server";
import Modal from "../components/Modal";

export default function SocialSelection() {
  const errors = useRef({});
  const [finalError, setFinalError] = useState(null);
  // const [error, setError] = useState(null);
  // const [loading, setLoading] = useState(false);
  const { selectedCountry, ranges } = useContext(Context);
  // const { selectedCountry, result, ranges } = useContext(Context);
  const navigate = useNavigate();
  const { selected_country } = useParams();
  const selectedArea = JSON.parse(localStorage.getItem("selectedArea") || "[]");
  const [modal, setModal] = useState(false);

  useEffect(() => {
    localStorage.removeItem("result");
    if (!selected_country || selectedCountry.var !== selected_country) {
      navigate("/select_country");
    }
  }, [selected_country]); // eslint-disable-line

  function handleModal() {
    setModal(!modal);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (await handleValidations()) {
      setFinalError(null);
      const body = new FormData();
      for (let key in ranges.var) {
        body.append(key, ranges.var[key]);
      }
      body.append("country_id", selectedCountry.var);
      handleModal();
    } else setFinalError("Please select at least one");
  }

  function handleSelection({ name, value }) {
    ranges.fn((prev) => ({
      ...prev,
      [name]: parseInt(value) * 1000,
    }));
    handleValidations({ name, value: parseInt(value) });
  }

  async function handleValidations(target = null) {
    let error = {};
    let res = true;
    if (target) {
      error = {
        ...errors.current,
        [target.name]: !target.value,
      };
    } else {
      let count = 0;
      for (let key in ranges.var) {
        error[key] = !ranges.var[key];
        if (!ranges.var[key]) count++;
      }
      if (count === 5) res = false;
    }
    // setErrors(error);
    errors.current = error;
    return res;
  }

  return (
    <div className="main-wrapper">
      <div className="topbar">
        {!modal && <BackButton to="/select_country" />}
        <div className="brand-logo text-center">
          <img className="img-fluid" src={logo} alt="datahash logo" />
        </div>
      </div>
      <div className="container">
        <div className="titles usd mb-5">
          <h6>
            <span className="social_loc_title">
              {" "}
              <img src={location} alt={" logo"} />{" "}
              {selectedArea.length && selectedArea[0]?.customData}
            </span>
          </h6>
          <h3>How much do you spend monthly? (USD)</h3>
        </div>
        <div className="text-center">
          <form onSubmit={handleSubmit}>
            <div className="social_multiple_wrap">
              {socialSelectionFixer.map((item, key) => (
                <div key={key} className={`social_selectbox ${key}`}>
                  <div className={item.className}>
                    {" "}
                    <img src={item.logo} alt={item.name + " logo"} />{" "}
                    <span
                      className={`social-title${
                        errors.current[item.select.name] ? " select-error" : ""
                      }`}
                    >
                      {/* <span className="social-title"> */}
                      {item.name}
                    </span>{" "}
                  </div>

                  <WheelPicker
                    data={socialSelectOptionsFixer}
                    onChange={({ id }) =>
                      handleSelection({ value: id, name: item.select.name })
                    }
                    height={80}
                    width={80}
                    itemHeight={30}
                    selectedID={ranges?.var?.[item.select.name] / 1000 || "1"}
                    color="#7a838d"
                    activeColor="#3cd4c8"
                    backgroundColor="transparent !important"
                  />
                </div>
              ))}
            </div>

            {/* <button disabled={loading} className="default-btn mb-5">
              {loading ? <Loader /> : "Show Result"}
            </button> */}
            {finalError ? (
              <span className="select-error">{finalError}</span>
            ) : null}
            <button className="default-btn mb-5">Show Result</button>
          </form>
          {/* {error ? <span className="server-error sm">{error}</span> : null} */}
        </div>
      </div>
      {modal ? <Modal modal={{ var: modal, fn: handleModal }} /> : null}
    </div>
  );
}
