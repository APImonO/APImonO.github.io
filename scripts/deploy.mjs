// 构建站点，并把 src/.vuepress/dist 发布到 gh-pages 分支。
// 用法：pnpm deploy
import { execSync } from "node:child_process";
import { cpSync, existsSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const dist = join(root, "src", ".vuepress", "dist");

const run = (cmd, cwd = root) => execSync(cmd, { cwd, stdio: "inherit" });

// 1. 构建
run("pnpm run docs:build");
if (!existsSync(join(dist, "index.html"))) {
  throw new Error("构建失败：src/.vuepress/dist 里没有 index.html");
}
// 防止 GitHub Pages 用 Jekyll 忽略下划线开头的文件
writeFileSync(join(dist, ".nojekyll"), "");

// 2. 取远程地址
const remote = execSync("git remote get-url origin", { cwd: root, encoding: "utf-8" }).trim();

// 3. 把 dist 推送到 gh-pages 分支（每次用一个全新的临时仓库，避免污染工作区）
const out = mkdtempSync(join(tmpdir(), "personal-site-deploy-"));
try {
  cpSync(dist, out, { recursive: true });
  run("git init -b gh-pages", out);
  run("git add -A", out);
  const message = `deploy: ${new Date().toISOString()}`;
  run(`git commit -m "${message}"`, out);
  run(`git push -f "${remote}" gh-pages`, out);
} finally {
  rmSync(out, { recursive: true, force: true });
}

console.log("已发布到 gh-pages。");
