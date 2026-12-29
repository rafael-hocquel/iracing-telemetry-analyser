"use client";
import TimeTable from "@/app/components/analysis/timetable/TimeTable";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

const Display = () => {
  const sessionName: string = useSearchParams().get("sessionName") || "";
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
