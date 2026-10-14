import { createContext, forwardRef, useContext } from "react"
import { styled, withStaticProperties } from "@tamagui/core"
import { RadioGroup as TamaguiRadioGroup } from "@tamagui/radio-group"

const ItemFrame = styled(TamaguiRadioGroup.Item, {
  name: "AppRadioItem",
  unstyled: true,
  accessible: true,
  accessibilityRole: "radio",
  width: "$12",
  height: "$12",
  borderRadius: "$full",
  borderWidth: 1,
  borderColor: "$mizanBorderStrong",
  backgroundColor: "$mizanSurfaceBase",
  alignItems: "center",
  justifyContent: "center",
  focusVisibleStyle: { outlineColor: "$mizanBorderFocus", outlineWidth: 2, outlineStyle: "solid" },
})
const Indicator = styled(TamaguiRadioGroup.Indicator, {
  name: "AppRadioIndicator",
  unstyled: true,
  width: "$3",
  height: "$3",
  borderRadius: "$full",
  backgroundColor: "$mizanBrandPrimary",
})

// The pinned native radio supplies checked state but omits disabled accessibility state.
// This context only propagates that state; Tamagui still owns group selection.
const DisabledContext = createContext(false)
const Group = forwardRef<
  React.ComponentRef<typeof TamaguiRadioGroup>,
  React.ComponentProps<typeof TamaguiRadioGroup>
>(function Group(props, ref) {
  return (
    <DisabledContext.Provider value={!!props.disabled}>
      <TamaguiRadioGroup ref={ref} {...props} />
    </DisabledContext.Provider>
  )
})
const Item = forwardRef<
  React.ComponentRef<typeof ItemFrame>,
  React.ComponentProps<typeof ItemFrame>
>(function Item(props, ref) {
  const groupDisabled = useContext(DisabledContext)
  const disabled = !!props.disabled || groupDisabled
  return (
    <ItemFrame
      ref={ref}
      {...props}
      disabled={disabled}
      opacity={disabled ? 0.5 : 1}
      accessibilityState={{ ...props.accessibilityState, disabled }}
    />
  )
})

/** Preserve group selection and keyboard semantics supplied by Tamagui. */
export const AppRadioGroup = withStaticProperties(Group, { Item, Indicator })
