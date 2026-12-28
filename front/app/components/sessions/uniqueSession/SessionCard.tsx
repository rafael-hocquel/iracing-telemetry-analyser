import { IRSessionInfos } from "@/app/schemas/IRSessionSchemas";
import { SessionType } from "@/app/schemas/SessionType";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

type SessionCardProps = {
  sessionName: string;
};

const SessionCard = ({ sessionName }: SessionCardProps) => {
  const router = useRouter();
  const [sessionInfos, setSessionInfos] = useState<IRSessionInfos | null>(null);

  const getSessionInfos = async () => {
    const res = await fetch(`/api/sessions/${sessionName}/infos`);

    if (!res.ok) {
      setSessionInfos(null);
      return;
    }

    const data = (await res.json()) as IRSessionInfos;
    setSessionInfos(data);
  };

  useEffect(() => {
    const loadSessionInfo = async () => {
      await getSessionInfos();
    };
    loadSessionInfo();

    return () => {
      setSessionInfos(null);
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
        {sessionInfos && new Date(sessionInfos.timeOfDay).toLocaleDateString()}
      </p>
      <p>{sessionInfos && sessionInfos.carName}</p>
      <p>{sessionInfos && sessionInfos.trackName}</p>
    </div>
  );
};

export default SessionCard;
