import { IRLap } from "@/app/schemas/IRLapSchemas";
import React, { useEffect, useState } from "react";

type TimeTableProps = {
  sessionName: string;
};

const TimeTable = ({ sessionName }: TimeTableProps) => {
  const [laps, setLaps] = useState<IRLap[]>([]);

  const getAllLaps = async () => {
    const res = await fetch(`/api/sessions/${sessionName}/laps`);

    if (!res.ok) {
      setLaps([]);
    }

    const data = await res.json();
    setLaps(data);
  };

  useEffect(() => {
    const fetchLaps = async () => {
      await getAllLaps();
    };
    fetchLaps();

    return () => {
      setLaps([]);
    };
  }, []);

  return (
    <table>
      <tr>
        <th>Lap</th>
        <th>Time</th>
        <th>S1</th>
        <th>S2</th>
        <th>S3</th>
        <th>Gap</th>
        <th>Status</th>
      </tr>

      {laps.map((lap, index) => {
        return (
          <tr key={index}>
            <th>-</th>
            <th>
              {lap.laptime?.minutes}:
              {lap.laptime?.seconds.toString().padStart(2, "0")}.
              {lap.laptime?.decimal}
            </th>
            <th>-</th>
            <th>-</th>
            <th>-</th>
            <th>-</th>
            <th>-</th>
          </tr>
        );
      })}
    </table>
  );
};

export default TimeTable;
