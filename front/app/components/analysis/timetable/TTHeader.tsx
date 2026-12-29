import { IRTiming } from "@/app/schemas/IRLapSchemas";
import React from "react";

type TTHeaderProps = {
  best_sectors: IRTiming[];
};

const TTHeader = ({ best_sectors }: TTHeaderProps) => {
  return (
    <tr>
      <th>Lap</th>
      <th>Time</th>
      {best_sectors.map((_, index) => {
        return <th key={index}>S{index + 1}</th>;
      })}
      <th>Gap</th>
      <th>Status</th>
    </tr>
  );
};

export default TTHeader;
