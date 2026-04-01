@echo off
echo ====================================
echo   配置防火墙规则
echo ====================================
echo.
echo 此脚本需要以管理员身份运行！
echo.
echo 请按照以下步骤操作：
echo 1. 右键点击此文件
echo 2. 选择"以管理员身份运行"
echo 3. 允许访问权限
echo.
pause

echo.
echo 正在添加防火墙规则...
netsh advfirewall firewall add rule name="Next.js Dev Server" dir=in action=allow protocol=tcp localport=3000

if %errorlevel% equ 0 (
    echo.
    echo ✓ 防火墙规则添加成功！
    echo.
    echo 现在局域网内的同事可以访问：
    echo http://10.46.217.46:3000
) else (
    echo.
    echo ✗ 添加失败，请以管理员身份运行
)

echo.
pause
