import { IRLap } from "@/app/schemas/IRLapSchemas";
import React from "react";

type TTStatusProps = {
  lap: IRLap;
};

const TTStatus = ({ lap }: TTStatusProps) => {
  return (
    <td
      style={{
        color: lap.is_invalid ? "red" : "",
      }}
    >
      {lap.is_invalid ? "Invalid" : "Valid"}
    </td>
  );
};

export default TTStatus;
