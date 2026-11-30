@echo off
cd /d "%~dp0"
echo Starting Blender Studio Academy on http://localhost:8420 ...
start "" "http://localhost:8420"
python -m http.server 8420
pause
