@echo off
echo ========================================
echo AI Career Roadmap - Mobile App Launcher
echo ========================================
echo.

cd mobile-app

echo Choose your connection method:
echo.
echo [1] LAN (Best speed) - Use this if phone and PC on same WiFi
echo [2] Tunnel (Reliable) - Use this if LAN fails or stuck connecting
echo [3] Local (Emulator) - Use if you have Android Studio/Simulator
echo.

set /p mode="Enter choice (1, 2, or 3): "

if "%mode%"=="1" goto lan
if "%mode%"=="2" goto tunnel
if "%mode%"=="3" goto local
goto end

:lan
echo Starting in LAN mode...
echo.
call npx expo start --lan
goto end

:tunnel
echo Starting in Tunnel mode (Reliable)...
echo.
call npx expo start --tunnel
goto end

:local
echo Starting in Localhost mode...
echo.
call npx expo start --localhost
goto end

:end
pause
