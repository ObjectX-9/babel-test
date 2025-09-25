#!/bin/bash

# 测试所有 Babel 插件的脚本
echo "🔧 开始测试所有 Babel 插件..."

# 确保目标目录存在
mkdir -p dist/demo

echo "📋 测试变量名替换插件..."
echo "原始代码:"
cat src/demo/test-code.js
echo -e "\n转换后代码:"
npx babel src/demo/test-code.js --plugins=./babel-plugins/my-plugin.js
echo -e "\n" && echo "=" && echo

echo "🏹 测试箭头函数转换插件..."
echo "原始代码:"
cat src/demo/test-code.js
echo -e "\n转换后代码:"
npx babel src/demo/test-code.js --plugins=./babel-plugins/arrow-function-plugin.js
echo -e "\n" && echo "=" && echo

echo "🧹 测试 console.log 删除插件..."
echo "原始代码:"
cat src/demo/test-code.js
echo -e "\n转换后代码:"
npx babel src/demo/test-code.js --plugins=./babel-plugins/console-remove-plugin.js
echo -e "\n" && echo "=" && echo

echo "✅ 所有插件测试完成！" 