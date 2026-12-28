from pathlib import Path
from pydantic import BaseModel
from .IRLapSchemas import IRLap, IRTiming, IRSector
from datetime import datetime
from tools.csvOperations import setup_reader
import pandas as pd

ROOT: Path            = Path(__file__).resolve().parent.parent  # @/
SESSIONS_FOLDER: Path = ROOT / "sessions"                       # @/sessions

class IRSessionInfos(BaseModel):
    sessionType: str
    timeOfDay: datetime
    carName: str
    nbTurns: int
    trackName: str
    trackLength: float
    trackTemp: float
    airTemp: float
    windDirection: float
    windForce: float
    humidity: float
    fixedSetup: bool
    sectors: list[float] 

class IRSession(BaseModel):
    sessionPath: Path
    sessionInfos: IRSessionInfos
    laps: list[IRLap]

    def __init__(self, sessionName: str):
        from tools.ibtHealineReader import load_session_json
        sessionPath = SESSIONS_FOLDER / sessionName
        sessionInfos = load_session_json(sessionPath / "infos.json")
        super().__init__(sessionPath=sessionPath, sessionInfos=sessionInfos, laps=list())
        self.__set_all_laps()
        self.__set_all_sectors()


    def __set_all_laps(self) -> None:
        self.laps = list()
        df = setup_reader(self.sessionPath)
        distinct_laps_number: list = list(sorted(df["Lap"].unique()))
        
        for lap_number in distinct_laps_number:
            lap_values: pd.DataFrame = df.where(df["Lap"] == lap_number).dropna()

            first_session_time: float = float(lap_values["SessionTime"].iloc[0])
            last_lap_laptime: float = float(lap_values["LapLastLapTime"].iloc[-1]) # Last value of the lap so that the LastLapTime has updated

            # Add an end to the previous Lap
            if (len(self.laps) > 0):
                self.laps[-1].set_last_session_time(first_session_time)
                self.laps[-1].set_laptime(last_lap_laptime)

            # Create IRLap
            self.laps.append(IRLap(lap_number, first_session_time))

        # Handle the first lap of the session (laptime)
        self.laps[0].invalidate()

        # Handle the last lap of the session (laptime and last session time)
        self.laps[-1].set_last_session_time(df["SessionTime"].iloc[-1])
        self.laps[-1].invalidate()


    def __set_all_sectors(self) -> None:
        df = setup_reader(self.sessionPath)
        distinct_laps_number: list = list(sorted(df["Lap"].unique()))
        sectors_threeshold = self.sessionInfos.sectors
        sectors_threeshold.append(1)

        for lap_index, lap_number in enumerate(distinct_laps_number):
            lap = self.laps[lap_index]
            lap_values: pd.DataFrame = df.where(df["Lap"] == lap_number).dropna()
            lap.sectors = list()

            for sector_number in range(len(sectors_threeshold) - 1):
                sector_values = lap_values.where((lap_values["LapDistPct"] >= sectors_threeshold[sector_number]) & (lap_values["LapDistPct"] <= sectors_threeshold[sector_number + 1])).dropna()

                if sector_values.empty:
                    break

                first_sector_time: float = float(sector_values["SessionTime"].iloc[0])

                # Add an end to the previous Lap
                if (len(lap.sectors) > 0):
                    lap.sectors[-1].set_last_sector_time(first_sector_time)

                # Create IRLap
                lap.sectors.append(IRSector(first_sector_time))

            # Handle the last sector of the session (laptime and last session time)
            if lap.last_session_time is not None:
                lap.sectors[-1].set_last_sector_time(lap.last_session_time)

    
    def get_lap(self, lap_number) -> IRLap | None:
        if lap_number <= 0 or lap_number < len(self.laps):
            return None

        return self.laps[lap_number - 1]
    
    def get_fastest_lap(self) -> IRTiming | None:
        fastest_lap: IRLap | None = None
        for lap in self.laps:
            if lap.laptime is None:
                continue

            if lap.is_invalid:
                continue

            if fastest_lap is None:
                fastest_lap = lap
            elif lap.laptime < fastest_lap.laptime:
                fastest_lap = lap

        return fastest_lap.laptime if fastest_lap else None

    def get_fastest_sectors(self) -> list[IRTiming]:
        fastest_sectors: list[IRTiming] = list()

        for lap in self.laps:
            if lap.is_invalid:
                continue

            for sector_number, sector in enumerate(lap.sectors):
                if sector.laptime is None:
                    continue

                if sector_number == len(fastest_sectors):
                    fastest_sectors.append(sector.laptime)
                elif sector.laptime < fastest_sectors[sector_number]:
                    fastest_sectors[sector_number] = sector.laptime

        return fastest_sectors
