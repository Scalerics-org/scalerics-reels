#!/bin/bash
# wip.sh "<paso>": commit wip en reel/taller-la-traje-yo con índice aparte (no toca main ni su índice; sin git fetch, el clon es shallow)
cd "$(dirname "$0")/../.." || exit 1
G=$(git rev-parse --absolute-git-dir); export GIT_INDEX_FILE=$G/idx-tallerlatrajeyo
git read-tree origin/main && git add reels/taller-la-traje-yo
[ -f reels/taller-la-traje-yo/renders/taller-la-traje-yo-final.mp4 ] && git add -f reels/taller-la-traje-yo/renders/taller-la-traje-yo-final.mp4
P=$(git ls-remote origin refs/heads/reel/taller-la-traje-yo | cut -f1); [ -z "$P" ] && P=$(git rev-parse origin/main)
C=$(printf 'wip: taller-la-traje-yo (%s)\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Fn7kXBpWb6RUMkSMhYuoUW\n' "$1" | git commit-tree $(git write-tree) -p $P)
timeout 100 git push -q origin $C:refs/heads/reel/taller-la-traje-yo && echo "wip $C (padre $P)"
