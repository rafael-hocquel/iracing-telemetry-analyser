import { reduceAppConfig } from "next/dist/build/utils";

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
  print: (laptime: IRTiming | null): string => {
    if (laptime === null) return "";

    return (
      laptime.minutes +
      ":" +
      laptime.seconds.toString().padStart(2, "0") +
      "." +
      laptime.decimal.toString().padStart(3, "0").padEnd(3, "0")
    );
  },
  gap: (laptime: IRTiming, ref: IRTiming): IRTiming => {
    const laptime_total_ms =
      laptime.minutes * 60000 + laptime.seconds * 1000 + laptime.decimal;
    const ref_total_ms = ref.minutes * 60000 + ref.seconds * 1000 + ref.decimal;

    let diff = laptime_total_ms - ref_total_ms;
    const sign = diff >= 0 ? "+" : "-";
    diff = Math.abs(diff);
    const minutes = Math.trunc(diff / 60000);
    const res_min = diff % 60000;
    const secondes = Math.trunc(res_min / 1000);
    const ms = res_min % 1000;

    if (minutes > 0) {
      return (
        sign +
        minutes +
        ":" +
        secondes.toString().padStart(2, "0") +
        "." +
        ms.toString().padStart(3, "0")
      );
    }

    return sign + secondes + "." + ms.toString().padStart(3, "0");
  },
  print_gap: (laptime: IRTiming, ref: IRTiming): string => {
    const laptime_total_ms =
      laptime.minutes * 60000 + laptime.seconds * 1000 + laptime.decimal;
    const ref_total_ms = ref.minutes * 60000 + ref.seconds * 1000 + ref.decimal;

    let diff = laptime_total_ms - ref_total_ms;
    const sign = diff >= 0 ? "+" : "-";
    diff = Math.abs(diff);
    const minutes = Math.trunc(diff / 60000);
    const res_min = diff % 60000;
    const secondes = Math.trunc(res_min / 1000);
    const ms = res_min % 1000;

    if (minutes > 0) {
      return (
        sign +
        minutes +
        ":" +
        secondes.toString().padStart(2, "0") +
        "." +
        ms.toString().padStart(3, "0")
      );
    }

    return sign + secondes + "." + ms.toString().padStart(3, "0");
  },
};
