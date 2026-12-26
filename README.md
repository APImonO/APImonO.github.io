# APImonO 的个人主页

用 [VuePress Theme Hope](https://theme-hope.vuejs.press/zh/) 搭建的个人主页，线上地址：<https://apimono.github.io>。

- **英文（默认）**：`/`、`/guestbook/`
- **中文**：`/zh/`、`/zh/guestbook/`
- 导航栏有语言切换（英文 / 简体中文），会自动跳到当前页面的对应语言版本。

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

首页的“开源项目 / Projects”不是手写的：`scripts/fetch-projects.mjs` 会抓取 `APImonO` 的 GitHub 公开仓库（排除 fork 和个人主页仓库，按最近更新排序，最多 12 个），写入 `src/.vuepress/data/projects.json`，再由 `ProjectList.vue` 渲染卡片（描述、语言、Stars、Fork、协议、topics、更新时间）。英文/中文页面共用同一份数据，界面文字按路径自动切换。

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

留言板页面是 `src/guestbook/README.md`（英文）与 `src/zh/guestbook/README.md`（中文），评论区基于 [Giscus](https://giscus.app/zh-CN)（GitHub Discussions），只在这两个页面显示；两个页面共用同一条 Discussion 线程（`mapping: "specific"`，frontmatter 里 `commentID: guestbook`，界面语言随页面自动切换）。已配置好 `APImonO/APImonO.github.io` 的 `General` 分类，并已安装 Giscus App。

- 留言需要登录 GitHub 账号；
- 如需更换留言仓库，改 `src/.vuepress/giscus.ts` 的 `repo` / `repoId` / `category` / `categoryId`，例如查询：

  ```bash
  gh api graphql -f query='{ repository(owner:"APImonO", name:"APImonO.github.io") { id discussionCategories(first:20) { nodes { id name } } } }'
  ```

没填 ID 时留言板页面会显示对应语言的“待接入”提示。

## 目录

```
src/
  README.md                    # 英文主页（默认语言，/）
  guestbook/README.md          # 英文留言板（/guestbook/）
  zh/README.md                 # 中文主页（/zh/）
  zh/guestbook/README.md       # 中文留言板（/zh/guestbook/）
  .vuepress/
    config.ts                  # 站点配置（locales：en-US 默认 + zh-CN）
    theme.ts                   # 主题配置（logo、双语导航/页脚、评论、markdown 增强等）
    navbar.ts                  # 顶部导航（enNavbar / zhNavbar）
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

- **hero 文案 / 按钮**：分别改 `src/README.md`（英文）与 `src/zh/README.md`（中文）的 front matter。
- **首页正文 / 分区标题**：改上面两个文件正文（如想改“Projects / 开源项目”标题）。
- **头像**：替换 `src/.vuepress/public/avatar.webp`（建议圆角方形），并同步 `favicon.ico`。
- **背景**：替换 `src/.vuepress/public/assets/bg-light.svg`、`bg-dark.svg`。
- **主题色**：改 `src/.vuepress/styles/config.scss` 里的 `$theme-color`。
- **导航链接**：改 `src/.vuepress/navbar.ts`（enNavbar / zhNavbar）。
- **页脚标签**：改 `src/.vuepress/theme.ts` 的 footerEn / footerZh。
- **项目卡片界面文案**：改 `src/.vuepress/components/ProjectList.vue` 的 `ui` 对象。
