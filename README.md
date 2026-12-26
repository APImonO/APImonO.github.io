# APImonO 的个人主页

用 [VuePress Theme Hope](https://theme-hope.vuejs.press/zh/) 搭建的个人主页，线上地址：<https://apimono.github.io>。

## 本地开发

需要 Node.js ≥ 20.19（建议 22 / 24 / 26 LTS）和 pnpm。

```bash
pnpm install
pnpm docs:dev      # 开发预览，默认 http://localhost:8080
pnpm docs:build    # 构建，输出到 src/.vuepress/dist
```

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
  README.md                    # 主页（front matter 控制首页显示什么）
  guestbook/README.md          # 留言板页面
  .vuepress/
    config.ts                  # 站点配置（标题、语言、description、head）
    theme.ts                   # 主题配置（logo、导航、页脚、评论、markdown 增强等）
    navbar.ts                  # 顶部导航
    giscus.ts                  # Giscus 留言板 ID 配置
    client.ts                  # 客户端配置（注册 GuestbookNotice 组件）
    components/                # 自定义 Vue 组件
    styles/config.scss         # 主题色等样式变量
    styles/index.scss          # 自定义样式（hero、页脚标签、留言板提示）
    public/                    # 静态资源（头像 avatar.webp、favicon、明暗背景图）
scripts/deploy.mjs             # 一键部署脚本
```

## 想改内容

- **主页文字 / 项目卡片**：改 `src/README.md` 的 front matter。
- **头像**：替换 `src/.vuepress/public/avatar.webp`（建议圆角方形），并同步 `favicon.ico`。
- **背景**：替换 `src/.vuepress/public/assets/bg-light.svg`、`bg-dark.svg`。
- **主题色**：改 `src/.vuepress/styles/config.scss` 里的 `$theme-color`。
- **导航链接**：改 `src/.vuepress/navbar.ts`。
- **页脚标签**：改 `src/.vuepress/theme.ts` 的 `footer`。
