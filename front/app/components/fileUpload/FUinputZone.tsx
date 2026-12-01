import { DropzoneInputProps } from "react-dropzone";

type FUinputZone = {
  getInputProps: (props?: DropzoneInputProps) => DropzoneInputProps;
};

const FUinputZone = ({ getInputProps }: FUinputZone) => {
  return (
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
        accept=".ibt"
        {...getInputProps()}
      />
      <p>or drag it here · .csv format</p>
    </div>
  );
};

export default FUinputZone;
