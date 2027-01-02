#!/bin/bash
# wip.sh "<paso>": commit wip en reel/gym-no-hay-nadie con índice aparte (no toca main ni su índice; sin git fetch, el clon es shallow)
cd "$(dirname "$0")/../.." || exit 1
G=$(git rev-parse --absolute-git-dir); export GIT_INDEX_FILE=$G/idx-gymnohaynadie
git read-tree origin/main && git add --sparse reels/gym-no-hay-nadie ":!reels/gym-no-hay-nadie/partes/tomas" ":!reels/gym-no-hay-nadie/partes/tmp"
[ -f reels/gym-no-hay-nadie/renders/gym-no-hay-nadie-final.mp4 ] && git add --sparse -f reels/gym-no-hay-nadie/renders/gym-no-hay-nadie-final.mp4
P=$(git ls-remote origin refs/heads/reel/gym-no-hay-nadie | cut -f1); [ -z "$P" ] && P=$(git rev-parse origin/main)
C=$(printf 'wip: gym-no-hay-nadie (%s)\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Fn7kXAjF42T9TKMoToN9t7\n' "$1" | git commit-tree $(git write-tree) -p $P)
timeout 100 git push -q origin $C:refs/heads/reel/gym-no-hay-nadie && echo "wip $C (padre $P)"
