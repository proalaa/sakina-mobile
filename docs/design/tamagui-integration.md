# Mizan UI implementation

Mizan defines design; Tamagui implements controls; Sakina consumes the centralized UI Components layer. The governing decision is [ADR 0002](../adr/0002-tamagui-as-mizan-implementation-foundation.md). Read the accepted [UI Components specification](../superpowers/specs/2026-10-14-shared-components-tamagui-design.md) for component contracts, required adapters and review criteria.

## Using UI Components

Import shared UI from `@/components/ui`. For example:

```tsx
import { AppButton, AppCard, AppSwitch, AppText } from "@/components/ui"

;<AppCard>
  <AppText variant="headline" language="ar">
    الإعدادات
  </AppText>
  <AppSwitch checked={enabled} onCheckedChange={setEnabled} accessibilityLabel="الأتمتة" />
  <AppButton variant="primary" language="ar" onPress={save}>
    حفظ
  </AppButton>
</AppCard>
```

Reusable component declarations, files and public component types use the `App` prefix. Import the actual prefixed names, without unprefixed compatibility aliases. Shared helpers are AppReviewSection and AppStatusIndicator; error utilities are AppErrorBoundary and AppErrorDetails. Feature-specific Sakina compositions retain their names.

The layer includes AppView, AppTextField, AppCheckbox, AppRadioGroup, AppScreen, AppHeader, AppListItem, AppEmptyState, AppIcon and AppAutoImage. Compose labels and actions using these exports. Radio selection uses AppRadioGroup with its Item and Indicator children; it is a selection group, not a boolean toggle. Text defaults to Mizan body-lg; buttons default to primary. Legacy Ignite text sizes, presets, accessory callbacks and Toggle styling props have been removed.

Use a re-export for a primitive needing no Mizan adaptation. Otherwise add only Mizan styling or a required localization/platform adapter. Keep Tamagui behavior and accessibility active. Library props are forwarded for practical composition; do not create a universal compatibility framework. Application code must not import Tamagui or individual shared implementation files directly; ESLint catches direct imports; `check:ui` checks resolved imports, including relative paths, and reusable declaration/file/public-export naming. The existing CI runs these checks through `pnpm check`.

## Tokens, appearance and platform adapters

`src/theme/mizan.ts` is the independent Mizan definition. `tamagui.mapping.ts` projects its colors, spacing, radii, typography and elevation; `tamagui.config.ts` registers them with Tamagui. Components use semantic names such as `$mizanSurfaceBase`, `$mizanBrandPrimary`, `$mizanTextPrimary`, spacing `$4` and radius `$md`. Typography references the canonical Arabic or English variant. No duplicate token scales belong in wrappers.

The existing ThemeProvider owns appearance preference; SakinaTamaguiProvider forwards the effective theme. Native safe areas, keyboard scrolling, system bars, navigation and image resolution remain native utilities. AppSwitch retains a small adapter for the pinned native headless library's checked-state and disabled-callback gaps, plus Mizan's 44×24 track, 18px thumb, 48px target and mirrored RTL presentation. It does not invert the semantic checked value. AppRadioGroup propagates native disabled accessibility state for individual options and disabled groups; selection remains library-owned.

All focused Tamagui packages remain pinned to 2.0.0-rc.22 for the current Expo/React Native pairing. Recheck compatibility before upgrading. No compiler or additional styling framework is required.

## Verification

Run `pnpm run check`. Behavioral tests exercise the actual controls and application review flows. Run `pnpm android:preflight` before native inspection, then check the review screens in Arabic/English and light/dark, with increased font scaling and enabled/disabled states. Record native acceptance as pending when no authorized target is connected. See [native verification](../agents/native-verification.md).
