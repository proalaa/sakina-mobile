# Prayer windows preview verification — issue #5

## Automated evidence

- Provider-backed rendered coverage verifies the ordinary defaults (15 minutes before / 45 after), Friday defaults (30 before / 60 after), five-minute edits, 0–120 minute bounds, next-session guidance, example current-window values, unavailable prayer data, and the Friday Dhuhr replacement rule.
- Arabic RTL presentation and English LTR presentation are represented in the rendered screen test. Mixed-script times and the timezone value are isolated as LTR numeric values.
- `pnpm run check` passes: UI architecture, TypeScript compilation, lint, and 16 Jest suites / 60 tests.

## Native Android visual checks — pending

`pnpm android:preflight` found an authorized Samsung SM-G996U over USB. Native visual inspection was not completed: computer-use access to Android Studio was declined, and no device screenshot was captured. The following cases remain pending: Arabic RTL and English LTR; light and dark appearance; mixed-script time punctuation; increased font scale; and native touch-target and row alignment inspection.

Rendered tests establish component output, not Android's native layout. No device presentation claim is made until those cases are inspected on the running app.
