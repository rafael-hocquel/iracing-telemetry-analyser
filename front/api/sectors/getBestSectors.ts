import { IRTiming } from "@/app/schemas/IRLapSchemas";

const API_PATH = (session_name: string): string => {
  return `/api/sessions/${session_name}/sectors/best`;
};

export const getBestSectors = async (
  session_name: string,
): Promise<IRTiming[]> => {
  const res = await fetch(API_PATH(session_name));

  if (!res.ok) throw new Error(`GET ${API_PATH(session_name)} - ${res.status}`);

  return (await res.json()) as IRTiming[];
};
