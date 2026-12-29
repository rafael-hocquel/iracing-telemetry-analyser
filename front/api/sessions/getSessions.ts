const GET_SESSIONS_URL: string = "/api/sessions/all";

export const getSessions = async (): Promise<string[]> => {
  const res: Response = await fetch(GET_SESSIONS_URL);
  if (!res.ok) throw new Error(`GET ${GET_SESSIONS_URL} - ${res.status}`);

  return (await res.json()) as string[];
};
