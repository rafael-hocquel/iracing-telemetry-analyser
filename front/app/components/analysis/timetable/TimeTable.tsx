import { getAllLaps } from "@/api/laps/getAllLaps";
import { getFastestLap } from "@/api/laps/getFastestLap";
import { getBestSectors } from "@/api/sectors/getBestSectors";
import { IRLap, IRTiming } from "@/app/schemas/IRLapSchemas";
import { useEffect, useState } from "react";
import TTGap from "./TTGap";
import TTHeader from "./TTHeader";
import TTLaptime from "./TTLaptime";
import TTSector from "./TTSector";
import TTStatus from "./TTStatus";

const FASTEST_ITEM_COLOR = "#dcd7fa";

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
    <table className="text-secondary text-center size-full">
      {/* TimeTable Header Row */}
      <TTHeader best_sectors={bestSectors} />

      {laps.map((lap, index) => {
        const is_fastest_lap =
          fastestLap && lap.laptime && IRTiming.equals(lap.laptime, fastestLap);
        return (
          <tr
            key={index}
            className={`size-fit ${!lap.is_invalid && "text-primary"}`}
          >
            {/* Lap Number */}
            <td>{lap.lap_number}</td>

            {/* Laptime */}
            <TTLaptime lap={lap} is_fastest_lap={is_fastest_lap} />

            {/* Sectors */}
            {bestSectors.map((best_sector, index) => {
              const sector = lap.sectors[index];
              if (!sector) return <td>-</td>;

              const is_fastest_sector =
                sector.laptime && IRTiming.equals(sector.laptime, best_sector);
              return (
                <TTSector
                  key={index}
                  lap={lap}
                  sector={sector}
                  is_fastest_sector={is_fastest_sector}
                />
              );
            })}

            {/* Gap */}
            <TTGap lap={lap} fastest_lap={fastestLap} />

            {/* Status */}
            <TTStatus lap={lap} />
          </tr>
        );
      })}
    </table>
  );
};

export default TimeTable;
