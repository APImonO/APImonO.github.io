import { hopeTheme } from "vuepress-theme-hope";

import navbar from "./navbar.js";

export default hopeTheme({
  hostname: "https://apimono.github.io",

  author: {
    name: "APImonO",
    url: "https://github.com/APImonO",
  },

  logo: "/logo.svg",
  repo: "APImonO/APImonO.github.io",
  docsDir: "src",

  navbar,

  footer: "© 2026 APImonO · 用 VuePress Theme Hope 搭建",
  displayFooter: true,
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
          "fa6-brands:github",
        ],
      },
    },
  },
});
