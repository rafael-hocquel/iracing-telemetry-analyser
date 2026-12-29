import { IRLap, IRTiming } from "@/app/schemas/IRLapSchemas";
import React from "react";

type TTLaptimeProps = {
  lap: IRLap;
  is_fastest_lap: boolean | null;
};

const TTLaptime = ({ lap, is_fastest_lap }: TTLaptimeProps) => {
  let text_color: string = "";
  if (!lap.is_invalid) text_color = "text-white";
  if (is_fastest_lap) text_color = "var(--text-fastest)";
  return (
    <td>
      <span
        className="inline-block font-extrabold size-fit rounded-2xl"
        style={{
          color: text_color,
          backgroundColor: is_fastest_lap ? "var(--bg-fastest)" : "",
        }}
      >
        {IRTiming.print(lap.laptime)}
      </span>
    </td>
  );
};

export default TTLaptime;
