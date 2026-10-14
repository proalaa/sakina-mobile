import { styled } from "@tamagui/core"
import { Input } from "@tamagui/input"

import { isRTL } from "@/i18n"
import { MizanLanguage } from "@/theme/mizan"

/** Labels and helper copy are composed alongside the input. */
export const AppTextField = styled(Input, {
  name: "AppTextField",
  unstyled: true,
  minHeight: "$12",
  paddingHorizontal: "$4",
  paddingVertical: "$3",
  borderWidth: 1,
  borderRadius: "$md",
  backgroundColor: "$mizanSurfaceBase",
  borderColor: "$mizanBorderStrong",
  color: "$mizanTextPrimary",
  placeholderTextColor: "$mizanTextSecondary",
  focusStyle: { borderColor: "$mizanBorderFocus" },
  variants: {
    language: {
      ar: {
        fontFamily: "$mizanArabicBodyLg",
        fontSize: "$1",
        lineHeight: "$1",
        textAlign: "right",
      },
      en: {
        fontFamily: "$mizanEnglishBodyLg",
        fontSize: "$1",
        lineHeight: "$1",
        textAlign: "left",
      },
    },
    error: { true: { borderColor: "$mizanFeedbackError" } },
  } as const,
  defaultVariants: { language: (isRTL ? "ar" : "en") as MizanLanguage },
})
