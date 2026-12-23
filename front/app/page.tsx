"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import PageContainer from "./components/shared/PageContainer";

export default function Home() {
  const router = useRouter();

  return (
    <PageContainer>
      <button onClick={() => router.push("upload")}>Upload</button>
      <button onClick={() => router.push("sessions")}>Select</button>
    </PageContainer>
  );
}
