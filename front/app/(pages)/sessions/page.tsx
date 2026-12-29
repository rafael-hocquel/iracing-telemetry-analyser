"use client";
import { getSessions } from "@/api/sessions/getSessions";
import SessionCard from "@/app/components/sessions/uniqueSession/SessionCard";
import PageContainer from "@/app/components/shared/PageContainer";
import PageTitle from "@/app/components/shared/PageTitle";
import { useEffect, useState } from "react";

const LOADING_MESSAGE: string = "Chargement...";
const ERROR_LOADING_SESSIONS_MESSAGE: string =
  "Erreur lors du chargement des sessions...";
const SESSIONS_EMPTY: string[] = [];

const page = () => {
  const [message, setMessage] = useState<string>(LOADING_MESSAGE);
  const [sessions, setSessions] = useState<string[]>([]);

  // Get sessions
  useEffect(() => {
    const loadSesssions = async () => {
      try {
        const data: string[] = await getSessions();
        setSessions(data);
        setMessage(data.length + " sessions chargées");
      } catch {
        setSessions([]);
        setMessage(ERROR_LOADING_SESSIONS_MESSAGE);
      }
    };

    loadSesssions();

    return () => {
      setMessage(LOADING_MESSAGE);
      setSessions(SESSIONS_EMPTY);
    };
  }, []);

  return (
    <PageContainer>
      <PageTitle>Sélectionner une session</PageTitle>
      <p>{message}</p>

      <div className="grid gap-5">
        {sessions.map((session, index) => {
          return <SessionCard session_name={session} key={index} />;
        })}
      </div>
    </PageContainer>
  );
};

export default page;
