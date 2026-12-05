@echo off
setlocal
cd /d "%~dp0"

if /i "%~1"=="start" (
  docker compose up --build -d
  if errorlevel 1 exit /b 1
  echo Backend:  http://localhost:5000
  echo Frontend: http://localhost:5173
  exit /b 0
)

if /i "%~1"=="stop" (
  docker compose down
  exit /b %errorlevel%
)

if /i "%~1"=="status" (
  docker compose ps
  exit /b %errorlevel%
)

if /i "%~1"=="logs" (
  docker compose logs -f
  exit /b %errorlevel%
)

echo Usage: run.cmd {start^|stop^|status^|logs}
exit /b 1
