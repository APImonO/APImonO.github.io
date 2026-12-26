import { defineClientConfig } from "vuepress/client";

import GuestbookNotice from "./components/GuestbookNotice.vue";
import ProjectList from "./components/ProjectList.vue";

export default defineClientConfig({
  enhance({ app }) {
    app.component("GuestbookNotice", GuestbookNotice);
    app.component("ProjectList", ProjectList);
  },
});
