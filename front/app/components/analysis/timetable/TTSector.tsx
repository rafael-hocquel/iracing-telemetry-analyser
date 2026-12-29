import { IRLap, IRSector, IRTiming } from "@/app/schemas/IRLapSchemas";
import React from "react";

type TTSector = {
  lap: IRLap;
  sector: IRSector;
  is_fastest_sector: boolean | null;
};

const TTSector = ({ lap, is_fastest_sector, sector }: TTSector) => {
  return (
    <td>
      <span
        className={`inline-block  py-1 px-2 size-fit rounded-2xl ${is_fastest_sector && "font-extrabold text-text-fastest bg-bg-fastest"}`}
      >
        {IRTiming.print_IRTiming(sector.laptime)}
      </span>
    </td>
  );
};

export default TTSector;
