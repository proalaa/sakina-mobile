import { forwardRef } from "react"
import { Platform, StyleSheet, TextStyle } from "react-native"
import { Text as TamaguiText, TextProps as TamaguiTextProps } from "@tamagui/core"
import { TOptions } from "i18next"

import { isRTL, TxKeyPath } from "@/i18n"
import { translate } from "@/i18n/translate"
import { mizanTypography, MizanLanguage, MizanTextVariant } from "@/theme/mizan"

export type AppTextProps = TamaguiTextProps & {
  variant?: MizanTextVariant
  language?: MizanLanguage
  numeric?: boolean
  tx?: TxKeyPath
  txOptions?: TOptions
  text?: string
}

/** Mizan typography with localization and mixed-script isolation. */
export const AppText = forwardRef<React.ComponentRef<typeof TamaguiText>, AppTextProps>(
  function AppText(
    {
      variant = "body-lg",
      language = isRTL ? "ar" : "en",
      numeric,
      tx,
      txOptions,
      text,
      children,
      style,
      ...props
    },
    ref,
  ) {
    const content = tx ? translate(tx, txOptions) : (text ?? children)
    return (
      <TamaguiText
        unstyled
        ref={ref}
        color="$mizanTextPrimary"
        accessibilityLanguage={language}
        {...props}
        style={StyleSheet.flatten([
          mizanTypography[language][variant],
          {
            direction: language === "ar" ? "rtl" : "ltr",
            writingDirection: language === "ar" ? "rtl" : "ltr",
            textAlign: Platform.OS === "web" ? (language === "ar" ? "right" : "left") : "auto",
          },
          numeric && { fontVariant: ["tabular-nums"] },
          style as TextStyle,
        ])}
      >
        {numeric && typeof content === "string" ? `\u2066${content}\u2069` : content}
      </TamaguiText>
    )
  },
)
