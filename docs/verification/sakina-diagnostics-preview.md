# Android diagnostics preview — issue #6

## Scope and source authority

The common `/mizan` review surface includes the approved diagnostics hierarchy: intended device configuration, detection feasibility, prerequisites and sound comparison, field observations, and an example action. Mizan tokens and shared UI Components govern styling; the MVP governs claims. Reference pass rates, compatibility assertions, fixed-radius reliability, and battery-safety claims are intentionally replaced by untested/unavailable states.

Default detection, locked/unlocked detection, end-to-end sound timing, sound-stream and battery results are untested. Observed visits and detected proximity are unavailable. The example action changes only local presentation state: an explicitly synthetic arrival, subsequent proximity detection and eight-second detection delay. Sound timing, sound suppression and battery results remain untested. Clearing the example restores the default presentation.

Logs are described as local and not automatically transmitted. No logging, persistence, permissions, location, audio changes, or live diagnostic execution is implemented.

## Automated checks

Provider-backed rendered tests cover default labels, named missing-prerequisite callouts, example observations, unchanged untested sound/battery results, clearing the example, and Arabic dark-mode presentation. Existing primitive tests are reused.

`pnpm run check` passed: UI architecture, TypeScript compilation, ESLint, and 16 Jest suites / 62 tests. The focused review-screen suite passed all 6 tests.

## Code review

Independent code-review agents reviewed the issue-specific patch against the initial checkout. Standards: no documented breaches; one optional suggestion to reduce repeated test setup, retained to match existing tests. Spec: no implementation findings. Native visual acceptance remains pending.

## Native Android visual checks — pending

On 14 October 2026, `adb devices` initially reported an authorized USB target. Before inspection, the target disconnected: subsequent model, OS, font-scale and current-activity queries all returned `device not found`. No screenshot or visual inspection was completed. Device/OS, locale and font scale were not established for this check.

Remaining acceptance checks: inspect the `/mizan` diagnostics section in representative Arabic RTL/light and English LTR/dark cases; verify wrapping, glyph clipping, hierarchy, safe areas, device-name punctuation, status labels, callout readability, disabled example buttons, and increased text size. Confirm the example label after any refresh before interpreting the screen. Automated render/style assertions do not establish Android native layout or device behavior.
