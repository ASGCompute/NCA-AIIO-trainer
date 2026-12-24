# Data center courses (DC-BUILD, DC-AI): sources

Questions are written in Russian (`@topic` blocks with Q/O/R and their EN (QE/OE/E) and ES (QS/OS/ES) translations; first option is correct; `G topic: term | ru | en | es` lines are flashcards). `meta.py` holds domains, topics, notes, basics, rooms, map objects, levels, tips and video searches.

Rebuild after editing: `python3 tools/dc-src/build_dc.py dcb` (or `dcai`) → `dcb/*.js` (data, map, videos, lang-en, lang-es). Don't hand-edit the generated files. `python3 tools/dc-src/parse.py dcb` prints counts and the answer-length balance (keep "correct strictly longest" near 20–25%).

Figures: `cd figs-src && node build.mjs --course dcb --audit` (must be 0 failing). Map art for new kinds lives in `dc/mapart-dc.js`.
