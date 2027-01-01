#!/bin/bash
# wip.sh "<paso>": commit wip en reel/tienda-por-privado con índice aparte (no toca main ni su índice; sin git fetch, el clon es shallow)
cd "$(dirname "$0")/../.." || exit 1
G=$(git rev-parse --absolute-git-dir); export GIT_INDEX_FILE=$G/idx-tiendaporprivado
git read-tree origin/main && git add --sparse reels/tienda-por-privado ":!reels/tienda-por-privado/partes/tomas" ":!reels/tienda-por-privado/partes/tmp" ":!reels/tienda-por-privado/snapshots"
[ -f reels/tienda-por-privado/renders/tienda-por-privado-final.mp4 ] && git add -f --sparse reels/tienda-por-privado/renders/tienda-por-privado-final.mp4
P=$(git ls-remote origin refs/heads/reel/tienda-por-privado | cut -f1); [ -z "$P" ] && P=$(git rev-parse origin/main)
C=$(printf 'wip: tienda-por-privado (%s)\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Fn7kXEDndEX8n1xFRd6WHq\n' "$1" | git commit-tree $(git write-tree) -p $P)
timeout 100 git push -q origin $C:refs/heads/reel/tienda-por-privado && echo "wip $C (padre $P)"
