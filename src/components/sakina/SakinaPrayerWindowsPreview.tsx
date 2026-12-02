import { useState } from "react"
import type { ViewStyle } from "react-native"

import {
  AppButton,
  AppCard,
  AppReviewSection,
  AppStatusIndicator,
  AppText,
  AppView,
} from "@/components/ui"
import { translate } from "@/i18n/translate"
import { useAppTheme } from "@/theme/context"
import type { MizanLanguage } from "@/theme/mizan"
import type { ThemedStyle } from "@/theme/types"

const prayerWindowLabels = [
  "title",
  "intro",
  "valid",
  "windowTitle",
  "prayerName",
  "prayerTime",
  "windowStart",
  "windowEnd",
  "unavailable",
  "unavailableDescription",
  "mode",
  "duration",
  "localInputs",
  "localDhuhr",
  "timezone",
  "noCity",
  "ordinary",
  "friday",
  "fridayRule",
  "before",
  "after",
  "minute",
  "applies",
  "decrease",
  "increase",
  "offset",
  "ordinaryName",
  "fridayName",
  "step",
] as const

type OffsetKind = "ordinaryBefore" | "ordinaryAfter" | "fridayBefore" | "fridayAfter"

const initialOffsets: Record<OffsetKind, number> = {
  ordinaryBefore: 15,
  ordinaryAfter: 45,
  fridayBefore: 30,
  fridayAfter: 60,
}

export function SakinaPrayerWindowsPreview({ language }: { language: MizanLanguage }) {
  const { theme, themed } = useAppTheme()
  const [offsets, setOffsets] = useState(initialOffsets)
  const labels = Object.fromEntries(
    prayerWindowLabels.map((key) => [
      key,
      translate(`sakinaPrayerWindowsPreview:${key}`, { lng: language }),
    ]),
  ) as Record<(typeof prayerWindowLabels)[number], string>
  const times = { start: "15:07", prayer: "15:22", end: "16:07", timezone: "UTC+03:00" }

  return (
    <AppReviewSection title={labels.title} language={language}>
      <AppText
        text={labels.intro}
        variant="body-sm"
        language={language}
        style={{ color: theme.color.text.secondary }}
      />

      <AppCard style={themed($windowHero)}>
        <AppStatusIndicator label={labels.valid} language={language} tone="success" />
        <AppText
          text={labels.windowTitle}
          variant="label-md"
          language={language}
          style={{ color: theme.color.text.inverse }}
        />
        <AppView style={themed($prayerTime)}>
          <AppView style={themed($prayerCopy)}>
            <AppText
              text={labels.prayerName}
              variant="headline"
              language={language}
              style={{ color: theme.color.text.inverse }}
            />
            <AppText
              text={labels.prayerTime}
              variant="caption"
              language={language}
              style={{ color: theme.color.text.inverse }}
            />
          </AppView>
          <AppText
            text={times.prayer}
            variant="display-sm"
            language="en"
            numeric
            accessibilityLabel={`${labels.prayerName}: ${times.prayer}`}
            style={{ color: theme.color.text.inverse }}
          />
        </AppView>
        <AppView
          style={[themed($timelineValues), language === "ar" ? $timelineRtl : $timelineLtr]}
          accessibilityLabel={`${labels.windowStart} ${times.start}; ${labels.prayerName} ${times.prayer}; ${labels.windowEnd} ${times.end}`}
        >
          <TimeMark label={labels.windowStart} value={times.start} language={language} />
          <TimeMark label={labels.prayerTime} value={times.prayer} language={language} />
          <TimeMark label={labels.windowEnd} value={times.end} language={language} />
        </AppView>
        <AppView style={[themed($timelineTrack), language === "ar" ? $timelineRtl : $timelineLtr]}>
          <AppView style={themed($timelineBefore)} />
          <AppView style={themed($timelineMarker)} />
          <AppView style={themed($timelineAfter)} />
        </AppView>
      </AppCard>

      <AppCard style={themed($stateCard)}>
        <AppText text={labels.localInputs} variant="label-md" language={language} />
        <ExampleValue label={labels.localDhuhr} value="12:15" language={language} />
        <ExampleValue label={labels.timezone} value={times.timezone} language={language} />
        <AppText text={labels.noCity} variant="caption" language={language} />
      </AppCard>

      <AppCard style={themed($stateCard)}>
        <AppStatusIndicator label={labels.unavailable} language={language} tone="warning" />
        <AppText
          text={labels.unavailableDescription}
          variant="body-sm"
          language={language}
          style={{ color: theme.color.text.secondary }}
        />
      </AppCard>

      <AppText
        text={labels.mode}
        variant="body-sm"
        language={language}
        style={{ color: theme.color.text.secondary }}
      />
      <AppText
        text={labels.duration}
        variant="body-sm"
        language={language}
        style={{ color: theme.color.text.secondary }}
      />

      <OffsetGroup
        title={labels.ordinary}
        name={labels.ordinaryName}
        before={offsets.ordinaryBefore}
        after={offsets.ordinaryAfter}
        labels={labels}
        language={language}
        onOffsetChange={(kind, amount) => setOffsets((current) => ({ ...current, [kind]: amount }))}
      />
      <OffsetGroup
        title={labels.friday}
        name={labels.fridayName}
        before={offsets.fridayBefore}
        after={offsets.fridayAfter}
        labels={labels}
        language={language}
        onOffsetChange={(kind, amount) => setOffsets((current) => ({ ...current, [kind]: amount }))}
        friday
        description={labels.fridayRule}
      />
    </AppReviewSection>
  )
}

