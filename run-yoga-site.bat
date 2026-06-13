@echo off
cd /d "%~dp0"
echo Starting the Yoga Challenge landing page...
echo.
echo When it says "Ready", open:
echo http://localhost:3000
echo.
npm.cmd run dev -- -p 3000
pause
