import type { MizanLanguage } from "@/theme/mizan"

import { AppCard } from "./AppCard"
import { AppStatusIndicator, AppStatusTone } from "./AppStatusIndicator"
import { AppText } from "./AppText"

/** A readable explanation with a named status; never relies on color alone. */
export function AppCallout({
  title,
  description,
  language,
  tone = "warning",
}: {
  title: string
  description: string
  language: MizanLanguage
  tone?: AppStatusTone
}) {
  return (
    <AppCard accessible accessibilityLabel={`${title}. ${description}`}>
      <AppStatusIndicator label={title} language={language} tone={tone} />
      <AppText text={description} variant="body-sm" language={language} />
    </AppCard>
  )
}
