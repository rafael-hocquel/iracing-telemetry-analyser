"use client";
import TimeTable from "@/app/components/analysis/timetable/TimeTable";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

const Display = () => {
  const session_name: string = useSearchParams().get("sessionName") || "";
  return <TimeTable session_name={session_name}></TimeTable>;
};

const page = () => {
  return (
    <Suspense>
      <Display />
    </Suspense>
  );
};

export default page;
