@echo off
setlocal
cd /d "%~dp0scripts"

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

echo [1/6] pages ...
%PY% build_site.py
if errorlevel 1 goto fail

echo.
echo [2/6] nav ...
%PY% gen_nav.py
if errorlevel 1 goto fail

echo.
echo [3/6] mobile ...
%PY% build_mobile.py
if errorlevel 1 goto fail

echo.
echo [4/6] link check ...
%PY% check_links.py
if errorlevel 1 goto fail

echo.
echo [5/6] exercise answer check ...
cd /d "%~dp0..\Á·Ï°"
%PY% check_exercises.py
cd /d "%~dp0scripts"

echo.
echo [6/6] sync check ...
%PY% sync_check.py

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