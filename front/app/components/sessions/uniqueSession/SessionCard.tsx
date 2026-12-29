import { getSessionInfos } from "@/api/sessions/getSessionsInfos";
import { IRSessionInfos } from "@/app/schemas/IRSessionSchemas";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type SessionCardProps = {
  session_name: string;
};

const SessionCard = ({ session_name }: SessionCardProps) => {
  const router = useRouter();
  const [sessionInfos, setSessionInfos] = useState<IRSessionInfos | null>(null);

  useEffect(() => {
    const loadSessionInfo = async () => {
      try {
        setSessionInfos(await getSessionInfos(session_name));
      } catch {
        setSessionInfos(null);
      }
    };
    loadSessionInfo();

    return () => {
      setSessionInfos(null);
    };
  }, []);

  return (
    <div
      onClick={() =>
        router.push(`/analysis?sessionName=${encodeURIComponent(session_name)}`)
      }
      className="flex w-fit rounded-2xl flex-col border-2 border-accent-light transition-all duration-200 hover:border-accent cursor-pointer py-2 px-4"
    >
      <h3 className="font-bold">{session_name}</h3>
      <p className="texe-secondary text-lg">
        {sessionInfos && new Date(sessionInfos.timeOfDay).toLocaleDateString()}
      </p>
      <p>{sessionInfos && sessionInfos.carName}</p>
      <p>{sessionInfos && sessionInfos.trackName}</p>
    </div>
  );
};

export default SessionCard;
