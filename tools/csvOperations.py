import csv
from pathlib import Path
import pandas as pd

ROOT: Path            = Path(__file__).resolve().parent.parent  # @/
SESSIONS_FOLDER: Path = ROOT / "sessions"                       # @/sessions

def setupReader(sessionPath: Path) -> pd.DataFrame:
    csv_path: Path = sessionPath / (sessionPath.name + ".csv")
    df: pd.DataFrame = pd.read_csv(csv_path)
    print(df)
    return df.dropna()