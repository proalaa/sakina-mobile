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
import { useAppTheme } from "@/theme/context"
import type { MizanLanguage } from "@/theme/mizan"
import type { ThemedStyle } from "@/theme/types"

const copy = {
  en: {
    title: "Prayer activation windows",
    intro:
      "These windows filter when prayer-window-filtered mode may begin a session. They are separate from maximum session duration.",
    valid: "Valid prayer data · example current window",
    windowTitle: "Example current prayer window",
    prayerName: "Asr",
    prayerTime: "Local prayer time · example",
    windowStart: "Window start",
    windowEnd: "Window end",
    startTime: "15:07",
    prayerTimeValue: "15:22",
    endTime: "16:07",
    unavailable: "Unavailable prayer data",
    unavailableDescription:
      "Prayer-window-filtered mode cannot start a new session without valid local prayer times. This example is unavailable.",
    mode: "Mosque-presence mode does not require prayer-time data. Prayer-window-filtered mode does.",
    duration:
      "A prayer activation window filters when a session may begin; maximum session duration limits how long one session may last. Departure can end it sooner.",
    localInputs: "Local prayer times and timezone · examples only",
    localDhuhr: "Example local Dhuhr",
    timezone: "Example local timezone",
    timezoneValue: "UTC+03:00",
    noCity: "No city selection required",
    ordinary: "Ordinary prayer offsets",
    friday: "Friday offsets · anchored to local Dhuhr",
    fridayRule: "On Friday, this window replaces the ordinary Dhuhr window.",
    before: "before",
    after: "after",
    minute: "min",
    applies: "Applies next session",
    decrease: "Decrease",
    increase: "Increase",
    offset: "offset",
    ordinaryName: "ordinary prayer",
    fridayName: "Friday",
    step: "Five-minute steps · 0–120 minutes",
  },
  ar: {
    title: "نوافذ تفعيل الصلاة",
    intro:
      "تحدد هذه النوافذ متى يمكن أن تبدأ جلسة في وضع التصفية بنوافذ الصلاة. وهي منفصلة عن المدة القصوى للجلسة.",
    valid: "بيانات الصلاة متاحة · نافذة حالية توضيحية",
    windowTitle: "نافذة الصلاة الحالية التوضيحية",
    prayerName: "العصر",
    prayerTime: "وقت الصلاة المحلي · مثال",
    windowStart: "بداية النافذة",
    windowEnd: "نهاية النافذة",
    startTime: "15:07",
    prayerTimeValue: "15:22",
    endTime: "16:07",
    unavailable: "بيانات الصلاة غير متاحة",
    unavailableDescription:
      "لا يمكن لوضع التصفية بنوافذ الصلاة بدء جلسة جديدة دون أوقات صلاة محلية صالحة. هذا المثال غير متاح.",
    mode: "وضع التواجد قرب المسجد لا يحتاج إلى بيانات أوقات الصلاة. أما وضع التصفية بنوافذ الصلاة فيحتاج إليها.",
    duration:
      "تحدد نافذة تفعيل الصلاة متى يمكن أن تبدأ الجلسة؛ أما المدة القصوى فتحدد طول الجلسة الواحدة. وقد تنتهي قبل ذلك عند رصد المغادرة.",
    localInputs: "أوقات الصلاة والمنطقة الزمنية المحلية · أمثلة فقط",
    localDhuhr: "الظهر المحلي التوضيحي",
    timezone: "المنطقة الزمنية المحلية التوضيحية",
    timezoneValue: "UTC+03:00",
    noCity: "لا حاجة لاختيار مدينة",
    ordinary: "إزاحات الصلوات العادية",
    friday: "إزاحات الجمعة · مرتبطة بوقت الظهر المحلي",
    fridayRule: "تحل هذه النافذة يوم الجمعة محل نافذة الظهر العادية.",
    before: "قبل",
    after: "بعد",
    minute: "دقيقة",
    applies: "يُطبّق في الجلسة التالية",
    decrease: "تقليل",
    increase: "زيادة",
    offset: "إزاحة",
    ordinaryName: "الصلاة العادية",
    fridayName: "الجمعة",
    step: "خطوات خمس دقائق · من 0 إلى 120 دقيقة",
  },
} satisfies Record<MizanLanguage, Record<string, string>>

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
  const labels = copy[language]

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
        <AppView style={$prayerTime}>
          <AppView style={$prayerCopy}>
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
            text={labels.prayerTimeValue}
            variant="display-sm"
            language="en"
            numeric
            accessibilityLabel={`${labels.prayerName}: ${labels.prayerTimeValue}`}
            style={{ color: theme.color.text.inverse }}
          />
        </AppView>
        <AppView
          style={[$timelineValues, language === "ar" ? $timelineRtl : $timelineLtr]}
          accessibilityLabel={`${labels.windowStart} ${labels.startTime}; ${labels.prayerName} ${labels.prayerTimeValue}; ${labels.windowEnd} ${labels.endTime}`}
        >
          <TimeMark label={labels.windowStart} value={labels.startTime} language={language} />
          <TimeMark label={labels.prayerTime} value={labels.prayerTimeValue} language={language} />
          <TimeMark label={labels.windowEnd} value={labels.endTime} language={language} />
        </AppView>
        <AppView style={[themed($timelineTrack), language === "ar" ? $timelineRtl : $timelineLtr]}>
          <AppView style={themed($timelineBefore)} />
          <AppView style={themed($timelineMarker)} />
          <AppView style={themed($timelineAfter)} />
        </AppView>
      </AppCard>

      <AppCard style={$stateCard}>
        <AppText text={labels.localInputs} variant="label-md" language={language} />
        <ExampleValue label={labels.localDhuhr} value="12:15" language={language} />
        <ExampleValue label={labels.timezone} value={labels.timezoneValue} language={language} />
        <AppText text={labels.noCity} variant="caption" language={language} />
      </AppCard>

      <AppCard style={$stateCard}>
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
  return (
    <AppView style={$exampleValue}>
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
  const { theme } = useAppTheme()
  return (
    <AppView style={$timeMark}>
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
  labels: (typeof copy)[MizanLanguage]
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
  labels: (typeof copy)[MizanLanguage]
  language: MizanLanguage
  onOffsetChange: (kind: OffsetKind, value: number) => void
}) {
  const description = `${name} ${edge} ${labels.offset}`

  return (
    <AppView style={$offsetRow}>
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
      <AppView style={$offsetValue}>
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

const $stateCard: ViewStyle = { gap: 8, padding: 12 }
const $windowHero: ThemedStyle<ViewStyle> = ({ color, radii, space }) => ({
  backgroundColor: color.brand.primary,
  borderColor: color.brand.primary,
  borderRadius: radii.lg,
  gap: space[3],
})
const $prayerTime: ViewStyle = {
  flexDirection: "row",
  alignItems: "flex-end",
  justifyContent: "space-between",
  gap: 12,
}
const $prayerCopy: ViewStyle = { flex: 1, gap: 4 }
const $timelineValues: ViewStyle = {
  flexDirection: "row",
  justifyContent: "space-between",
  gap: 8,
}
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
const $timeMark: ViewStyle = { flex: 1, gap: 2 }
const $exampleValue: ViewStyle = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 8,
}
const $offsetRow: ViewStyle = {
  flexDirection: "row",
  alignItems: "center",
  gap: 8,
  minHeight: 48,
  flexWrap: "wrap",
}
const $offsetValue: ViewStyle = {
  flexDirection: "row",
  alignItems: "center",
  gap: 4,
}
const $stepButton: ViewStyle = { minWidth: 48, minHeight: 48 }
const $offsetGroup: ThemedStyle<ViewStyle> = ({ space, color }) => ({
  gap: space[2],
  paddingTop: space[3],
  borderTopWidth: 1,
  borderColor: color.border.subtle,
})
