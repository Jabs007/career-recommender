@echo off
echo ========================================
echo Fixing Metro Bundler Cache Error
echo ========================================
echo.

cd mobile-app

echo Step 1: Stopping all Node processes...
taskkill /F /IM node.exe >nul 2>&1

echo.
echo Step 2: Clearing Metro temp cache...
REM These are standard locations for Metro cache on Windows
if exist "%Tp%\metro-cache" rmdir /s /q "%Tp%\metro-cache"
if exist "%Tp%\haste-map-metro-*" del /q "%Tp%\haste-map-metro-*"

echo.
echo Step 3: Clearing project cache...
if exist .expo ( rmdir /s /q .expo )
if exist node_modules\.cache ( rmdir /s /q node_modules\.cache )

echo.
echo Step 4: Starting Expo with --reset-cache...
echo.
echo Please press 'w' to open in the browser when ready.
echo.

npx react-native start --reset-cache
