// Turns your GitHub issues into posts, and your contribution graph into the game level.
// Runs on GitHub by itself (see .github/workflows/update.yml). By hand: node tools/update.mjs owner/repo
import { writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";

const TYPES = { "Working on": "now", "Up next": "next", "Actually finished": "shipped" };

// Only issues opened by the owner count: on a public repo anyone can open one.
export function toPosts(issues, owner) {
  return issues.filter((i) => !i.pull_request && i.user?.login === owner).flatMap((i) => {
    const part = (name) => {
      const v = (i.body ?? "").replace(/\r/g, "").match(new RegExp(`### ${name}\\n+([\\s\\S]*?)(?=\\n### |$)`))?.[1].trim() ?? "";
      return v === "_No response_" ? "" : v;
    };
    const type = TYPES[part("Where does it go\\?")];
    if (!type) return [];
    const link = part("Link");
    return [{ type, title: i.title.trim(), text: part("The details"), date: i.created_at.slice(0, 10), url: /^https:\/\/\S+$/.test(link) ? link : "" }];
  });
}

async function get(url, headers = {}) {
  const res = await fetch(url, { headers, signal: AbortSignal.timeout(20000) });
  if (!res.ok) throw new Error(`${url} answered ${res.status}`);
  return res;
}

export async function year(owner) {
  const html = await (await get(`https://github.com/users/${owner}/contributions`)).text();
  const date = new Map([...html.matchAll(/data-date="([\d-]+)" id="([^"]+)"/g)].map((m) => [m[2], m[1]]));
  const days = [...html.matchAll(/<tool-tip[^>]*for="([^"]+)"[^>]*>\s*(No|[\d,]+) contribution/g)]
    .map((m) => [date.get(m[1]), m[2] === "No" ? 0 : Number(m[2].replace(",", ""))]).filter((d) => d[0]).sort((a, b) => a[0].localeCompare(b[0]));
  if (days.length < 360) throw new Error("GitHub's contribution page changed, so the old level was kept");
  return { total: days.reduce((a, d) => a + d[1], 0), days };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const repo = process.env.GITHUB_REPOSITORY ?? process.argv[2] ?? "";
  const owner = repo.split("/")[0];
  if (!owner) throw new Error("Say which repo: node tools/update.mjs owner/repo");
  const save = (name, key, value) => writeFile(new URL(`../data/${name}.js`, import.meta.url), `// Written by tools/update.mjs\nwindow.${key}=${JSON.stringify(value)};\n`);
  const jobs = [year(owner).then((y) => save("year", "YEAR", y))];
  if (repo.includes("/")) {
    const auth = process.env.GITHUB_TOKEN ? { authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {};
    jobs.push(get(`https://api.github.com/repos/${repo}/issues?state=open&per_page=100&creator=${owner}`, auth).then((r) => r.json())
      .then((list) => { const posts = toPosts(list, owner); return save("posts", "POSTS", posts); }));
  }
  const bad = (await Promise.allSettled(jobs)).filter((r) => r.reason);
  for (const b of bad) console.error(b.reason.message);
  if (bad.length) process.exitCode = 1;
}
