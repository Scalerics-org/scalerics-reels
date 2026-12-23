#!/bin/bash
# wip.sh "<paso>": commit wip a la rama reel/vete-cohetes con un índice aparte (no toca main ni el índice del repo)
cd "$(git rev-parse --show-toplevel)"; export GIT_INDEX_FILE=$PWD/.git/idx-cohetes; B=reel/vete-cohetes
git fetch -q origin main; git read-tree origin/main; git add reels/vete-cohetes; [ -n "$MP4" ] && git add -f "$MP4"
P=$(git ls-remote origin refs/heads/$B | cut -f1); [ -n "$P" ] && git fetch -q origin $B
C=$(printf 'wip: vete-cohetes (%s)\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Fn7kXF7VPHYL8remF7V1nB\n' "$1" | git commit-tree $(git write-tree) -p ${P:-origin/main}); git push -q origin $C:refs/heads/$B && echo "wip $C"
