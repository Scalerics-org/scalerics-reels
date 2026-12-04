import http from "node:http"; import fs from "node:fs"; import path from "node:path"; import { createRequire } from "node:module";
const require = createRequire("/opt/node-tools/node_modules/"); const { chromium } = require("playwright-core");
const srv = http.createServer((q, r) => { const f = path.join(process.cwd(), decodeURIComponent(q.url.split("?")[0])); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "content-type": f.endsWith(".js") ? "text/javascript" : f.endsWith(".html") ? "text/html" : "application/octet-stream" }); fs.createReadStream(f).pipe(r); });
await new Promise((ok) => srv.listen(0, ok));
const nav = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium-1243/chrome-linux64/chrome", args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const pg = await nav.newPage({ viewport: { width: 1080, height: 1920 } }); pg.on("pageerror", (e) => console.error("ERR", e.message));
await pg.goto(`http://localhost:${srv.address().port}/index.html`); await pg.waitForFunction(() => !!window.__pick, null, { timeout: 120000 });
for (const q of process.argv.slice(2)) { const [t, x, y] = q.split(",").map(Number); console.log(q, JSON.stringify(await pg.evaluate(([t, x, y]) => window.__pick(t, x, y), [t, x, y]))); }
await nav.close(); srv.close();
