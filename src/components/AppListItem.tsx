import { ReactNode } from "react"
import { Button as TamaguiButton, ButtonProps } from "@tamagui/button"

import { AppText, AppTextProps } from "./AppText"

export type AppListItemProps = ButtonProps & {
  text?: string
  tx?: AppTextProps["tx"]
  language?: AppTextProps["language"]
  startAccessory?: ReactNode
  endAccessory?: ReactNode
}

/** Compose a row using Tamagui's interaction and Mizan's spacing. */
export function AppListItem({
  text,
  tx,
  language,
  startAccessory,
  endAccessory,
  children,
  ...props
}: AppListItemProps) {
  return (
    <TamaguiButton
      unstyled
      minHeight="$12"
      paddingVertical="$2"
      paddingHorizontal="$4"
      flexDirection="row"
      alignItems="center"
      gap="$3"
      backgroundColor="$mizanSurfaceBase"
      borderBottomWidth={1}
      borderColor="$mizanBorderSubtle"
      pressStyle={$pressed}
      focusVisibleStyle={$focus}
      accessible={!!props.onPress}
      accessibilityRole={props.onPress ? "button" : undefined}
      {...props}
    >
      {startAccessory}
      <AppText text={text} tx={tx} language={language} flex={1}>
        {children}
      </AppText>
      {endAccessory}
    </TamaguiButton>
  )
}

const $focus = {
  outlineColor: "$mizanBorderFocus",
  outlineWidth: 2,
  outlineStyle: "solid",
} as const
const $pressed = { backgroundColor: "$mizanSurfaceHover" } as const
