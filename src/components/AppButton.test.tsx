import { fireEvent, render, userEvent } from "@testing-library/react-native"

import { ThemeProvider } from "@/theme/context"
import { SakinaTamaguiProvider } from "@/theme/tamagui-provider"

import { AppButton } from "./AppButton"

describe("Mizan Button", () => {
  it("renders an accessible primary action with the canonical brand pairing and touch target", () => {
    const onPress = jest.fn()
    const { getByRole, getByText } = render(
      <ThemeProvider initialContext="dark">
        <SakinaTamaguiProvider>
          <AppButton text="Run example" variant="primary" language="en" onPress={onPress} />
        </SakinaTamaguiProvider>
      </ThemeProvider>,
    )
    const action = getByRole("button", { name: "Run example" })
    expect(action).toHaveStyle({
      backgroundColor: "#34D399",
      minHeight: 48,
      minWidth: 48,
      borderTopLeftRadius: 10,
      borderTopRightRadius: 10,
      borderBottomLeftRadius: 10,
      borderBottomRightRadius: 10,
    })
    expect(getByText("Run example")).toHaveStyle({
      color: "#0A100D",
      fontFamily: "Inter_500Medium",
      lineHeight: 18,
    })
    fireEvent.press(action)
    expect(onPress).toHaveBeenCalledTimes(1)
  })

  it("keeps a disabled Arabic secondary action readable and prevents activation", async () => {
    const onPress = jest.fn()
    const { getByRole, getByText } = render(
      <ThemeProvider initialContext="light">
        <SakinaTamaguiProvider>
          <AppButton
            text="مثال غير متاح"
            variant="secondary"
            language="ar"
            disabled
            onPress={onPress}
          />
        </SakinaTamaguiProvider>
      </ThemeProvider>,
    )
    const action = getByRole("button", { name: "مثال غير متاح", disabled: true })
    expect(action).toHaveStyle({
      opacity: 0.5,
      minHeight: 48,
      minWidth: 48,
      backgroundColor: "#E8F3EE",
      borderTopWidth: 0,
      borderRightWidth: 0,
      borderBottomWidth: 0,
      borderLeftWidth: 0,
    })
    expect(getByText("مثال غير متاح")).toHaveStyle({
      color: "#184E3F",
      fontFamily: "Tajawal_500Medium",
      lineHeight: 20,
    })
    await userEvent.press(action)
    expect(onPress).not.toHaveBeenCalled()
  })
})
