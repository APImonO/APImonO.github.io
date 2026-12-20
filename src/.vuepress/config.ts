import { defineUserConfig } from "vuepress";

import theme from "./theme.js";

export default defineUserConfig({
  base: "/",

  lang: "zh-CN",
  title: "APImonO",
  description: "APImonO 的个人主页：一些开源小工具，以及正在折腾的东西。",

  head: [
    ["link", { rel: "icon", href: "/logo.svg", type: "image/svg+xml" }],
    ["meta", { name: "theme-color", content: "#4f6ef7" }],
  ],

  theme,
});
