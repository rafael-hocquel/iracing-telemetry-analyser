import csv
from schemas.IRLapSchemas import IRLap
from pathlib import Path
import pandas as pd

ROOT: Path            = Path(__file__).resolve().parent.parent  # @/
SESSIONS_FOLDER: Path = ROOT / "sessions"                       # @/sessions

def setup_reader(sessionPath: Path) -> pd.DataFrame:
    csv_path: Path = sessionPath / (sessionPath.name + ".csv")
    df: pd.DataFrame = pd.read_csv(csv_path)
    return df.dropna()

def get_all_laps(sessionPath: Path) -> list[IRLap]:
    laps: list[IRLap] = list()
    df = setup_reader(sessionPath)
    distinct_laps_number: list = list(sorted(df["Lap"].unique()))
    
    for lap_number in distinct_laps_number:
        lap_values: pd.DataFrame = df.where(df["Lap"] == lap_number).dropna()

        first_session_time: float = float(lap_values["SessionTime"].iloc[0])
        last_lap_laptime: float = float(lap_values["LapLastLapTime"].iloc[-1]) # Last value of the lap so that the LastLapTime has updated

        # Add an end to the previous Lap
        if (len(laps) > 0):
            laps[-1].set_last_session_time(first_session_time)
            laps[-1].set_laptime(last_lap_laptime)

        # Create IRLap
        laps.append(IRLap(first_session_time))

    # Handle the first lap of the session (laptime)
    laps[0].invalidate()

    # Handle the last lap of the session (laptime and last session time)
    laps[-1].set_last_session_time(df["SessionTime"].iloc[-1])
    laps[-1].invalidate()
    
    df = setup_reader(sessionPath)
    return laps