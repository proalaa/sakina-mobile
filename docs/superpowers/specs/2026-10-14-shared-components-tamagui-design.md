# Mizan UI Components specification

Accepted architecture for existing and future reusable UI. This replaces the earlier migration requirement to retain Ignite component APIs. [ADR 0002](../../adr/0002-tamagui-as-mizan-implementation-foundation.md) records the decision and dependency compatibility constraints; [the integration guide](../../design/tamagui-integration.md) describes usage.

## Responsibilities

- **Mizan** defines independent design tokens, themes, typography and component specifications. ADR 0001 establishes the approved design sources.
- **Tamagui** supplies primitives, interaction, selection, focus and accessibility behavior.
- **UI Components** implement Mizan using Tamagui. Sakina screens and feature compositions consume `@/components/ui`.

The dependency direction is Sakina → UI Components → Tamagui. Mizan definitions remain independent of Tamagui. Project Mizan tokens once into the implementation library; use the existing appearance preference source.

## Reusable component contract

Reusable declarations, files and public types use the `App` prefix. The centralized entry point exposes explicit prefixed names, including AppButton, AppSwitch, AppCard, AppText, AppTextField, AppCheckbox, AppRadioGroup, shared compositions and native utilities. Feature-specific Sakina compositions keep their domain names. Compound library parts remain namespaced, for example AppRadioGroup.Item and AppRadioGroup.Indicator.

Use the smallest implementation that satisfies the actual requirement:

1. Re-export a library primitive when it already meets Mizan.
2. Use a styled primitive for Mizan appearance and variants.
3. Add a thin wrapper only for required composition, localization or a verified platform/library gap.

Forward library behavior and practical props. Compose labels, helper text, icons and actions from shared components. Apply Mizan defaults rather than requiring screens to restyle each control. Component-specific metrics belong in the Mizan definition. Add a component only when an approved feature design needs it.

The former Ignite presets, generic Toggle interaction framework, accessory callback APIs and extensive per-layer control styling props are retired. Maintain one implementation per component. Do not restore a compatibility system alongside it or disable a library control's interaction/accessibility to rebuild those features on an outer press surface.

## Required adapters

AppText resolves canonical Arabic/English typography and isolates mixed-script numeric text. AppButton applies Mizan variants and typography while retaining library press behavior.

AppSwitch applies the specified 44×24 track, 18px thumb and 48px interaction target. Its presentation uses LTR internal geometry mirrored for RTL; its semantic checked value is unchanged. The pinned native headless library omits checked accessibility state and does not filter its change callback when disabled. The wrapper supplies those guarantees, including uncontrolled callers, without adding another press surface.

AppRadioGroup supplies native disabled accessibility state for individual options and disabled groups. Its context carries only disabled metadata; Tamagui owns selection and keyboard behavior. AppCheckbox keeps library checked/indeterminate handling and adds native accessibility exposure.

AppScreen, AppAutoImage and AppErrorBoundary retain their platform responsibilities: safe areas, keyboard-aware scrolling, system bars, image measurement and React error handling. A longer native utility does not justify a parallel primitive system. Remove library-gap adapters when a verified compatible version supplies their guarantees.

## Acceptance

- Existing reusable components, application imports and the central entry point follow this architecture and naming convention; aliases or relative paths cannot bypass it.
- Mizan light/dark tokens, Arabic/English typography and component specifications govern defaults. No duplicate token scales or appearance preference mechanisms exist.
- Real-control tests cover controlled/uncontrolled selection, disabled behavior, accessible names/states, theme propagation, numeric isolation and relevant refs. Application review flows continue to pass.
- The existing repository check and CI enforce naming/import rules, TypeScript, lint and tests. Native presentation verification follows `docs/agents/native-verification.md`; tests and exports cannot replace device inspection.

## Review judgement

Each bespoke behavior must have a concrete requirement, a small local implementation and relevant verification. Keep proven library behavior in the library. Reject speculative variants, unused compatibility props and abstractions that add another interface without removing work from callers. Prefer composition when unrelated responsibilities would otherwise accumulate in a primitive.
