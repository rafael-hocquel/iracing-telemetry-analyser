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
