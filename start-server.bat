@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo.
echo  =============================================
echo   Cyber Learning Command - local dev server
echo  =============================================
echo.
echo  Opening http://localhost:8765 in your browser
echo  Keep this window open while you browse.
echo  Press Ctrl+C here to stop the server.
echo.
start "" "http://localhost:8765/index.html"
python -m http.server 8765
