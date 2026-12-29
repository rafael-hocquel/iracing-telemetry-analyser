import { IRLap, IRTiming } from "@/app/schemas/IRLapSchemas";
import React, { useEffect, useState } from "react";

const FASTEST_ITEM_COLOR = "#4c7cf0";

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
    const res = await fetch(`/api/sessions/${sessionName}/sectors/fastest`);

    if (!res.ok) {
      setFastestSectors([]);
    }

    const data = (await res.json()) as IRTiming[];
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
      setFastestSectors([]);
      setFastestLap(null);
    };
  }, []);

  return (
    <table>
      <tr>
        <th>Lap</th>
        <th>Time</th>
        {fastestSectors.map((sector, index) => {
          return <th key={index}>S{index + 1}</th>;
        })}
        <th>Gap</th>
        <th>Status</th>
      </tr>

      {laps.map((lap, index) => {
        const is_fastest_lap =
          fastestLap && lap.laptime && IRTiming.equals(lap.laptime, fastestLap);
        return (
          <tr key={index}>
            {/* Lap Number */}
            <td>{lap.lap_number}</td>

            {/* Laptime */}
            <td
              style={{
                color: is_fastest_lap ? FASTEST_ITEM_COLOR : "",
              }}
            >
              {IRTiming.print(lap.laptime)}
            </td>

            {/* Sectors */}
            {fastestSectors.map((fastest_sector, index) => {
              const sector = lap.sectors[index];
              if (!sector) return <td>-</td>;

              const is_fastest_sector =
                sector.laptime &&
                IRTiming.equals(sector.laptime, fastest_sector);
              return (
                <td
                  key={index}
                  style={{
                    color: is_fastest_sector ? FASTEST_ITEM_COLOR : "",
                  }}
                >
                  {IRTiming.print(sector.laptime)}
                </td>
              );
            })}

            {/* Gap */}
            <td>
              {lap.laptime && fastestLap && !lap.is_invalid
                ? IRTiming.gap(lap.laptime, fastestLap)
                : "-"}
            </td>

            {/* Status */}
            <td>{lap.is_invalid ? "Invalid" : "Valid"}</td>
          </tr>
        );
      })}
    </table>
  );
};

export default TimeTable;
