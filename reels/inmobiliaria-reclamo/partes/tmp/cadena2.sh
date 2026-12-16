set -e
cd /home/user/wt/inmobiliaria-reclamo/reels/inmobiliaria-reclamo
SINAUDIO=1 node gen.mjs | head -1
flock /tmp/hyperframes.lock node prev.mjs "38.7,40.6" renders/prev/q5 2>&1 | grep plano
S=$(date +%s); flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/inmobiliaria-reclamo.mp4 > renders/render.log 2>&1; echo "render $(( $(date +%s) - S )) s"
bash paso10.sh
