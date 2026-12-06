@echo off
setlocal
chcp 936 >nul
cd /d "%~dp0½Å±¾"

echo ==========================================
echo   Rebuild the site
echo ==========================================
echo.

set PY=
where py >nul 2>nul && set "PY=py -3"
if not defined PY where python >nul 2>nul && set "PY=python"
if not defined PY set "PY=C:\Users\cs549\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\python\python.exe"

echo [python] %PY%
echo.

echo [1/4] pages ...
%PY% build_site.py
if errorlevel 1 goto fail

echo.
echo [2/4] nav ...
%PY% gen_nav.py
if errorlevel 1 goto fail

echo.
echo [3/4] mobile ...
%PY% build_mobile.py
if errorlevel 1 goto fail

echo.
echo [4/4] link check ...
%PY% check_links.py
if errorlevel 1 goto fail

echo.
echo ==========================================
echo   DONE. Open index.html to see it.
echo ==========================================
pause
exit /b 0

:fail
echo.
echo ==========================================
echo   FAILED. Read the error above.
echo ==========================================
pause
exit /b 1