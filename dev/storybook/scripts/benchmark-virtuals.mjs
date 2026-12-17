// Mesure une implémentation des stories `Tests/Virtuals/Benchmark` dans Chromium, CPU ralenti.
// Lancé par benchmark-virtuals.sh (une exécution par cas) : voir ce script pour l'usage.
//
//   node benchmark-virtuals.mjs <story>:<implementation>[:<count>]
//
// Variables : BASE (Storybook, http://localhost:6006 par défaut), THROTTLE (ralentissement CPU, 4
// par défaut), OUT (fichier JSON Lines où ajouter le résultat).
import { appendFileSync } from "fs";
import { chromium } from "playwright";

const THROTTLE = Number(process.env.THROTTLE || 4);
const BASE = process.env.BASE || "http://localhost:6006";
// Une image tient en 16,7 ms à 60 Hz : au-delà de deux images, elle est comptée comme saccadée.
const JANKY_FRAME_MS = 34;

const stats = (values) => {
  const sorted = [...values].sort((a, b) => a - b);
  return {
    avg: values.reduce((a, b) => a + b, 0) / values.length,
    p95: sorted[Math.min(sorted.length - 1, Math.floor(0.95 * sorted.length))],
    max: sorted[sorted.length - 1]
  };
};

const format = (value, digits = 0) => value == null ? "-" : value.toFixed(digits);
const percent = (value) => value == null ? "-" : `${(value * 100).toFixed(0)} %`;

const [story, implementation, count] = process.argv[2].split(":");
const result = { story, implementation, count: count ? Number(count) : null, throttle: THROTTLE };
const errors = [];

const browser = await chromium.launch(process.env.HOST_IP ? { args: [`--host-resolver-rules=MAP localhost ${process.env.HOST_IP}`] } : {});
const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
const page = await context.newPage();
page.on("pageerror", e => errors.push(e.message));
page.on("console", m => {
  if (m.type() === "error" || (m.type() === "warning" && m.text().includes("[Vue warn]"))) {
    errors.push(m.text().slice(0, 200));
  }
});
const cdp = await context.newCDPSession(page);
const heap = async () => {
  await cdp.send("HeapProfiler.collectGarbage");
  return (await cdp.send("Runtime.getHeapUsage")).usedSize / 1048576;
};

// Défile de `step` px à chaque image (aller-retour aux extrémités) et mesure la durée des images.
const scrollPhase = (step, frames) => page.evaluate(async ({ step, frames }) => {
  const benchmark = window.virtualsBenchmark;
  const element = benchmark.scroller();
  const deltas = [];
  let blankFrames = 0;
  let direction = 1;
  let blockingMs = 0;
  let last = await benchmark.afterPaint();
  const observer = new PerformanceObserver(list => list.getEntries().forEach(e => blockingMs += e.duration - 50));
  observer.observe({ type: "longtask" });
  for (let i = 0; i < frames; i++) {
    const max = element.scrollHeight - element.clientHeight;
    if (element.scrollTop + step * direction > max || element.scrollTop + step * direction < 0) {
      direction = -direction;
    }
    element.scrollTop += step * direction;
    const time = await benchmark.afterPaint();
    deltas.push(time - last);
    last = time;
    if (benchmark.probes().blank > 0) {
      blankFrames++;
    }
  }
  observer.disconnect();
  return { deltas, blankFrames, blockingMs };
}, { step, frames });

// Recherche (story table-search) : tape `term` lettre par lettre, au rythme d'une frappe rapide. Pour chaque lettre, le
// temps de l'appui jusqu'à l'image qui affiche la liste cherchée, et la plus longue tâche pendant la frappe (CA-3).
const searchPhase = async (term) => {
  await page.evaluate(() => {
    const benchmark = window.virtualsBenchmark;
    const input = benchmark.root().querySelector("input");
    const measures = { latencies: [], longestTask: 0 };
    let pressedAt = 0;
    input.addEventListener("keydown", () => pressedAt = performance.now(), { capture: true });
    // La liste cherche pendant les microtâches de l'événement `input` : l'image suivante affiche son résultat.
    input.addEventListener("input", () => {
      const start = pressedAt;
      benchmark.afterPaint().then(() => measures.latencies.push(performance.now() - start));
    }, { capture: true });
    new PerformanceObserver(list => list.getEntries().forEach(entry => measures.longestTask = Math.max(measures.longestTask, entry.duration))).observe({ type: "longtask" });
    window.searchMeasures = measures;
  });
  await page.locator("[data-benchmark-root] input").first().focus();
  for (let index = 0; index < term.length; index++) {
    await page.keyboard.type(term[index]);
    await page.waitForFunction(typed => window.searchMeasures.latencies.length >= typed, index + 1);
    await page.waitForTimeout(150);
  }
  const { latencies, longestTask } = await page.evaluate(() => window.searchMeasures);
  const s = stats(latencies);
  return { avgKeystroke: s.avg, maxKeystroke: s.max, longestTask, keystrokes: latencies.map(latency => Math.round(latency)) };
};

