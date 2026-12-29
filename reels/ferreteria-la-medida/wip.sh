#!/bin/bash
# wip.sh "<paso>": commit wip en reel/ferreteria-la-medida con índice aparte (no toca main ni su índice; sin git fetch, el clon es shallow)
cd "$(dirname "$0")/../.." || exit 1
G=$(git rev-parse --absolute-git-dir); export GIT_INDEX_FILE=$G/idx-ferrmedida
git read-tree origin/main && git add reels/ferreteria-la-medida
[ -f reels/ferreteria-la-medida/renders/ferreteria-la-medida-final.mp4 ] && git add -f reels/ferreteria-la-medida/renders/ferreteria-la-medida-final.mp4
P=$(git ls-remote origin refs/heads/reel/ferreteria-la-medida | cut -f1); [ -z "$P" ] && P=$(git rev-parse origin/main)
C=$(printf 'wip: ferreteria-la-medida (%s)\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Fn7kXCJYZmZdReeBphMcTt\n' "$1" | git commit-tree $(git write-tree) -p $P)
timeout 100 git push -q origin $C:refs/heads/reel/ferreteria-la-medida && echo "wip $C (padre $P)"
