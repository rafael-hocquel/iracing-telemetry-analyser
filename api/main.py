# IMPORTS
import shutil
from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.responses import HTMLResponse
from pathlib import Path
from fastapi import FastAPI, File, UploadFile
from scripts.irfileManager import convertIBT2CSV
from fastapi import HTTPException

STATICFOLDER = Path(__file__).resolve().parent / "static" / "index.html"
IBTPATH = Path(__file__).resolve().parent.parent / "data" / "ibt"
app = FastAPI()

# API Health
@app.get("/api/health")
def health_check():
    return {"status": "healthy", "checks": {"fastAPI": "running"}}

# Upload race-data file
@app.post("/uploadFile", status_code=201)
async def create_upload_file(file: UploadFile):
    # Check file extension
    if file.filename.split(".")[1] != "ibt":
        raise HTTPException(
            status_code=422,
            detail={
                "code": "not_ibt",
                "message": "Only .ibt files are accepted"
            }
        )
    
    destination = IBTPATH / file.filename

    # Save file content into /data/ibt/[filename]
    with destination.open("wb") as out:
        shutil.copyfileobj(file.file, out)

    # Convert ibt to csv
    convertIBT2CSV(destination)
    
    return {"filename": file.filename}
    
    

# Keep at the end of the files, otherwises api routes are served as static front files
if STATICFOLDER.is_file():
    app.mount("/", StaticFiles(directory="static", html=True))
else:
    @app.get("/", response_class=HTMLResponse)
    def frontNotBuilt():
        return "<h1>Unable to get the front-end, run frontend-manager.py and try again</h1>"


def main():
    print("--- iracing-telemetry-analyser ---")

if __name__ == "__main__":
    main()
