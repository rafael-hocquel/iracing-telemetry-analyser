import { IRSessionInfos } from "@/app/schemas/IRSessionSchemas";

const API_PATH = (session_name: string): string => {
  return `/api/sessions/${session_name}/infos`;
};

export const getSessionInfos = async (
  session_name: string,
): Promise<IRSessionInfos> => {
  const res = await fetch(API_PATH(session_name));

  if (!res.ok) throw new Error(`GET ${API_PATH(session_name)} - ${res.status}`);

  return (await res.json()) as IRSessionInfos;
};