function ExampleValue({
  label,
  value,
  language,
}: {
  label: string
  value: string
  language: MizanLanguage
}) {
  const { themed } = useAppTheme()
  return (
    <AppView style={themed($exampleValue)}>
      <AppText text={label} variant="body-sm" language={language} flex={1} />
      <AppText
        text={value}
        variant="body-sm"
        language="en"
        numeric
        accessibilityLabel={`${label}: ${value}`}
      />
    </AppView>
  )
}

function TimeMark({
  label,
  value,
  language,
}: {
  label: string
  value: string
  language: MizanLanguage
}) {
  const { theme, themed } = useAppTheme()
  return (
    <AppView style={themed($timeMark)}>
      <AppText
        text={label}
        variant="caption"
        language={language}
        style={{ color: theme.color.text.inverse }}
      />
      <AppText
        text={value}
        variant="label-md"
        language="en"
        numeric
        accessibilityLabel={`${label}: ${value}`}
        style={{ color: theme.color.text.inverse }}
      />
    </AppView>
  )
}

function OffsetGroup({
  title,
  name,
  before,
  after,
  labels,
  language,
  onOffsetChange,
  friday = false,
  description,
}: {
  title: string
  name: string
  before: number
  after: number
  labels: Record<(typeof prayerWindowLabels)[number], string>
  language: MizanLanguage
  onOffsetChange: (kind: OffsetKind, value: number) => void
  friday?: boolean
  description?: string
}) {
  const { theme, themed } = useAppTheme()
  const beforeKind: OffsetKind = friday ? "fridayBefore" : "ordinaryBefore"
  const afterKind: OffsetKind = friday ? "fridayAfter" : "ordinaryAfter"

  return (
    <AppView style={themed($offsetGroup)}>
      <AppText text={title} variant="label-md" language={language} />
      <AppText
        text={labels.applies}
        variant="caption"
        language={language}
        style={{ color: theme.color.text.secondary }}
      />
      {!!description && (
        <AppText
          text={description}
          variant="body-sm"
          language={language}
          style={{ color: theme.color.text.secondary }}
        />
      )}
      <OffsetControl
        name={name}
        edge={labels.before}
        kind={beforeKind}
        value={before}
        labels={labels}
        language={language}
        onOffsetChange={onOffsetChange}
      />
      <OffsetControl
        name={name}
        edge={labels.after}
        kind={afterKind}
        value={after}
        labels={labels}
        language={language}
        onOffsetChange={onOffsetChange}
      />
      <AppText
        text={labels.step}
        variant="caption"
        language={language}
        style={{ color: theme.color.text.secondary }}
      />
    </AppView>
  )
}

