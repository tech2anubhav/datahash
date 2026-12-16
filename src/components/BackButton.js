import React from "react";
import { Link } from "react-router-dom";
import { backArrow } from "../assets/images";

export default function BackButton({ to }) {
  return (
    <Link to={to} className="backbtn">
      <img src={backArrow} alt="back icon" />
    </Link>
  );
}
