from datetime import datetime
from pydantic import BaseModel
from dataclasses import dataclass

@dataclass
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