// Writes the parts of the site that search engines and AI assistants should see without running JavaScript:
// one real page per project, the project list and board on the home page, sitemap.xml and llms.txt.
// Runs on GitHub before every publish. By hand: node tools/pages.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const SITE = "https://iamreyansh.github.io/", AUTHOR = { "@type": "Person", name: "Iamreyansh", url: SITE, sameAs: ["https://github.com/Iamreyansh"] };
const at = (f) => new URL(`../${f}`, import.meta.url), read = (f) => readFileSync(at(f), "utf8"), write = (f, s) => writeFileSync(at(f), s);
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const plain = (s) => s.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").trim();
const ld = (o) => `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", ...o }).replace(/</g, "\\u003c")}</script>`;
const between = (s, name, inner) => { const re = new RegExp(`<!--${name}-->[\\s\\S]*?<!--/${name}-->`); if (!re.test(s)) throw new Error(`index.html lost its ${name} markers`); return s.replace(re, () => `<!--${name}-->${inner}<!--/${name}-->`); };

const data = { window: {} };
for (const f of ["projects", "pinned", "posts"]) runInNewContext(read(`data/${f}.js`), data);
const { PROJECTS, PINNED = [], POSTS = [] } = data.window;

// project pages: the same template project.html runs in the browser, run here once per project
const page = read("project.html"), script = page.match(/<script>\s*(\{[\s\S]*?\n\})\s*<\/script>/)[1];
for (const p of PROJECTS) {
  const main = {}, doc = { title: "", getElementById: () => main };
  runInNewContext(script, { PROJECTS, URLSearchParams, document: doc, location: { search: `?p=${p.id}` } });
  const url = `${SITE}${p.id}.html`, title = `${p.name}: ${p.seo}`, own = p.links.find(([, u]) => /github\.com\/Iamreyansh\/[^/]+$/.test(u))?.[1];
  const head = `<title>${esc(title)}</title>\n<meta name="description" content="${esc(p.what)}">\n<link rel="canonical" href="${url}"><meta property="og:url" content="${url}">\n${ld({ "@type": own ? "SoftwareSourceCode" : "CreativeWork", name: p.name, headline: title, description: p.what, url, author: AUTHOR, ...(own && { codeRepository: own }) })}`;
  write(`${p.id}.html`, page.replace('<meta name="robots" content="noindex">\n', "").replace(/<title>[^<]*<\/title>/, () => head).replace(/(property="og:title" content=")[^"]*/, (_, a) => a + esc(title)).replace(/(property="og:description" content=")[^"]*/, (_, a) => a + esc(p.lead))
    .replace('<main id="m"></main>', () => `<main id="m">${main.innerHTML}</main>`).replace(/<script src="data\/projects\.js"><\/script>\s*<script>[\s\S]*?\n\}\s*<\/script>\n/, ""));
}

// home page
let home = read("index.html");
home = between(home, "work", PROJECTS.map((p) => `<section><h2>${p.name}</h2><p>${p.tag} ${p.lead}</p><a href="${p.id}.html">How I built ${p.name}</a></section>`).join(""));
home = between(home, "board", [...POSTS, ...PINNED].map((p) => `<h3>${esc(p.title)}</h3><p>${esc(p.text)}</p>`).join(""));
const faq = [...home.matchAll(/<li class="qa"><h3>([\s\S]*?)<\/h3><p>([\s\S]*?)<\/p>/g)].map((m) => [plain(m[1]), plain(m[2])]);
home = between(home, "ld", ld({ "@graph": [{ "@type": "WebSite", name: "Software, mostly on purpose", url: SITE, author: AUTHOR }, { "@type": "ProfilePage", url: SITE, mainEntity: { ...AUTHOR, description: "Software developer. Makes desktop, Android and web apps." } },
  { "@type": "FAQPage", url: SITE, mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }] }));
write("index.html", home);

write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${["", ...PROJECTS.map((p) => `${p.id}.html`)].map((u) => `<url><loc>${SITE}${u}</loc></url>`).join("\n")}\n</urlset>\n`);
write("llms.txt", `# Iamreyansh: software, mostly on purpose\n\n> A sarcastic, interactive developer portfolio with a playable game and a button that feeds the site to a black hole.\n\n## Projects\n\n${PROJECTS.map((p) => `- [${p.name}](${SITE}${p.id}.html): ${p.what}`).join("\n")}\n\n## Questions\n\n${faq.map(([q, a]) => `### ${q}\n\n${a}`).join("\n\n")}\n`);
console.log(`${PROJECTS.length} project pages, ${faq.length} questions`);
