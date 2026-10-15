import { useState } from "react"
import type { ViewStyle } from "react-native"

import {
  AppButton,
  AppCallout,
  AppCard,
  AppReviewSection,
  AppStatusIndicator,
  AppText,
  AppView,
} from "@/components/ui"
import { sakinaDiagnosticsPreviewTranslations } from "@/i18n/sakinaDiagnosticsPreview"
import { translate } from "@/i18n/translate"
import type { MizanLanguage } from "@/theme/mizan"

type DiagnosticLabel = keyof typeof sakinaDiagnosticsPreviewTranslations.en

export function SakinaDiagnosticsPreview({ language }: { language: MizanLanguage }) {
  const [example, setExample] = useState(false)
  const label = (key: DiagnosticLabel) =>
    translate(`sakinaDiagnosticsPreview:${key}`, { lng: language })
  const text = (key: DiagnosticLabel) => (
    <AppText text={label(key)} variant="body-sm" language={language} />
  )
  const result = (key: DiagnosticLabel, state: DiagnosticLabel) => (
    <AppView
      key={key}
      accessible
      accessibilityLabel={`${label(key)}: ${label(state)}`}
      gap="$2"
      padding="$3"
      backgroundColor="$mizanSurfaceSubtle"
      borderRadius="$md"
    >
      <AppText text={label(key)} variant="label-md" language={language} />
      <AppStatusIndicator
        label={label(state)}
        language={language}
        tone={state.startsWith("example") ? "info" : "neutral"}
      />
    </AppView>
  )

  return (
    <AppReviewSection title={label("title")} language={language}>
      <AppView gap="$4" style={language === "ar" ? $rtl : $ltr}>
        {text("intro")}
        <AppCard backgroundColor="$mizanSurfaceSubtle">
          {text("device")}
          <AppText text="Samsung SM-G996U" language="en" numeric variant="label-md" />
          {text("deviceNote")}
          <AppStatusIndicator label={label("untested")} language={language} />
        </AppCard>
        <AppReviewSection title={label("detection")} language={language}>
          {text("targets")}
          <AppText
            text={example ? label("exampleState") : label("untested")}
            variant="label-md"
            language={language}
            accessibilityLiveRegion="polite"
          />
          {result("detectionTiming", example ? "exampleTiming" : "untested")}
          {result("soundTiming", "untested")}
          {text("timingNote")}
          {result("visits", example ? "exampleVisit" : "unavailable")}
          {result("proximity", example ? "exampleProximity" : "unavailable")}
          {text("visitsNote")}
          {result("locked", "untested")}
          {result("unlocked", "untested")}
          {result("battery", "untested")}
        </AppReviewSection>
        <AppReviewSection title={label("sound")} language={language}>
          <AppCallout
            title={label("mechanism")}
            description={label("mechanismNote")}
            language={language}
          />
          <AppCallout
            title={label("location")}
            description={label("locationNote")}
            language={language}
          />
          <AppCallout title={label("data")} description={label("dataNote")} language={language} />
          {(["calls", "notifications", "media", "alarms", "system", "restoration"] as const).map(
            (key) => result(key, "untested"),
          )}
          {text("soundNote")}
        </AppReviewSection>
        <AppReviewSection title={label("field")} language={language}>
          <AppStatusIndicator label={label("unavailable")} language={language} />
          {text("fieldNote")}
          {text("logs")}
        </AppReviewSection>
        <AppButton
          text={label("show")}
          language={language}
          disabled={example}
          onPress={() => setExample(true)}
        />
        <AppButton
          text={label("reset")}
          language={language}
          variant="secondary"
          disabled={!example}
          onPress={() => setExample(false)}
        />
      </AppView>
    </AppReviewSection>
  )
}

const $rtl: ViewStyle = { direction: "rtl" }
const $ltr: ViewStyle = { direction: "ltr" }
