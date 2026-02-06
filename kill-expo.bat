@echo off
echo ========================================
echo Killing Old Expo Processes
echo ========================================
echo.

echo Stopping processes on port 8081...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :8081') do (
    echo Killing process %%a
    taskkill /F /PID %%a 2>nul
)

echo.
echo Stopping processes on port 8082...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :8082') do (
    echo Killing process %%a
    taskkill /F /PID %%a 2>nul
)

echo.
echo Stopping any node processes...
taskkill /F /IM node.exe 2>nul

echo.
echo ========================================
echo All Expo processes stopped!
echo ========================================
echo.
echo You can now run: .\start-mobile.bat
echo.
pause
