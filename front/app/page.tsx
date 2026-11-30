"use client";

import { Upload } from "lucide-react";
import { useDropzone } from "react-dropzone";

export default function Home() {
  const { getRootProps, getInputProps, isFocused, isDragAccept, isDragReject } =
    useDropzone({
      accept: { "text/csv": [".csv"] },
      onDrop: (acceptedFiles) => {
        console.log(acceptedFiles);
      },
    });

  return (
    <div className="w-full flex flex-col h-screen p-10">
      {/* Title */}
      <h1 className="font-extrabold text-3xl">
        Which stint should we analyse?
      </h1>

      {/* Input Page */}
      <div
        {...getRootProps()}
        className={`my-5 px-24 border-dashed flex flex-1 items-center bg-subtle-background cursor-pointer border-2 rounded-2xl h-full hover:border-accent transition-all duration-200 ${isFocused && "border-yellow-500"} ${isDragAccept && "border-green-500"} ${isDragAccept && "border-red-500"}`}
      >
        {/* Drop Zone */}
        <div className="flex flex-col gap-10">
          {/* Logo */}
          <div className="p-6 rounded-full flex flex-col justify-center items-center bg-subtle-accent text-accent-light size-fit">
            <Upload size={40} />
          </div>

          {/* Text Zone */}
          <div className="flex flex-col gap-4">
            <h2 className="font-extrabold text-5xl">Drop a stint CSV file</h2>
            <p className="text-secondary text-lg tracking-tight">
              The file can contain several stints.
              <br /> You will then choose the stint, the lap to analyse and the
              reference lap.
            </p>
          </div>

          {/* Input Zone */}
          <div className="flex items-center gap-4">
            <label
              htmlFor="fileInput"
              className="flex justify-center rounded-2xl items-center bg-accent py-3 px-6 font-extrabold cursor-pointer"
            >
              Choose a file
            </label>
            <input
              type="file"
              id="fileInput"
              className="hidden"
              accept=".csv"
              {...getInputProps()}
            />
            <p>or drag it here · .csv format</p>
          </div>
        </div>
      </div>
    </div>
  );
}
