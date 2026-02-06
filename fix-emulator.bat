@echo off
echo ========================================
echo Fixing Stuck Android Emulator...
echo ========================================
echo.

:: Set paths
set "ANDROID_HOME=%LOCALAPPDATA%\Android\Sdk"
set "PATH=%ANDROID_HOME%\platform-tools;%ANDROID_HOME%\emulator;%PATH%"

echo Step 1: Killing any stuck emulator/adb processes...
taskkill /F /IM emulator.exe >nul 2>&1
taskkill /F /IM adb.exe >nul 2>&1
taskkill /F /IM qemu-system-x86_64.exe >nul 2>&1

echo.
echo Step 2: Starting Emulator with fresh data (WIPE)...
echo This might take a minute deeply...
start "" emulator -avd Medium_Phone_API_36.1 -wipe-data

echo.
echo Step 3: Waiting 45 seconds for full boot...
timeout /t 45

cd mobile-app

echo.
echo Step 4: Starting App...
call npx expo start --android
