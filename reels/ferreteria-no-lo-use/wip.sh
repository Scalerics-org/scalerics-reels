#!/bin/bash
# wip.sh "<paso>": commit wip en reel/ferreteria-no-lo-use con índice aparte (no toca main ni su índice; sin git fetch, el clon es shallow)
cd "$(dirname "$0")/../.." || exit 1
G=$(git rev-parse --absolute-git-dir); export GIT_INDEX_FILE=$G/idx-ferrenolouse
git read-tree origin/main && git add --sparse reels/ferreteria-no-lo-use ":!reels/ferreteria-no-lo-use/partes/tomas" ":!reels/ferreteria-no-lo-use/partes/tmp"
[ -f reels/ferreteria-no-lo-use/renders/ferreteria-no-lo-use-final.mp4 ] && git add --sparse -f reels/ferreteria-no-lo-use/renders/ferreteria-no-lo-use-final.mp4
P=$(git ls-remote origin refs/heads/reel/ferreteria-no-lo-use | cut -f1); [ -z "$P" ] && P=$(git rev-parse origin/main)
C=$(printf 'wip: ferreteria-no-lo-use (%s)\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Fn7kXEKHXVygnMusPYxprt\n' "$1" | git commit-tree $(git write-tree) -p $P)
timeout 100 git push -q origin $C:refs/heads/reel/ferreteria-no-lo-use && echo "wip $C (padre $P)"
