# ASG Academy MCP server

Turns any MCP client (Claude Desktop, Claude Code, ChatGPT, Cursor, VS Code, ...) into a tutor for the trainer's courses.
No dependencies, Node.js 18+. Docs and a live demo of the interactive cards: https://asgcompute.github.io/NCA-AIIO-trainer/ai/

## Run

| Client | Setup |
| --- | --- |
| Claude Desktop, Cursor | `{"mcpServers": {"asg-academy": {"command": "npx", "args": ["-y", "github:ASGCompute/NCA-AIIO-trainer"], "env": {"NCA_LANG": "ru"}}}}` |
| Claude Code | `claude mcp add asg-academy -e NCA_LANG=ru -- npx -y github:ASGCompute/NCA-AIIO-trainer` |
| VS Code (`.vscode/mcp.json`) | `{"servers": {"asg-academy": {"type": "stdio", "command": "npx", "args": ["-y", "github:ASGCompute/NCA-AIIO-trainer"]}}}` |
| Remote (ChatGPT, claude.ai) | Connector URL `https://asg-academy-mcp.fly.dev/mcp` (hosted on Fly.io). Self-host: `node mcp/server.mjs --http --port 8787`, then `https://<host>/mcp`; deploy with `fly deploy --local-only --config mcp/fly.toml --dockerfile mcp/Dockerfile` |

Environment: `NCA_LANG` (en, ru, es; language of explanations, questions stay English), `NCA_STATE` (stdio progress file, default `~/.nca-trainer/state.json`), `NCA_STATE_DIR` (HTTP: keep progress per bearer token on disk), `NCA_ENTITLEMENT_URL` / `NCA_UPGRADE_URL` (optional paid access, see `access.mjs`), `PORT`.

## Tools

| Tool | What it does | UI card |
| --- | --- | --- |
| `list_courses` | Courses, exam format, readiness | yes |
| `start_learning` | First call on "teach me": dashboard card + session playbook, fuzzy course match | yes |
| `get_diagram` | Engineering drawing for a topic with numbered parts | yes |
| `get_syllabus` | Blueprint with mastery per topic | |
| `get_lesson` | Notes, flashcards, basics, videos for a topic | yes |
| `get_quiz` | Questions without answers, chosen by spaced repetition (FSRS, same model as the app: due → weak → new, with interleaving) | yes |
| `check_answer` | Grades a letter (+ seconds taken), explains, schedules the next review | |
| `get_flashcards` / `grade_flashcard` | Active recall cards | |
| `start_mock_exam` / `submit_mock_exam` | Timed exam by blueprint weights, score by domain, every mistake | yes |
| `get_progress` | Readiness, mastery, due reviews, weak topics, next step | yes |
| `get_study_plan` | Day-by-day plan to an exam date | |
| `search_course` | Search terms, notes and questions | |
| `import_app_progress` / `export_app_progress` | Two-way sync with the app's progress code | |

Also: prompts `tutor_session`, `mock_exam`, `explain_simply`; resources `asg-academy://packs/{course}/{lang}.md` and the MCP Apps view `ui://asg-academy/tutor.html` (`text/html;profile=mcp-app`).

## Files

- `server.mjs`: JSON-RPC, stdio and Streamable HTTP transports, tool definitions
- `content.mjs`: loads the course scripts in a sandbox exactly like the browser; `pack-core.mjs`: builds packs (shared with the app's `agent.js`)
- `tutor.mjs`: FSRS-5 scheduler (same weights as the app; a right answer over 30 s is rated 2, like the app), quiz selection, exams, mastery, plans, app-code sync
- `tutor-text.mjs`: teaching method for agents in EN/RU/ES
- `ui/tutor.html`: the interactive cards (self-contained; `?demo&view=quiz|lesson|progress|exam` runs it standalone)
- `Dockerfile`, `fly.toml`: remote deployment

New courses are picked up automatically from `COURSES` in `course.js`. Check with `node tools/agent-pack.mjs --check`; tests: `npm test`.
