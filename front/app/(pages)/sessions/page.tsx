"use client";
import SessionCard from "@/app/components/sessions/uniqueSession/SessionCard";
import PageContainer from "@/app/components/shared/PageContainer";
import PageTitle from "@/app/components/shared/PageTitle";
import React, { useEffect, useState } from "react";

const LOADING_MESSAGE: string = "Chargement...";
const SESSIONS_EMPTY: string[] = [];

const page = () => {
  const [message, setMessage] = useState<string>(LOADING_MESSAGE);
  const [sessions, setSessions] = useState<string[]>([]);

  const getSessions = async () => {
    const res = await fetch("/api/sessions/all");
    const res2 = await fetch(
      "/api/sessions/ferrari296gt3_nurburgring%20combinedshortb%202026-11-29%2013-23-11%20(1)/laps",
    );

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
      <PageTitle>Sélectionner une session</PageTitle>
      <p>{message}</p>

      <div className="grid gap-5">
        {sessions.map((session, index) => {
          return <SessionCard sessionName={session} key={index} />;
        })}
      </div>
    </PageContainer>
  );
};

export default page;
