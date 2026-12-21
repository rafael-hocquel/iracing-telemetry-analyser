from pathlib import Path
from pydantic import BaseModel
from .IRLap import IRLap
from .IRSessionInfos import IRSessionInfos

class IRSession(BaseModel):
    csvPath: Path
    sessionInfos: IRSessionInfos
    laps: list[IRLap]

    def __init__(self, csvPath: Path):
        self.csvPath = csvPath