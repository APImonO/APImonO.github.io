<script setup lang="ts">
import { giscusConfig } from "../giscus.js";

const ready = Boolean(giscusConfig.repoId && giscusConfig.categoryId);
</script>

<template>
  <div v-if="!ready" class="guestbook-notice">
    <strong>留言板待接入：</strong>部署到 GitHub 并完成 Giscus 配置（开启
    Discussions、安装 Giscus App）后，这里会显示评论区。留言需要登录 GitHub 账号。
  </div>
</template>
