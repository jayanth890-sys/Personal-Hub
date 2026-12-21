# Personal Hub Architecture

## Current foundation
- Static HTML, CSS and JavaScript dashboard.
- GitHub repositories are the content stores.
- Dashboard links to each workspace repository.
- No database, analytics, secrets, or server-side processing.

## Local preview
Open index.html in a browser, or use the VS Code Live Server extension.

## Next stages
1. Add a project and learning progress data model.
2. Add accessible dashboard filters and status summaries.
3. Add GitHub Actions checks for HTML and JavaScript quality.
4. Consider a private deployment only after access controls are verified.

## Security checklist
- Never place tokens in frontend JavaScript.
- Do not assume a private source repository makes a deployed website private.
- Review repository visibility and Pages settings before publishing.
- Use least-privilege tokens only in approved secret stores.
