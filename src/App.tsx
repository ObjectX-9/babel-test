import { useEffect } from "react";
import CodeComparison from "./components/CodeComparison";
import PluginDemo from "./components/PluginDemo";

function App() {
  useEffect(() => {
    console.log("App");
  }, []);
  return (
    <div className="container">
      <h1>🔧 Babel 插件测试 Demo</h1>

      <div className="card">
        <h2>项目介绍</h2>
        <p>
          这是一个用于测试和演示 Babel 插件的 React + TypeScript + Vite 项目。
        </p>
        <p>本项目包含三个示例 Babel 插件：</p>
        <ul style={{ textAlign: "left", maxWidth: "600px", margin: "0 auto" }}>
          <li>
            <strong>变量名替换插件</strong>：将 <code>oldName</code> 替换为{" "}
            <code>newName</code>
          </li>
          <li>
            <strong>箭头函数转换插件</strong>：将箭头函数转换为普通函数
          </li>
          <li>
            <strong>Console 清理插件</strong>：删除所有 <code>console.log</code>{" "}
            语句
          </li>
        </ul>
      </div>

      <CodeComparison />
      <PluginDemo />

      <div className="card">
        <h3>如何测试插件</h3>
        <p>在终端中运行以下命令来测试不同的插件：</p>
        <div className="code">
          # 测试变量名替换插件 pnpm test-plugin # 测试箭头函数转换插件 pnpm
          test-arrow-plugin # 测试 console.log 删除插件 pnpm test-console-plugin
        </div>
        <p>
          转换后的代码将输出到 <code>dist/demo/</code> 目录中。
        </p>
      </div>
    </div>
  );
}

export default App;