try {
  const args = `implementation:${implementation}${count ? `;count:${count}` : ""}`;
  await page.goto(`${BASE}/iframe.html?id=tests-virtuals-benchmark--${story}&args=${args}&viewMode=story`, { waitUntil: "networkidle" });
  await page.waitForFunction(() => window.virtualsBenchmark, null, { timeout: 30000 });
  const baseHeap = await heap();
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: THROTTLE });

  result.mountMs = await page.evaluate(() => window.virtualsBenchmark.mount());
  if (result.mountMs == null) {
    result.unsupported = true;
  }
  else if (story === "table-search") {
    result.domNodes = await page.evaluate(() => window.virtualsBenchmark.root().querySelectorAll("*").length);
    // « 1999 » : la liste entière aux deux premières frappes (les colonnes s'appellent « Column 1 » à « Column 30 »),
    // puis 12 lignes, puis une.
    result.search = await searchPhase("1999");
  }
  else {
    result.domNodes = await page.evaluate(() => window.virtualsBenchmark.root().querySelectorAll("*").length);
    result.heapMB = (await heap()) - baseHeap;

    // Molette : petits pas ; lancé : grands pas, comme un défilement rapide au pavé tactile.
    for (const [name, step, frames] of [["wheel", 40, 150], ["fling", 400, 100]]) {
      const { deltas, blankFrames, blockingMs } = await scrollPhase(step, frames);
      const s = stats(deltas);
      result[name] = {
        avgFrame: s.avg,
        p95Frame: s.p95,
        maxFrame: s.max,
        jankyFrames: deltas.filter(d => d > JANKY_FRAME_MS).length / deltas.length,
        blankFrames: blankFrames / frames,
        blockingMs
      };
    }

    // Sauts à des positions pseudo-aléatoires (graine fixe) : nombre d'images avant d'être rempli.
    result.jumps = await page.evaluate(async () => {
      const benchmark = window.virtualsBenchmark;
      const element = benchmark.scroller();
      let blankFirst = 0;
      let framesToFill = 0;
      let neverFilled = 0;
      let seed = 42;
      const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      for (let i = 0; i < 20; i++) {
        element.scrollTop = random() * (element.scrollHeight - element.clientHeight);
        let frames = 0;
        await benchmark.afterPaint();
        while (benchmark.probes().blank > 0 && frames < 30) {
          frames++;
          await benchmark.afterPaint();
        }
        blankFirst += frames > 0 ? 1 : 0;
        neverFilled += frames >= 30 ? 1 : 0;
        framesToFill += frames;
      }
      return { blankFirstFrame: blankFirst / 20, avgFramesToFill: framesToFill / 20, neverFilled };
    });

    await page.evaluate(() => window.virtualsBenchmark.scroller().scrollTop = 0);
    await page.evaluate(() => window.virtualsBenchmark.afterPaint());
    result.insertFirstMs = await page.evaluate(() => window.virtualsBenchmark.insertFirst());
    result.reloadMs = await page.evaluate(() => window.virtualsBenchmark.reload());
    result.heapAfterMB = (await heap()) - baseHeap;
  }
}
catch (e) {
  result.failure = String(e.message ?? e).slice(0, 300);
}
result.errors = [...new Set(errors)].slice(0, 5);
await browser.close();

if (process.env.OUT) {
  appendFileSync(process.env.OUT, JSON.stringify(result) + "\n");
}
const { wheel = {}, fling = {}, jumps = {}, search } = result;
console.log((result.unsupported ? [
  `${story} ${implementation}${count ? ` ${count}` : ""}`,
  "non pris en charge"
] : search ? [
  `${story} ${implementation}${count ? ` ${count}` : ""}`,
  `montage ${format(result.mountMs)} ms, ${format(result.domNodes)} nœuds`,
  `recherche ${format(search.avgKeystroke)} ms par frappe en moyenne, ${format(search.maxKeystroke)} au plus (${search.keystrokes.join(", ")}), plus longue tâche ${format(search.longestTask)} ms`,
  ...(result.failure ? [`échec : ${result.failure}`] : []),
  ...(result.errors.length ? [`erreurs : ${result.errors.join(" | ")}`] : [])
] : [
  `${story} ${implementation}${count ? ` ${count}` : ""}`,
  `montage ${format(result.mountMs)} ms, ${format(result.domNodes)} nœuds, ${format(result.heapMB, 1)} Mo`,
  `molette ${format(wheel.avgFrame, 1)} / ${format(wheel.p95Frame, 1)} ms, ${percent(wheel.jankyFrames)} saccadées, ${percent(wheel.blankFrames)} blanches`,
  `lancé ${format(fling.avgFrame, 1)} / ${format(fling.p95Frame, 1)} ms, ${percent(fling.jankyFrames)} saccadées, ${percent(fling.blankFrames)} blanches`,
  `sauts ${percent(jumps.blankFirstFrame)} blancs, ${format(jumps.avgFramesToFill, 1)} images`,
  `insertion ${format(result.insertFirstMs)} ms, rechargement ${format(result.reloadMs)} ms`,
  ...(result.failure ? [`échec : ${result.failure}`] : []),
  ...(result.errors.length ? [`erreurs : ${result.errors.join(" | ")}`] : [])
]).join("\n  "));
