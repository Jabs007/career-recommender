@echo off
echo ========================================
echo AI Career Roadmap - Android Emulator Launcher
echo ========================================
echo.

:: Set paths for Android Studio tools
set "ANDROID_HOME=%LOCALAPPDATA%\Android\Sdk"
set "PATH=%ANDROID_HOME%\platform-tools;%ANDROID_HOME%\emulator;%PATH%"

echo Found AVD: Medium_Phone_API_36.1
echo Launching Emulator...
start "" emulator -avd Medium_Phone_API_36.1

echo.
echo Waiting 20 seconds for the emulator to wake up...
timeout /t 20

cd mobile-app

echo.
echo ========================================
echo Starting App on Emulator...
echo ========================================
echo.
echo Make sure your Backend is running in another window!
echo (.\start-backend.bat)
echo.

call npx expo start --android
