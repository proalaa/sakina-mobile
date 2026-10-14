import { PropsWithChildren } from "react"

import { AppCard } from "@/components/ui"
import { AppStatusIndicator, AppStatusTone } from "@/components/ui"
import { AppText } from "@/components/ui"
import { useAppTheme } from "@/theme/context"
import type { MizanLanguage } from "@/theme/mizan"

export function SakinaStatusCard({
  label,
  title,
  description,
  note,
  language,
  tone,
  children,
}: PropsWithChildren<{
  label: string
  title: string
  description: string
  note?: string
  language: MizanLanguage
  tone: AppStatusTone
}>) {
  const { theme } = useAppTheme()

  return (
    <AppCard>
      <AppStatusIndicator label={label} language={language} tone={tone} />
      <AppText text={title} variant="headline" language={language} accessibilityRole="header" />
      <AppText text={description} variant="body-lg" language={language} />
      {note ? (
        <AppText
          text={note}
          variant="body-sm"
          language={language}
          style={{ color: theme.color.text.secondary }}
        />
      ) : null}
      {children}
    </AppCard>
  )
}
