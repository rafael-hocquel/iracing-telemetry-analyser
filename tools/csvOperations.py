import csv
from schemas.IRLap import IRLap
from pathlib import Path
import pandas as pd

ROOT: Path            = Path(__file__).resolve().parent.parent  # @/
SESSIONS_FOLDER: Path = ROOT / "sessions"                       # @/sessions

def setup_reader(sessionPath: Path) -> pd.DataFrame:
    csv_path: Path = sessionPath / (sessionPath.name + ".csv")
    df: pd.DataFrame = pd.read_csv(csv_path)
    print(df)
    return df.dropna()

def get_all_laps(sessionPath: Path) -> list[IRLap]:
    laps: list[IRLap] = list()

    df = setup_reader(sessionPath)
    return laps