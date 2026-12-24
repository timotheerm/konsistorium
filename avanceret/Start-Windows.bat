@echo off
chcp 65001 >nul
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Du mangler Node.js. Hent det paa https://nodejs.org, og proev igen.
  pause
  exit /b
)
node start.mjs
pause
