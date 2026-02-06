@echo off
echo ========================================
echo Fixing Expo Modules Core Error
echo ========================================
echo.

cd mobile-app

echo Step 1: Removing incompatible modules...
call npm uninstall expo-modules-core expo-font

echo.
echo Step 2: Installing compatible versions...
call npx expo install expo-modules-core expo-font

echo.
echo Step 3: Cleaning cache...
if exist .expo ( rmdir /s /q .expo )

echo.
echo ========================================
echo Fix Complete. Starting server...
echo ========================================
echo.
echo Press 'w' to open in the browser.
echo.

call npx expo start --clear
