#!/bin/bash
# wip.sh "<paso>": commit wip en reel/parrilla-lo-que-pida con índice aparte (no toca main ni su índice; sin git fetch, el clon es shallow)
cd "$(dirname "$0")/../.." || exit 1
G=$(git rev-parse --absolute-git-dir); export GIT_INDEX_FILE=$G/idx-parrlqp
git read-tree origin/main && git add --sparse reels/parrilla-lo-que-pida ":!reels/parrilla-lo-que-pida/partes/tomas" ":!reels/parrilla-lo-que-pida/partes/tmp"
[ -f reels/parrilla-lo-que-pida/renders/parrilla-lo-que-pida-final.mp4 ] && git add --sparse -f reels/parrilla-lo-que-pida/renders/parrilla-lo-que-pida-final.mp4
P=$(git ls-remote origin refs/heads/reel/parrilla-lo-que-pida | cut -f1); [ -z "$P" ] && P=$(git rev-parse origin/main)
C=$(printf 'wip: parrilla-lo-que-pida (%s)\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Fn7kXAjF42T9TKMoToN9t7\n' "$1" | git commit-tree $(git write-tree) -p $P)
timeout 100 git push -q origin $C:refs/heads/reel/parrilla-lo-que-pida && echo "wip $C (padre $P)"
