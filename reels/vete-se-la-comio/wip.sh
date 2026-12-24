#!/bin/bash
# wip.sh "<paso>": commit wip en reel/vete-se-la-comio con índice aparte (no toca main ni su índice; sin git fetch, el clon es shallow)
cd "$(dirname "$0")/../.." || exit 1
G=$(git rev-parse --absolute-git-dir); export GIT_INDEX_FILE=$G/idx-selacomio
git read-tree origin/main && git add reels/vete-se-la-comio
[ -f reels/vete-se-la-comio/renders/vete-se-la-comio-final.mp4 ] && git add -f reels/vete-se-la-comio/renders/vete-se-la-comio-final.mp4
P=$(git ls-remote origin refs/heads/reel/vete-se-la-comio | cut -f1); [ -z "$P" ] && P=$(git rev-parse origin/main)
C=$(printf 'wip: vete-se-la-comio (%s)\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Fn7kXE4TYDoXcxHBdp7E3V\n' "$1" | git commit-tree $(git write-tree) -p $P)
timeout 100 git push -q origin $C:refs/heads/reel/vete-se-la-comio && echo "wip $C (padre $P)"
