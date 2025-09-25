import { useState } from "react";

const pluginCode = {
  变量名替换: `// 基础的变量名替换插件
export default function myPlugin() {
  return {
    visitor: {
      // 变量名替换：oldName -> newName
      Identifier(path) {
        if (path.node.name === "oldName") {
          path.node.name = "newName";
        }
      }
    }
  };
}`,

  箭头函数转换: `import * as t from "@babel/types";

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
        path.replaceWith(
          t.functionExpression(null, params, functionBody)
        );
      }
    }
  };
}`,

  "删除 console.log": `// 删除 console.log 的插件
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
      }
    }
  };
}`,
};

const pluginExplanations = {
  变量名替换: {
    concept:
      "通过访问者模式遍历 AST，找到所有 Identifier 节点，检查节点名称并进行替换。",
    keyPoints: [
      "Identifier 节点代表变量标识符",
      "直接修改 path.node.name 属性",
      "简单的字符串匹配和替换",
    ],
  },
  箭头函数转换: {
    concept:
      "识别箭头函数表达式，将其转换为普通函数表达式，需要处理不同的函数体类型。",
    keyPoints: [
      "ArrowFunctionExpression 节点匹配箭头函数",
      "使用 @babel/types 创建新的 AST 节点",
      "区分表达式体和块语句体",
      "使用 path.replaceWith() 替换整个节点",
    ],
  },
  "删除 console.log": {
    concept:
      "识别特定的函数调用表达式，检查调用者是否为 console.log，然后删除整个语句。",
    keyPoints: [
      "CallExpression 节点匹配函数调用",
      "使用 path.get() 安全地访问嵌套属性",
      "检查成员表达式 console.log",
      "使用 path.remove() 删除节点",
    ],
  },
};

function PluginDemo() {
  const [selectedPlugin, setSelectedPlugin] =
    useState<keyof typeof pluginCode>("变量名替换");

  return (
    <div className="card">
      <h2>🔧 插件实现详解</h2>

      <div style={{ marginBottom: "1rem" }}>
        <label htmlFor="plugin-demo-select">选择插件: </label>
        <select
          id="plugin-demo-select"
          value={selectedPlugin}
          onChange={(e) =>
            setSelectedPlugin(e.target.value as keyof typeof pluginCode)
          }
          style={{
            padding: "0.5rem",
            borderRadius: "4px",
            border: "1px solid #ccc",
            backgroundColor: "var(--bg-color, #fff)",
            color: "var(--text-color, #000)",
          }}
        >
          {Object.keys(pluginCode).map((plugin) => (
            <option key={plugin} value={plugin}>
              {plugin}
            </option>
          ))}
        </select>
      </div>

      <div style={{ textAlign: "left" }}>
        <h4>💡 实现原理</h4>
        <p>{pluginExplanations[selectedPlugin].concept}</p>

        <h4>🔑 关键要点</h4>
        <ul>
          {pluginExplanations[selectedPlugin].keyPoints.map((point, index) => (
            <li key={index}>{point}</li>
          ))}
        </ul>

        <h4>📝 插件代码</h4>
        <div className="code">{pluginCode[selectedPlugin]}</div>
      </div>
    </div>
  );
}

export default PluginDemo;
