import { IRLap, IRTiming } from "@/app/schemas/IRLapSchemas";

type TTGapProps = {
  lap: IRLap;
  fastest_lap: IRTiming | null;
};

const TTGap = ({ lap, fastest_lap }: TTGapProps) => {
  const display_gap: boolean =
    lap.laptime && fastest_lap && !lap.is_invalid ? true : false;
  let formatted_gap: string = "";
  if (display_gap) {
    const gap: number = IRTiming.gap(lap.laptime!, fastest_lap!);
    const is_negative: boolean = gap < 0;
    formatted_gap = IRTiming.print_numeric_timing(
      gap,
      is_negative,
      true,
      false,
    );
  }
  return <td>{display_gap ? formatted_gap : "-"}</td>;
};

export default TTGap;
