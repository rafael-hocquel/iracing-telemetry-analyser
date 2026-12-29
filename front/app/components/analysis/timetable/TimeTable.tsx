import { getAllLaps } from "@/api/laps/getAllLaps";
import { getFastestLap } from "@/api/laps/getFastestLap";
import { getBestSectors } from "@/api/sectors/getBestSectors";
import { IRLap, IRTiming } from "@/app/schemas/IRLapSchemas";
import React, { useEffect, useState } from "react";

const FASTEST_ITEM_COLOR = "#4c7cf0";

type TimeTableProps = {
  session_name: string;
};

const TimeTable = ({ session_name }: TimeTableProps) => {
  const [laps, setLaps] = useState<IRLap[]>([]);
  const [fastestLap, setFastestLap] = useState<IRTiming | null>(null);
  const [bestSectors, setBestSectors] = useState<IRTiming[]>([]);

  // Fetch laps, fastest lap and best sectors
  useEffect(() => {
    const fetchData = async () => {
      // Laps
      try {
        setLaps(await getAllLaps(session_name));
      } catch {
        setLaps([]);
      }

      // Fastest Lap
      try {
        setFastestLap(await getFastestLap(session_name));
      } catch {
        setFastestLap(null);
      }

      // Best Sectors
      try {
        setBestSectors(await getBestSectors(session_name));
      } catch {
        setBestSectors([]);
      }
    };

    fetchData();

    return () => {
      setLaps([]);
      setFastestLap(null);
      setBestSectors([]);
    };
  }, []);

  return (
    <table>
      <tr>
        <th>Lap</th>
        <th>Time</th>
        {bestSectors.map((sector, index) => {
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
            {bestSectors.map((best_sector, index) => {
              const sector = lap.sectors[index];
              if (!sector) return <td>-</td>;

              const is_fastest_sector =
                sector.laptime && IRTiming.equals(sector.laptime, best_sector);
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
