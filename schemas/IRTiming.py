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

    def toMinutes(self) -> float:
        return self.minutes + self.seconds/60 + (self.decimal/1000)/60
    
    def toSeconds(self) -> float:
        return self.minutes * 60 + self.seconds + self.decimal/1000

    def toDecimal(self) -> float:
        return self.minutes*60*1000 + self.seconds*1000 + self.decimal
