from pathlib import Path
from pydantic import BaseModel
from .IRLapSchemas import IRLap
from datetime import datetime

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

    def __init__(self, sessionPath: Path):
        self.sessionPath = sessionPath
