// 高级插件测试代码

// 测试箭头函数转换 + 变量名替换
const oldName = "测试数据";
const calculate = (a, b) => a * b + oldName.length;

console.log("开始测试高级插件");

// 测试函数声明 + 性能监控
function fibonacci(n) {
  console.log("计算斐波那契数列第", n, "项");

  if (n <= 1) {
    return n;
  }

  return fibonacci(n - 1) + fibonacci(n - 2);
}

// 测试普通函数 + 性能监控
function processData(data) {
  console.log("处理数据:", data);

  let result = [];
  for (let i = 0; i < data.length; i++) {
    result.push(data[i] * 2);
  }

  return result;
}

// 测试无 return 的函数
function logMessage(msg) {
  console.log("日志:", msg);
  console.log("时间戳:", Date.now());
}

// 调用测试
const result1 = calculate(5, 3);
const result2 = fibonacci(10);
const result3 = processData([1, 2, 3, 4, 5]);
logMessage("测试完成");

console.log("所有测试结果:", { result1, result2, result3 });
