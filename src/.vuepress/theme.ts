import { hopeTheme } from "vuepress-theme-hope";

import { giscusConfig } from "./giscus.js";
import { enNavbar, zhNavbar } from "./navbar.js";

// repoId / categoryId 填好后才启用 Giscus 评论区
const commentsReady = Boolean(giscusConfig.repoId && giscusConfig.categoryId);

const footerEn =
  '© 2026 APImonO · Built with VuePress Theme Hope · <span class="ds-assisted">DS 辅助生成</span>';
const footerZh =
  '© 2026 APImonO · 用 VuePress Theme Hope 搭建 · <span class="ds-assisted">DS 辅助生成</span>';

export default hopeTheme({
  hostname: "https://apimono.github.io",

  author: {
    name: "APImonO",
    url: "https://github.com/APImonO",
  },

  logo: "/avatar.webp",
  repo: "APImonO/APImonO.github.io",
  docsDir: "src",

  locales: {
    "/": {
      navbar: enNavbar,
      footer: footerEn,
      displayFooter: true,
    },
    "/zh/": {
      navbar: zhNavbar,
      footer: footerZh,
      displayFooter: true,
    },
  },

  copyright: false,

  markdown: {
    align: true,
    attrs: true,
    codeTabs: true,
    figure: true,
    gfm: true,
    imgLazyload: true,
    imgSize: true,
    mark: true,
    sub: true,
    sup: true,
    tabs: true,
    tasklist: true,
    vPre: true,
  },

  plugins: {
    ...(commentsReady
      ? {
          comment: {
            provider: "Giscus",
            repo: giscusConfig.repo as `${string}/${string}`,
            repoId: giscusConfig.repoId,
            category: giscusConfig.category,
            categoryId: giscusConfig.categoryId,
            comment: false,
            // 英文/中文留言板用同一个 term（frontmatter 里的 commentID），共享同一条 Discussion 线程
            mapping: "specific",
            inputPosition: "top",
            reactionsEnabled: true,
            lightTheme: "light",
            darkTheme: "dark",
          },
        }
      : {}),
    icon: {
      prefix: "fa6-solid:",
      // 图标打包进站点，不依赖外部 CDN / Iconify API
      offline: true,
      scan: {
        scanner: () => [
          "house",
          "folder-open",
          "database",
          "cube",
          "code",
          "comment-dots",
          "fa6-brands:github",
        ],
      },
    },
  },
});
