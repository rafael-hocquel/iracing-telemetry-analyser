"use client";
import TimeTable from "@/app/components/analysis/timetable/TimeTable";
import { useSearchParams } from "next/navigation";
import React, { Suspense } from "react";

const Display = () => {
  const sessionName = useSearchParams().get("sessionName") || "";

  return <TimeTable sessionName={sessionName}></TimeTable>;
};

const page = () => {
  return (
    <Suspense>
      <Display />
    </Suspense>
  );
};

export default page;
