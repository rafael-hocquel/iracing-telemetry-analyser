import { IRLap } from "@/app/schemas/IRLapSchemas";
import React from "react";

type TTStatusProps = {
  lap: IRLap;
};

const TTStatus = ({ lap }: TTStatusProps) => {
  return (
    <td
      className={`${lap.is_invalid && "font-extrabold"}`}
      style={{
        color: lap.is_invalid ? "red" : "",
      }}
    >
      {lap.is_invalid ? "Invalid" : "Valid"}
    </td>
  );
};

export default TTStatus;
