// 基础的变量名替换插件
export default function myPlugin() {
  return {
    visitor: {
      // 变量名替换：oldName -> newName
      Identifier(path) {
        if (path.node.name === "oldName") {
          path.node.name = "newName";
        }
      },
    },
  };
}
