"use client";

import { Upload } from "lucide-react";
import { useDropzone } from "react-dropzone";
import PageTitle from "@/app/components/shared/PageTitle";
import FUinputZone from "@/app/components/fileUpload/FUinputZone";
import FUtextZone from "@/app/components/fileUpload/FUtextZone";
import RoundedLogo from "@/app/components/shared/RoundedLogo";
import PageContainer from "@/app/components/shared/PageContainer";

const page = () => {
  const { getRootProps, getInputProps, isDragAccept } = useDropzone({
    accept: { "text/csv": [".ibt"] },
    onDrop: (acceptedFiles) => {
      sendFileToAPI(acceptedFiles[0]);
    },
  });

  const sendFileToAPI = async (file: File) => {
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/uploadFile", { method: "POST", body: fd });
    console.log("Browser - sent");
  };

  return (
    <PageContainer>
      <PageTitle>Which stint should we analyse?</PageTitle>

      {/* Input Page */}
      <div
        {...getRootProps()}
        className={`my-5 px-24 border-dashed flex w-4/5 items-center bg-subtle-background cursor-pointer border-2 rounded-2xl h-full hover:border-accent transition-all duration-200 ${isDragAccept && "border-accent"}`}
      >
        {/* Drop Zone */}
        <div className="flex flex-col gap-10">
          <RoundedLogo
            bgColor="var(--color-subtle-accent)"
            fgColor="var(--color-accent-light)"
          >
            <Upload size={40} />
          </RoundedLogo>

          {/* Text Zone */}
          <FUtextZone />

          <FUinputZone getInputProps={getInputProps} />
        </div>
      </div>
    </PageContainer>
  );
};

export default page;
