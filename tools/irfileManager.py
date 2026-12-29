# IMPORTS
import os
import sys
import shutil
import subprocess
from pathlib import Path
from tools.foldersOperation import moveFolderOrFile

# PATHS
ROOT: Path              = Path(__file__).resolve().parent.parent  # @/
FRONT: Path             = ROOT  / "front"                         # @/front
API_FOLDER: Path        = ROOT  / "api"                           # @/api
CSV_OUTPUT_FOLDER: Path = ROOT / "tools" / "ibtConversion"        # @/tools/ibtConve
SESSIONS_FOLDER: Path       = ROOT / "sessions"                   # @/sessions


def checkProjectIntegrity():
    if not FRONT.is_dir():
        sys.exit("Unable to find \"front/\" folder, check project tree for issues")

    if not API_FOLDER.is_dir():
        sys.exit("Unable to find \"api/\" folder, check project tree for issues")

    if not SESSIONS_FOLDER.is_dir():
        sys.exit("Unable to find \"sessions/\" folder, check project tree for issues")


def convert_IBT_to_CSV(filename: str):
    checkProjectIntegrity()

    IBT_path: Path = SESSIONS_FOLDER / filename

    NPM = shutil.which("npm")

    if NPM is None:
        sys.exit("Could not find \"npm\", please install it and try again")

    if not IBT_path.is_file():
        sys.exit(f"Unable to find the \"{IBT_path}\" ibt file")


    try:
        subprocess.run([NPM, "run", "csv", IBT_path], cwd=CSV_OUTPUT_FOLDER, check=True)
    except subprocess.CalledProcessError:
        raise RuntimeError("An error occured while running the .ibt to .csv script. Try again later.")


def create_session(filename: str) -> Path:
    expected_session_path: Path = SESSIONS_FOLDER / filename.split(".")[0]

    # If there is already a csv with the exact same name
    padding: str = " duplicated"
    while expected_session_path.is_dir():
        padding += " duplicated"
        expected_session_path: Path = SESSIONS_FOLDER / (filename.split(".")[0] + padding)

    moveFolderOrFile(CSV_OUTPUT_FOLDER / "output.csv", expected_session_path / (filename.split(".")[0] + ".csv"))
    return expected_session_path

def delete_leftovers(filename: str):
    # Delete the ibt file
    try:
        os.remove(SESSIONS_FOLDER / filename)
    except:
        sys.exit("An error occured while trying to delete the .ibt file after conversion.")