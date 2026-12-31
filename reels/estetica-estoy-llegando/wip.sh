#!/bin/bash
# wip.sh "<paso>": commit wip en reel/estetica-estoy-llegando con índice aparte (no toca main ni su índice; sin git fetch, el clon es shallow)
cd "$(dirname "$0")/../.." || exit 1
G=$(git rev-parse --absolute-git-dir); export GIT_INDEX_FILE=$G/idx-estoyllegando
git read-tree origin/main && git add -- reels/estetica-estoy-llegando ':!reels/estetica-estoy-llegando/partes/tmp' ':!reels/estetica-estoy-llegando/assets/audio/stem-*'
[ -f reels/estetica-estoy-llegando/renders/estetica-estoy-llegando-final.mp4 ] && git add -f reels/estetica-estoy-llegando/renders/estetica-estoy-llegando-final.mp4
P=$(git ls-remote origin refs/heads/reel/estetica-estoy-llegando | cut -f1); [ -z "$P" ] && P=$(git rev-parse origin/main)
C=$(printf 'wip: estetica-estoy-llegando (%s)\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Fn7kXCoGhnwp2mjZfVqJ9P\n' "$1" | git commit-tree $(git write-tree) -p $P)
timeout 100 git push -q origin $C:refs/heads/reel/estetica-estoy-llegando && echo "wip $C (padre $P)"
