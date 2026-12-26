#!/bin/bash
# wip.sh "<paso>": commit wip en reel/taller-hoy-paso con índice aparte (no toca main ni su índice; sin git fetch, el clon es shallow)
cd "$(dirname "$0")/../.." || exit 1
G=$(git rev-parse --absolute-git-dir); export GIT_INDEX_FILE=$G/idx-tallerhoypaso
git read-tree origin/main && git add reels/taller-hoy-paso
[ -f reels/taller-hoy-paso/renders/taller-hoy-paso-final.mp4 ] && git add -f reels/taller-hoy-paso/renders/taller-hoy-paso-final.mp4
P=$(git ls-remote origin refs/heads/reel/taller-hoy-paso | cut -f1); [ -z "$P" ] && P=$(git rev-parse origin/main)
C=$(printf 'wip: taller-hoy-paso (%s)\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Fn7kXEA2uUvZCohvyUarxG\n' "$1" | git commit-tree $(git write-tree) -p $P)
timeout 100 git push -q origin $C:refs/heads/reel/taller-hoy-paso && echo "wip $C (padre $P)"
