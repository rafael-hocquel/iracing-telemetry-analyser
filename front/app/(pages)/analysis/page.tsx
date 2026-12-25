"use client";
import TimeTable from "@/app/components/analysis/timetable/TimeTable";
import { useSearchParams } from "next/navigation";
import React, { Suspense } from "react";

const page = () => {
  const sessionName = useSearchParams().get("sessionName") || "";

  return <TimeTable sessionName={sessionName}></TimeTable>;
};

export default page;
