import { Checkbox as TamaguiCheckbox } from "@tamagui/checkbox"
import { styled } from "@tamagui/core"

import { AppIcon } from "./AppIcon"

const Frame = styled(TamaguiCheckbox, {
  name: "AppCheckbox",
  unstyled: true,
  width: "$12",
  height: "$12",
  borderWidth: 1,
  borderRadius: "$sm",
  borderColor: "$mizanBorderStrong",
  backgroundColor: "$mizanSurfaceBase",
  alignItems: "center",
  justifyContent: "center",
  focusVisibleStyle: { outlineColor: "$mizanBorderFocus", outlineWidth: 2, outlineStyle: "solid" },
  disabled: false,
})

export function AppCheckbox(props: React.ComponentProps<typeof Frame>) {
  return (
    <Frame
      {...props}
      accessible
      accessibilityRole="checkbox"
      accessibilityState={{ ...props.accessibilityState, disabled: !!props.disabled }}
      opacity={props.disabled ? 0.5 : 1}
    >
      {props.children ?? (
        <TamaguiCheckbox.Indicator>
          <AppIcon icon="check" size={20} />
        </TamaguiCheckbox.Indicator>
      )}
    </Frame>
  )
}
