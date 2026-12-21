# Personal Hub Architecture

## Purpose
Personal Hub is the central entry point for the private digital ecosystem. The seven specialist repositories remain separate for clear ownership of content, while this dashboard connects them in one interface.

## Integrated repositories
- Personal-Projects — planning, milestones and portfolio work
- Personal-CodeVault — reusable code and technical notes
- Personal-Novels — fiction and writing
- Personal-Applications — career preparation
- Personal-AI-Labs — responsible AI experiments
- Personal-Creations — original creative work
- Personal-Documents — non-sensitive reference material

## Current dashboard
- Responsive dark interface
- Overview of the ecosystem
- Direct navigation to all seven repositories
- VAPT learning pathway covering foundations, web security concepts and reporting
- Static HTML, CSS and JavaScript; no backend, analytics or third-party runtime dependencies

## Local preview
Open index.html in a browser, or use the VS Code Live Server extension.

## Data and privacy
The dashboard currently contains static navigation and learning guidance. It does not read private GitHub repository contents or authenticate visitors. Do not add access tokens to browser JavaScript. A private source repository does not automatically make a deployed website private; verify deployment access controls before publishing.

## Development rules
1. Integrate related features into this central dashboard where they improve navigation.
2. Keep specialist content in its relevant repository and link it here.
3. Reuse existing components and avoid duplicate systems.
4. Preserve existing user content when updating files.
5. Test links, mobile layout and keyboard navigation before deployment.

## Security checklist
- Never commit passwords, API keys, access tokens or private keys.
- Use only systems you own or have explicit permission to assess.
- Use synthetic or permitted datasets for experiments.
- Keep sensitive identity, financial, medical and confidential records out of Git.


## Interactive dashboard features
- Workspace search filters the seven internal workspace cards in the browser.
- Today's Focus task list supports adding, completing and removing up to 50 small tasks.
- Task data is stored in browser localStorage only; it is not synchronized across devices or sent to GitHub.
- The dashboard uses textContent for user-entered task text and does not execute task content as HTML.

## Hosting and privacy boundary
GitHub Pages serves a static site. It cannot safely read private repository content without a server-side component. Never put a GitHub personal access token or other secret in frontend JavaScript. A public Pages URL should be treated as public even if the source repository's visibility or the user's original preference differs. For genuinely private access, use an authenticated hosting/access layer or keep the dashboard local.
