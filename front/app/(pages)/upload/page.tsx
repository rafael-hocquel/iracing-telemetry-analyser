"use client";

import { Upload } from "lucide-react";
import { useDropzone } from "react-dropzone";
import PageTitle from "@/app/components/shared/PageTitle";
import FUinputZone from "@/app/components/fileUpload/FUinputZone";
import FUtextZone from "@/app/components/fileUpload/FUtextZone";
import RoundedLogo from "@/app/components/shared/RoundedLogo";
import PageContainer from "@/app/components/shared/PageContainer";
import { submitUploadedFile } from "@/api/upload/submitUploadedFile";

const page = () => {
  const { getRootProps, getInputProps, isDragAccept } = useDropzone({
    accept: { "text/csv": [".ibt"] },
    onDrop: (acceptedFiles) => {
      submitUploadedFile(acceptedFiles[0]);
    },
  });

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
            bg_color="var(--color-subtle-accent)"
            fg_color="var(--color-accent-light)"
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
