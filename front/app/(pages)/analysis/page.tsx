"use client";
import TimeTable from "@/app/components/analysis/timetable/TimeTable";
import { useSearchParams } from "next/navigation";
import React, { Suspense } from "react";

const SessionOverview = () => {
  const sessionName = useSearchParams().get("sessionName") || "";

  return <TimeTable></TimeTable>;
};

const page = () => {
  return (
    <Suspense>
      <SessionOverview />
    </Suspense>
  );
};

export default page;
