@echo off
setlocal

set ROOT=%~dp0
set WEB=%ROOT%MVP\web

cd /d "%WEB%"

if not exist node_modules (
  call npm.cmd install
)

call npm.cmd run setup:mvp
start "" http://127.0.0.1:3000
call npm.cmd run dev -- --hostname 127.0.0.1 --port 3000
