@echo off
chcp 65001 >nul
title PC Health Check (read-only)
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0pc-health-check.ps1"
pause
