<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { useRoute } from "vuepress/client";

import projectsData from "../data/projects.json";

interface Project {
  name: string;
  description: string;
  htmlUrl: string;
  homepage: string | null;
  language: string | null;
  stars: number;
  forks: number;
  license: string | null;
  topics: string[];
  pushedAt: string | null;
}

interface RawRepo {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  license: { spdx_id?: string | null } | null;
  topics?: string[];
  pushed_at: string | null;
  fork: boolean;
}

const GITHUB_USER = "APImonO";
const MAX_REPOS = 12;
const CACHE_TTL = 10 * 60 * 1000;
const CACHE_KEY = "apimono-github-projects-v1";
const EXCLUDE = new Set([`${GITHUB_USER}.github.io`]);

const source = projectsData.source as string;

// 构建时写入的数据：首屏直接显示，也是实时抓取失败时的兜底
const baked = projectsData as {
  fetchedAt: string | null;
  repos: Project[];
};
const repos = ref<Project[]>(baked.repos ?? []);
const fetchedAt = ref<string | null>(baked.fetchedAt);

function toProject(repo: RawRepo): Project {
  return {
    name: repo.name,
    description: repo.description ?? "",
    htmlUrl: repo.html_url,
    homepage: repo.homepage || null,
    language: repo.language ?? null,
    stars: repo.stargazers_count ?? 0,
    forks: repo.forks_count ?? 0,
    license:
      repo.license &&
      repo.license.spdx_id &&
      repo.license.spdx_id !== "NOASSERTION"
        ? repo.license.spdx_id
        : null,
    topics: Array.isArray(repo.topics) ? repo.topics : [],
    pushedAt: repo.pushed_at ?? null,
  };
}

function normalize(raw: RawRepo[]): Project[] {
  return raw
    .filter((repo) => !repo.fork && !EXCLUDE.has(repo.name))
    .sort(
      (a, b) =>
        new Date(b.pushed_at ?? 0).getTime() -
        new Date(a.pushed_at ?? 0).getTime(),
    )
    .slice(0, MAX_REPOS)
    .map(toProject);
}

// 打开页面时实时抓取；失败（限流 / 断网）就继续显示构建时的数据
onMounted(async () => {
  if (typeof window === "undefined") return;

  try {
    const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) || "null") as
      | { savedAt: number; fetchedAt: string; repos: Project[] }
      | null;
    if (
      cached &&
      Array.isArray(cached.repos) &&
      Date.now() - cached.savedAt < CACHE_TTL
    ) {
      repos.value = cached.repos;
      fetchedAt.value = cached.fetchedAt;
      return;
    }
  } catch {
    // sessionStorage 不可用时忽略缓存，继续实时抓取
  }

  try {
    const res = await fetch(
      `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=pushed&direction=desc&type=owner`,
      { headers: { Accept: "application/vnd.github+json" } },
    );
    if (!res.ok) throw new Error(`GitHub API ${res.status}`);
    const raw = (await res.json()) as RawRepo[];
    const next = normalize(raw);
    if (!next.length) return;

    const now = new Date().toISOString();
    repos.value = next;
    fetchedAt.value = now;
    try {
      sessionStorage.setItem(
        CACHE_KEY,
        JSON.stringify({ savedAt: Date.now(), fetchedAt: now, repos: next }),
      );
    } catch {
      // 写缓存失败不影响展示
    }
  } catch {
    // 实时抓取失败：保留构建时注入的数据
  }
});

// 英文为默认语言，/zh/ 下显示中文
const route = useRoute();
const isZh = computed(() => route.path.startsWith("/zh/"));

const ui = computed(() =>
  isZh.value
    ? {
        noDesc: "这个仓库还没有写描述。",
        empty: "暂时没有可显示的公开项目，去 ",
        emptyTail: " 看看吧。",
        foot: "数据自动抓取自",
        updated: "更新于",
      }
    : {
        noDesc: "This repository doesn't have a description yet.",
        empty: "No public projects to show yet — check out ",
        emptyTail: ".",
        foot: "Data pulled automatically from",
        updated: "Updated",
      },
);

const langColors: Record<string, string> = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  Python: "#3572a5",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Vue: "#41b883",
  Java: "#b07219",
  Kotlin: "#a97bff",
  "C++": "#f34b7d",
  C: "#555555",
  Go: "#00add8",
  Rust: "#dea584",
  Shell: "#89e051",
  Dart: "#00b4ab",
};

