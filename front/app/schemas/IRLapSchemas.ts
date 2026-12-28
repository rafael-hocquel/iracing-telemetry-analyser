export type IRTiming = {
  is_invalid: boolean;
  minutes: number;
  seconds: number;
  decimal: number;
};

export type IRLap = {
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
};
