# Android diagnostics implementation plan

**Goal:** Implement GitHub issue #6 as a presentation-only composition in the common Mizan review surface.

**Architecture:** Reuse AppCard, AppReviewSection, AppStatusIndicator and the existing ThemeProvider. Add a generic accessible AppCallout and a SakinaDiagnosticsPreview with local example state. English and Arabic strings live in a shared locale module imported by both catalogs.

**Spec:** https://github.com/proalaa/sakina-mobile/issues/6 and parent #1; ADR 0001/0002 and docs/products/MVP.md.

- [x] Read issue, comments, source references, domain and UI guidance; preserve unrelated working changes.
- [x] At the confirmed rendered ThemeProvider seam, add a failing diagnostics-default test in src/screens/MizanReviewScreen.test.tsx and verify the missing section fails.
- [x] Add src/components/AppCallout.tsx, export it through UI Components, and compose src/components/sakina/SakinaDiagnosticsPreview.tsx with untested/unavailable results. Add src/i18n/sakinaDiagnosticsPreview.ts and locale registrations; integrate the preview in MizanReviewScreen.
- [x] Test labeled synthetic observations, clearing state, and unchanged untested sound/battery results. Run the focused screen suite and TypeScript compilation.
- [x] Run pnpm run check and review the issue-specific diff for standards and spec; no blocking findings. Commit only issue work on the current branch.
- [ ] Complete focused Android native checks when an authorized connected target is available; record pending evidence accurately otherwise.
