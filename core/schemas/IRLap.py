from pydantic import BaseModel
from .IRTiming import IRTiming

class IRLap(BaseModel):
    laptime: IRTiming
    secNumber: int
    sectors: list[IRTiming]

    def __init__(self):
        self.secNumber = 0

    def getSecNumber(self):
        return self.secNumber