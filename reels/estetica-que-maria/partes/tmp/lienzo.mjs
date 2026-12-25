// prueba del lienzo: node partes/tmp/lienzo.mjs → renders/tmp/cua-*.png
import fs from "node:fs"; import http from "node:http"; import path from "node:path"; import { createRequire } from "node:module";
const { chromium } = createRequire("/opt/node-tools/node_modules/")("playwright-core");
fs.writeFileSync("renders/tmp/cua.html", `<meta charset=utf-8><style>@font-face{font-family:"Lexend";font-weight:100 900;src:url("/assets/fonts/Lexend-var.woff2")}</style><canvas id=c width=1400 height=1500></canvas><canvas id=d width=1400 height=1500></canvas><script type=module>import * as THREE from "/assets/vendor/three/three.module.js";
const F=(w,s)=>w+' '+s+'px "Lexend"'; for(const w of [600,800]) await document.fonts.load(F(w,40));
${fs.readFileSync("partes/src/03b-cuaderno.js","utf8")}
dibujarCuaderno(c.getContext("2d")); dibujarCuaderno(d.getContext("2d")); repasarO(d.getContext("2d"),1); window.O=OJO; window.ok=1;</script>`);
const srv=http.createServer((q,r)=>{const f=path.join(process.cwd(),q.url.split("?")[0]);if(!fs.existsSync(f)){r.writeHead(404);return r.end();}r.writeHead(200,{"content-type":{".html":"text/html",".js":"text/javascript",".woff2":"font/woff2"}[path.extname(f)]});fs.createReadStream(f).pipe(r);});
await new Promise(k=>srv.listen(0,k));
const nav=await chromium.launch({executablePath:"/opt/pw-browsers/chromium-1243/chrome-linux64/chrome"}); const pg=await nav.newPage(); pg.on("pageerror",e=>console.log("ERR",e.message));
await pg.goto(`http://localhost:${srv.address().port}/renders/tmp/cua.html`); await pg.waitForFunction("window.ok");
for(const k of ["c","d"]) fs.writeFileSync(`renders/tmp/cua-${k}.png`,Buffer.from(await pg.evaluate(k=>document.getElementById(k).toDataURL().split(",")[1],k),"base64"));
console.log(JSON.stringify(await pg.evaluate("window.O"))); await nav.close(); srv.close();
