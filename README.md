# APImonO 的个人主页

用 [VuePress Theme Hope](https://theme-hope.vuejs.press/zh/) 搭建的个人主页，线上地址：<https://apimono.github.io>。

## 本地开发

需要 Node.js ≥ 20.19（建议 22 / 24 / 26 LTS）和 pnpm。

```bash
pnpm install
pnpm docs:dev      # 开发预览，默认 http://localhost:8080
pnpm docs:build    # 构建，输出到 src/.vuepress/dist
pnpm fetch:projects  # 只刷新项目数据
```

`docs:dev` / `docs:build` 在运行前都会自动执行 `fetch:projects`。

## 项目区自动抓取

首页的“开源项目”不是手写的：`scripts/fetch-projects.mjs` 会抓取 `APImonO` 的 GitHub 公开仓库（排除 fork 和个人主页仓库，按最近更新排序，最多 12 个），写入 `src/.vuepress/data/projects.json`，再由 `ProjectList.vue` 渲染卡片（描述、语言、Stars、Fork、协议、topics、更新时间）。

- 抓取失败（断网、限流）时沿用上次缓存的 `projects.json`，不会让构建失败；
- 可选环境变量 `GITHUB_TOKEN` 或 `GH_TOKEN` 提高 API 限额；不设时先匿名请求，失败再尝试 `gh` CLI；
- 想排除别的仓库或改数量：改 `scripts/fetch-projects.mjs` 顶部的 `EXCLUDE` / `MAX_REPOS`。

## 部署

```bash
pnpm deploy        # 构建并把 dist 强制推送到 gh-pages 分支
```

GitHub Pages 设置为从 `gh-pages` 分支的 `/` 目录发布（`.nojekyll` 已自动写入）。
`main` 分支保留源文件和历史。

## 留言板（Giscus）

留言板页面是 `src/guestbook/README.md`，评论区基于 [Giscus](https://giscus.app/zh-CN)（GitHub Discussions），只在该页面显示。启用步骤：

1. 仓库公开，并在仓库 Settings → Features 开启 **Discussions**，保留一个公开分类（默认 `General`）；
2. 在 <https://github.com/apps/giscus> 安装 Giscus App 并授权本仓库；
3. 把仓库 ID 与分类 ID 填进 `src/.vuepress/giscus.ts` 的 `repoId`、`categoryId`，例如：

   ```bash
   gh api graphql -f query='{ repository(owner:"APImonO", name:"APImonO.github.io") { id discussionCategories(first:20) { nodes { id name } } } }'
   ```

4. 重新 `pnpm docs:build` 并部署（`pnpm deploy`）。

没填 ID 时留言板页面会显示“待接入”的提示；填好后会替换为评论区。留言需要登录 GitHub 账号。

## 目录

```
src/
  README.md                    # 主页（front matter 控制 hero，正文里放 <ProjectList />）
  guestbook/README.md          # 留言板页面
  .vuepress/
    config.ts                  # 站点配置（标题、语言、description、head）
    theme.ts                   # 主题配置（logo、导航、页脚、评论、markdown 增强等）
    navbar.ts                  # 顶部导航
    giscus.ts                  # Giscus 留言板 ID 配置
    client.ts                  # 客户端配置（注册自定义组件）
    components/                # ProjectList.vue（项目卡片）、GuestbookNotice.vue
    data/projects.json         # 自动抓取的 GitHub 项目数据（缓存）
    styles/config.scss         # 主题色等样式变量
    styles/index.scss          # 自定义样式（hero、页脚标签、留言板提示）
    public/                    # 静态资源（头像 avatar.webp、favicon、明暗背景图）
scripts/
  fetch-projects.mjs           # 抓取 GitHub 公开仓库 → data/projects.json
  deploy.mjs                   # 一键部署
```

## 想改内容

- **hero 文案 / 按钮**：改 `src/README.md` 的 front matter。
- **头像**：替换 `src/.vuepress/public/avatar.webp`（建议圆角方形），并同步 `favicon.ico`。
- **背景**：替换 `src/.vuepress/public/assets/bg-light.svg`、`bg-dark.svg`。
- **主题色**：改 `src/.vuepress/styles/config.scss` 里的 `$theme-color`。
- **导航链接**：改 `src/.vuepress/navbar.ts`。
- **页脚标签**：改 `src/.vuepress/theme.ts` 的 `footer`。
- **项目卡片样式**：改 `src/.vuepress/components/ProjectList.vue` 的 `<style>`。
