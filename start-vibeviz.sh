#!/bin/bash
# vibeviz Next.js 项目自动启动脚本

# 进入项目目录
cd /Users/xiaomanli/vibeviz

echo "检测到 Next.js 项目"

# 检查是否已安装依赖
if [ ! -d "node_modules" ]; then
  echo "安装项目依赖..."
  npm install
else
  echo "依赖已安装"
fi

# 构建项目（生产环境）
echo "构建 Next.js 项目..."
npm run build

# 启动生产服务器
echo "启动 Next.js 生产服务器..."
npm start
