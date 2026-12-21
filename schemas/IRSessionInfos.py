from datetime import datetime
from pydantic import BaseModel
from dataclasses import dataclass

@dataclass
class IRSessionInfos(BaseModel):
    carName: str
    trackName: str
    trackLength: float
    nbTurns: int
    timeOfDay: datetime
    trackTemp: float
    airTemp: float
    windForce: float
    windDirection: float
    humidity: float
    fixedSetup: bool
    sessionType: str
    sectors: list[float] 