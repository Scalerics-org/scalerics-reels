#!/bin/bash
# wip.sh "<paso>": commit wip en reel/tienda-reyes con índice aparte (no toca main ni su índice; sin git fetch, el clon es shallow)
cd "$(dirname "$0")/../.." || exit 1
G=$(git rev-parse --absolute-git-dir); export GIT_INDEX_FILE=$G/idx-tiendareyes
git read-tree origin/main && git add reels/tienda-reyes
[ -f reels/tienda-reyes/renders/tienda-reyes-final.mp4 ] && git add -f reels/tienda-reyes/renders/tienda-reyes-final.mp4
P=$(git ls-remote origin refs/heads/reel/tienda-reyes | cut -f1); [ -z "$P" ] && P=$(git rev-parse origin/main)
C=$(printf 'wip: tienda-reyes (%s)\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Fn7kXCk2FRY5zUH134KNdk\n' "$1" | git commit-tree $(git write-tree) -p $P)
timeout 100 git push -q origin $C:refs/heads/reel/tienda-reyes && echo "wip $C (padre $P)"
