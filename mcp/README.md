# ASG Academy MCP server

Turns any MCP client (Claude Desktop, Claude Code, ChatGPT, Cursor, VS Code, ...) into a tutor for the trainer's courses.
No dependencies, Node.js 18+. Docs and a live demo of the interactive cards: https://learn.asgcompute.com/ai/

## Run

| Client | Setup |
| --- | --- |
| Claude, ChatGPT | Add `https://learn.asgcompute.com/mcp` as a remote connector. |
| Claude Code | `claude mcp add --transport http asg-academy https://learn.asgcompute.com/mcp` |
| Cursor | `{"mcpServers":{"asg-academy":{"url":"https://learn.asgcompute.com/mcp"}}}` |
| VS Code | `{"servers":{"asg-academy":{"type":"http","url":"https://learn.asgcompute.com/mcp"}}}` |
| Gemini CLI | `{"mcpServers":{"asg-academy":{"httpUrl":"https://learn.asgcompute.com/mcp"}}}` |

Use the personalized URL from [Academy AI](https://learn.asgcompute.com/ai/#mcp) for persistent anonymous progress. Keep the query string private.

## Production

The Fly app serves the Academy website on the learn.asgcompute.com host and handles Streamable HTTP at /mcp. Browser navigation to /mcp opens the setup page. The previous Fly hostname continues to serve existing clients. The Pages workflow builds a separate copy. To publish the website and server to Fly, run `fly deploy --config mcp/fly.toml --dockerfile mcp/Dockerfile` from a clean checkout at the repository root. The image builds the article editions, reference and course packs. Keep the academy_data volume mounted at /data.

Environment: `NCA_LANG` (en, ru, es, vi, pt, ar, id; language of explanations, questions stay English), `NCA_STATE` (stdio progress file, default `~/.nca-trainer/state.json`), `NCA_STATE_DIR` (HTTP: keep progress per bearer token on disk), `NCA_ENTITLEMENT_URL` / `NCA_UPGRADE_URL` (optional paid access, see `access.mjs`), `PORT`.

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
