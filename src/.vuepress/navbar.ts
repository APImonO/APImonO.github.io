import { navbar } from "vuepress-theme-hope";

export const enNavbar = navbar([
  { text: "Home", icon: "house", link: "/" },
  { text: "Guestbook", icon: "comment-dots", link: "/guestbook/" },
  {
    text: "Projects",
    icon: "folder-open",
    link: "https://github.com/APImonO?tab=repositories",
  },
  {
    text: "GitHub",
    icon: "fa6-brands:github",
    link: "https://github.com/APImonO",
  },
]);

export const zhNavbar = navbar([
  { text: "主页", icon: "house", link: "/zh/" },
  { text: "留言板", icon: "comment-dots", link: "/zh/guestbook/" },
  {
    text: "项目",
    icon: "folder-open",
    link: "https://github.com/APImonO?tab=repositories",
  },
  {
    text: "GitHub",
    icon: "fa6-brands:github",
    link: "https://github.com/APImonO",
  },
]);
