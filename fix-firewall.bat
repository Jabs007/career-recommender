@echo off
echo ========================================
echo Opening Firewall Ports for Expo
echo ========================================
echo.

echo This script requires Administrator privileges.
echo Requesting admin access...

:: Check for permissions
>nul 2>&1 "%SYSTEMROOT%\system32\cacls.exe" "%SYSTEMROOT%\system32\config\system"
if '%errorlevel%' NEQ '0' (
    echo Requesting administrative privileges...
    goto UACPrompt
) else ( goto gotAdmin )

:UACPrompt
    echo Set UAC = CreateObject^("Shell.Application"^) > "%temp%\getadmin.vbs"
    echo UAC.ShellExecute "%~s0", "", "", "runas", 1 >> "%temp%\getadmin.vbs"
    "%temp%\getadmin.vbs"
    exit /B

:gotAdmin
    if exist "%temp%\getadmin.vbs" ( del "%temp%\getadmin.vbs" )
    pushd "%CD%"
    CD /D "%~dp0"

echo.
echo Adding Firewall Rules...
echo.

netsh advfirewall firewall add rule name="Expo Go Port 8081" dir=in action=allow protocol=TCP localport=8081
netsh advfirewall firewall add rule name="Expo Go Port 8082" dir=in action=allow protocol=TCP localport=8082
netsh advfirewall firewall add rule name="Expo Go Port 19000-19006" dir=in action=allow protocol=TCP localport=19000-19006

echo.
echo ========================================
echo Firewall Rules Added!
echo ========================================
echo.
echo Please Restart your Mobile App server now.
echo.
pause
