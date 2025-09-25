# 🔧 Babel 插件测试 Demo

一个用于学习和测试 Babel 插件的 React + TypeScript + Vite 项目。

## 📋 项目特点

- ✅ **React 18** + **TypeScript** + **Vite** 现代化开发环境
- ✅ **pnpm** 包管理器，速度更快
- ✅ **三个示例 Babel 插件** 从简单到复杂
- ✅ **可视化对比** 插件转换前后的代码
- ✅ **详细说明** 每个插件的实现原理

## 🚀 快速开始

### 1. 安装依赖

```bash
pnpm install
```

### 2. 启动开发服务器

```bash
pnpm dev
```

访问 [http://localhost:3000](http://localhost:3000) 查看界面。

### 3. 测试 Babel 插件

```bash
# 测试变量名替换插件
pnpm test-plugin

# 测试箭头函数转换插件
pnpm test-arrow-plugin

# 测试 console.log 删除插件
pnpm test-console-plugin
```

转换后的代码会输出到 `dist/demo/` 目录。

## 📦 项目结构

```
babel-test/
├── babel-plugins/              # Babel 插件目录
│   ├── my-plugin.js           # 变量名替换插件
│   ├── arrow-function-plugin.js # 箭头函数转换插件
│   └── console-remove-plugin.js # console.log 删除插件
├── src/
│   ├── components/            # React 组件
│   │   ├── CodeComparison.tsx # 代码对比组件
│   │   └── PluginDemo.tsx     # 插件演示组件
│   ├── demo/                  # 测试代码
│   │   └── test-code.js       # 插件测试用例
│   ├── App.tsx                # 主应用组件
│   ├── main.tsx               # 应用入口
│   └── index.css              # 样式文件
├── babel.config.json          # Babel 配置
├── vite.config.ts            # Vite 配置
├── tsconfig.json             # TypeScript 配置
└── package.json              # 项目配置
```

## 🔧 包含的 Babel 插件

### 1. 变量名替换插件 (`my-plugin.js`)

**功能**: 将所有 `oldName` 变量名替换为 `newName`

**核心概念**:

- 访问者模式遍历 AST
- `Identifier` 节点匹配
- 直接修改节点属性

### 2. 箭头函数转换插件 (`arrow-function-plugin.js`)

**功能**: 将箭头函数转换为普通函数表达式

**核心概念**:

- `ArrowFunctionExpression` 节点匹配
- 使用 `@babel/types` 构建新节点
- 区分表达式体和块语句体
- `path.replaceWith()` 节点替换

### 3. Console 删除插件 (`console-remove-plugin.js`)

**功能**: 删除所有 `console.log` 语句

**核心概念**:

- `CallExpression` 节点匹配
- `path.get()` 安全访问嵌套属性
- 成员表达式检查
- `path.remove()` 删除节点

## 🎯 学习路径

1. **基础概念**: 理解 AST、访问者模式、插件结构
2. **查看示例**: 分析三个插件的实现方式
3. **运行测试**: 使用命令行工具测试插件效果
4. **可视化对比**: 在网页中查看转换前后的代码
5. **动手实践**: 修改插件代码，观察变化

## 🛠️ 开发技巧

### AST 调试

```javascript
// 在插件中添加调试代码
visitor: {
  Identifier(path) {
    console.log('节点信息:', JSON.stringify(path.node, null, 2));
  }
}
```

### 在线 AST 查看器

使用 [AST Explorer](https://astexplorer.net/) 查看代码的 AST 结构。

### 常用 Babel API

- `path.node` - 当前 AST 节点
- `path.parent` - 父节点
- `path.replaceWith(newNode)` - 替换节点
- `path.remove()` - 删除节点
- `path.insertBefore(node)` - 在前面插入
- `path.insertAfter(node)` - 在后面插入

## 📚 相关资源

- [Babel 官方文档](https://babeljs.io/docs/)
- [Babel 插件手册](https://github.com/jamiebuilds/babel-handbook)
- [AST Explorer](https://astexplorer.net/)
- [@babel/types API](https://babeljs.io/docs/en/babel-types)

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## �� 许可证

MIT License
