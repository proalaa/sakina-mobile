import { ReactNode } from "react"
import { TextStyle } from "react-native"
import { View, ViewProps } from "@tamagui/core"

import { AppText, AppTextProps } from "./AppText"

export type AppEmptyStateProps = ViewProps & {
  heading: string
  content?: string
  language?: AppTextProps["language"]
  illustration?: ReactNode
  action?: ReactNode
}

/** Compose optional art and an AppButton; no second action API. */
export function AppEmptyState({
  heading,
  content,
  language,
  illustration,
  action,
  ...props
}: AppEmptyStateProps) {
  return (
    <View alignItems="center" padding="$6" gap="$4" {...props}>
      {illustration}
      <AppText
        text={heading}
        language={language}
        variant="headline"
        accessibilityRole="header"
        style={$center}
      />
      {content && <AppText text={content} language={language} variant="body-sm" style={$center} />}
      {action}
    </View>
  )
}

const $center: TextStyle = { textAlign: "center" }
