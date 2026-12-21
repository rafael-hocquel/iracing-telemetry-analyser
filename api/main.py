# IMPORTS
import shutil
from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.responses import HTMLResponse
from pathlib import Path
from fastapi import FastAPI, UploadFile
from tools.irfileManager import convertIBT2CSV
from fastapi import HTTPException

STATIC_FOLDER = Path(__file__).resolve().parent / "static"  # @/api/static
SESSIONS_FOLDER = Path(__file__).resolve().parent.parent / "sessions"  # @/sessions


app = FastAPI()

# API Health
@app.get("/api/health")
def health_check():
    return {"status": "healthy", "checks": {"fastAPI": "running"}}



# Upload race-data file
@app.post("/uploadFile", status_code=201)
async def create_upload_file(uploaded_file: UploadFile):
    uploaded_file_name = uploaded_file.filename.split(".")[0] if isinstance(uploaded_file.filename, str) else ""
    uploaded_file_extension = uploaded_file.filename.split(".")[1] if isinstance(uploaded_file.filename, str) else ""

    if uploaded_file_extension != "ibt":
        raise HTTPException(
            status_code=422,
            detail={
                "code": "not_ibt",
                "message": "Only .ibt files are accepted"
            }
        )

    
    saved_file_path = SESSIONS_FOLDER / uploaded_file.filename if isinstance(uploaded_file.filename, str) else ""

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


    convertIBT2CSV(saved_file_path)
    
    return {
        "file_upload_status": "success",
        "filename": uploaded_file.filename
        }
    
    

# Keep at the end of the files, otherwises api routes are overrided by the "/" one
if (STATIC_FOLDER / "index.html").is_file():
    app.mount("/", StaticFiles(directory="static", html=True)) # treats a folder request as folder/index.html request
else:
    @app.get("/", response_class=HTMLResponse)
    def frontNotBuilt():
        return "<h1>Unable to get the front-end, run frontend-manager.py and try again</h1>"