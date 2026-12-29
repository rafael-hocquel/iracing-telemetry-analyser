import { IRLap, IRTiming } from "@/app/schemas/IRLapSchemas";
import React from "react";

type TTLaptimeProps = {
  lap: IRLap;
  is_fastest_lap: boolean | null;
};

const TTLaptime = ({ lap, is_fastest_lap }: TTLaptimeProps) => {
  return (
    <td>
      <span
        className={`inline-block font-extrabold size-fit rounded-2xl py-1 px-2 ${is_fastest_lap && "text-text-fastest"}`}
        style={{
          backgroundColor: is_fastest_lap ? "var(--bg-fastest)" : "",
        }}
      >
        {IRTiming.print_IRTiming(lap.laptime)}
      </span>
    </td>
  );
};

export default TTLaptime;
