#!/bin/bash
# wip.sh "<paso>": commit wip en reel/dist-la-nuestra con índice aparte (no toca main ni su índice; sin git fetch, el clon es shallow)
cd "$(dirname "$0")/../.." || exit 1
G=$(git rev-parse --absolute-git-dir); export GIT_INDEX_FILE=$G/idx-distlanuestra
git read-tree origin/main && git add reels/dist-la-nuestra
[ -f reels/dist-la-nuestra/renders/dist-la-nuestra-final.mp4 ] && git add -f reels/dist-la-nuestra/renders/dist-la-nuestra-final.mp4
P=$(git ls-remote origin refs/heads/reel/dist-la-nuestra | cut -f1); [ -z "$P" ] && P=$(git rev-parse origin/main)
C=$(printf 'wip: dist-la-nuestra (%s)\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Fn7kXDpWQdZ9MYGMdcA989\n' "$1" | git commit-tree $(git write-tree) -p $P)
timeout 100 git push -q origin $C:refs/heads/reel/dist-la-nuestra && echo "wip $C (padre $P)"
