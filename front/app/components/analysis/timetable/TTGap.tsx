import { IRLap, IRTiming } from "@/app/schemas/IRLapSchemas";

type TTGapProps = {
  lap: IRLap;
  fastest_lap: IRTiming | null;
};

const TTGap = ({ lap, fastest_lap }: TTGapProps) => {
  return (
    <td>
      {lap.laptime && fastest_lap && !lap.is_invalid
        ? IRTiming.gap(lap.laptime, fastest_lap)
        : "-"}
    </td>
  );
};

export default TTGap;
