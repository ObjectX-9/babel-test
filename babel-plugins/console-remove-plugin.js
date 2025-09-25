// 删除 console.log 的插件
export default function consoleRemovePlugin() {
  return {
    visitor: {
      CallExpression(path) {
        // 检查是否为 console.log 调用
        if (
          path.get("callee").isMemberExpression() &&
          path.get("callee.object").isIdentifier({ name: "console" }) &&
          path.get("callee.property").isIdentifier({ name: "log" })
        ) {
          path.remove();
        }
      },
    },
  };
}
