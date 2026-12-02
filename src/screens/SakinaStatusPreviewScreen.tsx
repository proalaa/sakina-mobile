import { useState } from "react"
import { View, ViewStyle } from "react-native"

import { SakinaStatusCard } from "@/components/sakina/SakinaStatusCard"
import { AppButton } from "@/components/ui"
import { AppReviewSection } from "@/components/ui"
import { AppScreen } from "@/components/ui"
import { AppText } from "@/components/ui"
import { sakinaStatusPreviewTranslations } from "@/i18n/sakinaStatusPreview"
import type { SakinaStatusExample } from "@/i18n/sakinaStatusPreview"
import { useAppTheme } from "@/theme/context"
import type { MizanLanguage } from "@/theme/mizan"
import type { ThemedStyle } from "@/theme/types"

type Example = SakinaStatusExample

export function SakinaStatusPreviewScreen() {
  const { themed, theme, themeContextOverride, setThemeContextOverride } = useAppTheme()
  const [language, setLanguage] = useState<MizanLanguage>("ar")
  const [example, setExample] = useState<Example>("proximity")
  const [actionNotice, setActionNotice] = useState<"stop" | "resume" | undefined>()
  const labels = sakinaStatusPreviewTranslations[language]
  const current = labels.content[example]

  function selectExample(next: Example) {
    setExample(next)
    setActionNotice(undefined)
  }

  function stopSuppression() {
    setExample("manualStopBlocked")
    setActionNotice("stop")
  }

  function resumeVisit() {
    setExample("resumed")
    setActionNotice("resume")
  }

  return (
    <AppScreen
      preset="scroll"
      safeAreaEdges={["top", "bottom", "start", "end"]}
      contentContainerStyle={[themed($content), language === "ar" ? $rtl : $ltr]}
    >
      <AppText
        text={labels.title}
        variant="display-sm"
        language={language}
        accessibilityRole="header"
      />
      <AppText
        text={labels.intro}
        variant="body-sm"
        language={language}
        style={{ color: theme.color.text.secondary }}
      />

      <AppReviewSection title={labels.controls} language={language}>
        <View style={themed($controls)}>
          <AppButton
            text={labels.light}
            variant={themeContextOverride === "light" ? "primary" : "secondary"}
            language={language}
            accessibilityState={{ selected: themeContextOverride === "light" }}
            onPress={() => setThemeContextOverride("light")}
            style={$control}
          />
          <AppButton
            text={labels.dark}
            variant={themeContextOverride === "dark" ? "primary" : "secondary"}
            language={language}
            accessibilityState={{ selected: themeContextOverride === "dark" }}
            onPress={() => setThemeContextOverride("dark")}
            style={$control}
          />
          <AppButton
            text={labels.system}
            variant={themeContextOverride === undefined ? "primary" : "secondary"}
            language={language}
            accessibilityState={{ selected: themeContextOverride === undefined }}
            onPress={() => setThemeContextOverride(undefined)}
            style={$control}
          />
        </View>
        <View style={themed($controls)}>
          <AppButton
            text={labels.arabic}
            variant={language === "ar" ? "primary" : "secondary"}
            language="ar"
            accessibilityState={{ selected: language === "ar" }}
            onPress={() => setLanguage("ar")}
            style={$control}
          />
          <AppButton
            text={labels.english}
            variant={language === "en" ? "primary" : "secondary"}
            language="en"
            accessibilityState={{ selected: language === "en" }}
            onPress={() => setLanguage("en")}
            style={$control}
          />
        </View>
      </AppReviewSection>

      <AppReviewSection title={labels.states} language={language}>
        <View style={themed($controls)}>
          {(Object.keys(labels.stateNames) as Example[]).map((name) => (
            <AppButton
              key={name}
              text={labels.stateNames[name]}
              variant={example === name ? "primary" : "secondary"}
              language={language}
              accessibilityState={{ selected: example === name }}
              onPress={() => selectExample(name)}
              style={$control}
            />
          ))}
        </View>
      </AppReviewSection>

      <SakinaStatusCard
        label={labels.stateNames[example]}
        title={current.title}
        description={current.description}
        note={current.note}
        tone={current.tone}
        language={language}
      >
        {actionNotice ? (
          <AppText
            text={actionNotice === "stop" ? labels.stopEffect : labels.resumeNotice}
            variant="body-sm"
            language={language}
            accessibilityLiveRegion="polite"
          />
        ) : null}
        {example === "applied" ? (
          <AppButton
            text={labels.stop}
            variant="secondary"
            language={language}
            onPress={stopSuppression}
          />
        ) : null}
        {example === "timeoutBlocked" ||
        example === "manualStopBlocked" ||
        example === "manualOverrideBlocked" ? (
          <AppButton
            text={labels.resume}
            variant="primary"
            language={language}
            onPress={resumeVisit}
          />
        ) : null}
      </SakinaStatusCard>

      <AppText
        text={labels.demoOnly}
        variant="caption"
        language={language}
        style={{ color: theme.color.text.secondary }}
      />
    </AppScreen>
  )
}

const $content: ThemedStyle<ViewStyle> = ({ space }) => ({ padding: space[4], gap: space[6] })
const $controls: ThemedStyle<ViewStyle> = ({ space }) => ({
  flexDirection: "row",
  flexWrap: "wrap",
  gap: space[2],
})
const $control: ViewStyle = { flexGrow: 1, flexBasis: 128 }
const $rtl: ViewStyle = { direction: "rtl" }
const $ltr: ViewStyle = { direction: "ltr" }
