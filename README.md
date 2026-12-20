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

## 目录

```
src/
  README.md                    # 主页（front matter 控制在首页显示什么）
  .vuepress/
    config.ts                  # 站点配置（标题、语言、description、head）
    theme.ts                   # 主题配置（logo、导航、页脚、markdown 增强等）
    navbar.ts                  # 顶部导航
    styles/config.scss         # 主题色等样式变量
    styles/index.scss          # 自定义样式
    public/                    # 静态资源（logo、背景图、favicon）
scripts/deploy.mjs             # 一键部署脚本
```

## 想改内容

- **主页文字 / 项目卡片**：改 `src/README.md` 的 front matter。
- **主题色**：改 `src/.vuepress/styles/config.scss` 里的 `$theme-color`。
- **导航链接**：改 `src/.vuepress/navbar.ts`。
