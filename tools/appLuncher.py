# IMPORTS
import os
import socket
import webbrowser
from pathlib import Path
import sys
import shutil
import subprocess
from time import sleep
from tools.frontendManager import prepareFrontend

# PATHS
ROOT: Path       = Path(__file__).resolve().parent.parent  # @/
API_FOLDER: Path = ROOT / "api"                            # @/api
MIN_PORT: int    = 8000
port: int

prepareFrontend()


# Returns the url of the app (adrOnly omits the protocol and port)
def getURL(adrOnly: bool = False) -> str:
    return "127.0.0.1" if adrOnly else "http://127.0.0.1:" + str(port)


# FIND OPEN PORT
def isPortFree(port: int):
    s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    s.settimeout(0.5)
    result = s.connect_ex(("127.0.0.1", port))
    return result != 0


# Scans ports from {min_port} to 8999 and returns the port true iff found, false otherwise
def findOpenPort(min_port: int) -> dict[str, bool | int]:
    global port
    port = MIN_PORT

    while not isPortFree(port) and port < 9000:
        port+=1

    return {"found": isPortFree(port), "port": port}


def runFastAPI(port: int):
    global fastAPIProcess

    uv = shutil.which("uv")
    if uv is None:
        sys.exit("\"uv\" not found")

    # Start fastAPI process
    # PYTHONPATH -> project root so api/main.py can import tools.* (process runs from api/)
    env = os.environ | {"PYTHONPATH": str(ROOT)}
    return subprocess.Popen([uv, "run", "fastapi", "run", "--host", getURL(True), "--port", str(port)], cwd=API_FOLDER, env=env)



def openApp():
    webbrowser.open(getURL())


if __name__ == "__main__":
    MAX_TRIES = 10

    # Returns an error if no available port is found
    port_search_result: dict[str, bool | int] = findOpenPort(MIN_PORT)
    if not port_search_result["found"]:
        sys.exit("Unable to find an unoccupied port, try restarting your machine or increasing port-range")

    # Starts the fastAPI process
    fastAPIProcess = runFastAPI(port_search_result["port"])

    # Waits for fastAPI to be ready then launches the app in the default browser
    current_try = 1
    while isPortFree(port_search_result["port"]) and current_try <= MAX_TRIES:
        print(f"Waiting for app to launch, retrying in a second...    ({current_try}/{MAX_TRIES})")
        current_try+=1
        sleep(1)    

    if current_try <= MAX_TRIES:
        openApp()
    else:
        fastAPIProcess.terminate()
        print("Process terminated successfully")

    # Keeps the program running until stopped with Ctrl+C, then terminates the fastAPI process and quits
    try:
        fastAPIProcess.wait()
    except KeyboardInterrupt:
        fastAPIProcess.terminate()
        print("Process terminated successfully")