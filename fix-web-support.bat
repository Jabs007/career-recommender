@echo off
echo ========================================
echo Fixing Expo Web "registerWebModule" Error
echo ========================================
echo.

cd mobile-app

echo Step 1: Nuke everything (node_modules, locks, dist, .expo)
if exist node_modules ( rmdir /s /q node_modules )
if exist package-lock.json ( del package-lock.json )
if exist yarn.lock ( del yarn.lock )
if exist .expo ( rmdir /s /q .expo )
if exist dist ( rmdir /s /q dist )
if exist web-build ( rmdir /s /q web-build )

echo.
echo Step 2: Reinstalling dependencies fresh...
call npm install

echo.
echo Step 3: Aligning all Expo versions (Critical Step)...
call npx expo install --fix

echo.
echo Step 4: Installing specific web packages...
call npx expo install react-native-web react-dom @expo/metro-runtime

echo.
echo ========================================
echo Fix Complete. Starting server...
echo ========================================
echo.
echo Press 'w' to open in the browser.
echo.

call npx expo start --clear
