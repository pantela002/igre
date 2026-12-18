@echo off
setlocal
cd /d "%~dp0"
title Studenjak 1G igre - Lokalna mreza
set "ARGS=--lan"
if /i "%~1"=="--test" set "ARGS=--test"
if not exist node_modules\ws\package.json (
  echo Potreban je ceo Windows paket ili npm ci u fascikli igre.
  pause
  exit /b 1
)
if exist .runtime\node.exe (
  ".runtime\node.exe" server.mjs %ARGS% --open
) else (
  node server.mjs %ARGS% --open
)
if errorlevel 1 pause
