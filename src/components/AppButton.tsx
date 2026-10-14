import { TextStyle } from "react-native"
import { Button as TamaguiButton, ButtonProps as TamaguiButtonProps } from "@tamagui/button"

import { isRTL } from "@/i18n"
import { translate } from "@/i18n/translate"
import { MizanLanguage } from "@/theme/mizan"

import { AppText, AppTextProps } from "./AppText"

export type AppButtonProps = Omit<TamaguiButtonProps, "variant"> & {
  variant?: "primary" | "secondary"
  language?: MizanLanguage
  text?: string
  tx?: AppTextProps["tx"]
  txOptions?: AppTextProps["txOptions"]
}

/** Mizan appearance; Tamagui owns press handling, focus and disabled behavior. */
export function AppButton({
  variant = "primary",
  language = isRTL ? "ar" : "en",
  text,
  tx,
  txOptions,
  children,
  ...props
}: AppButtonProps) {
  const content = tx ? translate(tx, txOptions) : (text ?? children)
  const secondary = variant === "secondary"
  const pressStyle = {
    backgroundColor: secondary ? "$mizanSurfaceHover" : "$mizanBrandPrimaryHover",
  } as const
  return (
    <TamaguiButton
      unstyled
      minHeight="$12"
      minWidth="$12"
      paddingVertical="$3"
      paddingHorizontal="$4"
      borderRadius="$md"
      alignItems="center"
      justifyContent="center"
      flexDirection="row"
      backgroundColor={secondary ? "$mizanBrandSecondaryTint" : "$mizanBrandPrimary"}
      borderWidth={0}
      pressStyle={pressStyle}
      focusVisibleStyle={$focus}
      opacity={props.disabled ? 0.5 : 1}
      {...props}
      accessibilityState={{ ...props.accessibilityState, disabled: !!props.disabled }}
    >
      {typeof content === "string" || typeof content === "number" ? (
        <AppText
          variant="label-md"
          language={language}
          color={secondary ? "$mizanTextBrand" : "$mizanTextInverse"}
          style={$label}
        >
          {content}
        </AppText>
      ) : (
        content
      )}
    </TamaguiButton>
  )
}

const $label: TextStyle = { textAlign: "center" }
const $focus = {
  outlineColor: "$mizanBorderFocus",
  outlineWidth: 2,
  outlineStyle: "solid",
} as const
