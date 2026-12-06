@echo off
chcp 65001 >nul
cd /d "%~dp0"

echo.
echo   Jack Wu - local preview
echo   ----------------------------------------
echo   Local   http://localhost:4321
echo   Stop    Ctrl + C
echo.

call pnpm dev

echo.
echo   Dev server stopped.
pause
