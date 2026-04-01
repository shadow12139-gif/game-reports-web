@echo off
chcp 65001 >nul
echo ====================================
echo   游戏竞品分析报告平台 - 启动服务器
echo ====================================
echo.
echo 正在启动服务器...
echo 请等待启动完成后再访问
echo.
echo 访问地址: http://localhost:3000
echo.
echo ====================================
echo 按 Ctrl+C 可停止服务器
echo ====================================
echo.

cd /d "%~dp0"
call npm run dev

pause
