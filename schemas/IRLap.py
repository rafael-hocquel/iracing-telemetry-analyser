from pydantic import BaseModel
from .IRTiming import IRTiming

class IRLap(BaseModel):
    laptime: IRTiming
    sectors: list[IRTiming]

    def __init__(self):
        self.secNumber = 0