#!/bin/bash
# wip.sh "<paso>": commit wip en reel/parrilla-la-cuenta con índice aparte (no toca main ni su índice; sin git fetch, el clon es shallow)
cd "$(dirname "$0")/../.." || exit 1
G=$(git rev-parse --absolute-git-dir); export GIT_INDEX_FILE=$G/idx-cuenta
git read-tree origin/main && git add reels/parrilla-la-cuenta
[ -f reels/parrilla-la-cuenta/renders/parrilla-la-cuenta-final.mp4 ] && git add -f reels/parrilla-la-cuenta/renders/parrilla-la-cuenta-final.mp4
P=$(git ls-remote origin refs/heads/reel/parrilla-la-cuenta | cut -f1); [ -z "$P" ] && P=$(git rev-parse origin/main)
C=$(printf 'wip: parrilla-la-cuenta (%s)\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Fn7kXDYWEMBN2wFSm3yXvd\n' "$1" | git commit-tree $(git write-tree) -p $P)
timeout 100 git push -q origin $C:refs/heads/reel/parrilla-la-cuenta && echo "wip $C (padre $P)"
