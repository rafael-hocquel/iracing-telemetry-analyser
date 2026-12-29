export type IRTiming = {
  minutes: number;
  seconds: number;
  decimal: number;
};

export type IRSector = {
  first_sector_time: number;
  laptime: IRTiming | null;
  last_sector_time: number | null;
};

export type IRLap = {
  lap_number: number;
  is_invalid: boolean;
  sectors: IRSector[];
  laptime: IRTiming | null;
  first_session_time: number;
  last_session_time: number | null; // The first session time of the next lap
};

export const IRTiming = {
  equals: (timing1: IRTiming, timing2: IRTiming): boolean => {
    if (timing1 === timing2) return true;
    if (!timing1 || !timing2) return false;

    return (
      timing1.minutes === timing2.minutes &&
      timing1.seconds === timing2.seconds &&
      timing1.decimal === timing2.decimal
    );
  },
  print_IRTiming: (
    laptime: IRTiming | null,
    hide_minutes: boolean = false,
  ): string => {
    if (laptime === null) return "";
    let minutes_padding: string = !hide_minutes ? laptime.minutes + ":" : "";

    return (
      minutes_padding +
      laptime.seconds.toString().padStart(2, "0") +
      "." +
      laptime.decimal.toString().padStart(3, "0")
    );
  },
  print_numeric_timing: (
    total_ms: number,
    is_negative: boolean = false,
    hide_minutes: boolean = false,
    padding_seconds: boolean = true,
  ): string => {
    const minutes = Math.trunc(total_ms / 60000);
    const res_min = total_ms % 60000;
    const secondes = Math.trunc(res_min / 1000);
    const ms = res_min % 1000;
    let minutes_padding: string = is_negative ? "-" : "+";
    minutes_padding += !hide_minutes ? minutes + ":" : "";

    return (
      minutes_padding +
      secondes.toString().padStart(padding_seconds ? 2 : 1, "0") +
      "." +
      ms.toString().padStart(3, "0")
    );
  },
  gap: (laptime: IRTiming, ref: IRTiming): number => {
    const laptime_total_ms =
      laptime.minutes * 60000 + laptime.seconds * 1000 + laptime.decimal;
    const ref_total_ms = ref.minutes * 60000 + ref.seconds * 1000 + ref.decimal;

    let diff_ms = laptime_total_ms - ref_total_ms;
    return diff_ms;
  },
};
