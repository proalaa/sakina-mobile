import { useState } from "react"
import { StyleSheet, ViewStyle } from "react-native"
import { View } from "@tamagui/core"
import { Switch as TamaguiSwitch, SwitchProps } from "@tamagui/switch"

import { isRTL } from "@/i18n"
import { controls } from "@/theme/mizan"

export type AppSwitchProps = SwitchProps & { layoutDirection?: "rtl" | "ltr" }

/** Mizan track and target. Tamagui owns interaction and thumb movement. */
export function AppSwitch({
  checked,
  defaultChecked = false,
  onCheckedChange,
  layoutDirection = isRTL ? "rtl" : "ltr",
  children,
  ...props
}: AppSwitchProps) {
  // The pinned native headless switch omits checked accessibility state.
  // Mirror its callback solely to expose that state for uncontrolled callers.
  const [uncontrolled, setUncontrolled] = useState(defaultChecked)
  const value = checked ?? uncontrolled
  return (
    <View minWidth="$12" minHeight="$12" alignItems="center" justifyContent="center">
      <TamaguiSwitch
        unstyled
        width={controls.switch.trackWidth}
        height={controls.switch.trackHeight}
        borderRadius="$full"
        padding={controls.switch.edgeOffset}
        backgroundColor="$mizanBorderStrong"
        activeStyle={$active}
        focusVisibleStyle={$focus}
        hitSlop={controls.switch.hitSlop}
        opacity={props.disabled ? 0.5 : 1}
        {...props}
        style={StyleSheet.flatten([
          props.style as ViewStyle,
          {
            direction: "ltr",
            transform: [{ scaleX: layoutDirection === "rtl" ? -1 : 1 }],
          },
        ])}
        checked={value}
        accessibilityRole="switch"
        accessibilityState={{
          ...props.accessibilityState,
          checked: value,
          disabled: !!props.disabled,
        }}
        onCheckedChange={(next) => {
          if (!props.disabled) {
            setUncontrolled(next)
            onCheckedChange?.(next)
          }
        }}
      >
        {children ?? (
          <TamaguiSwitch.Thumb
            unstyled
            width={controls.switch.thumbSize}
            height={controls.switch.thumbSize}
            borderRadius="$full"
            backgroundColor="$mizanSurfaceBase"
          />
        )}
      </TamaguiSwitch>
    </View>
  )
}

const $focus = {
  outlineColor: "$mizanBorderFocus",
  outlineWidth: 2,
  outlineStyle: "solid",
} as const
const $active = { backgroundColor: "$mizanBrandPrimary" } as const
