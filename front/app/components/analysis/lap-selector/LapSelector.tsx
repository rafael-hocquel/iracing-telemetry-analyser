"use client";
import { getAllLaps } from "@/api/laps/getAllLaps";
import { IRLap, IRTiming } from "@/app/schemas/IRLapSchemas";
import React, { useEffect, useRef, useState } from "react";
import LapBar from "./LapBar";
import { getFastestLap } from "@/api/laps/getFastestLap";
import SelectedLapIndicator from "./SelectedLapIndicator";
import { useMousePosition } from "@/app/hooks/useMousePosition";

type LapSelectorProps = {
  session_name: string;
};

const LapSelector = ({ session_name }: LapSelectorProps) => {
  const [laps, set_laps] = useState<IRLap[]>([]);
  const [fastest_lap, set_fastest_lap] = useState<IRTiming | null>(null);
  const [selected_lap, set_selected_lap] = useState<IRLap | null>(null);
  const [ref_lap, set_ref_lap] = useState<IRLap | null>(null);

  // Fetch Laps
  useEffect(() => {
    const fetchData = async () => {
      set_laps(await getAllLaps(session_name));
      set_fastest_lap(await getFastestLap(session_name));
    };
    fetchData();

    return () => {
      set_laps([]);
    };
  }, []);

  return (
    <div className="flex justify-center items-end gap-2 w-full h-3/4">
      <SelectedLapIndicator is_ref={false} lap={selected_lap} />
      {laps.map((lap, index) => {
        if (!lap.laptime || !fastest_lap) return null;
        const gap = IRTiming.gap(lap.laptime, fastest_lap);
        return <LapBar key={index} gap={gap} lap={lap} />;
      })}
      <SelectedLapIndicator is_ref={true} lap={ref_lap} />
    </div>
  );
};

export default LapSelector;
