#!/bin/bash
# wip.sh "<paso>": commit wip en reel/dist-el-que-paga con índice aparte (no toca main ni su índice; sin git fetch, el clon es shallow)
cd "$(dirname "$0")/../.." || exit 1
G=$(git rev-parse --absolute-git-dir); export GIT_INDEX_FILE=$G/idx-distelquepaga
git read-tree origin/main && git add --sparse reels/dist-el-que-paga ":!reels/dist-el-que-paga/partes/tomas" ":!reels/dist-el-que-paga/partes/tmp"
[ -f reels/dist-el-que-paga/renders/dist-el-que-paga-final.mp4 ] && git add --sparse -f reels/dist-el-que-paga/renders/dist-el-que-paga-final.mp4
P=$(git ls-remote origin refs/heads/reel/dist-el-que-paga | cut -f1); [ -z "$P" ] && P=$(git rev-parse origin/main)
C=$(printf 'wip: dist-el-que-paga (%s)\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Fn7kXEKHXVygnMusPYxprt\n' "$1" | git commit-tree $(git write-tree) -p $P)
timeout 100 git push -q origin $C:refs/heads/reel/dist-el-que-paga && echo "wip $C (padre $P)"
