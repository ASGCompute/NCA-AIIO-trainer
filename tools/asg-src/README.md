# ASG course sources

`asgf/` holds ASG Compute Foundations (ASG-CF): Russian-source question blocks `d*.txt` with EN/ES in the same blocks (format as in `tools/dc-src/README.md`), and `meta.py` with every other course text.

- `python3 parse.py asgf` checks counts, topics, duplicates and how often the correct option is the longest (keep it at or below about 25% in every language).
- `python3 build.py asgf` writes `asgf/data.js`, `map.js`, `videos.js`, `lang-en.js`, `lang-es.js`. Do not edit those by hand.
- `python3 build_figs.py` writes `asgf/figs-index.js` and `figs-lang-*.js` from figures of other courses (`PICK` maps topics to figure ids).
- `asgf/lessons.txt` holds the connected lesson text per topic (RU:/EN:/ES: lines, one per paragraph); build.py turns it into `LESSONS`.
- `apply_fix.py asgf` replaces the options of questions listed in `asgf/fix*.txt` (Q/O/OE/OS blocks), for bulk rewrites of distractors.

The course is public: module 7 stays general (who ASG Compute is and the field it works in). No deal terms, sites or other internal details.

`agentic/` holds ASG Agentic Foundations (ASG-AF, course key `agentic`): same layout, built with `python3 build.py agentic`. It has no figures of its own yet (`agentic/figs-index.js` is an empty stub). Its part B cases live in `course.js` (`exam.cases`), with EN/ES in `agentic/meta.py` EXTRA. Public rules: ASG products only as in their public docs; El Salvador appears only as an example of a public law, never linked to ASG; the tokenization topics say they are education, not legal or investment advice.
