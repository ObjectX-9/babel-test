// 这是一个用来测试 Babel 插件的代码文件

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

console.log("oldName2 的结果:", oldName2(1, 2));
