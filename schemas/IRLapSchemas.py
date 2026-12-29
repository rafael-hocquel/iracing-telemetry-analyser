from pydantic import BaseModel

class IRTiming(BaseModel):
    minutes: int
    seconds: int
    decimal: int

    def __init__(self, laptime_in_seconds: float):
        if laptime_in_seconds < 0:
            laptime_in_seconds = 0

        total_ms = round(laptime_in_seconds*1000)
        minutes, remainder_ms = divmod(total_ms, 60000)
        seconds, ms = divmod(remainder_ms, 1000)
            
        super().__init__(
            minutes=minutes,
            seconds=seconds,
            decimal=ms,
        )

    def invalidate(self):
        self.minutes = 0
        self.seconds = 0
        self.decimal = 0

    def toMinutes(self) -> float:
        return self.minutes + self.seconds/60 + (self.decimal/1000)/60
    
    def toSeconds(self) -> float:
        return self.minutes * 60 + self.seconds + self.decimal/1000

    def toDecimal(self) -> float:
        return self.minutes*60*1000 + self.seconds*1000 + self.decimal

    def __eq__(self, other):
        if not isinstance(other, IRTiming):
            return NotImplemented

        return self.toSeconds() == other.toSeconds()

    def __nq__(self, other):
        if not isinstance(other, IRTiming):
            return NotImplemented
        
        return self.toSeconds() != other.toSeconds()

    def __lt__(self, other):
        if not isinstance(other, IRTiming):
            return NotImplemented

        return self.toSeconds() < other.toSeconds()

    def __le__(self, other):
        if not isinstance(other, IRTiming):
            return NotImplemented

        return self.toSeconds() <= other.toSeconds()

    def __gt__(self, other):
        if not isinstance(other, IRTiming):
            return NotImplemented

        return self.toSeconds() > other.toSeconds()

    def __ge__(self, other):
        if not isinstance(other, IRTiming):
            return NotImplemented

        return self.toSeconds() >= other.toSeconds()


class IRSector(BaseModel):
    laptime: IRTiming | None
    first_sector_time: float
    last_sector_time: float | None # The first session time of the next sector

    def __init__(self, first_sector_time: float, last_sector_time: float | None = None, laptime: IRTiming | None = None):
        super().__init__(laptime=laptime, first_sector_time=first_sector_time, last_sector_time=last_sector_time)
    
    def set_last_sector_time(self, last_sector_time: float):
        self.last_sector_time = last_sector_time
        self.laptime = IRTiming(self.last_sector_time - self.first_sector_time)

    def get_laptime(self) -> IRTiming:
        if self.last_sector_time is None or self.laptime is None:
            return IRTiming(0)

        return self.laptime

class IRLap(BaseModel):
    lap_number: int
    is_invalid: bool
    laptime: IRTiming | None
    sectors: list[IRSector]
    first_session_time: float
    last_session_time: float | None # The first session time of the next lap

    def __init__(self, lap_number: int, first_session_time: float, last_session_time: float | None = None, laptime: IRTiming | None = None, is_invalid: bool = False):
        super().__init__(sectors=list(), lap_number=lap_number, laptime=laptime, first_session_time=first_session_time, last_session_time=last_session_time, is_invalid=is_invalid)

    
    def set_last_session_time(self, last_session_time: float):
        self.last_session_time = last_session_time

    def set_laptime(self, laptime: float):
        self.laptime = IRTiming(laptime)

    def invalidate(self):
        self.is_invalid = True

        if self.laptime is not None:
            self.laptime.invalidate()
        else:
            self.laptime = IRTiming(0)

    def get_laptime(self) -> IRTiming:
        if self.last_session_time is None or self.laptime is None:
            return IRTiming(0)

        return self.laptime

    def get_sectors(self) -> list[IRSector]:
        return self.sectors
