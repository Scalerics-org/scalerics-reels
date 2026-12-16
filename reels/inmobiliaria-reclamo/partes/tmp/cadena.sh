set -e
cd /home/user/wt/inmobiliaria-reclamo/reels/inmobiliaria-reclamo
VER=portada LIMPIO=1 SINAUDIO=1 node gen.mjs | head -1
FULL=1 flock /tmp/hyperframes.lock node prev.mjs "0.05" renders/prev/portada2 2>&1 | grep plano
mkdir -p portada-src && cp renders/prev/portada2/t-01-000.05.png portada-src/fondo-limpio-0.05.png
node gen.mjs | head -1
S=$(date +%s); flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/inmobiliaria-reclamo.mp4 > renders/render.log 2>&1; echo "render $(( $(date +%s) - S )) s"
bash paso10.sh
cd ../.. && flock /tmp/hyperframes.lock node herramientas/portada.mjs inmobiliaria-reclamo 2>&1 | tail -3