const langColor = (language: string | null) =>
  (language && langColors[language]) || "#8b949e";

const fmtDate = (iso: string | null) => {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};
</script>

<template>
  <div class="project-board">
    <div v-if="repos.length" class="project-grid">
      <a
        v-for="repo in repos"
        :key="repo.name"
        class="project-card no-external-link-icon"
        :href="repo.htmlUrl"
        target="_blank"
        rel="noopener noreferrer"
      >
        <div class="project-head">
          <span class="project-name">{{ repo.name }}</span>
          <span class="project-go" aria-hidden="true">↗</span>
        </div>
        <p class="project-desc">{{ repo.description || ui.noDesc }}</p>
        <div v-if="repo.topics && repo.topics.length" class="project-topics">
          <span
            v-for="topic in repo.topics.slice(0, 4)"
            :key="topic"
            class="project-topic"
          >{{ topic }}</span>
        </div>
        <div class="project-meta">
          <span v-if="repo.language" class="project-meta-item">
            <i
              class="lang-dot"
              :style="{ backgroundColor: langColor(repo.language) }"
            ></i>{{ repo.language }}
          </span>
          <span class="project-meta-item">★ {{ repo.stars }}</span>
          <span class="project-meta-item">Fork {{ repo.forks }}</span>
          <span v-if="repo.license" class="project-meta-item">{{ repo.license }}</span>
          <span v-if="repo.pushedAt" class="project-meta-item project-date">
            {{ ui.updated }} {{ fmtDate(repo.pushedAt) }}
          </span>
        </div>
      </a>
    </div>
    <p v-else class="project-empty">
      {{ ui.empty }}
      <a :href="source" target="_blank" rel="noopener noreferrer">GitHub</a>{{ ui.emptyTail }}
    </p>

    <p class="project-foot">
      {{ ui.foot }}
      <a :href="source" target="_blank" rel="noopener noreferrer">GitHub</a>
      <template v-if="fetchedAt"> · {{ ui.updated }} {{ fmtDate(fetchedAt) }}</template>
    </p>
  </div>
</template>

<style scoped>
.project-board {
  margin: 20px 0 8px;
}

.project-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}

@media (max-width: 720px) {
  .project-grid {
    grid-template-columns: 1fr;
  }
}

.project-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 20px 22px;
  border: 1px solid var(--vp-c-border, #e2e5ea);
  border-radius: 18px;
  background: var(--vp-c-bg-soft, #f7f8fa);
  color: inherit;
  text-decoration: none;
  transition:
    transform 0.18s ease,
    border-color 0.18s ease,
    box-shadow 0.18s ease;
}

.project-card:hover {
  transform: translateY(-4px);
  border-color: var(--vp-c-accent, #087cfa);
  box-shadow: 0 16px 36px rgba(8, 30, 80, 0.14);
  text-decoration: none;
}

.project-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.project-name {
  font-size: 1.18rem;
  font-weight: 700;
  color: var(--vp-c-text, #1b1f24);
  overflow-wrap: anywhere;
}

.project-go {
  flex: none;
  font-size: 1.1rem;
  color: var(--vp-c-text-mute, #6b7280);
  transition:
    transform 0.18s ease,
    color 0.18s ease;
}

.project-card:hover .project-go {
  transform: translate(2px, -2px);
  color: var(--vp-c-accent, #087cfa);
}

.project-desc {
  flex: 1;
  margin: 0;
  font-size: 0.95rem;
  line-height: 1.65;
  color: var(--vp-c-text-mute, #5b6472);
}

.project-topics {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.project-topic {
  padding: 2px 9px;
  border-radius: 999px;
  background: rgba(8, 124, 250, 0.1);
  color: var(--vp-c-accent, #087cfa);
  font-size: 0.76rem;
}

.project-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 14px;
  margin-top: 2px;
  color: var(--vp-c-text-mute, #6b7280);
  font-size: 0.82rem;
}

.project-meta-item {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  white-space: nowrap;
}

.lang-dot {
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
}

.project-date {
  margin-left: auto;
}

.project-empty {
  margin: 12px 0;
  color: var(--vp-c-text-mute, #6b7280);
}

.project-foot {
  margin: 14px 0 0;
  color: var(--vp-c-text-mute, #6b7280);
  font-size: 0.82rem;
  text-align: right;
}
</style>
