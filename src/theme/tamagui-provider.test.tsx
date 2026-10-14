import { render } from "@testing-library/react-native"

import { AppText } from "@/components/AppText"

import { ThemeProvider } from "./context"
import { SakinaTamaguiProvider } from "./tamagui-provider"

jest.mock("@tamagui/core", () => {
  const React = require("react")
  const { Text: NativeText, View } = require("react-native")
  return {
    createFont: (font: unknown) => font,
    createTamagui: (config: unknown) => config,
    createTokens: (tokens: unknown) => tokens,
    Text: NativeText,
    TamaguiProvider: ({
      defaultTheme,
      children,
    }: {
      defaultTheme: string
      children: React.ReactNode
    }) =>
      React.createElement(
        View,
        { testID: "tamagui-theme", accessibilityLabel: defaultTheme },
        children,
      ),
  }
})

describe("Sakina Tamagui provider", () => {
  it("passes Sakina's effective appearance to Tamagui", () => {
    const view = render(
      <ThemeProvider initialContext="light">
        <SakinaTamaguiProvider>
          <AppText>Screen content</AppText>
        </SakinaTamaguiProvider>
      </ThemeProvider>,
    )

    expect(view.getByTestId("tamagui-theme").props.accessibilityLabel).toBe("light")

    view.rerender(
      <ThemeProvider initialContext="dark">
        <SakinaTamaguiProvider>
          <AppText>Screen content</AppText>
        </SakinaTamaguiProvider>
      </ThemeProvider>,
    )

    expect(view.getByTestId("tamagui-theme").props.accessibilityLabel).toBe("dark")
  })
})
