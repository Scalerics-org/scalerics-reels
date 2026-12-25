#!/bin/bash
# wip.sh "<paso>": commit wip en reel/estetica-que-maria con índice aparte (no toca main ni su índice; sin git fetch, el clon es shallow)
cd "$(dirname "$0")/../.." || exit 1
G=$(git rev-parse --absolute-git-dir); export GIT_INDEX_FILE=$G/idx-quemaria
git read-tree origin/main && git add -- reels/estetica-que-maria ':!reels/estetica-que-maria/partes/tmp' ':!reels/estetica-que-maria/assets/audio/stem-*'
[ -f reels/estetica-que-maria/renders/estetica-que-maria-final.mp4 ] && git add -f reels/estetica-que-maria/renders/estetica-que-maria-final.mp4
P=$(git ls-remote origin refs/heads/reel/estetica-que-maria | cut -f1); [ -z "$P" ] && P=$(git rev-parse origin/main)
C=$(printf 'wip: estetica-que-maria (%s)\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Fn7kXDReyGHLQ3CSwkghL5\n' "$1" | git commit-tree $(git write-tree) -p $P)
timeout 100 git push -q origin $C:refs/heads/reel/estetica-que-maria && echo "wip $C (padre $P)"
