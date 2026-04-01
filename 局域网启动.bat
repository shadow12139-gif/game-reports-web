@echo off
chcp 65001 >nul
echo ====================================
echo   游戏竞品分析报告平台 - 局域网模式
echo ====================================
echo.
echo 正在启动局域网服务器...
echo.
echo 📡 局域网访问地址：
echo    http://10.46.217.46:3000
echo.
echo 🌐 域名访问（需配置DNS）：
echo    http://projectspirits_data.woa.com:3000
echo.
echo ====================================
echo 按 Ctrl+C 可停止服务器
echo ====================================
echo.

cd /d "%~dp0"
call npm run dev

pause
