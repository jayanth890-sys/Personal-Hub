# Personal Hub

Private command center for projects, learning, code, writing, applications and creative work.

## Design principles
- Dark, responsive interface with accessible contrast.
- Static-first frontend; no backend or tracking by default.
- GitHub repositories are the source of truth.
- Keep credentials, tokens, private keys and sensitive personal records out of Git.

## Repository map
| Repository | Purpose |
|---|---|
| [Personal-Projects](https://github.com/jayanth890-sys/Personal-Projects) | Project planning and delivery |
| [Personal-CodeVault](https://github.com/jayanth890-sys/Personal-CodeVault) | Reusable code and snippets |
| [Personal-Novels](https://github.com/jayanth890-sys/Personal-Novels) | Fiction and writing |
| [Personal-Applications](https://github.com/jayanth890-sys/Personal-Applications) | Career and application tracking |
| [Personal-AI-Labs](https://github.com/jayanth890-sys/Personal-AI-Labs) | Responsible AI experiments |
| [Personal-Creations](https://github.com/jayanth890-sys/Personal-Creations) | Creative work and media |
| [Personal-Documents](https://github.com/jayanth890-sys/Personal-Documents) | Non-sensitive reference documents |

## Start
Open index.html locally in a browser. This is a frontend starter and does not publish itself.

## Structure
- index.html: dashboard shell
- assets/css/: theme and layout
- assets/js/: navigation and dashboard behavior
- data/: editable dashboard data
- docs/: architecture and maintenance notes

## Safety
Do not store passwords, API keys, access tokens, private keys, financial identifiers, or confidential documents here. Use a password manager for secrets and keep sensitive records offline or in an appropriately protected service.


## Interactive features
- Search and filter workspace cards.
- Add, complete and remove a personal task list stored in the current browser.
- No login, backend, analytics or GitHub token is used by the static dashboard.

## Privacy boundary
GitHub Pages is a static hosting service. Do not put secrets or sensitive personal records in this repository or in browser JavaScript. Browser task data stays in localStorage on the current browser and does not sync between devices. Treat a publicly accessible Pages URL as public.
