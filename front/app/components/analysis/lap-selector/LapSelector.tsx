"use client";
import { getAllLaps } from "@/api/laps/getAllLaps";
import { IRLap, IRTiming } from "@/app/schemas/IRLapSchemas";
import React, { useEffect, useState } from "react";
import LapBar from "./LapBar";
import { getFastestLap } from "@/api/laps/getFastestLap";

type LapSelectorProps = {
  session_name: string;
};

const LapSelector = ({ session_name }: LapSelectorProps) => {
  const [laps, set_laps] = useState<IRLap[]>([]);
  const [fastest_lap, set_fastest_lap] = useState<IRTiming | null>(null);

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
    <div>
      {laps.map((lap, index) => {
        return <LapBar key={index} />;
      })}
    </div>
  );
};

export default LapSelector;
