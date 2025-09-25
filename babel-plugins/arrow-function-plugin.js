import * as t from "@babel/types";

// 箭头函数转普通函数插件
export default function arrowFunctionPlugin() {
  return {
    visitor: {
      ArrowFunctionExpression(path) {
        const { params, body } = path.node;

        // 如果箭头函数 body 不是块语句，则需要包裹成 return
        const functionBody = t.isBlockStatement(body)
          ? body
          : t.blockStatement([t.returnStatement(body)]);

        // 替换为普通函数表达式
        path.replaceWith(t.functionExpression(null, params, functionBody));
      },
    },
  };
}
