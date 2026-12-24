#!/bin/bash
# wip.sh "<paso>": commit wip en reel/gym-el-lunes-arranco con índice aparte (no toca main ni su índice; sin git fetch, el clon es shallow)
cd "$(dirname "$0")/../.." || exit 1
G=$(git rev-parse --absolute-git-dir); export GIT_INDEX_FILE=$G/idx-gymlunes
git read-tree origin/main && git add reels/gym-el-lunes-arranco
[ -f reels/gym-el-lunes-arranco/renders/gym-el-lunes-arranco-final.mp4 ] && git add -f reels/gym-el-lunes-arranco/renders/gym-el-lunes-arranco-final.mp4
P=$(git ls-remote origin refs/heads/reel/gym-el-lunes-arranco | cut -f1); [ -z "$P" ] && P=$(git rev-parse origin/main)
C=$(printf 'wip: gym-el-lunes-arranco (%s)\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Fn7kXE4TYDoXcxHBdp7E3V\n' "$1" | git commit-tree $(git write-tree) -p $P)
timeout 100 git push -q origin $C:refs/heads/reel/gym-el-lunes-arranco && echo "wip $C (padre $P)"
