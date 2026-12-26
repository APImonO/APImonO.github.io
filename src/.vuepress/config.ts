import { defineUserConfig } from "vuepress";

import theme from "./theme.js";

export default defineUserConfig({
  base: "/",

  locales: {
    "/": {
      lang: "en-US",
      title: "APImonO",
      description:
        "APImonO's personal homepage: open-source tools and things I'm tinkering with.",
    },
    "/zh/": {
      lang: "zh-CN",
      title: "APImonO",
      description: "APImonO 的个人主页：一些开源小工具，以及正在折腾的东西。",
    },
  },

  head: [
    ["link", { rel: "icon", href: "/favicon.ico", sizes: "any" }],
    ["meta", { name: "theme-color", content: "#05060b" }],
  ],

  theme,
});
