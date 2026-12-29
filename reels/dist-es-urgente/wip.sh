#!/bin/bash
# wip.sh "<paso>": commit wip en reel/dist-es-urgente con índice aparte (no toca main ni su índice; sin git fetch, el clon es shallow)
cd "$(dirname "$0")/../.." || exit 1
G=$(git rev-parse --absolute-git-dir); export GIT_INDEX_FILE=$G/idx-distesurgente
git read-tree origin/main && git add reels/dist-es-urgente
[ -f reels/dist-es-urgente/renders/dist-es-urgente-final.mp4 ] && git add -f reels/dist-es-urgente/renders/dist-es-urgente-final.mp4
P=$(git ls-remote origin refs/heads/reel/dist-es-urgente | cut -f1); [ -z "$P" ] && P=$(git rev-parse origin/main)
C=$(printf 'wip: dist-es-urgente (%s)\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Fn7kXBHH8wJmtxLFUvimZX\n' "$1" | git commit-tree $(git write-tree) -p $P)
timeout 100 git push -q origin $C:refs/heads/reel/dist-es-urgente && echo "wip $C (padre $P)"
