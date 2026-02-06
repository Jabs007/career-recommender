@echo off
echo ========================================
echo Fixing Expo SDK Compatibility Issues
echo ========================================
echo.

cd mobile-app

echo Step 1: Cleaning old dependencies...
if exist node_modules (
    echo Removing node_modules...
    rmdir /s /q node_modules
)

if exist .expo (
    echo Removing .expo cache...
    rmdir /s /q .expo
)

if exist package-lock.json (
    echo Removing package-lock.json...
    del package-lock.json
)

echo.
echo Step 2: Installing compatible dependencies...
echo This may take a few minutes...
call npm install

echo.
echo Step 3: Clearing Expo cache...
call npx expo start --clear

echo.
echo ========================================
echo Fix Complete!
echo ========================================
echo.
echo The app should now work without SDK errors.
echo Scan the QR code with Expo Go app.
echo.
pause
