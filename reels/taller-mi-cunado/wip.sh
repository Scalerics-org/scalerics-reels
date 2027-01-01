#!/bin/bash
# wip.sh "<paso>": commit wip en reel/taller-mi-cunado con índice aparte (no toca main ni su índice; sin git fetch, el clon es shallow)
cd "$(dirname "$0")/../.." || exit 1
G=$(git rev-parse --absolute-git-dir); export GIT_INDEX_FILE=$G/idx-tallercunado
git read-tree origin/main && git add --sparse reels/taller-mi-cunado ":!reels/taller-mi-cunado/partes/tomas" ":!reels/taller-mi-cunado/partes/tmp"
[ -f reels/taller-mi-cunado/renders/taller-mi-cunado-final.mp4 ] && git add --sparse -f reels/taller-mi-cunado/renders/taller-mi-cunado-final.mp4
P=$(git ls-remote origin refs/heads/reel/taller-mi-cunado | cut -f1); [ -z "$P" ] && P=$(git rev-parse origin/main)
C=$(printf 'wip: taller-mi-cunado (%s)\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Fn7kXEDndEX8n1xFRd6WHq\n' "$1" | git commit-tree $(git write-tree) -p $P)
timeout 100 git push -q origin $C:refs/heads/reel/taller-mi-cunado && echo "wip $C (padre $P)"
