import { useState } from "react"
import { ViewStyle } from "react-native"

import { AppView } from "@/components/ui"
import { AppButton } from "@/components/ui"
import { AppReviewSection } from "@/components/ui"
import { AppText } from "@/components/ui"
import { AppSwitch } from "@/components/ui"
import { translate } from "@/i18n/translate"
import { useAppTheme } from "@/theme/context"
import type { MizanLanguage } from "@/theme/mizan"
import type { ThemedStyle } from "@/theme/types"

const settingsLabels = [
  "title",
  "intro",
  "automation",
  "outside",
  "continuation",
  "boot",
  "inactive",
  "next",
  "immediate",
  "duration",
  "departure",
  "decrease",
  "increase",
  "minute",
] as const

export function SakinaSettingsPreview({ language }: { language: MizanLanguage }) {
  const { theme, themed } = useAppTheme()
  const labels = Object.fromEntries(
    settingsLabels.map((key) => [
      key,
      translate(`sakinaSettingsPreview:${key}`, { lng: language }),
    ]),
  ) as Record<(typeof settingsLabels)[number], string>
  const [automation, setAutomation] = useState(false)
  const [silenceOutsideWindows, setSilenceOutsideWindows] = useState(true)
  const [continueAfterWindow, setContinueAfterWindow] = useState(true)
  const [startOnBoot, setStartOnBoot] = useState(false)
  const [maximumDuration, setMaximumDuration] = useState(60)

  return (
    <AppReviewSection title={labels.title} language={language}>
      <AppText
        text={labels.intro}
        variant="body-sm"
        language={language}
        style={{ color: theme.color.text.secondary }}
      />
      <SettingRow
        label={labels.automation}
        language={language}
        value={automation}
        onValueChange={setAutomation}
      />
      <AppText
        text={labels.immediate}
        variant="caption"
        language={language}
        style={{ color: theme.color.text.secondary }}
      />
      <SettingRow
        label={labels.outside}
        hint={labels.next}
        language={language}
        value={silenceOutsideWindows}
        onValueChange={setSilenceOutsideWindows}
      />
      <SettingRow
        label={labels.continuation}
        hint={labels.next}
        language={language}
        value={continueAfterWindow}
        onValueChange={setContinueAfterWindow}
        disabled={silenceOutsideWindows}
      />
      {silenceOutsideWindows && (
        <AppText
          text={labels.inactive}
          variant="caption"
          language={language}
          style={{ color: theme.color.text.secondary }}
        />
      )}
      <SettingRow
        label={labels.boot}
        language={language}
        value={startOnBoot}
        onValueChange={setStartOnBoot}
      />

      <AppView style={themed($durationGroup)}>
        <AppText text={labels.duration} variant="label-md" language={language} />
        <AppText
          text={labels.next}
          variant="caption"
          language={language}
          style={{ color: theme.color.text.secondary }}
        />
        <AppView style={themed($stepper)}>
          <AppButton
            text="−"
            variant="secondary"
            accessibilityLabel={labels.decrease}
            accessibilityRole="button"
            disabled={maximumDuration <= 20}
            onPress={() => setMaximumDuration((duration) => Math.max(20, duration - 5))}
            style={$stepButton}
          />
          <AppText
            text={`${maximumDuration} ${labels.minute}`}
            variant="body-lg"
            language={language}
            numeric
            accessibilityLabel={`${labels.duration}: ${maximumDuration} ${labels.minute}`}
          />
          <AppButton
            text="+"
            variant="secondary"
            accessibilityLabel={labels.increase}
            accessibilityRole="button"
            disabled={maximumDuration >= 180}
            onPress={() => setMaximumDuration((duration) => Math.min(180, duration + 5))}
            style={$stepButton}
          />
        </AppView>
        <AppText
          text={labels.departure}
          variant="caption"
          language={language}
          style={{ color: theme.color.text.secondary }}
        />
      </AppView>
    </AppReviewSection>
  )
}

function SettingRow({
  label,
  hint,
  language,
  value,
  onValueChange,
  disabled = false,
}: {
  label: string
  hint?: string
  language: MizanLanguage
  value: boolean
  onValueChange: (value: boolean) => void
  disabled?: boolean
}) {
  const { theme, themed } = useAppTheme()
  return (
    <AppView style={themed($settingRow)}>
      <AppView style={themed($settingCopy)}>
        <AppText text={label} variant="body-sm" language={language} />
        {!!hint && (
          <AppText
            text={hint}
            variant="caption"
            language={language}
            style={{ color: theme.color.text.secondary }}
          />
        )}
      </AppView>
      <AppSwitch
        accessibilityLabel={label}
        accessibilityRole="switch"
        layoutDirection={language === "ar" ? "rtl" : "ltr"}
        checked={value}
        onCheckedChange={onValueChange}
        disabled={disabled}
      />
    </AppView>
  )
}

const $settingRow: ThemedStyle<ViewStyle> = ({ space, color }) => ({
  flexDirection: "row",
  alignItems: "center",
  gap: space[3],
  paddingVertical: space[2],
  borderBottomWidth: 1,
  borderColor: color.border.subtle,
})
const $settingCopy: ThemedStyle<ViewStyle> = ({ space }) => ({ flex: 1, gap: space[1] })
const $durationGroup: ThemedStyle<ViewStyle> = ({ space }) => ({
  gap: space[2],
  paddingTop: space[2],
})
const $stepper: ThemedStyle<ViewStyle> = ({ space }) => ({
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  gap: space[3],
})
const $stepButton: ViewStyle = { minWidth: 48, minHeight: 48 }
