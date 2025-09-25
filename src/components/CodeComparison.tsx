import { useState } from "react";

const originalCode = `// 这是一个用来测试 Babel 插件的代码文件

// 1. 测试变量名替换插件
const oldName = "这是一个旧变量名";
console.log("oldName 的值:", oldName);

// 2. 测试箭头函数转换插件
const sum = (a, b) => a + b;
const multiply = (x, y) => {
  const result = x * y;
  return result;
};

// 3. 测试 console.log 删除插件
console.log("这个 console.log 应该被删除");
console.log("这个也应该被删除");
alert("这个 alert 不会被删除");

// 4. 复合测试
const oldName2 = (a, b) => {
  console.log("计算中...");
  return a + b;
};

console.log("oldName2 的结果:", oldName2(1, 2));`;

const transformedExamples = {
  变量名替换: `// 这是一个用来测试 Babel 插件的代码文件

// 1. 测试变量名替换插件
const newName = "这是一个旧变量名";
console.log("newName 的值:", newName);

// 2. 测试箭头函数转换插件
const sum = (a, b) => a + b;
const multiply = (x, y) => {
  const result = x * y;
  return result;
};

// 3. 测试 console.log 删除插件
console.log("这个 console.log 应该被删除");
console.log("这个也应该被删除");
alert("这个 alert 不会被删除");

// 4. 复合测试
const newName2 = (a, b) => {
  console.log("计算中...");
  return a + b;
};

console.log("newName2 的结果:", newName2(1, 2));`,

  箭头函数转换: `// 这是一个用来测试 Babel 插件的代码文件

// 1. 测试变量名替换插件
const oldName = "这是一个旧变量名";
console.log("oldName 的值:", oldName);

// 2. 测试箭头函数转换插件
const sum = function (a, b) {
  return a + b;
};
const multiply = function (x, y) {
  const result = x * y;
  return result;
};

// 3. 测试 console.log 删除插件
console.log("这个 console.log 应该被删除");
console.log("这个也应该被删除");
alert("这个 alert 不会被删除");

// 4. 复合测试
const oldName2 = function (a, b) {
  console.log("计算中...");
  return a + b;
};

console.log("oldName2 的结果:", oldName2(1, 2));`,

  "删除 console.log": `// 这是一个用来测试 Babel 插件的代码文件

// 1. 测试变量名替换插件
const oldName = "这是一个旧变量名";

// 2. 测试箭头函数转换插件
const sum = (a, b) => a + b;
const multiply = (x, y) => {
  const result = x * y;
  return result;
};

// 3. 测试 console.log 删除插件
alert("这个 alert 不会被删除");

// 4. 复合测试
const oldName2 = (a, b) => {
  return a + b;
};`,
};

function CodeComparison() {
  const [selectedPlugin, setSelectedPlugin] =
    useState<keyof typeof transformedExamples>("变量名替换");

  return (
    <div className="card">
      <h2>📋 代码转换对比</h2>

      <div style={{ marginBottom: "1rem" }}>
        <label htmlFor="plugin-select">选择插件: </label>
        <select
          id="plugin-select"
          value={selectedPlugin}
          onChange={(e) =>
            setSelectedPlugin(
              e.target.value as keyof typeof transformedExamples
            )
          }
          style={{
            padding: "0.5rem",
            borderRadius: "4px",
            border: "1px solid #ccc",
            backgroundColor: "var(--bg-color, #fff)",
            color: "var(--text-color, #000)",
          }}
        >
          {Object.keys(transformedExamples).map((plugin) => (
            <option key={plugin} value={plugin}>
              {plugin}
            </option>
          ))}
        </select>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "1rem",
          alignItems: "start",
        }}
      >
        <div>
          <h4>🔸 原始代码</h4>
          <div className="code">{originalCode}</div>
        </div>

        <div>
          <h4>🔹 转换后代码</h4>
          <div className="code">{transformedExamples[selectedPlugin]}</div>
        </div>
      </div>
    </div>
  );
}

export default CodeComparison;
