#!/bin/bash
# wip.sh "<paso>": commit wip en reel/taller-salgo-manana con índice aparte (no toca main ni su índice; sin git fetch, el clon es shallow)
cd "$(dirname "$0")/../.." || exit 1
G=$(git rev-parse --absolute-git-dir); export GIT_INDEX_FILE=$G/idx-tallersalgo
git read-tree origin/main && git add reels/taller-salgo-manana
[ -f reels/taller-salgo-manana/renders/taller-salgo-manana-final.mp4 ] && git add -f reels/taller-salgo-manana/renders/taller-salgo-manana-final.mp4
P=$(git ls-remote origin refs/heads/reel/taller-salgo-manana | cut -f1); [ -z "$P" ] && P=$(git rev-parse origin/main)
C=$(printf 'wip: taller-salgo-manana (%s)\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Fn7kXCoGhnwp2mjZfVqJ9P\n' "$1" | git commit-tree $(git write-tree) -p $P)
timeout 100 git push -q origin $C:refs/heads/reel/taller-salgo-manana && echo "wip $C (padre $P)"
