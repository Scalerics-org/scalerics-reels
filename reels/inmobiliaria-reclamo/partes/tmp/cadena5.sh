set -e
cd /home/user/wt/inmobiliaria-reclamo/reels/inmobiliaria-reclamo
MEDIR=1 node gen.mjs | head -1
python3 medir.py | head -1; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav | grep -E "pasa|máximo"
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 check --json 2>&1 | grep -c '"errorCount": 0'
S=$(date +%s); flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/inmobiliaria-reclamo.mp4 > renders/render.log 2>&1; echo "render $(( $(date +%s) - S )) s"
bash paso10.sh | tail -2
python3 titila.py renders/inmobiliaria-reclamo-final.mp4 0.1-1.95 7.6-10.0 13.35-14.5 22.1-25.1 32.4-33.15 33.2-34.95 35.0-39.05 14.55-16.0 0-44.1 | cut -c1-300
