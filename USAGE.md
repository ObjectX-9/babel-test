# 🚀 Babel 插件测试 Demo - 使用指南

## 🎯 快速开始

### 第一步：安装依赖

```bash
pnpm install
```

### 第二步：启动开发服务器

```bash
pnpm dev
```

然后访问 http://localhost:3000 查看可视化界面。

## 🔧 测试 Babel 插件

### 单独测试各个插件

```bash
# 1. 测试变量名替换插件
pnpm test-plugin

# 2. 测试箭头函数转换插件
pnpm test-arrow-plugin

# 3. 测试 console.log 删除插件
pnpm test-console-plugin

# 4. 测试高级综合插件
pnpm test-advanced-plugin

# 5. 一次性测试所有插件（可视化对比）
pnpm test-all
```

## 📋 插件详解

### 1. 基础变量名替换插件 (`my-plugin.js`)

**源码位置**: `babel-plugins/my-plugin.js`
**测试文件**: `src/demo/test-code.js`

**转换效果**:

```javascript
// 转换前
const oldName = "这是一个旧变量名";
console.log(oldName);

// 转换后
const newName = "这是一个旧变量名";
console.log(newName);
```

**核心技术**:

- 使用 `Identifier` 访问者匹配变量标识符
- 直接修改 `path.node.name` 属性

### 2. 箭头函数转换插件 (`arrow-function-plugin.js`)

**源码位置**: `babel-plugins/arrow-function-plugin.js`
**测试文件**: `src/demo/test-code.js`

**转换效果**:

```javascript
// 转换前
const sum = (a, b) => a + b;
const multiply = (x, y) => {
  return x * y;
};

// 转换后
const sum = function (a, b) {
  return a + b;
};
const multiply = function (x, y) {
  return x * y;
};
```

**核心技术**:

- `ArrowFunctionExpression` 访问者
- `@babel/types` 构建新 AST 节点
- `path.replaceWith()` 替换节点

### 3. Console 清理插件 (`console-remove-plugin.js`)

**源码位置**: `babel-plugins/console-remove-plugin.js`
**测试文件**: `src/demo/test-code.js`

**转换效果**:

```javascript
// 转换前
console.log("这条日志会被删除");
alert("这条保留");
console.log("这条也会被删除");

// 转换后
alert("这条保留");
```

**核心技术**:

- `CallExpression` 访问者匹配函数调用
- `path.get()` 安全访问嵌套属性
- 检查成员表达式 `console.log`
- `path.remove()` 删除节点

### 4. 高级综合插件 (`advanced-plugin.js`) ⭐

**源码位置**: `babel-plugins/advanced-plugin.js`
**测试文件**: `src/demo/advanced-test.js`

这是一个综合插件，展示了如何在一个插件中组合多种转换：

**功能包含**:

1. ✅ 箭头函数转普通函数
2. ✅ 删除 console.log
3. ✅ 变量名替换 oldName → newName
4. ✅ 为所有函数声明添加性能监控代码

**转换示例**:

```javascript
// 转换前
const oldName = "测试";
const calc = (a, b) => a + b;

function test(n) {
  console.log("测试中");
  return n * 2;
}

// 转换后
const newName = "测试";
const calc = function (a, b) {
  return a + b;
};

function test(n) {
  const START_TIME = performance.now();
  const END_TIME = performance.now();
  console.log("函数 test 执行时间:", END_TIME - START_TIME, "ms");
  return n * 2;
}
```

**核心技术**:

- 多个 visitor 方法组合
- `@babel/template` 生成复杂 AST 结构
- `path.traverse()` 遍历子节点
- `path.insertBefore()` 插入节点

## 🛠️ 开发技巧

### 1. AST 结构调试

```javascript
visitor: {
  Identifier(path) {
    // 打印节点信息
    console.log('节点类型:', path.node.type);
    console.log('节点内容:', JSON.stringify(path.node, null, 2));
    console.log('父节点类型:', path.parent.type);
  }
}
```

### 2. 使用 AST Explorer

访问 https://astexplorer.net/

- 选择 JavaScript
- 选择 @babel/parser
- 输入代码查看 AST 结构

### 3. 常用 Path API

```javascript
path.node; // 当前节点
path.parent; // 父节点
path.scope; // 作用域
path.replaceWith(); // 替换节点
path.remove(); // 删除节点
path.insertBefore(); // 前插入
path.insertAfter(); // 后插入
path.get(); // 安全获取子属性
path.traverse(); // 遍历子节点
```

### 4. 常用 @babel/types API

```javascript
t.identifier("name"); // 标识符
t.stringLiteral("string"); // 字符串字面量
t.numericLiteral(42); // 数字字面量
t.binaryExpression("+", l, r); // 二元表达式
t.callExpression(callee, args); // 函数调用
t.blockStatement([]); // 块语句
t.returnStatement(argument); // return 语句
```

## 📂 文件结构说明

```
babel-test/
├── 🔧 babel-plugins/           # Babel 插件源码
│   ├── my-plugin.js           # 基础插件
│   ├── arrow-function-plugin.js # 箭头函数转换
│   ├── console-remove-plugin.js # console清理
│   └── advanced-plugin.js     # 高级综合插件
│
├── 📝 src/
│   ├── demo/                  # 插件测试代码
│   │   ├── test-code.js       # 基础测试用例
│   │   └── advanced-test.js   # 高级插件测试用例
│   ├── components/            # React 组件
│   └── ...                    # React 应用文件
│
├── 📜 scripts/
│   └── test-all-plugins.sh    # 测试脚本
│
└── 📋 配置文件
    ├── babel.config.json      # Babel 配置
    ├── vite.config.ts        # Vite 配置
    └── package.json          # 项目配置
```

## 🎯 学习建议

1. **从简单开始**: 先理解基础的变量替换插件
2. **查看 AST**: 使用 AST Explorer 理解代码结构
3. **逐步调试**: 在插件中加入 console.log 观察执行过程
4. **修改测试**: 尝试修改插件逻辑，观察转换结果变化
5. **组合使用**: 学习高级插件如何组合多种转换规则

## 🚨 常见问题

**Q: 插件没有生效？**
A: 检查插件路径和语法是否正确，查看终端是否有错误信息。

**Q: 转换结果不符合预期？**  
A: 使用 AST Explorer 查看源码的 AST 结构，确认访问者模式是否匹配正确的节点。

**Q: 如何添加新的转换规则？**
A: 在插件的 visitor 对象中添加新的节点类型处理方法。

**Q: 性能监控代码重复添加？**
A: 高级插件中可以加入标记来避免重复转换同一个函数。
