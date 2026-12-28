export type IRSessionInfos = {
  sessionType: string;
  timeOfDay: Date;
  carName: string;
  nbTurns: number;
  trackName: string;
  trackLength: number;
  trackTemp: number;
  airTemp: number;
  windDirection: number;
  windForce: number;
  humidity: number;
  fixedSetup: boolean;
  sectors: number[];
};
