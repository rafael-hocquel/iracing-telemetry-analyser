# IMPORTS
import shutil
from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.responses import HTMLResponse
from fastapi import FastAPI, UploadFile
from fastapi import HTTPException
from pathlib import Path
from tools.irfileManager import convert_IBT_to_CSV, create_session, delete_leftovers
from typing import Literal
from time import sleep
from tools.ibtHealineReader import write_session_json, load_session_json
from schemas.IRLapSchemas import IRLap, IRTiming
from schemas.IRSessionSchemas import IRSessionInfos, IRSession
from datetime import datetime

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
    session_path: Path = create_session(saved_file_path.name)
    write_session_json(saved_file_path, session_path)
    delete_leftovers(saved_file_path.name)
    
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
def get_session_infos(session_name: str) -> dict[str, str | datetime | int]:
    session_path: Path | None = None
    for session in SESSIONS_FOLDER.iterdir():
        if session.is_dir() and session.name == session_name:
            session_path = SESSIONS_FOLDER / session_name

    if session_path is None:
        raise HTTPException(
            status_code=404,
            detail={
                "code": "Not Found",
                "message": f"The session \"{session_name}\" was not found in the saved sessions"
            }
        )


    sessionInfos: IRSessionInfos = load_session_json(session_path / "infos.json")

    return {
        "sessionType": sessionInfos.sessionType,
        "sessionDate": sessionInfos.timeOfDay.isoformat(),
        "carName": sessionInfos.carName,
        "trackName": sessionInfos.trackName,
        "numberOfSectors": len(sessionInfos.sectors)
    }

@app.get("/api/sessions/{session_name}/laps", status_code=200)
def get_sessions_laps(session_name: str) -> list[IRLap]:
    session: IRSession = IRSession(session_name)
    return session.laps

@app.get("/api/sessions/{session_name}/lap/fastest", status_code=200)
def get_fastest_lap(session_name: str) -> IRTiming | None:
    session: IRSession = IRSession(session_name)
    print(session.laps)
    return session.get_fastest_lap()

@app.get("/api/sessions/{session_name}/lap/{lap_number}", status_code=200)
def get_lap(session_name: str, lap_number: int) -> IRLap | None:
    session: IRSession = IRSession(session_name)

    return session.get_lap(lap_number)


# Keep at the end of the files, otherwises api routes are overrided by the "/" one
if (STATIC_FOLDER / "index.html").is_file():
    app.mount("/", StaticFiles(directory="static", html=True)) # treats a folder request as folder/index.html request
else:
    @app.get("/", response_class=HTMLResponse)
    def frontNotBuilt() -> str:
        return "<h1>Unable to get the front-end, run frontend-manager.py and try again</h1>"