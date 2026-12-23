# IMPORTS
import shutil
from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.responses import HTMLResponse
from fastapi import FastAPI, UploadFile
from fastapi import HTTPException
from pathlib import Path
from tools.irfileManager import convert_IBT_to_CSV, create_session
from typing import Literal
from time import sleep
from tools.csvOperations import setupReader

STATIC_FOLDER: Path = Path(__file__).resolve().parent / "static"  # @/api/static
SESSIONS_FOLDER: Path = Path(__file__).resolve().parent.parent / "sessions"  # @/sessions


app: FastAPI = FastAPI()

# API Health
@app.get("/api/health")
def health_check() -> dict[str, str | dict[str, str]]:
    return {"status": "healthy", "checks": {"fastAPI": "running"}}



# Upload race-data file
@app.post("/api/uploadFile", status_code=201)
async def create_upload_file(uploaded_file: UploadFile) -> dict[str, str]:
    uploaded_file_name: str = uploaded_file.filename.split(".")[0] if isinstance(uploaded_file.filename, str) else ""
    uploaded_file_extension: str = uploaded_file.filename.split(".")[1] if isinstance(uploaded_file.filename, str) else ""
    if uploaded_file_extension != "ibt":
        raise HTTPException(
            status_code=422,
            detail={
                "code": "not_ibt",
                "message": "Only .ibt files are accepted"
            }
        )

    
    saved_file_path: Path | Literal[""]  = SESSIONS_FOLDER / uploaded_file.filename if isinstance(uploaded_file.filename, str) else ""

    
    if saved_file_path == "":
        raise HTTPException(
            status_code=422,
            detail={
                "code": "invalid_saved_file_path",
                "message": "main.py: The destination path of the uploaded file is invalid."
            }
        )


    with saved_file_path.open("wb") as saved_file:
        shutil.copyfileobj(uploaded_file.file, saved_file)


    convert_IBT_to_CSV(saved_file_path.name)
    create_session(saved_file_path.name)
    
    return {
        "file_upload_status": "success",
        "filename": uploaded_file.filename if isinstance(uploaded_file.filename, str) else ""
        }


# Get sessions
@app.get("/api/sessions/all", status_code=200)
def get_sessions() -> list[str]:
    sessions: list[str] = list()
    for session in SESSIONS_FOLDER.iterdir():
        if session.is_dir():
            sessions.append(session.name)

    return sessions

@app.get("/api/sessions/{session_name}/infos", status_code=200)
def get_session_infos(session_name: str) -> dict[str, str]:
    return dict()
    

# Keep at the end of the files, otherwises api routes are overrided by the "/" one
if (STATIC_FOLDER / "index.html").is_file():
    app.mount("/", StaticFiles(directory="static", html=True)) # treats a folder request as folder/index.html request
else:
    @app.get("/", response_class=HTMLResponse)
    def frontNotBuilt() -> str:
        return "<h1>Unable to get the front-end, run frontend-manager.py and try again</h1>"