function OffsetControl({
  name,
  edge,
  kind,
  value,
  labels,
  language,
  onOffsetChange,
}: {
  name: string
  edge: string
  kind: OffsetKind
  value: number
  labels: Record<(typeof prayerWindowLabels)[number], string>
  language: MizanLanguage
  onOffsetChange: (kind: OffsetKind, value: number) => void
}) {
  const { themed } = useAppTheme()
  const description = `${name} ${edge} ${labels.offset}`

  return (
    <AppView style={themed($offsetRow)}>
      <AppText text={`${edge} ${name}`} variant="body-sm" language={language} flex={1} />
      <AppButton
        text="−"
        variant="secondary"
        accessibilityLabel={`${labels.decrease} ${description}`}
        accessibilityRole="button"
        disabled={value <= 0}
        onPress={() => onOffsetChange(kind, Math.max(0, value - 5))}
        style={$stepButton}
      />
      <AppView style={themed($offsetValue)}>
        <AppText
          text={`${value}`}
          variant="body-sm"
          language="en"
          numeric
          accessibilityLabel={`${description}: ${value} ${labels.minute}`}
        />
        <AppText text={labels.minute} variant="body-sm" language={language} />
      </AppView>
      <AppButton
        text="+"
        variant="secondary"
        accessibilityLabel={`${labels.increase} ${description}`}
        accessibilityRole="button"
        disabled={value >= 120}
        onPress={() => onOffsetChange(kind, Math.min(120, value + 5))}
        style={$stepButton}
      />
    </AppView>
  )
}

const $stateCard: ThemedStyle<ViewStyle> = ({ space }) => ({ gap: space[2], padding: space[3] })
const $windowHero: ThemedStyle<ViewStyle> = ({ color, radii, space }) => ({
  backgroundColor: color.brand.primary,
  borderColor: color.brand.primary,
  borderRadius: radii.lg,
  gap: space[3],
})
const $prayerTime: ThemedStyle<ViewStyle> = ({ space }) => ({
  flexDirection: "row",
  alignItems: "flex-end",
  justifyContent: "space-between",
  gap: space[3],
})
const $prayerCopy: ThemedStyle<ViewStyle> = ({ space }) => ({ flex: 1, gap: space[1] })
const $timelineValues: ThemedStyle<ViewStyle> = ({ space }) => ({
  flexDirection: "row",
  justifyContent: "space-between",
  gap: space[2],
})
const $timelineLtr: ViewStyle = { flexDirection: "row" }
const $timelineRtl: ViewStyle = { flexDirection: "row-reverse" }
const $timelineTrack: ThemedStyle<ViewStyle> = ({ radii }) => ({
  height: 8,
  flexDirection: "row",
  alignItems: "stretch",
  overflow: "hidden",
  borderRadius: radii.full,
})
const $timelineBefore: ThemedStyle<ViewStyle> = ({ color }) => ({
  flex: 1,
  backgroundColor: color.text.inverse,
  opacity: 0.55,
})
const $timelineMarker: ThemedStyle<ViewStyle> = ({ color }) => ({
  width: 3,
  backgroundColor: color.text.inverse,
})
const $timelineAfter: ThemedStyle<ViewStyle> = ({ color }) => ({
  flex: 3,
  backgroundColor: color.brand.accent,
})
const $timeMark: ThemedStyle<ViewStyle> = ({ space }) => ({ flex: 1, gap: space[1] })
const $exampleValue: ThemedStyle<ViewStyle> = ({ space }) => ({
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  gap: space[2],
})
const $offsetRow: ThemedStyle<ViewStyle> = ({ space }) => ({
  flexDirection: "row",
  alignItems: "center",
  gap: space[2],
  minHeight: space[12],
  flexWrap: "wrap",
})
const $offsetValue: ThemedStyle<ViewStyle> = ({ space }) => ({
  flexDirection: "row",
  alignItems: "center",
  gap: space[1],
})
const $stepButton: ViewStyle = { minWidth: 48, minHeight: 48 }
const $offsetGroup: ThemedStyle<ViewStyle> = ({ space, color }) => ({
  gap: space[2],
  paddingTop: space[3],
  borderTopWidth: 1,
  borderColor: color.border.subtle,
})
