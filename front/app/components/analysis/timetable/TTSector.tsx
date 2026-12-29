import { IRLap, IRSector, IRTiming } from "@/app/schemas/IRLapSchemas";
import React from "react";

type TTSector = {
  index: number;
  lap: IRLap;
  sector: IRSector;
  is_fastest_sector: boolean | null;
};

const TTSector = ({ index, lap, is_fastest_sector, sector }: TTSector) => {
  let text_color: string = "";
  if (!lap.is_invalid) text_color = "text-white";
  if (is_fastest_sector) text_color = "var(--text-fastest)";
  return (
    <td>
      <span
        className="inline-block size-fit rounded-2xl"
        key={index}
        style={{
          color: text_color,
          backgroundColor: is_fastest_sector ? "#29234d" : "",
        }}
      >
        {IRTiming.print(sector.laptime)}
      </span>
    </td>
  );
};

export default TTSector;
