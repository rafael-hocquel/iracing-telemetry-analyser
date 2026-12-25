from pydantic import BaseModel
from .IRTiming import IRTiming

class IRLap(BaseModel):
    laptime: IRTiming | None
    first_session_time: float
    last_session_time: float | None # The first session time of the next lap

    def __init__(self, first_session_time: float, last_session_time: float | None = None, laptime: IRTiming | None = None, ):
        super().__init__(laptime=laptime, first_session_time=first_session_time, last_session_time=last_session_time)
    
    def set_last_session_time(self, last_session_time: float):
        self.last_session_time = last_session_time

    def set_laptime(self, laptime: float):
        self.laptime = IRTiming(laptime)

    def get_laptime(self) -> IRTiming:
        if self.last_session_time is None or self.laptime is None:
            return IRTiming(0, True)

        return self.laptime
