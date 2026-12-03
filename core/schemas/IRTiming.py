from pydantic import BaseModel

class IRTiming(BaseModel):
    minutes: int
    seconds: int
    decimal: int

    def __init__(self, laptime):
        self.minutes = int(laptime//60)
        self.seconds = int(laptime%60)
        self.decimal = round((laptime%1)*1000)

    def __str__(self):
        return str(self.minutes, "minutes,", self.seconds, "seconds and", self.decimal, "milliseconds")

    def toSeconds(self):
        return self.minutes * 60 + self.seconds + self.decimal/1000

    def toMinutes(self):
        return self.minutes + self.seconds/60 + (self.decimal/1000)/60