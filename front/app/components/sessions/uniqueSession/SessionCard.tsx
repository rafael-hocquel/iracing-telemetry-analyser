import { SessionType } from "@/app/schemas/SessionType";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

const UNKNOWN_NAME = "Unknown";

type SessionCardProps = {
  sessionName: string;
};

const SessionCard = ({ sessionName }: SessionCardProps) => {
  const router = useRouter();

  const [sessionType, setSessionType] = useState<SessionType>(
    SessionType.UNKNOWN,
  );
  const [sessionDate, setSessionsDate] = useState<Date | null>(null);
  const [carName, setCarName] = useState<string>(UNKNOWN_NAME);
  const [trackName, setTrackName] = useState<string>(UNKNOWN_NAME);

  const getSessionInfos = async () => {
    const res = await fetch(`/api/sessions/${sessionName}/infos`);

    if (!res.ok) {
      setSessionType(SessionType.UNKNOWN);
      setSessionsDate(null);
      setCarName(UNKNOWN_NAME);
      setTrackName(UNKNOWN_NAME);
      return;
    }

    const data = await res.json();

    setSessionType(data.sessionType);
    setSessionsDate(new Date(data.sessionDate));
    setCarName(data.carName);
    setCarName(data.trackName);
  };

  useEffect(() => {
    const loadSessionInfo = async () => {
      await getSessionInfos();
    };
    loadSessionInfo();
    console.log(sessionType);
    console.log(sessionDate);
    console.log(carName);
    console.log(trackName);

    return () => {
      setSessionType(SessionType.UNKNOWN);
      setSessionsDate(null);
      setCarName(UNKNOWN_NAME);
      setTrackName(UNKNOWN_NAME);
    };
  }, []);

  return (
    <div
      onClick={() =>
        router.push(`/analysis?sessionName=${encodeURIComponent(sessionName)}`)
      }
      className="flex w-fit rounded-2xl flex-col border-2 border-accent-light transition-all duration-200 hover:border-accent cursor-pointer py-2 px-4"
    >
      <h3 className="font-bold">{sessionName}</h3>
      <p className="texe-secondary text-lg">
        {sessionDate?.toLocaleDateString()}
      </p>
      <p>{carName}</p>
      <p>{trackName}</p>
    </div>
  );
};

export default SessionCard;
