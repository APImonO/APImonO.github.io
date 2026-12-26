<script setup lang="ts">
import { computed } from "vue";
import { useRoute } from "vuepress/client";

import { giscusConfig } from "../giscus.js";

const ready = Boolean(giscusConfig.repoId && giscusConfig.categoryId);

const route = useRoute();
const isZh = computed(() => route.path.startsWith("/zh/"));
</script>

<template>
  <div v-if="!ready" class="guestbook-notice">
    <template v-if="isZh">
      <strong>留言板待接入：</strong>部署到 GitHub 并完成 Giscus 配置（开启
      Discussions、安装 Giscus App）后，这里会显示评论区。留言需要登录 GitHub 账号。
    </template>
    <template v-else>
      <strong>Guestbook setup pending:</strong> the comment box will appear here once
      Giscus is configured (Discussions enabled and the Giscus app installed). Sign in
      with GitHub to post.
    </template>
  </div>
</template>
