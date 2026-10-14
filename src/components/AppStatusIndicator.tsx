import { ViewStyle } from "react-native"
import { View as TamaguiView } from "@tamagui/core"

import { AppText } from "@/components/AppText"
import { useAppTheme } from "@/theme/context"
import type { MizanLanguage } from "@/theme/mizan"
import type { ThemedStyle } from "@/theme/types"

export type AppStatusTone = "neutral" | "info" | "success" | "warning" | "error"

export function AppStatusIndicator({
  label,
  language,
  tone = "neutral",
}: {
  label: string
  language: MizanLanguage
  tone?: AppStatusTone
}) {
  const { themed } = useAppTheme()

  return (
    <TamaguiView style={themed((theme) => $indicator(theme, tone))}>
      <TamaguiView style={themed((theme) => $dot(theme, tone))} importantForAccessibility="no" />
      <AppText text={label} variant="label-md" language={language} />
    </TamaguiView>
  )
}

const $indicator = (
  theme: Parameters<ThemedStyle<ViewStyle>>[0],
  tone: AppStatusTone,
): ViewStyle => {
  const { space, radii, color } = theme
  const backgroundColor = {
    neutral: color.surface.subtle,
    info: color.feedback.infoSubtle,
    success: color.feedback.successSubtle,
    warning: color.feedback.warningSubtle,
    error: color.feedback.errorSubtle,
  }[tone]
  return {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: space[2],
    paddingHorizontal: space[3],
    paddingVertical: space[1],
    borderRadius: radii.full,
    backgroundColor,
  }
}

const $dot = (theme: Parameters<ThemedStyle<ViewStyle>>[0], tone: AppStatusTone): ViewStyle => {
  const { space, color } = theme
  const dotColor = {
    neutral: color.text.secondary,
    info: color.feedback.info,
    success: color.feedback.success,
    warning: color.feedback.warning,
    error: color.feedback.error,
  }[tone]
  return { width: space[2], height: space[2], borderRadius: 99, backgroundColor: dotColor }
}
