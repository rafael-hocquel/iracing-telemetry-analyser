from pydantic import BaseModel

class IRTiming(BaseModel):
    is_invalid: bool
    minutes: int
    seconds: int
    decimal: int

    def __init__(self, laptime_in_seconds: float, is_invalid: bool = False):
        if laptime_in_seconds < 0:
            laptime_in_seconds = 0
            
        super().__init__(
            minutes=int(laptime_in_seconds//60),
            seconds=int(laptime_in_seconds%60),
            decimal=round((laptime_in_seconds%1)*1000),
            is_invalid=is_invalid
        )

    def invalidate(self):
        self.is_invalid = True
        self.minutes = 0
        self.seconds = 0
        self.decimal = 0

    def toMinutes(self) -> float:
        return self.minutes + self.seconds/60 + (self.decimal/1000)/60
    
    def toSeconds(self) -> float:
        return self.minutes * 60 + self.seconds + self.decimal/1000

    def toDecimal(self) -> float:
        return self.minutes*60*1000 + self.seconds*1000 + self.decimal




class IRLap(BaseModel):
    laptime: IRTiming | None
    first_session_time: float
    last_session_time: float | None # The first session time of the next lap

    def __init__(self, first_session_time: float, last_session_time: float | None = None, laptime: IRTiming | None = None):
        super().__init__(laptime=laptime, first_session_time=first_session_time, last_session_time=last_session_time)

    def __eq__(self, other):
        if not isinstance(other, IRLap):
            return NotImplemented

        if self.laptime is None or other.laptime is None:
            return False

        return self.laptime.toSeconds() == other.laptime.toSeconds()

    def __nq__(self, other):
        if not isinstance(other, IRLap):
            return NotImplemented

        if self.laptime is None or other.laptime is None:
            return False

        return self.laptime.toSeconds() != other.laptime.toSeconds()

    def __lt__(self, other):
        if not isinstance(other, IRLap):
            return NotImplemented

        if self.laptime is None or other.laptime is None:
            return False

        return self.laptime.toSeconds() < other.laptime.toSeconds()

    def __le__(self, other):
        if not isinstance(other, IRLap):
            return NotImplemented

        if self.laptime is None or other.laptime is None:
            return False

        return self.laptime.toSeconds() <= other.laptime.toSeconds()

    def __gt__(self, other):
        if not isinstance(other, IRLap):
            return NotImplemented

        if self.laptime is None or other.laptime is None:
            return False

        return self.laptime.toSeconds() > other.laptime.toSeconds()

    def __ge__(self, other):
        if not isinstance(other, IRLap):
            return NotImplemented

        if self.laptime is None or other.laptime is None:
            return False

        return self.laptime.toSeconds() >= other.laptime.toSeconds()

    
    def set_last_session_time(self, last_session_time: float):
        self.last_session_time = last_session_time

    def set_laptime(self, laptime: float):
        self.laptime = IRTiming(laptime)

    def invalidate(self):
        if self.laptime is not None:
            self.laptime.invalidate()
        else:
            self.laptime = IRTiming(0, True)

    def get_laptime(self) -> IRTiming:
        if self.last_session_time is None or self.laptime is None:
            return IRTiming(0, True)

        return self.laptime
