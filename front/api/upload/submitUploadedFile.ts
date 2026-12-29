const API_UPLOAD_PATH: string = "/api/uploadFile";

type FileUploadResponse = {
  file_upload_status: string;
  filename: string;
};

export const submitUploadedFile = async (
  file: File,
): Promise<FileUploadResponse> => {
  const fd = new FormData();
  fd.append("uploaded_file", file);
  const res: Response = await fetch(API_UPLOAD_PATH, {
    method: "POST",
    body: fd,
  });

  if (!res.ok) throw new Error(`POST ${API_UPLOAD_PATH} - ${res.status}`);

  return (await res.json()) as FileUploadResponse;
};
