// Giscus 留言板配置。
//
// 上线前需要：
//   1. 仓库 APImonO/APImonO.github.io 是公开仓库；
//   2. 仓库 Settings → Features 开启 Discussions，并有一个公开分类（默认用 General）；
//   3. 在 https://github.com/apps/giscus 安装 Giscus App 并授权该仓库；
//   4. 填入 repoId 与 categoryId（可用 GitHub GraphQL API 查询，或到 https://giscus.app/zh-CN 生成）。
//
// 没填 ID 时留言板会显示一条“待接入”的提示，不会报错。
export const giscusConfig = {
  repo: "APImonO/APImonO.github.io",
  repoId: "R_kgDOWiNqDQ",
  category: "General",
  categoryId: "DIC_kwDOWiNqDc4DOZe-",
};
