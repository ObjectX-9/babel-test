import * as t from "@babel/types";
import template from "@babel/template";

// 高级综合 Babel 插件 - 展示多种转换技术
export default function advancedPlugin() {
  return {
    visitor: {
      // 1. 箭头函数转换
      ArrowFunctionExpression(path) {
        const { params, body } = path.node;

        const functionBody = t.isBlockStatement(body)
          ? body
          : t.blockStatement([t.returnStatement(body)]);

        path.replaceWith(t.functionExpression(null, params, functionBody));
      },

      // 2. 删除 console.log
      CallExpression(path) {
        if (
          path.get("callee").isMemberExpression() &&
          path.get("callee.object").isIdentifier({ name: "console" }) &&
          path.get("callee.property").isIdentifier({ name: "log" })
        ) {
          path.remove();
        }
      },

      // 3. 变量名替换
      Identifier(path) {
        if (path.node.name === "oldName") {
          path.node.name = "newName";
        }
      },

      // 4. 为函数添加性能监控（使用 template）
      FunctionDeclaration(path) {
        const functionName = path.node.id.name;

        // 使用 template 创建性能监控代码
        const performanceStart = template.statement(`
          const START_TIME = performance.now();
        `)();

        const performanceEnd = template.statement(`
          const END_TIME = performance.now();
          console.log("函数 ${functionName} 执行时间:", END_TIME - START_TIME, "ms");
        `)();

        // 在函数体开头添加计时开始
        path.node.body.body.unshift(performanceStart);

        // 在每个 return 语句前添加计时结束
        path.traverse({
          ReturnStatement(returnPath) {
            returnPath.insertBefore(performanceEnd);
          },
        });

        // 如果函数没有显式 return，在函数体末尾添加
        if (!path.node.body.body.some((stmt) => t.isReturnStatement(stmt))) {
          path.node.body.body.push(performanceEnd);
        }
      },
    },
  };
}
