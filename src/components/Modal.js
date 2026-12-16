import React, { useContext, useState } from "react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Context } from "../context";
import { resgistrationFormFixer } from "../utils/fixers";
import validate from "../utils/validations";
import { getLossAmount } from "../_api/server";
import Loader from "./Loader";

export default function Modal({ modal }) {
  const { inputs, selectedCountry, ranges, result } = useContext(Context);
  const [errors, setErrors] = useState({});
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    inputs.fn((inputs) => ({ ...inputs, email: "" }));
  }, []); // eslint-disable-line

  function handleInput({ target }) {
    inputs.fn((inputs) => ({ ...inputs, [target.name]: target.value }));
    handleValidations(target);
  }

  async function handleValidations(target = null) {
    let error = {};
    if (target) {
      error = { ...errors, [target.name]: validate[target.name](target.value) };
    } else {
      for (let key in inputs.var) {
        error = { [key]: validate[key](inputs.var[key]) };
      }
    }
    setErrors(error);
    for (let key in error) {
      if (error[key]) return false;
    }
    return true;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!loading && (await handleValidations())) {
      const body = new FormData();
      for (let key in ranges.var) {
        body.append(key, ranges.var[key]);
      }
      body.append("country_id", selectedCountry.var);
      body.append("email", inputs.var.email);
      getLossAmount({
        body,
        navigate: () => navigate("/result"),
        setError,
        setLoading,
        updateResult: result.fn,
      });
    }
  }

  return (
    <div
      className={`modal ${modal.var ? "show" : "fade"}`}
      id="modelemail"
      tabIndex="-1"
      role="dialog"
      aria-labelledby="emailModal"
      aria-modal="true"
    >
      <div className="modal-dialog modal-dialog-centered" role="document">
        <div className="modal-content">
          <div className="modal-header">
            <button
              onClick={modal.fn}
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            />
          </div>
          <div className="modal-body">
            <h5
              className="modal-title"
              style={{ display: "flex", flexDirection: "column" }}
            >
              <span>Your Cookie-Less Future</span>
              <span>is just a click away!</span>
            </h5>
            <div className="success-message">Sent email successfully</div>
            <form onSubmit={handleSubmit} name="register">
              <div className="register-section">
                {resgistrationFormFixer.map((input, index) => (
                  <div key={index} className="form-group">
                    <input
                      type="text"
                      className={`form-control${
                        errors[input.name] ? " input-error" : ""
                      }`}
                      name={input.name}
                      placeholder={input.placeholder}
                      value={inputs.var[input.name] || ""}
                      onChange={handleInput}
                    />
                    {errors[input.name] ? (
                      <span className="error">{errors[input.name]}</span>
                    ) : null}
                  </div>
                ))}
                <div className="register-button">
                  <button className="login_btn">
                    {loading ? <Loader /> : "Submit"}
                  </button>
                </div>
                {error ? (
                  <span className="server-error sm">{error}</span>
                ) : null}
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
