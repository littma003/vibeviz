#!/bin/bash

# Vibeviz 回滚脚本
# 用于在升级过程中出现问题时快速回滚到稳定状态

echo "开始回滚Vibeviz升级..."

# 禁用所有新功能特性开关
cat > .env.local << EOL
# 特性开关配置 - 全部禁用
NEXT_PUBLIC_ENABLE_SPECTRUM_ANALYZER=false
NEXT_PUBLIC_ENABLE_BEAT_DETECTION=false
NEXT_PUBLIC_ENABLE_FLEXIBLE_LAYOUT=false
NEXT_PUBLIC_ENABLE_UNDO_REDO=false
NEXT_PUBLIC_ENABLE_ADVANCED_PARTICLES=false
NEXT_PUBLIC_ENABLE_WEBGPU_ENHANCED=false
EOL

echo "已禁用所有新功能特性开关"

# 检查是否有git备份
if [ -d ".git" ]; then
  echo "Git仓库存在，可以使用git进行回滚"
  echo "运行 'git status' 查看更改"
  echo "运行 'git checkout -- .' 丢弃所有更改"
  echo "运行 'git log --oneline -10' 查看最近提交"
else
  echo "警告: 没有Git仓库，无法使用git回滚"
fi

echo "回滚脚本执行完成"
echo "请重新启动开发服务器以应用更改"