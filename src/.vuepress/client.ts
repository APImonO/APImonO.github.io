import { defineClientConfig } from "vuepress/client";

import GuestbookNotice from "./components/GuestbookNotice.vue";

export default defineClientConfig({
  enhance({ app }) {
    app.component("GuestbookNotice", GuestbookNotice);
  },
});
