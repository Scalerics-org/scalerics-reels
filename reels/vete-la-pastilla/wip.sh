#!/bin/bash
# wip.sh "<paso>": commit wip en reel/vete-la-pastilla con índice aparte (no toca main ni su índice; sin git fetch, el clon es shallow)
cd "$(dirname "$0")/../.." || exit 1
G=$(git rev-parse --absolute-git-dir); export GIT_INDEX_FILE=$G/idx-lapastilla
git read-tree origin/main && git add reels/vete-la-pastilla
[ -f reels/vete-la-pastilla/renders/vete-la-pastilla-final.mp4 ] && git add -f reels/vete-la-pastilla/renders/vete-la-pastilla-final.mp4
P=$(git ls-remote origin refs/heads/reel/vete-la-pastilla | cut -f1); [ -z "$P" ] && P=$(git rev-parse origin/main)
C=$(printf 'wip: vete-la-pastilla (%s)\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Fn7kXDxxeB1ZChjaFLwJEh\n' "$1" | git commit-tree $(git write-tree) -p $P)
timeout 100 git push -q origin $C:refs/heads/reel/vete-la-pastilla && echo "wip $C (padre $P)"
