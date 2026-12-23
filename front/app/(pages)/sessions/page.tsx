"use client";
import SessionCard from "@/app/components/sessions/uniqueSession/SessionCard";
import PageContainer from "@/app/components/shared/PageContainer";
import React, { useEffect, useState } from "react";

const LOADING_MESSAGE: string = "Chargement...";
const SESSIONS_EMPTY: string[] = [];

const page = () => {
  const [message, setMessage] = useState<string>(LOADING_MESSAGE);
  const [sessions, setSessions] = useState<string[]>([]);

  const getSessions = async () => {
    const res = await fetch("/api/sessions/all");

    if (!res.ok) {
      setMessage("Erreur lors du chargement des sessions...");
      return;
    }

    const data = await res.json();

    setMessage(data.length + " sessions chargée(s)");
    setSessions(data);
  };

  useEffect(() => {
    const loadSesssions = async () => {
      await getSessions();
    };

    loadSesssions();

    return () => {
      setMessage(LOADING_MESSAGE);
      setSessions(SESSIONS_EMPTY);
    };
  }, []);

  return (
    <PageContainer>
      <p>{message}</p>
      {sessions.map((session, index) => {
        return <SessionCard sessionName={session} key={index} />;
      })}
    </PageContainer>
  );
};

export default page;
