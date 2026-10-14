import { fireEvent, render, userEvent } from "@testing-library/react-native"

import { ThemeProvider } from "@/theme/context"
import { SakinaTamaguiProvider } from "@/theme/tamagui-provider"

import { AppRadioGroup } from "./AppRadioGroup"

it("selects exactly one option through Tamagui's group", () => {
  const changed = jest.fn()
  const view = render(
    <ThemeProvider>
      <SakinaTamaguiProvider>
        <AppRadioGroup defaultValue="first" onValueChange={changed}>
          <AppRadioGroup.Item value="first" accessibilityLabel="First">
            <AppRadioGroup.Indicator />
          </AppRadioGroup.Item>
          <AppRadioGroup.Item value="second" accessibilityLabel="Second">
            <AppRadioGroup.Indicator />
          </AppRadioGroup.Item>
        </AppRadioGroup>
      </SakinaTamaguiProvider>
    </ThemeProvider>,
  )
  expect(view.getByRole("radio", { name: "First", checked: true })).toBeOnTheScreen()
  fireEvent.press(view.getByRole("radio", { name: "Second" }))
  expect(view.getByRole("radio", { name: "Second", checked: true })).toBeOnTheScreen()
  expect(view.getByRole("radio", { name: "First", checked: false })).toBeOnTheScreen()
  expect(changed).toHaveBeenCalledWith("second")
})

it.each([true, false])(
  "announces disabled options with group disabled=%s",
  async (groupDisabled) => {
    const changed = jest.fn()
    const view = render(
      <ThemeProvider>
        <SakinaTamaguiProvider>
          <AppRadioGroup defaultValue="initial" disabled={groupDisabled} onValueChange={changed}>
            <AppRadioGroup.Item value="initial" accessibilityLabel="Initial">
              <AppRadioGroup.Indicator />
            </AppRadioGroup.Item>
            <AppRadioGroup.Item
              value="first"
              accessibilityLabel="Unavailable"
              disabled={!groupDisabled}
            >
              <AppRadioGroup.Indicator />
            </AppRadioGroup.Item>
          </AppRadioGroup>
        </SakinaTamaguiProvider>
      </ThemeProvider>,
    )
    const option = view.getByRole("radio", {
      name: "Unavailable",
      disabled: true,
      checked: false,
    })
    expect(option).toBeOnTheScreen()
    await userEvent.press(option)
    expect(changed).not.toHaveBeenCalled()
  },
)
