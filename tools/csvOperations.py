from pathlib import Path
import pandas as pd

def setup_reader(sessionPath: Path) -> pd.DataFrame:
    csv_path: Path = sessionPath / (sessionPath.name + ".csv")
    df: pd.DataFrame = pd.read_csv(csv_path)
    return df.dropna()