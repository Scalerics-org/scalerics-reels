#!/bin/bash
# wip.sh "<paso>": commit wip en reel/contable-todo-igual con índice aparte (no toca main ni su índice; sin git fetch, el clon es shallow)
cd "$(dirname "$0")/../.." || exit 1
G=$(git rev-parse --absolute-git-dir); export GIT_INDEX_FILE=$G/idx-contabletodoigual
git read-tree origin/main && git add reels/contable-todo-igual
[ -f reels/contable-todo-igual/renders/contable-todo-igual-final.mp4 ] && git add -f reels/contable-todo-igual/renders/contable-todo-igual-final.mp4
P=$(git ls-remote origin refs/heads/reel/contable-todo-igual | cut -f1); [ -z "$P" ] && P=$(git rev-parse origin/main)
C=$(printf 'wip: contable-todo-igual (%s)\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Fn7kXDpWQdZ9MYGMdcA989\n' "$1" | git commit-tree $(git write-tree) -p $P)
timeout 100 git push -q origin $C:refs/heads/reel/contable-todo-igual && echo "wip $C (padre $P)"
