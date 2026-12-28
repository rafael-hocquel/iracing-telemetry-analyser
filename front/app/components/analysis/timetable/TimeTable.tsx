import { IRLap, IRTiming } from "@/app/schemas/IRLapSchemas";
import React, { useEffect, useState } from "react";

type TimeTableProps = {
  sessionName: string;
};

const TimeTable = ({ sessionName }: TimeTableProps) => {
  const [laps, setLaps] = useState<IRLap[]>([]);
  const [fastestLap, setFastestLap] = useState<IRTiming | null>(null);
  const [fastestSectors, setFastestSectors] = useState<IRTiming[]>([]);

  const getAllLaps = async () => {
    const res = await fetch(`/api/sessions/${sessionName}/laps`);

    if (!res.ok) {
      setLaps([]);
    }

    const data = (await res.json()) as IRLap[];
    setLaps(data);
  };

  const getFastestLap = async () => {
    const res = await fetch(`/api/sessions/${sessionName}/lap/fastest`);

    if (!res.ok) {
      setFastestLap(null);
    }

    const data = (await res.json()) as IRTiming;
    setFastestLap(data);
  };

  const getFastestSectors = async () => {
    const res = await fetch(`/api/sessions/${sessionName}/sectors/infos`);

    if (!res.ok) {
      setFastestSectors([]);
    }

    const data = (await res.json()) as IRTiming[];
    console.log(data);
    setFastestSectors(data);
  };

  useEffect(() => {
    const fetchData = async () => {
      await getAllLaps();
      await getFastestLap();
      await getFastestSectors();
    };
    fetchData();

    return () => {
      setLaps([]);
    };
  }, []);

  return (
    <table>
      <tr>
        <th>Lap</th>
        <th>Time</th>
        {}
        <th>S1</th>
        <th>S2</th>
        <th>S3</th>
        <th>Gap</th>
        <th>Status</th>
      </tr>

      {laps.map((lap, index) => {
        const is_fastest_lap =
          fastestLap && lap.laptime
            ? IRTiming.equals(lap.laptime, fastestLap)
            : false;
        return (
          <tr key={index}>
            <td>-</td>
            <td
              style={{
                color: is_fastest_lap ? "#241f45" : "",
              }}
            >
              {lap.laptime?.minutes}:
              {lap.laptime?.seconds.toString().padStart(2, "0")}.
              {lap.laptime?.decimal}
            </td>
            <td>-</td>
            <td>-</td>
            <td>-</td>
            <td>-</td>
            <td>-</td>
          </tr>
        );
      })}
    </table>
  );
};

export default TimeTable;
