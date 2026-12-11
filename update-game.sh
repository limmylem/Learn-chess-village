#!/bin/bash
# Copies the game (from game/, or another folder with the same files) into the website.
# Usage: ./update-game.sh [folder-with-index.html-chess.js-etc]
set -e
SRC="${1:-game}"
mkdir -p public/play/puzzles
cp "$SRC"/{chess.js,course.js,board.js,app.js} public/play/
cp "$SRC"/puzzles/*.js public/play/puzzles/
python3 - "$SRC/index.html" public/play/index.html <<'PY'
import re, sys
s = open(sys.argv[1], encoding="utf-8").read()
s = s.replace('<title>Pawn to King</title>', '<title>Pawn to King – learn chess from zero to 2000</title>\n<link rel="icon" href="../favicon.svg">', 1)
s = s.replace('<meta name="claude:search"', '<meta name="description"', 1)
s = re.sub(r'<link rel="preconnect" href="https://fonts.googleapis.com">\s*<link href="https://fonts.googleapis.com/[^"]*" rel="stylesheet">', '<link href="/fonts/pixelify.css" rel="stylesheet">', s)
a = '<script src="chess.js"></script>'
assert s.count(a) == 1 and 'fonts.googleapis' not in s, "unexpected game file layout"
s = s.replace(a, '<script src="config.js"></script>\n<script src="platform.js"></script>\n' + a)
open(sys.argv[2], "w", encoding="utf-8").write(s)
PY
echo "Game updated. Test it with: npm run dev"
