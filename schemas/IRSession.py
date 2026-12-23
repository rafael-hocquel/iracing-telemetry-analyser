from pathlib import Path
from pydantic import BaseModel
from .IRLap import IRLap
from .IRSessionInfos import IRSessionInfos

class IRSession(BaseModel):
    sessionPath: Path
    sessionInfos: IRSessionInfos
    laps: list[IRLap]

    def __init__(self, sessionPath: Path):
        self.sessionPath = sessionPath