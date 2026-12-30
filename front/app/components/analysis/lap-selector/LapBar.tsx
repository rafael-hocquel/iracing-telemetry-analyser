import { IRLap } from "@/app/schemas/IRLapSchemas";

type LapBarProps = {
  gap: number;
  lap: IRLap;
};

const MIN_BAR_HEIGHT = 1;
const MAX_BAR_HEIGHT = 70;
const MULTIPLIER = MAX_BAR_HEIGHT / 2000; // It takes a 2 seconds gap to reach MAX_BAR_HEIGHT

const LapBar = ({ gap, lap }: LapBarProps) => {
  let bar_height = MIN_BAR_HEIGHT + gap * MULTIPLIER;
  if (bar_height > MAX_BAR_HEIGHT) bar_height = MAX_BAR_HEIGHT;
  if (gap < 0) bar_height = MIN_BAR_HEIGHT;
  return (
    <div
      className={`${gap === 0 ? "bg-green-400" : gap < 0 ? "bg-red-400" : "bg-silent-accent"} rounded-lg w-10`}
      style={{
        height: `${bar_height}%`,
      }}
    ></div>
  );
};

export default LapBar;
