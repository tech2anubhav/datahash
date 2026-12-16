import React from "react";
// import { css } from "@emotion/react";
import ScaleLoader from "react-spinners/ScaleLoader";

export default function Loader({ height, width, color, subClassName }) {
  //--loader css--
  // const override = css`
  //   display: flex !important;
  //   align-items: center;
  //   justify-content: flex-start;
  //   border-color: red;
  // `;
  return (
    <div className={`loader-center ${subClassName || ""}`}>
      <ScaleLoader
        color={color ? color : "#051629"}
        loading={true}
        // css={override}
        height={height ? height : 20}
        width={width ? width : 7}
      />
    </div>
  );
}
