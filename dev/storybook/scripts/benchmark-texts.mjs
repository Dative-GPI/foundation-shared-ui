// Compare le montage de composants qui affichent du texte (story `Tests/Benchmark/Texts`) entre deux builds
// Storybook statiques. Lancé par benchmark-texts.sh : voir ce script pour l'usage.
//
//   node benchmark-texts.mjs <build A> <build B> [<composant>:<nombre>...]
//
// Variables : THROTTLE (ralentissement CPU, 4 par défaut), RUNS (montages mesurés par version, 30 par défaut), OUT
// (fichier JSON Lines où ajouter les résultats).
import { appendFileSync, createReadStream, existsSync, statSync } from "fs";
import { createServer } from "http";
import { extname, join } from "path";
import { chromium } from "playwright";

const THROTTLE = Number(process.env.THROTTLE || 4);
const RUNS = Number(process.env.RUNS || 30);
const WARMUP = 2;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".woff": "font/woff", ".woff2": "font/woff2" };

const [buildA, buildB, ...specArgs] = process.argv.slice(2);
const specs = specArgs.length > 0 ? specArgs : ["FSText:2000", "FSSpan:2000", "FSTextField:300", "FSText:360"];

const serve = (dir) => createServer((request, response) => {
  const path = join(dir, decodeURIComponent(new URL(request.url, "http://localhost").pathname));
  if (!existsSync(path) || statSync(path).isDirectory()) {
    response.writeHead(404).end();
    return;
  }
  response.writeHead(200, { "Content-Type": TYPES[extname(path)] ?? "application/octet-stream" });
  createReadStream(path).pipe(response);
}).listen(0);

const median = (values) => {
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
};
const round = (value) => Math.round(value * 10) / 10;

const servers = [serve(buildA), serve(buildB)];
const browser = await chromium.launch();

for (const spec of specs) {
  const [component, count] = spec.split(":");
  const pages = [];
  for (const server of servers) {
    const page = await (await browser.newContext({ viewport: { width: 1280, height: 900 } })).newPage();
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message.slice(0, 200)));
    page.on("console", (message) => {
      if (message.type() === "error" || message.text().includes("[Vue warn]")) {
        errors.push(message.text().slice(0, 200));
      }
    });
    await page.goto(`http://localhost:${server.address().port}/iframe.html?id=tests-benchmark-texts--mount&args=component:${component};count:${count}&viewMode=story`, { waitUntil: "networkidle" });
    await page.waitForFunction(() => window.textsBenchmark, null, { timeout: 60000 });
    await page.waitForTimeout(1000);
    const cdp = await page.context().newCDPSession(page);
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: THROTTLE });
    pages.push({ page, errors, runs: [] });
  }
  // Un montage dans A, un dans B, à tour de rôle : la charge de la machine pèse autant sur les deux.
  for (let i = 0; i < WARMUP + RUNS; i++) {
    for (const version of pages) {
      const run = await version.page.evaluate(() => window.textsBenchmark.mount());
      if (i >= WARMUP) {
        version.runs.push(run);
      }
    }
  }
  const summary = ({ runs }) => ({
    scriptMs: round(median(runs.map((run) => run.scriptMs))),
    styleLayoutMs: round(median(runs.map((run) => run.styleLayoutMs))),
    firstPaintMs: round(median(runs.map((run) => run.firstPaintMs))),
    setProperty: runs[0].setProperty
  });
  // Rapport B / A, médiane des rapports entre montages voisins.
  const ratio = (key) => round(100 * median(pages[1].runs.map((run, i) => run[key] / pages[0].runs[i][key])));
  const result = {
    component, count: Number(count), throttle: THROTTLE, runs: RUNS,
    A: summary(pages[0]),
    B: summary(pages[1]),
    BonA: { scriptPercent: ratio("scriptMs"), styleLayoutPercent: ratio("styleLayoutMs"), firstPaintPercent: ratio("firstPaintMs") },
    errors: [...new Set(pages.flatMap((version) => version.errors))].slice(0, 5)
  };
  if (process.env.OUT) {
    appendFileSync(process.env.OUT, JSON.stringify(result) + "\n");
  }
  console.log([
    `${count} ${component}, ${RUNS} montages par version, CPU ralenti ${THROTTLE} fois`,
    `  script               A ${result.A.scriptMs} ms, B ${result.B.scriptMs} ms (B/A ${result.BonA.scriptPercent} %)`,
    `  style, mise en page  A ${result.A.styleLayoutMs} ms, B ${result.B.styleLayoutMs} ms (B/A ${result.BonA.styleLayoutPercent} %)`,
    `  première peinture    A ${result.A.firstPaintMs} ms, B ${result.B.firstPaintMs} ms (B/A ${result.BonA.firstPaintPercent} %)`,
    `  setProperty          A ${result.A.setProperty}, B ${result.B.setProperty}`,
    ...result.errors.map((error) => `  erreur : ${error}`)
  ].join("\n"));
  await Promise.all(pages.map((version) => version.page.context().close()));
}

await browser.close();
servers.forEach((server) => server.close());
