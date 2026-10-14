import { PropsWithChildren } from "react"

import type { MizanLanguage } from "@/theme/mizan"

import { AppCard } from "./AppCard"
import { AppText } from "./AppText"

export function AppReviewSection({
  title,
  language,
  children,
}: PropsWithChildren<{ title: string; language: MizanLanguage }>) {
  return (
    <AppCard>
      <AppText text={title} variant="headline" language={language} accessibilityRole="header" />
      {children}
    </AppCard>
  )
}
