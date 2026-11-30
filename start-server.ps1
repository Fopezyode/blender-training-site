$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot
Write-Host "Starting Blender Studio Academy at http://localhost:8420 ..." -ForegroundColor Cyan
Start-Process "http://localhost:8420"
python -m http.server 8420
