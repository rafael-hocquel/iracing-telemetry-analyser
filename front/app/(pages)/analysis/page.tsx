"use client";
import LapSelector from "@/app/components/analysis/lap-selector/LapSelector";
import TimeTable from "@/app/components/analysis/timetable/TimeTable";
import PageContainer from "@/app/components/shared/PageContainer";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

const Display = () => {
  const session_name: string = useSearchParams().get("sessionName") || "";
  return (
    <PageContainer gap={80}>
      <LapSelector session_name={session_name} />
      <TimeTable session_name={session_name}></TimeTable>
    </PageContainer>
  );
};

const page = () => {
  return (
    <Suspense>
      <Display />
    </Suspense>
  );
};

export default page;
