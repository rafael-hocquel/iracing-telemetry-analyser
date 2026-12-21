# IMPORTS
import sys
import shutil
import subprocess
from pathlib import Path
from tools.foldersOperation import moveFolderOrFile

# PATHS
# PATHS
ROOT: Path          = Path(__file__).resolve().parent.parent  # @/
FRONT_FOLDER: Path  = ROOT  / "front"                         # @/front
NEXT_FOLDER: Path   = FRONT_FOLDER / ".next"                         # @/front/.next
OUT_FOLDER: Path    = FRONT_FOLDER / "out"                           # @front/out 
API_FOLDER: Path    = ROOT  / "api"                           # @api/
STATIC_FOLDER: Path = ROOT  / "api" / "static"                # @/api/static

# CHECK PROJECT INTEGRITY
def checkProjectIntegrity():
    if not FRONT_FOLDER.is_dir():
        sys.exit("Unable to find \"front/\" folder, check project tree for issues")

    # If there is no api/ folder
    if not API_FOLDER.is_dir():
        sys.exit("Unable to find \"api/\" folder, check project tree for issues")


# CLEAR CACHES AND BUILD NEXTJS STATIC EXPORT
def buildFront():
    npm = shutil.which("npm")

    if npm is None:
        sys.exit("\"npm\" not found")

    # Build Next.JS static export
    try:
        subprocess.run([npm, "run", "build"], cwd=FRONT_FOLDER, check=True)
    except subprocess.CalledProcessError:
        sys.exit("An error occurred while building the static export of the Next.JS frontend")


def setup_out_Folder():
    # If there is no out/ folder
    if not OUT_FOLDER.is_dir():
        sys.exit("Unable to find \"front/out\" folder, check project tree for issues")

    # api/static is generated on every launch: remove the previous build first,
    # otherwise moving out/ into an existing static/ fails (and stale files would stay)
    if STATIC_FOLDER.exists():
        shutil.rmtree(STATIC_FOLDER)

    # After this, front/out no longer exists: its content IS api/static
    moveFolderOrFile(OUT_FOLDER, STATIC_FOLDER)

    if not STATIC_FOLDER.is_dir():
        sys.exit("Error while setting up the frontend at api/static/")


def prepareFrontend():
    checkProjectIntegrity()
    buildFront()
    setup_out_Folder()

# Guard to prevent execution at import time
if __name__ == "__main__":
    prepareFrontend()
