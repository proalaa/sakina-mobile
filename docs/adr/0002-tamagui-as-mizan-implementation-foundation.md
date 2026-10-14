# Implement Mizan through a centralized UI Components layer using Tamagui

## Status

Accepted. Revised to replace the earlier decision to preserve Ignite wrapper APIs and custom control behavior during the Tamagui migration. This decision applies to existing components as well as new work.

## Decision

Mizan is the independent design system and remains the authority for tokens, themes, typography and component specifications. Tamagui is the UI implementation library. Our UI Components layer implements Mizan using Tamagui, and Sakina consumes that layer through `@/components/ui`.

The dependency direction is **Sakina → UI Components → Tamagui**. Application screens and Sakina compositions import `AppButton`, `AppSwitch`, `AppCard`, `AppText` and other shared exports. Tamagui imports belong inside shared UI implementations and the theme/provider integration. Mizan definitions do not depend on Tamagui.

Prefer a re-export when the library primitive already meets Mizan's requirements. Otherwise use a thin styled primitive or wrapper that adds the required Mizan appearance. Tamagui supplies interaction, state behavior, focus and accessibility. Do not disable those capabilities and recreate them in a parallel input framework. Labels, helper copy and application-specific layouts are composed from shared components rather than encoded as extensive compatibility props on every control.

Custom code requires a concrete Mizan, localization or platform requirement. Examples are Arabic/English typography, directional isolation for numeric text, the specified switch geometry and RTL presentation, and native accessibility gaps in the pinned library. Keep such adapters small, document the reason and test the relevant behavior. Native images, safe areas, keyboard-aware scrolling, navigation and system bars retain their platform responsibilities.

Existing components are migrated to this model now: remove the legacy Ignite presets and generic Toggle interaction implementation, apply Mizan defaults to the current primitives, and migrate current application consumers to the centralized entry point. Do not maintain old and new component systems side by side. Reusable component declarations, files and public component types use the `App` prefix, including shared compositions and utilities. The central entry point exports those names directly. Feature-specific Sakina compositions keep their domain names.

## Integration constraints

Mizan tokens are projected once in `src/theme/tamagui.mapping.ts` and configured in `src/theme/tamagui.config.ts`; do not introduce parallel token scales. The existing appearance preference source drives `SakinaTamaguiProvider`. Component specifications remain governed by ADR 0001 and the approved design references.

Keep `@tamagui/core` and directly used focused control packages pinned to `2.0.0-rc.22` while Expo SDK 55 and React Native 0.83.10 remain fixed. The previously evaluated Tamagui 3.0.9 native path expects `react-native.usePressability`, which this runtime does not export. Recheck native compatibility before upgrading.

The pinned native headless switch omits checked accessibility state and its press callback does not check disabled. AppSwitch exposes the real checked state and filters the library's change callback for disabled controls; it does not create another press surface. Tamagui continues to handle interaction and thumb movement. AppRadioGroup likewise adds native disabled accessibility state, including inheritance from the group, while Tamagui retains selection behavior. Remove these adapters when a verified compatible library supplies those guarantees.

## Consequences

Sakina has one reusable UI system. Mizan can evolve independently of implementation technology, and replacing Tamagui is concentrated in the UI layer and integration. The UI layer currently forwards many library props for simplicity; replacing the library may require adapting those props there. Replaceability does not imply zero migration cost or a second universal component API.

Regression checks cover theme propagation, Mizan typography, controlled/uncontrolled selection and disabled behavior. Arabic RTL, English LTR, light/dark appearance, text scaling and native control presentation require device inspection; rendered tests and bundle exports do not substitute for it. Add new components only for an actual feature with an approved design.
