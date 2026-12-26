// 抓取 APImonO 的 GitHub 公开仓库，写入 src/.vuepress/data/projects.json，
// 供首页的 <ProjectList /> 组件自动展示。每次构建前会自动运行。
//
// 用法：node scripts/fetch-projects.mjs
// 可选环境变量：GITHUB_TOKEN（或 GH_TOKEN）；不设时会先用匿名 API，失败再尝试 gh CLI。
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const outFile = join(root, "src", ".vuepress", "data", "projects.json");
const GITHUB_USER = "APImonO";
const MAX_REPOS = 12;

// 不展示的仓库：自己的个人主页仓库（“关于这个站点”里已有链接）
const EXCLUDE = new Set([`${GITHUB_USER}.github.io`]);

const listUrl = `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=pushed&direction=desc&type=owner`;

async function fetchViaApi() {
  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
  const res = await fetch(listUrl, {
    headers: {
      "User-Agent": "APImonO-personal-site",
      Accept: "application/vnd.github+json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) throw new Error(`GitHub API ${res.status} ${res.statusText}`);
  return res.json();
}

function fetchViaGhCli() {
  const out = execFileSync(
    "gh",
    [
      "api",
      `users/${GITHUB_USER}/repos?per_page=100&sort=pushed&direction=desc&type=owner`,
    ],
    { encoding: "utf-8", timeout: 20000, stdio: ["ignore", "pipe", "ignore"] },
  );
  return JSON.parse(out);
}

function toProject(repo) {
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

let repos;
try {
  repos = await fetchViaApi();
} catch (err) {
  console.warn(
    `[projects] GitHub API 失败：${err.message}，尝试 gh CLI…`,
  );
  try {
    repos = fetchViaGhCli();
  } catch (err2) {
    console.warn(`[projects] gh CLI 也失败：${err2.message}`);
  }
}

if (!repos) {
  if (existsSync(outFile)) {
    console.warn("[projects] 抓取失败，沿用上次缓存的 projects.json");
    process.exit(0);
  }
  mkdirSync(dirname(outFile), { recursive: true });
  writeFileSync(
    outFile,
    JSON.stringify(
      {
        fetchedAt: null,
        source: `https://github.com/${GITHUB_USER}?tab=repositories`,
        repos: [],
      },
      null,
      2,
    ) + "\n",
  );
  console.warn("[projects] 抓取失败且没有缓存，写入空列表");
  process.exit(0);
}

const projects = repos
  .filter((repo) => !repo.fork && !EXCLUDE.has(repo.name))
  .sort(
    (a, b) =>
      new Date(b.pushed_at ?? 0).getTime() -
      new Date(a.pushed_at ?? 0).getTime(),
  )
  .slice(0, MAX_REPOS)
  .map(toProject);

const data = {
  fetchedAt: new Date().toISOString(),
  source: `https://github.com/${GITHUB_USER}?tab=repositories`,
  repos: projects,
};

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, JSON.stringify(data, null, 2) + "\n");
console.log(
  `[projects] 已更新 ${projects.length} 个公开仓库 → src/.vuepress/data/projects.json`,
);
