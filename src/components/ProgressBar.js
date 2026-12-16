import React from "react";

export default function ProgressBar({ value, percentage }) {
  return (
    <div className="round_progressbar">
      <div
        className={percentage ? "percentage" : ""}
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin="0"
        aria-valuemax="100"
        style={{ "--value": value }}
      />
    </div>
  );
}
