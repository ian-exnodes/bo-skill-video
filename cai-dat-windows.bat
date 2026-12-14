@echo off
chcp 65001 >nul
rem Bấm đúp để cài lần đầu hoặc cập nhật bộ skill video (Claude Code / Claude Desktop tab Code và Codex).
for /f %%v in ('node -p "process.versions.node.split('.')[0]" 2^>nul') do set NODEMAJOR=%%v
if not defined NODEMAJOR goto nonode
if %NODEMAJOR% LSS 22 goto nonode
node "%~dp0cap-nhat.mjs"
pause
exit /b 0
:nonode
echo Chua co Node 22 tro len. Tai ban LTS o https://nodejs.org , cai xong bam dup file nay lan nua.
start https://nodejs.org
pause
exit /b 1
