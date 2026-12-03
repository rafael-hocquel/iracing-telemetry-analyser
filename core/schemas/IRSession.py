from pathlib import Path
from pydantic import BaseModel
from .IRLap import IRLap

class IRSession(BaseModel):
    csvPath: Path
    laps: list[IRLap]

    def __init__(self, csvPath: Path):
        self.csvPath = csvPath