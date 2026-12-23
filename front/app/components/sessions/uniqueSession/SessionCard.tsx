import React, { useEffect, useState } from "react";

const UNKNOWN_CAR_NAME = "Unknown";

type SessionCardProps = {
  sessionName: string;
};

const SessionCard = ({ sessionName }: SessionCardProps) => {
  const [sessionDate, setSessionsDate] = useState<Date | null>(null);
  const [carName, setCarName] = useState<string>(UNKNOWN_CAR_NAME);

  const getSessionInfos = async () => {
    const res = await fetch(`/api/sessions/${sessionName}/infos`);

    if (!res.ok) {
      setSessionsDate(null);
      setCarName(UNKNOWN_CAR_NAME);
      return;
    }

    const data = await res.json();

    setSessionsDate(data.sessionDate);
    setCarName(data.carName);
  };

  useEffect(() => {
    const loadSessionInfo = async () => {
      await getSessionInfos();
    };
    loadSessionInfo();

    return () => {
      setSessionsDate(null);
      setCarName(UNKNOWN_CAR_NAME);
    };
  }, []);

  return <div></div>;
};

export default SessionCard;
