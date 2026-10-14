import { ComponentProps } from "react"
import { Image, ImageStyle, StyleProp, StyleSheet, ViewStyle } from "react-native"
import { Button as TamaguiButton, ButtonProps } from "@tamagui/button"
import { View as TamaguiView } from "@tamagui/core"

import { useAppTheme } from "@/theme/context"

export type AppIconTypes = keyof typeof iconRegistry

type AppBaseIconProps = {
  /**
   * The name of the icon
   */
  icon: AppIconTypes

  /**
   * An optional tint color for the icon
   */
  color?: string

  /**
   * An optional size for the icon. If not provided, the icon will be sized to the icon's resolution.
   */
  size?: number

  /**
   * Style overrides for the icon image
   */
  style?: StyleProp<ImageStyle>

  /**
   * Style overrides for the icon container
   */
  containerStyle?: StyleProp<ViewStyle>
}

type AppPressableIconProps = Omit<ButtonProps, "style" | "icon" | "size" | "color"> &
  AppBaseIconProps
type AppIconProps = Omit<ComponentProps<typeof TamaguiView>, "style" | "color" | "size"> &
  AppBaseIconProps

/**
 * A component to render a registered icon.
 * Tamagui handles press interaction; the image resolves a registered asset.
 * @param {AppPressableIconProps} props - The props for the `AppPressableIcon` component.
 * @returns {JSX.Element} The rendered `AppPressableIcon` component.
 */
export function AppPressableIcon(props: AppPressableIconProps) {
  const {
    icon,
    color,
    size,
    style: $imageStyleOverride,
    containerStyle: $containerStyleOverride,
    ...pressableProps
  } = props

  const { theme } = useAppTheme()

  const $imageStyle: StyleProp<ImageStyle> = [
    $imageStyleBase,
    { tintColor: color ?? theme.color.text.primary },
    size !== undefined && { width: size, height: size },
    $imageStyleOverride,
  ]

  return (
    <TamaguiButton
      unstyled
      minWidth="$12"
      minHeight="$12"
      alignItems="center"
      justifyContent="center"
      backgroundColor="transparent"
      borderRadius="$md"
      pressStyle={$pressed}
      focusStyle={$focus}
      focusVisibleStyle={$focus}
      opacity={pressableProps.disabled ? 0.5 : 1}
      {...pressableProps}
      style={StyleSheet.flatten($containerStyleOverride)}
    >
      <Image style={$imageStyle} source={iconRegistry[icon]} />
    </TamaguiButton>
  )
}

/**
 * A component to render a registered icon.
 * It is wrapped in a <TamaguiView />, use `AppPressableIcon` if you want to react to input
 * @param {AppIconProps} props - The props for the `AppIcon` component.
 * @returns {JSX.Element} The rendered `AppIcon` component.
 */
export function AppIcon(props: AppIconProps) {
  const {
    icon,
    color,
    size,
    style: $imageStyleOverride,
    containerStyle: $containerStyleOverride,
    ...viewProps
  } = props

  const { theme } = useAppTheme()

  const $imageStyle: StyleProp<ImageStyle> = [
    $imageStyleBase,
    { tintColor: color ?? theme.color.text.primary },
    size !== undefined && { width: size, height: size },
    $imageStyleOverride,
  ]

  return (
    <TamaguiView {...viewProps} style={StyleSheet.flatten($containerStyleOverride)}>
      <Image style={$imageStyle} source={iconRegistry[icon]} />
    </TamaguiView>
  )
}

export const iconRegistry = {
  back: require("@assets/icons/back.png"),
  bell: require("@assets/icons/bell.png"),
  caretLeft: require("@assets/icons/caretLeft.png"),
  caretRight: require("@assets/icons/caretRight.png"),
  check: require("@assets/icons/check.png"),
  hidden: require("@assets/icons/hidden.png"),
  ladybug: require("@assets/icons/ladybug.png"),
  lock: require("@assets/icons/lock.png"),
  menu: require("@assets/icons/menu.png"),
  more: require("@assets/icons/more.png"),
  settings: require("@assets/icons/settings.png"),
  view: require("@assets/icons/view.png"),
  x: require("@assets/icons/x.png"),
}

const $imageStyleBase: ImageStyle = {
  resizeMode: "contain",
}

const $pressed = { backgroundColor: "$mizanSurfaceHover" } as const
const $focus = {
  outlineColor: "$mizanBorderFocus",
  outlineWidth: 2,
  outlineStyle: "solid",
} as const
