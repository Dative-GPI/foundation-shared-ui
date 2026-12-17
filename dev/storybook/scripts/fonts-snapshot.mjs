// Relève, pour chaque story d'un build Storybook statique, la police calculée de chaque élément affiché, après le
// rendu et la fonction play. Lancé par fonts-snapshot.sh : voir ce script pour l'usage.
//
//   node fonts-snapshot.mjs <build> <relevé.json>
//
// Variables : WIDTH (largeur de la fenêtre, 1280 par défaut), PARALLEL (pages ouvertes à la fois, 6 par défaut),
// FILTER (ne relever que les stories dont l'id contient ce texte).
import { createReadStream, existsSync, readFileSync, statSync, writeFileSync } from "fs";
import { createServer } from "http";
import { extname, join } from "path";
import { chromium } from "playwright";

const [build, out] = process.argv.slice(2);
const WIDTH = Number(process.env.WIDTH || 1280);
const PARALLEL = Number(process.env.PARALLEL || 6);
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".woff": "font/woff", ".woff2": "font/woff2" };

const server = createServer((request, response) => {
  const path = join(build, decodeURIComponent(new URL(request.url, "http://localhost").pathname));
  if (!existsSync(path) || statSync(path).isDirectory()) {
    response.writeHead(404).end();
    return;
  }
  response.writeHead(200, { "Content-Type": TYPES[extname(path)] ?? "application/octet-stream" });
  createReadStream(path).pipe(response);
}).listen(0);
const base = `http://localhost:${server.address().port}`;

// Seules les stories testées : celles qui ne le sont pas (`!test`, les bancs d'essai) n'affichent rien de stable.
const index = JSON.parse(readFileSync(join(build, "index.json"), "utf8"));
const ids = Object.values(index.entries)
  .filter((entry) => entry.type === "story" && entry.tags?.includes("test"))
  .map((entry) => entry.id)
  .filter((id) => !process.env.FILTER || id.includes(process.env.FILTER))
  .sort();

// Exécuté dans la page. Chaque élément affiché est noté par son chemin dans le DOM, avec : ses classes fs-*, v-* et
// text-*, s'il contient lui-même du texte, puis sa taille, son interligne, son espacement, sa graisse et sa famille.
const capture = () => {
  const properties = ["fontSize", "lineHeight", "letterSpacing", "fontWeight", "fontFamily"];
  const elements = {};
  const walk = (element, path) => {
    const style = getComputedStyle(element);
    if (style.display !== "none") {
      const classes = [...element.classList].filter((name) => /^(fs-|v-|text-)/.test(name) && !/--(active|focused|hover|selected)/.test(name)).sort().join(".");
      const ownText = [...element.childNodes].some((node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim() !== "")
        || ["INPUT", "TEXTAREA", "BUTTON"].includes(element.tagName);
      elements[path] = [classes, ownText ? 1 : 0, ...properties.map((property) => style[property])].join("|");
    }
    [...element.children].forEach((child, i) => {
      if (!["SCRIPT", "STYLE", "LINK", "svg"].includes(child.tagName)) {
        walk(child, `${path}>${child.tagName.toLowerCase()}${i}`);
      }
    });
  };
  walk(document.body, "body");
  return elements;
};

const browser = await chromium.launch();
const snapshot = {};
const queue = [...ids];
const worker = async () => {
  const context = await browser.newContext({ viewport: { width: WIDTH, height: 900 } });
  while (queue.length > 0) {
    const id = queue.shift();
    const page = await context.newPage();
    try {
      await page.goto(`${base}/iframe.html?id=${id}&viewMode=story`, { waitUntil: "networkidle", timeout: 30000 });
      // Attend la fin de la fonction play, quand le preview de Storybook expose son avancement.
      await page.waitForFunction(() => {
        const phase = window.__STORYBOOK_PREVIEW__?.currentRender?.phase;
        return phase == null
          ? document.querySelector("#storybook-root")?.childElementCount > 0
          : ["completed", "finished", "errored", "aborted", "played"].includes(phase);
      }, null, { timeout: 20000 }).catch(() => {});
      await page.waitForTimeout(800);
      await page.evaluate(() => document.fonts.ready);
      snapshot[id] = await page.evaluate(capture);
    }
    catch (error) {
      snapshot[id] = { failure: String(error.message ?? error).slice(0, 200) };
    }
    await page.close();
  }
  await context.close();
};
await Promise.all(Array.from({ length: PARALLEL }, worker));

writeFileSync(out, JSON.stringify(snapshot));
const failures = Object.values(snapshot).filter((story) => story.failure).length;
console.log(`${ids.length} stories relevées à ${WIDTH} px de large, ${failures} en échec : ${out}`);
await browser.close();
server.close();
