## Connected tools

When a request involves an external service or a link from one—such as GitHub, Jira, Notion, Linear, Google Drive, Dropbox, Box, SharePoint, Teams, or another connected service—use the authenticated connector or app for that service whenever one is available and capable of handling the request.

Prefer the connector over computer use, browser automation, web search, command-line clients, or local tools. Use a fallback only when no suitable connector is available, the connector is not authenticated, or it cannot perform the requested operation. If a fallback is necessary, briefly explain why.

## Agent skills

### Issue tracker

Track issues and specs in GitHub Issues for `proalaa/sakina-mobile`.
Before issue operations, read `docs/agents/issue-tracker.md`.

### Triage labels

Use the five default triage labels.
Before triaging or applying triage labels, read `docs/agents/triage-labels.md`.

### Domain docs

Use a single-context layout: root `GLOSSARY.md` and `docs/adr/`.
Before exploring the codebase, read `docs/agents/domain.md`.

### Native presentation

Before changing or reviewing layout, typography, RTL/LTR or system surfaces, read `docs/agents/native-verification.md`.

### UI Components

Before adding, changing or reviewing UI components, read `docs/design/tamagui-integration.md`.

- Use Mizan spacing tokens for layout gaps, padding and margins; `pnpm check:ui` rejects raw numeric spacing.
- Keep translated copy in the `src/i18n` locale resources (`en.ts`, `ar.ts`, or domain modules imported by both); UI code uses translation keys, not local bilingual dictionaries.
- For layout, typography or direction changes, complete the native checks in `docs/agents/native-verification.md` and record pending checks accurately.
