import { ReactNode } from "react"
import { View, ViewProps } from "@tamagui/core"

import { ExtendedEdge, useSafeAreaInsetsStyle } from "@/utils/useSafeAreaInsetsStyle"

import { AppText, AppTextProps } from "./AppText"

export type AppHeaderProps = ViewProps & {
  title?: string
  titleTx?: AppTextProps["tx"]
  language?: AppTextProps["language"]
  startAction?: ReactNode
  endAction?: ReactNode
  safeAreaEdges?: ExtendedEdge[]
}

/** Safe area belongs to the app; actions use the shared controls. */
export function AppHeader({
  title,
  titleTx,
  language,
  startAction,
  endAction,
  safeAreaEdges = ["top"],
  ...props
}: AppHeaderProps) {
  const insets = useSafeAreaInsetsStyle(safeAreaEdges)
  return (
    <View
      backgroundColor="$mizanCanvas"
      paddingHorizontal="$4"
      {...props}
      style={[insets, props.style]}
    >
      <View flexDirection="row" alignItems="center" minHeight="$12" gap="$3">
        {startAction}
        <AppText
          text={title}
          tx={titleTx}
          language={language}
          variant="headline"
          accessibilityRole="header"
          flex={1}
        />
        {endAction}
      </View>
    </View>
  )
}
