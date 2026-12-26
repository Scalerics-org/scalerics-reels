// rend.mjs t: mide ms por cuadro apagando cosas (dónde se va el tiempo). Con el candado.
import fs from "node:fs";
const src = fs.readFileSync("prev.mjs", "utf8").replace(/const lista = [\s\S]*$/, `
const t = Number(ts); const med = async (n, f) => { const r = await pg.evaluate(([t, f]) => { const E = window.__tresE; const des = f ? new Function("E", f)(E) : null; let m = []; for (let i = 0; i < 4; i++) m.push(window.__tresDbg(t + i * 0.001).ms); if (des) des(); return m; }, [t, f]); console.log(n, r.join(" ")); };
await med("base", "");
await med("sin sombras", "E.sol.castShadow=false; return ()=>{E.sol.castShadow=true}");
await med("sin relleno y rim", "E.relleno.visible=E.rim.visible=false; return ()=>{E.relleno.visible=E.rim.visible=true}");
await med("sin entorno", "const e=E.scene.environment; E.scene.environment=null; return ()=>{E.scene.environment=e}");
await med("540x960", "E.renderer.setSize(540,960,false); return ()=>E.renderer.setSize(1080,1920,false)");
await nav.close(); srv.close();`);
fs.writeFileSync("rend-tmp.mjs", src);
await import(process.cwd() + "/rend-tmp.mjs");
