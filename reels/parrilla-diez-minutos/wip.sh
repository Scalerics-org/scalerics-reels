#!/bin/bash
# wip.sh "<paso>": commit wip en reel/parrilla-diez-minutos con índice aparte (no toca main ni su índice; sin git fetch, el clon es shallow)
cd "$(dirname "$0")/../.." || exit 1
G=$(git rev-parse --absolute-git-dir); export GIT_INDEX_FILE=$G/idx-parrilladiez
git read-tree origin/main && git add reels/parrilla-diez-minutos ":!reels/parrilla-diez-minutos/partes/tomas" ":!reels/parrilla-diez-minutos/partes/tmp"
[ -f reels/parrilla-diez-minutos/renders/parrilla-diez-minutos-final.mp4 ] && git add -f reels/parrilla-diez-minutos/renders/parrilla-diez-minutos-final.mp4
P=$(git ls-remote origin refs/heads/reel/parrilla-diez-minutos | cut -f1); [ -z "$P" ] && P=$(git rev-parse origin/main)
C=$(printf 'wip: parrilla-diez-minutos (%s)\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Fn7kXCfjn3w5tu9hrjswnc\n' "$1" | git commit-tree $(git write-tree) -p $P)
timeout 100 git push -q origin $C:refs/heads/reel/parrilla-diez-minutos && echo "wip $C (padre $P)"
