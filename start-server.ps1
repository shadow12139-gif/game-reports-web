# 游戏竞品分析报告平台 - 启动脚本

Write-Host "======================================" -ForegroundColor Cyan
Write-Host "  游戏竞品分析报告平台" -ForegroundColor Cyan
Write-Host "  正在启动开发服务器..." -ForegroundColor Cyan
Write-Host "======================================" -ForegroundColor Cyan
Write-Host ""

# 切换到项目目录
Set-Location c:/Users/ruizhewang/WorkBuddy/Claw/game-reports-web

# 启动开发服务器
npm run dev
