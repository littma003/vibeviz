#!/bin/bash

# Vibeviz 升级设置脚本
# 用于设置测试环境和特性开关

echo "设置Vibeviz升级环境..."

# 安装测试依赖
echo "安装测试依赖..."
npm install --save-dev jest @testing-library/react @testing-library/jest-dom @testing-library/user-event jest-environment-jsdom @types/jest

# 创建环境变量文件
if [ ! -f ".env.local" ]; then
  echo "创建环境变量文件..."
  cp .env.local.example .env.local
fi

# 创建必要的目录
echo "创建必要的目录..."
mkdir -p src/features/audio/components/__tests__
mkdir -p src/components/debug
mkdir -p scripts

# 设置执行权限
echo "设置脚本执行权限..."
chmod +x scripts/rollback.sh
chmod +x scripts/setup-upgrade.sh

echo "升级环境设置完成！"
echo ""
echo "下一步："
echo "1. 编辑 .env.local 文件以启用所需功能"
echo "2. 运行 'npm run dev' 启动开发服务器"
echo "3. 在开发环境中查看右下角的调试按钮"
echo "4. 运行 'npm test' 执行测试套件"