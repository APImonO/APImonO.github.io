import { navbar } from "vuepress-theme-hope";

export default navbar([
  { text: "主页", icon: "house", link: "/" },
  { text: "留言板", icon: "comment-dots", link: "/guestbook/" },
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
