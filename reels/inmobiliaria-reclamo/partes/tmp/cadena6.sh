set -e
cd /home/user/wt/inmobiliaria-reclamo/reels/inmobiliaria-reclamo
VER=portada LIMPIO=1 SINAUDIO=1 node gen.mjs | head -1
FULL=1 flock /tmp/hyperframes.lock node prev.mjs "14.2" renders/prev/portada4 2>&1 | grep plano
cp renders/prev/portada4/t-01-014.20.png portada-src/fondo-limpio-14.2.png
MEDIR=1 node gen.mjs | head -1
python3 medir.py | head -1; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav | grep -E "pasa|máximo"
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 check --json 2>&1 | grep -c '"errorCount": 0'
S=$(date +%s); flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/inmobiliaria-reclamo.mp4 > renders/render.log 2>&1; echo "render $(( $(date +%s) - S )) s"
bash paso10.sh | tail -2
python3 titila.py renders/inmobiliaria-reclamo-final.mp4 0-44.1 | cut -c1-300
cd ../.. && flock /tmp/hyperframes.lock node herramientas/portada.mjs inmobiliaria-reclamo 2>&1 | tail -1
