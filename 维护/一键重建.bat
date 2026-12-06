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

echo [1/5] pages ...
%PY% build_site.py
if errorlevel 1 goto fail

echo.
echo [2/5] nav ...
%PY% gen_nav.py
if errorlevel 1 goto fail

echo.
echo [3/5] mobile ...
%PY% build_mobile.py
if errorlevel 1 goto fail

echo.
echo [4/5] link check ...
%PY% check_links.py
if errorlevel 1 goto fail

echo.
echo [5/5] sync check ...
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